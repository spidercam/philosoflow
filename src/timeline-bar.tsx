import { useMemo, useRef } from "react";
import type { Person } from "./data";
import { ChevronLeft } from "./icons";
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
  triggerGlide: () => void;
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
  triggerGlide,
  setOffset,
  clampOffset,
  panToWorldX,
}: TimelineBarProps) {
  const grabOffset = useRef(0);
  const timelineSpan = Math.max(1, panBounds.maxX - panBounds.minX);
  const timelineProgress = clampVal((panBounds.maxX - offset[0]) / timelineSpan, 0, 1);
  const timelineThumbRatio = clampVal(w / (worldW * scale), 0.08, 1);

  function scrub(track: HTMLDivElement, clientX: number) {
    const rect = track.getBoundingClientRect();
    const travel = rect.width * (1 - timelineThumbRatio);
    if (!travel) return;
    const ratio = clampVal((clientX - rect.left - grabOffset.current) / travel, 0, 1);
    setOffset(([, oy]) => clampOffset(panBounds.maxX - ratio * timelineSpan, oy));
  }

  function stepTimeline(direction: number) {
    triggerGlide();
    setOffset(([ox, oy]) => clampOffset(ox - direction * w * 0.8, oy));
  }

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
      <button
        type="button"
        className="timeline-step"
        aria-label="Earlier thinkers"
        title="Earlier thinkers"
        disabled={timelineProgress < 0.005}
        onClick={() => stepTimeline(-1)}
      >
        <ChevronLeft />
      </button>
      <div className="timeline-eras">
        {eras.map((band) => (
          <button
            type="button"
            key={band.name}
            title={band.years}
            className={activeEraName === band.name ? "active" : undefined}
            aria-current={activeEraName === band.name ? "true" : undefined}
            onClick={() => panToWorldX(band.startX)}
          >
            {band.name}
          </button>
        ))}
      </div>
      <button
        type="button"
        className="timeline-step later"
        aria-label="Later thinkers"
        title="Later thinkers"
        disabled={timelineProgress > 0.995}
        onClick={() => stepTimeline(1)}
      >
        <ChevronLeft />
      </button>
      <div
        className="timeline-scrubber"
        role="slider"
        aria-label="Pan timeline"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(timelineProgress * 100)}
        aria-valuetext={`${activeEraName}, ${Math.round(timelineProgress * 100)}%`}
        title="Drag to explore the timeline"
        tabIndex={0}
        onKeyDown={(e) => {
          const steps: Record<string, number> = {
            ArrowRight: 320,
            ArrowLeft: -320,
            ArrowUp: 320,
            ArrowDown: -320,
            PageUp: w * 0.8,
            PageDown: -w * 0.8,
            Home: -timelineSpan,
            End: timelineSpan,
          };
          const amount = steps[e.key];
          if (!amount) return;
          e.preventDefault();
          setGliding(false);
          setOffset(([ox, oy]) => clampOffset(ox - amount, oy));
        }}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          const track = e.currentTarget;
          setGliding(false);
          track.setPointerCapture(e.pointerId);
          const rect = track.getBoundingClientRect();
          const thumbWidth = rect.width * timelineThumbRatio;
          const within = e.clientX - rect.left - timelineProgress * (rect.width - thumbWidth);
          grabOffset.current = within >= 0 && within <= thumbWidth ? within : thumbWidth / 2;
          scrub(track, e.clientX);
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) scrub(e.currentTarget, e.clientX);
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
