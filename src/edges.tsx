import { memo, useMemo } from "react";
import { byId, type Chapter } from "./data";
import { phonePath, relation } from "./map-layout";
export type EdgeHover = { link: Chapter["links"][number]; x: number; y: number };
type EdgeProps = {
  edges: Chapter["links"];
  positions: Chapter["positions"];
  routes?: Chapter["routes"];
  phone: boolean;
  isTimelineMap: boolean;
  hover?: number;
  hoveredLink?: EdgeHover["link"];
  inspect: (e: Chapter["links"][number]) => void;
  onHoverLink?: (link: EdgeHover["link"] | undefined) => void;
  onHoverMove?: (x: number, y: number) => void;
};
export const Edges = memo(function Edges({
  edges,
  positions,
  routes,
  phone,
  isTimelineMap,
  hover,
  hoveredLink,
  inspect,
  onHoverLink,
  onHoverMove,
}: EdgeProps) {
  const prepared = useMemo(
    () =>
      edges.map((link, lane) => {
        const [a, b, c, , d] = link;
        const from = byId(a);
        const to = byId(b);
        const [fx, fy] = positions[a];
        const [tx, ty] = positions[b];
        const [x, y] = c.split(" ").slice(-2).map(Number);
        const angle = Math.atan2(ty - y, tx - x);
        const isLongSpan = isTimelineMap && (phone ? Math.abs(ty - fy) > 570 : Math.hypot(tx - fx, ty - fy) > 1100);
        const path = phone
          ? (routes?.[a + "-" + b] ?? phonePath(fx, fy, tx, ty, lane))
          : "M" + fx + " " + fy + c + " " + (tx - 53 * Math.cos(angle)) + " " + (ty - 53 * Math.sin(angle));
        const label = relation(a, b, d);
        return {
          link,
          a,
          b,
          d,
          key: a + "-" + b,
          className: "edge " + from.tradition,
          label,
          title: `${from.name} · ${label} · ${to.name}`,
          path,
          isLongSpan,
          strokeDasharray: d ? "6 6" : label === "Critique" ? "9 3 2 3" : undefined,
          markerEnd: d ? undefined : "url(#" + from.tradition.replaceAll(" ", "-") + ")",
        };
      }),
    [edges, positions, routes, phone, isTimelineMap],
  );

  return (
    <>
      {" "}
      {prepared.map((item) => {
        const { link, a, b, key, className, label, title, path, isLongSpan, strokeDasharray, markerEnd } = item;
        const emphasized = hoveredLink ? hoveredLink === link : hover === a || hover === b;
        const edgeOpacity =
          hoveredLink || hover !== undefined ? (emphasized ? 1 : 0.1) : isLongSpan ? 0.18 : isTimelineMap ? 0.82 : 1;
        return (
          <g
            key={key}
            className={className}
            data-relation={label}
            onClick={() => {
              onHoverLink?.(undefined);
              inspect(link);
            }}
            onPointerEnter={(e) => {
              if (!phone && e.pointerType === "mouse") {
                onHoverLink?.(link);
                onHoverMove?.(e.clientX, e.clientY);
              }
            }}
            onPointerMove={(e) => {
              if (!phone && e.pointerType === "mouse") onHoverMove?.(e.clientX, e.clientY);
            }}
            onPointerLeave={() => {
              if (!phone) onHoverLink?.(undefined);
            }}
          >
            <title>{title}</title>
            <path
              d={path}
              opacity={edgeOpacity}
              fill="none"
              stroke="var(--line)"
              strokeWidth={emphasized && isTimelineMap ? 2.6 : 1.65}
              strokeDasharray={strokeDasharray}
              markerEnd={markerEnd}
            />
            <path d={path} fill="none" stroke="transparent" strokeWidth={phone ? 18 : 12} pointerEvents="stroke" />
          </g>
        );
      })}
    </>
  );
});
