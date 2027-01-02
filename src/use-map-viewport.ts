import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { Person } from "./data";
import { isFullTimelineMap, type useNavigation } from "./navigation";

export const clampVal = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

function center(width: number, title: string) {
  if (width < 950 && title === "Foundations") return 895;
  if (width < 950 && title === "The Good Life") return 550;
  return 700;
}

// Navigation owns URL state. This hook projects it onto the measured map.
export function useMapViewport(
  {
    current,
    timeline,
    trad,
    root,
    zoom,
    setZoom,
    offset,
    setOffset,
    target,
    setTarget,
  }: ReturnType<typeof useNavigation>,
  visible: Person[],
  shown: ReadonlySet<number>,
) {
  const isTimelineMap = isFullTimelineMap(current);
  const [gliding, setGliding] = useState(false);
  const glideTimer = useRef<number | undefined>(undefined);
  const map = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const liveOffset = useRef<[number, number]>([offset[0], offset[1]]);
  const panRaf = useRef<number | undefined>(undefined);
  const wheelSyncTimer = useRef<number | undefined>(undefined);
  const [size, setSize] = useState([innerWidth, innerHeight]);
  useLayoutEffect(() => {
    if (timeline) return;
    const el = map.current;
    if (!el) return;
    const applySize = (width: number, height: number) => {
      if (width) setSize([width, height]);
    };
    // Measure before paint so the first transform uses the map, not the window.
    applySize(el.clientWidth, el.clientHeight);
    const observer = new ResizeObserver(([e]) => applySize(e.contentRect.width, e.contentRect.height));
    observer.observe(el);
    return () => observer.disconnect();
  }, [timeline]);
  useEffect(
    () => () => {
      window.clearTimeout(glideTimer.current);
      window.clearTimeout(wheelSyncTimer.current);
      if (panRaf.current !== undefined) cancelAnimationFrame(panRaf.current);
    },
    [],
  );
  const rows = useMemo(
    () =>
      isTimelineMap && trad !== "All"
        ? Array.from({ length: Math.ceil(visible.length / 2) }, (_, i) =>
            visible.slice(i * 2, i * 2 + 2).map((p) => p.id),
          )
        : current.rows.map((row) => row.filter((id) => shown.has(id))).filter((row) => row.length),
    [current, shown, isTimelineMap, trad, visible],
  );
  const [w, h] = size;
  const phone = w <= 740 || (w <= 1020 && h < 355);
  const phoneScale = Math.min(w / 400, h < 355 ? 0.96 : 1.2);
  const phonePositions = useMemo(() => {
    const points: Record<number, [number, number]> = {};
    rows.forEach((row, i) => {
      row.forEach((id, j) => {
        points[id] = [row.length === 1 ? 200 : 100 + j * 200, 70 + i * 190];
      });
    });
    return points;
  }, [rows]);
  const positions = phone ? phonePositions : current.positions;
  const worldW = isTimelineMap ? current.width : 1400;
  const worldH = isTimelineMap ? current.height : 640;
  const fit = Math.min(w / 1400, h / worldH);
  const scale = Math.max(root !== undefined ? 0.55 : isTimelineMap ? 0.5 : 0.65, fit) * zoom;
  const defaultTimelineX = useMemo(() => {
    if (!isTimelineMap) return 700;
    if (trad !== "All" && visible.length) {
      const firstX = Math.min(...visible.map((p) => current.positions[p.id][0]));
      return Math.max(firstX - 140 + (w / 2 - 48) / scale, 220);
    }
    return Math.min(worldW / 2, Math.max(480, (w / 2 - 36) / scale));
  }, [isTimelineMap, trad, visible, current, w, scale, worldW]);
  const fitsVertically = worldH * scale <= h + 2;
  const defaultX = isTimelineMap ? defaultTimelineX : center(w, current.title);
  const defaultY = isTimelineMap ? worldH / 2 : 320;
  let cx = defaultX;
  let cy = defaultY;
  if (target !== undefined && target in current.positions) {
    const [tx, ty] = current.positions[target];
    if (isTimelineMap) {
      const minX = (w / 2 - 36) / scale;
      const maxX = worldW - (w / 2 - 72) / scale;
      cx = minX >= maxX ? worldW / 2 : clampVal(tx, minX, maxX);
    } else {
      cx = tx;
    }
    if (!fitsVertically) {
      const minY = (h / 2 - 16) / scale;
      const maxY = worldH - (h / 2 - 16) / scale;
      cy = minY >= maxY ? defaultY : clampVal(ty, minY, maxY);
    }
  }
  const left = w / 2 - cx * scale;
  const top = h / 2 - cy * scale;
  const effectiveOffsetY = fitsVertically ? 0 : offset[1];
  const panBounds = isTimelineMap
    ? {
        minX: Math.min(0, w - 72 - left - worldW * scale),
        maxX: Math.max(0, 48 - left),
        minY: fitsVertically ? 0 : h - 16 - top - worldH * scale,
        maxY: fitsVertically ? 0 : 16 - top,
      }
    : {
        minX: w * 0.35 - left - 1250 * scale,
        maxX: w * 0.65 - left - 100 * scale,
        minY: fitsVertically ? 0 : h - 16 - top - worldH * scale,
        maxY: fitsVertically ? 0 : 16 - top,
      };
  function clampOffset(nx: number, ny: number): [number, number] {
    return [
      clampVal(nx, Math.min(panBounds.minX, panBounds.maxX), Math.max(panBounds.minX, panBounds.maxX)),
      clampVal(ny, Math.min(panBounds.minY, panBounds.maxY), Math.max(panBounds.minY, panBounds.maxY)),
    ];
  }
  const transformParams = useRef({ left, top, scale, fitsVertically });
  transformParams.current = { left, top, scale, fitsVertically };
  useLayoutEffect(() => {
    liveOffset.current = [offset[0], fitsVertically ? 0 : offset[1]];
  }, [offset, fitsVertically]);

  function applyLivePan(nx: number, ny: number, syncAfterMs?: number) {
    const clamped = clampOffset(nx, fitsVertically ? 0 : ny);
    liveOffset.current = clamped;
    if (panRaf.current === undefined) {
      panRaf.current = requestAnimationFrame(() => {
        panRaf.current = undefined;
        const el = world.current;
        if (!el) return;
        const { left: l, top: t, scale: s, fitsVertically: fv } = transformParams.current;
        const [ox, oy] = liveOffset.current;
        el.style.transform = `translate(${l + ox}px,${t + (fv ? 0 : oy)}px) scale(${s})`;
      });
    }
    if (syncAfterMs !== undefined) {
      window.clearTimeout(wheelSyncTimer.current);
      wheelSyncTimer.current = window.setTimeout(() => {
        wheelSyncTimer.current = undefined;
        setOffset(liveOffset.current);
      }, syncAfterMs);
    }
  }

  function flushLivePan() {
    window.clearTimeout(wheelSyncTimer.current);
    wheelSyncTimer.current = undefined;
    if (panRaf.current !== undefined) {
      cancelAnimationFrame(panRaf.current);
      panRaf.current = undefined;
      const el = world.current;
      if (el) {
        const [ox, oy] = liveOffset.current;
        el.style.transform = `translate(${left + ox}px,${top + (fitsVertically ? 0 : oy)}px) scale(${scale})`;
      }
    }
    setOffset(liveOffset.current);
  }

  function triggerGlide() {
    window.clearTimeout(glideTimer.current);
    setGliding(true);
    glideTimer.current = window.setTimeout(() => setGliding(false), 360);
  }
  function panToWorldX(worldX: number, animate = true) {
    if (animate) triggerGlide();
    const desiredOffsetX = 64 - left - worldX * scale;
    setOffset(([, oy]) => clampOffset(desiredOffsetX, oy));
  }
  function changeZoom(next: number) {
    const clamped = clampVal(Math.round(next * 100) / 100, 0.5, 2);
    if (clamped === zoom) return;
    setOffset(([ox, oy]) => clampOffset((ox * clamped) / zoom, (oy * clamped) / zoom));
    setZoom(clamped);
  }
  const wheelZoomRef = useRef({ zoom, phone, changeZoom });
  wheelZoomRef.current = { zoom, phone, changeZoom };
  useEffect(() => {
    if (timeline) return;
    const el = map.current;
    if (!el) return;
    function onWheelZoom(e: WheelEvent) {
      const { zoom: z, phone: isPhone, changeZoom: applyZoom } = wheelZoomRef.current;
      if (isPhone || !(e.ctrlKey || e.metaKey) || !e.deltaY) return;
      e.preventDefault();
      const factor = Math.exp(-e.deltaY * 0.0025);
      const next = Math.round(z * factor * 20) / 20;
      const fallback = e.deltaY < 0 ? z + 0.05 : z - 0.05;
      applyZoom(next === z ? fallback : next);
    }
    let pinchStartDist = 0;
    let pinchStartZoom = 1;
    function touchDistance(touches: TouchList) {
      const dx = touches[0].clientX - touches[1].clientX;
      const dy = touches[0].clientY - touches[1].clientY;
      return Math.hypot(dx, dy);
    }
    function onTouchStart(e: TouchEvent) {
      if (wheelZoomRef.current.phone || e.touches.length !== 2) {
        pinchStartDist = 0;
        return;
      }
      pinchStartDist = touchDistance(e.touches);
      pinchStartZoom = wheelZoomRef.current.zoom;
    }
    function onTouchMove(e: TouchEvent) {
      if (wheelZoomRef.current.phone || e.touches.length !== 2 || !pinchStartDist) return;
      e.preventDefault();
      const ratio = touchDistance(e.touches) / pinchStartDist;
      wheelZoomRef.current.changeZoom(pinchStartZoom * ratio);
    }
    function onTouchEnd(e: TouchEvent) {
      if (e.touches.length < 2) pinchStartDist = 0;
    }
    el.addEventListener("wheel", onWheelZoom, { passive: false });
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    el.addEventListener("touchcancel", onTouchEnd, { passive: true });
    return () => {
      el.removeEventListener("wheel", onWheelZoom);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [timeline]);
  function reset() {
    setTarget(undefined);
    setOffset([0, 0]);
    setZoom(1);
  }
  return {
    map,
    world,
    liveOffset,
    applyLivePan,
    flushLivePan,
    rows,
    w,
    h,
    phone,
    phoneScale,
    phonePositions,
    positions,
    worldW,
    worldH,
    scale,
    left,
    top,
    fitsVertically,
    effectiveOffsetY,
    panBounds,
    clampOffset,
    gliding,
    setGliding,
    triggerGlide,
    panToWorldX,
    changeZoom,
    reset,
  };
}
