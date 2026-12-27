import {memo} from "react";
import {byId,type Chapter} from "./data";
import {relation,phonePath} from "./map-layout";
export type EdgeHover={link:Chapter["links"][number];x:number;y:number};
type EdgeProps={edges:Chapter["links"]; positions:Chapter["positions"];routes?:Chapter["routes"];phone:boolean;isTimelineMap:boolean;hover?:number;inspect:(e:Chapter["links"][number])=>void;onHoverEdge?:(info:EdgeHover|undefined)=>void};
export const Edges=memo(function Edges({edges,positions,routes,phone,isTimelineMap,hover,inspect,onHoverEdge}:EdgeProps){
 return <>                    {edges.map((link,lane) => { const [a,b,c,,d]=link;
                      const from = byId(a);
                      const [fx, fy] = positions[a],
                        [tx, ty] = positions[b];
                      const [x, y] = c.split(" ").slice(-2).map(Number);
                      const angle = Math.atan2(ty - y, tx - x);
                      const isLongSpan =
                        !phone &&
                        isTimelineMap &&
                        Math.hypot(tx - fx, ty - fy) > 1100;
                      const edgeOpacity =
                        hover !== undefined
                          ? [a, b].includes(hover)
                            ? 1
                            : 0.1
                          : isLongSpan
                            ? 0.24
                            : isTimelineMap
                              ? 0.82
                              : 1;
                      const path=phone
                              ? (routes?.[a+"-"+b] ??
                                phonePath(fx, fy, tx, ty,lane))
                              : "M" +
                                fx +
                                " " +
                                fy +
                                c +
                                " " +
                                (tx - 53 * Math.cos(angle)) +
                                " " +
                                (ty - 53 * Math.sin(angle))
                          ;
                      const label=relation(a,b,d);
                      return <g key={a+"-"+b} className={"edge "+from.tradition} data-relation={label} onClick={()=>{onHoverEdge?.(undefined);inspect(link)}} onPointerEnter={e=>{if(!phone&&e.pointerType==="mouse")onHoverEdge?.({link,x:e.clientX,y:e.clientY})}} onPointerMove={e=>{if(!phone&&e.pointerType==="mouse")onHoverEdge?.({link,x:e.clientX,y:e.clientY})}} onPointerLeave={()=>{if(!phone)onHoverEdge?.(undefined)}}>
                        <title>{from.name} · {label} · {byId(b).name}</title>
                        <path d={path} opacity={edgeOpacity} fill="none" stroke="var(--line)" strokeWidth="1.65" strokeDasharray={d?"6 6":label==="Critique"?"9 3 2 3":undefined} markerEnd={d?undefined:"url(#"+from.tradition.replaceAll(" ","-")+")"}/>
                        <path d={path} fill="none" stroke="transparent" strokeWidth={phone?18:12} pointerEvents="stroke"/>
                      </g>
                    })}
</>})
