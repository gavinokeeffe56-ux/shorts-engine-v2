import React, {useMemo} from "react";
import {geoMercator, geoPath} from "d3-geo";
import {feature} from "topojson-client";
import type {Topology, GeometryCollection} from "topojson-specification";
import land50 from "world-atlas/land-50m.json";
import {INK, fonts, palette} from "../style/theme";

type LonLat = [number, number];

export type MapLabel = {text: string; at: LonLat; size?: number; italic?: boolean};
export type MapPin = {at: LonLat; label?: string; appearAt?: number};
export type MapArrow = {from: LonLat; to: LonLat; progress: number; bend?: number};
export type MapIcon = {at: LonLat; kind: "storm" | "army" | "wreck"; t: number};

// Genius History-style parchment map: real coastlines (Natural Earth 1:50m),
// ink outlines, an animated red dotted route with a moving fleet marker, and pins.
export const ParchmentMap: React.FC<{
  width: number;
  height: number;
  bounds: [LonLat, LonLat]; // [west-south, east-north]
  route?: LonLat[];
  progress?: number; // 0..1 of the route drawn
  labels?: MapLabel[];
  pins?: MapPin[];
  pinProgress?: number;
  arrows?: MapArrow[];
  icons?: MapIcon[];
  frame?: number;
}> = ({width, height, bounds, route = [], progress = 0, labels = [], pins = [], pinProgress = 1, arrows = [], icons = [], frame = 0}) => {
  const {pathD, project} = useMemo(() => {
    const topo = land50 as unknown as Topology;
    const landGeo = feature(topo, topo.objects.land as GeometryCollection);
    const [[w, s], [e, n]] = bounds;
    // corners as a MultiPoint: a Polygon would be read with spherical winding and cover the globe
    const frame = {
      type: "MultiPoint" as const,
      coordinates: [
        [w, s],
        [e, s],
        [e, n],
        [w, n],
      ],
    };
    const proj = geoMercator().fitExtent(
      [
        [0, 0],
        [width, height],
      ],
      frame,
    );
    return {pathD: geoPath(proj)(landGeo) ?? "", project: (p: LonLat) => proj(p) as [number, number]};
  }, [bounds, width, height]);

  // route polyline, revealed by cumulative length
  const pts = route.map(project);
  const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const total = segs.reduce((a, b) => a + b, 0);
  let remain = total * Math.min(1, Math.max(0, progress));
  const shown: [number, number][] = pts.length ? [pts[0]] : [];
  let head = pts[0] ?? [0, 0];
  for (let i = 0; i < segs.length && remain > 0; i++) {
    const f = Math.min(1, remain / segs[i]);
    head = [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f];
    shown.push(head);
    remain -= segs[i];
  }
  const routeD = shown.map((p, i) => `${i ? "L" : "M"} ${p[0]} ${p[1]}`).join(" ");

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <defs>
        <radialGradient id="burn" cx="50%" cy="50%" r="75%">
          <stop offset="0.55" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#3B2410" stopOpacity="0.75" />
        </radialGradient>
        <pattern id="hatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <line x1="0" y1="0" x2="0" y2="14" stroke={palette.inkBrown} strokeWidth="1.6" opacity="0.18" />
        </pattern>
      </defs>
      {/* sea */}
      <rect width={width} height={height} fill="#E3CFA0" />
      <rect width={width} height={height} fill="url(#hatch)" />
      {/* coast echo lines, the classic engraved-map ripple */}
      {[18, 10].map((w, i) => (
        <path key={w} d={pathD} fill="none" stroke={palette.inkBrown} strokeWidth={w} opacity={0.06 + i * 0.05} strokeLinejoin="round" />
      ))}
      <path d={pathD} fill="#D8BE88" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {/* labels */}
      {labels.map((l) => {
        const [x, y] = project(l.at);
        return (
          <text
            key={l.text}
            x={x}
            y={y}
            textAnchor="middle"
            fontFamily={fonts.label}
            fontWeight={900}
            fontSize={l.size ?? 54}
            fill={palette.inkBrown}
            letterSpacing={6}
            fontStyle={l.italic ? "italic" : "normal"}
            opacity={0.85}
          >
            {l.text}
          </text>
        );
      })}
      {/* route */}
      {routeD && (
        <>
          <path d={routeD} fill="none" stroke="#5A0E08" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" opacity={0.25} />
          <path d={routeD} fill="none" stroke={palette.crimson} strokeWidth={10} strokeDasharray="2 22" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {/* pins */}
      {pins.map((p, i) => {
        const [x, y] = project(p.at);
        const vis = pinProgress >= (p.appearAt ?? 0) ? 1 : 0;
        return (
          <g key={i} opacity={vis} transform={`translate(${x} ${y})`}>
            <circle r={22} fill={palette.crimson} stroke={INK} strokeWidth={5} />
            <circle r={8} fill={palette.white} />
            {p.label && (
              <text x={34} y={14} fontFamily={fonts.label} fontWeight={900} fontSize={44} fill={INK}>
                {p.label}
              </text>
            )}
          </g>
        );
      })}
      {/* fleet marker: a block of red unit squares at the head of the route */}
      {progress > 0 && progress < 1.01 && (
        <g transform={`translate(${head[0]} ${head[1]})`}>
          {[[-20, -14], [4, -14], [-8, 8], [16, 8], [-32, 8]].map(([dx, dy], i) => (
            <rect key={i} x={dx} y={dy} width={20} height={16} rx={3} fill={palette.crimson} stroke={INK} strokeWidth={4} />
          ))}
        </g>
      )}
      {/* arrows (invasion, movement) drawn on progressively */}
      {arrows.map((a, i) => {
        const [x1, y1] = project(a.from);
        const [x2, y2] = project(a.to);
        const mx = (x1 + x2) / 2 - (y2 - y1) * (a.bend ?? 0.25);
        const my = (y1 + y2) / 2 + (x2 - x1) * (a.bend ?? 0.25);
        const len = Math.hypot(x2 - x1, y2 - y1) * 1.15;
        const p = Math.max(0, Math.min(1, a.progress));
        if (p <= 0) return null;
        const ang = (Math.atan2(y2 - my, x2 - mx) * 180) / Math.PI;
        return (
          <g key={i}>
            <path d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" strokeDasharray={`${len * p} ${len}`} opacity={0.9} />
            <path d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`} fill="none" stroke={palette.crimson} strokeWidth={18} strokeLinecap="round" strokeDasharray={`${len * p} ${len}`} />
            {p > 0.97 && (
              <path d="M 0 0 L -52 -34 L -40 0 L -52 34 Z" transform={`translate(${x2} ${y2}) rotate(${ang})`} fill={palette.crimson} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            )}
          </g>
        );
      })}
      {/* icons */}
      {icons.map((ic, i) => {
        const [x, y] = project(ic.at);
        const k = Math.max(0, Math.min(1, ic.t));
        if (k <= 0) return null;
        const pop = k < 1 ? 0.6 + 0.5 * Math.sin(k * Math.PI * 0.75) : 1;
        if (ic.kind === "storm") {
          const bolt = Math.sin(frame / 3 + i) > 0.6;
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${pop})`} opacity={k}>
              <ellipse cx={0} cy={-10} rx={62} ry={30} fill="#5C6670" stroke={INK} strokeWidth={5} />
              <ellipse cx={-30} cy={-26} rx={36} ry={26} fill="#6E7882" stroke={INK} strokeWidth={5} />
              <ellipse cx={22} cy={-32} rx={40} ry={30} fill="#6E7882" stroke={INK} strokeWidth={5} />
              <path d="M 4 10 L -12 42 L 4 42 L -10 76" stroke={bolt ? "#FFE66A" : "#E0B040"} strokeWidth={8} fill="none" strokeLinejoin="round" />
            </g>
          );
        }
        if (ic.kind === "wreck") {
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${pop})`} opacity={k}>
              <path d="M -26 -26 L 26 26 M 26 -26 L -26 26" stroke={palette.crimson} strokeWidth={12} strokeLinecap="round" />
              <path d="M -26 -26 L 26 26 M 26 -26 L -26 26" stroke={INK} strokeWidth={4} strokeLinecap="round" opacity={0.5} />
            </g>
          );
        }
        // army: a block of soldiers (red squares)
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${pop})`} opacity={k}>
            {[0, 1, 2].map((r) =>
              [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={-56 + c * 28} y={-40 + r * 26} width={22} height={20} rx={3} fill="#7A1F1A" stroke={INK} strokeWidth={4} />),
            )}
          </g>
        );
      })}
      {/* compass rose */}
      <g transform={`translate(${width - 140} ${height - 220})`} opacity={0.8}>
        <circle r={70} fill="none" stroke={palette.inkBrown} strokeWidth={4} />
        <path d="M 0 -90 L 16 0 L 0 90 L -16 0 Z" fill={palette.inkBrown} />
        <path d="M -90 0 L 0 16 L 90 0 L 0 -16 Z" fill={palette.inkBrown} opacity={0.6} />
        <text y={-104} textAnchor="middle" fontFamily={fonts.label} fontWeight={900} fontSize={40} fill={palette.inkBrown}>
          N
        </text>
      </g>
      <rect width={width} height={height} fill="url(#burn)" />
    </svg>
  );
};
