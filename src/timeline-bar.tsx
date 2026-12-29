import { useMemo, useRef } from "react";
import type { Person } from "./data";
import { clampVal } from "./use-map-viewport";

interface EraBand {
  name: string;
  startX: number;
  years: string;
}

interface TimelineBarProps {
  eras: EraBand[];
  visible: Person[];
  positions: Record<number, [number, number]>;
  worldW: number;
  w: number;
  scale: number;
  left: number;
  offset: number[];
  panBounds: { minX: number; maxX: number };
  setGliding: (v: boolean) => void;
  setOffset: React.Dispatch<React.SetStateAction<number[]>>;
  clampOffset: (x: number, y: number) => number[];
  panToWorldX: (worldX: number) => void;
}

export function TimelineBar({
  eras,
  visible,
  positions,
  worldW,
  w,
  scale,
  left,
  offset,
  panBounds,
  setGliding,
  setOffset,
  clampOffset,
  panToWorldX,
}: TimelineBarProps) {
  const scrubTrack = useRef<HTMLDivElement>(null);
  const timelineSpan = Math.max(1, panBounds.maxX - panBounds.minX);
  const timelineProgress = clampVal((panBounds.maxX - offset[0]) / timelineSpan, 0, 1);
  const timelineThumbRatio = clampVal(w / (worldW * scale), 0.08, 1);

  const scrubberTicks = useMemo(() => {
    const cols = new Map<number, number>();
    for (const p of visible) {
      const x = Math.round(positions[p.id][0]);
      cols.set(x, (cols.get(x) ?? 0) + 1);
    }
    return [...cols.entries()].map(([x, count]) => ({
      pct: clampVal((x / worldW) * 100, 1, 99),
      count: Math.min(count, 3),
    }));
  }, [visible, positions, worldW]);

  const viewRefWorldX = (Math.min(w * 0.2, 160) - (left + offset[0])) / scale;
  const activeEraName =
    timelineProgress >= 0.99
      ? eras[eras.length - 1].name
      : eras.reduce(
          (active, eraBand, idx) =>
            viewRefWorldX >= (idx === 0 ? -Infinity : eraBand.startX - 48) ? eraBand.name : active,
          eras[0].name,
        );

  return (
    <div className="timeline-bar" role="region" aria-label="Timeline navigation">
      <div className="timeline-eras">
        {eras.map((band) => (
          <button
            type="button"
            key={band.name}
            className={activeEraName === band.name ? "active" : undefined}
            aria-current={activeEraName === band.name ? "true" : undefined}
            onClick={() => panToWorldX(band.startX)}
          >
            {band.name}
          </button>
        ))}
      </div>
      <div
        ref={scrubTrack}
        className="timeline-scrubber"
        role="slider"
        aria-label="Pan timeline"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(timelineProgress * 100)}
        tabIndex={0}
        onKeyDown={(e) => {
          const step = 320;
          if (e.key === "ArrowRight") {
            e.preventDefault();
            setOffset(([ox, oy]) => clampOffset(ox - step, oy));
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            setOffset(([ox, oy]) => clampOffset(ox + step, oy));
          }
        }}
        onPointerDown={(e) => {
          e.stopPropagation();
          const el = scrubTrack.current;
          if (!el) return;
          setGliding(false);
          el.setPointerCapture(e.pointerId);
          const rect = el.getBoundingClientRect();
          const ratio = clampVal((e.clientX - rect.left) / rect.width, 0, 1);
          const nextX = panBounds.maxX - ratio * timelineSpan;
          setOffset(([, oy]) => clampOffset(nextX, oy));
        }}
        onPointerMove={(e) => {
          const el = scrubTrack.current;
          if (!el?.hasPointerCapture(e.pointerId)) return;
          e.stopPropagation();
          const rect = el.getBoundingClientRect();
          const ratio = clampVal((e.clientX - rect.left) / rect.width, 0, 1);
          const nextX = panBounds.maxX - ratio * timelineSpan;
          setOffset(([, oy]) => clampOffset(nextX, oy));
        }}
      >
        <span className="timeline-ticks" aria-hidden="true">
          {eras.slice(1).map((band) => (
            <span
              key={band.name}
              className="timeline-era-mark"
              style={{
                left: `${((band.startX - 48) / worldW) * 100}%`,
              }}
            />
          ))}
          {scrubberTicks.map((tick) => (
            <span key={tick.pct} className="timeline-tick" data-density={tick.count} style={{ left: `${tick.pct}%` }} />
          ))}
        </span>
        <span
          className="timeline-thumb"
          style={{
            width: `${timelineThumbRatio * 100}%`,
            left: `${timelineProgress * (1 - timelineThumbRatio) * 100}%`,
          }}
        />
      </div>
    </div>
  );
}
