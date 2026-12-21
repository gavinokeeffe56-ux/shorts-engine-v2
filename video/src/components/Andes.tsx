import React, {useMemo} from "react";
import {random} from "remotion";
import {geoMercator, geoPath} from "d3-geo";
import {feature} from "topojson-client";
import type {Topology, GeometryCollection} from "topojson-specification";
import land50 from "world-atlas/land-50m.json";
import {INK, fonts, palette} from "../style/theme";
import {Character, type Outfit, type Pose} from "./Character";

// Inca Andes kit: high-altitude skies, snow peaks, terraces, fitted-stone walls, relay huts, the stone
// road, a grass suspension bridge, llamas, condors, fish, khipus and a painted relief map of southern Peru.

export const AND = {
  sky0: "#1F63B8",
  sky1: "#A9DCF2",
  snow: "#FFFDF7",
  peak: "#6C7FA6",
  peakShade: "#4E5F86",
  hillFar: "#7E9A78",
  hill: "#8FA652",
  hillNear: "#6F8A3C",
  terrace: "#A9BE5C",
  terraceDark: "#7C9440",
  ichu: "#D9B650",
  stone: "#A79F92",
  stoneLight: "#C4BCAE",
  stoneDark: "#7D766A",
  road: "#CDB48A",
  roadEdge: "#9C8C76",
  thatch: "#D2A648",
  thatchDark: "#A67C2C",
  sea: "#1E8FA8",
  seaDeep: "#146B84",
  sand: "#F0CE8C",
};

export const SKIN_A = "#B87A50";
export const SKIN_B = "#A2673F";
export const SKIN_C = "#C98A5E";
export const EMPEROR: Outfit = {coat: "#C2342B", coatTrim: "#7A1712", hat: "mascapaicha", hatColor: "#D69E2E", hair: "#17110D", skin: SKIN_A, tunic: true, earDiscs: true, feet: "#D69E2E"};
export const CHASKI: Outfit = {coat: "#F3E6C8", coatTrim: "#B83A2E", hat: "chaskiFeathers", hatColor: "#B83A2E", hair: "#17110D", skin: SKIN_A, tunic: true, feet: "#8A5A34"};
export const CHASKI2: Outfit = {coat: "#2F8A8A", coatTrim: "#7A2A1E", hat: "chaskiFeathers", hatColor: "#D69E2E", hair: "#17110D", skin: SKIN_B, tunic: true, feet: "#8A5A34"};
export const CHASKI3: Outfit = {coat: "#E08A2E", coatTrim: "#5A2A6A", hat: "chaskiFeathers", hatColor: "#2F6A9A", hair: "#17110D", skin: SKIN_C, tunic: true, feet: "#8A5A34"};
export const CHASKI4: Outfit = {coat: "#8A3A6A", coatTrim: "#2F6A5A", hat: "chaskiFeathers", hatColor: "#E8D6AE", hair: "#17110D", skin: SKIN_A, tunic: true, feet: "#8A5A34"};
export const TEAM = [CHASKI, CHASKI2, CHASKI3, CHASKI4];
export const FISHER: Outfit = {coat: "#D9C094", coatTrim: "#2F6A9A", hat: "chullo", hatColor: "#2F6A9A", skin: SKIN_B, tunic: true, feet: "#8A5A34"};
export const SERVANT: Outfit = {coat: "#E8D6AE", coatTrim: "#2F6A5A", hair: "#17110D", skin: SKIN_C, tunic: true, feet: "#8A5A34"};

// Flat-out run: long strides, forward lean, arms free for a load when `carry` is set.
export const runPose = (frame: number, offset = 0, speed = 1, carry = false): Pose => {
  const ph = ((frame + offset) / 3.6) * speed;
  const sw = Math.sin(ph);
  return {
    legFrontUpper: sw * 48 + 8,
    legFrontLower: -Math.max(0, -sw) * 70 - 8,
    legBackUpper: -sw * 48 + 8,
    legBackLower: -Math.max(0, sw) * 70 - 8,
    armFrontUpper: carry ? 62 + sw * 5 : -sw * 50,
    armFrontLower: carry ? 34 : 70,
    armBackUpper: carry ? 50 : sw * 50,
    armBackLower: carry ? 40 : 70,
    bob: -Math.abs(Math.cos(ph)) * 18,
    bodyLean: 14,
    headTilt: -6,
  };
};

// ---------- sky and mountains ----------
export const HighSky: React.FC<{width: number; height: number; id: string; frame: number; mood?: "day" | "dawn" | "gold" | "night"; sunX?: number; sunY?: number; clouds?: boolean}> = ({
  width,
  height,
  id,
  frame,
  mood = "day",
  sunX = 820,
  sunY = 330,
  clouds = true,
}) => {
  const C = {
    day: [AND.sky0, "#5FB0E0", AND.sky1],
    dawn: ["#4A5AA8", "#E88A8A", "#FFD9A0"],
    gold: ["#5A3A7A", "#E8764A", "#FFD27A"],
    night: ["#0B1230", "#1C2A58", "#3A4A7E"],
  }[mood];
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-hs`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C[0]} />
          <stop offset="0.38" stopColor={C[1]} />
          <stop offset="0.7" stopColor={C[2]} />
        </linearGradient>
      </defs>
      <rect x={-200} y={-200} width={width + 400} height={height + 400} fill={`url(#${id}-hs)`} />
      {mood === "night" ? (
        <g>
          {new Array(110).fill(0).map((_, i) => (
            <circle key={i} cx={random(`${id}s${i}`) * width} cy={random(`${id}t${i}`) * height * 0.55} r={1.5 + random(`${id}r${i}`) * 3} fill="#FFF8E0" opacity={0.35 + 0.6 * Math.abs(Math.sin(frame / 11 + i))} />
          ))}
          <circle cx={sunX} cy={sunY} r={74} fill="#FFF4D2" stroke={INK} strokeWidth={5} />
          <circle cx={sunX - 20} cy={sunY - 14} r={13} fill="#E4D6AA" />
          <circle cx={sunX + 22} cy={sunY + 20} r={18} fill="#E4D6AA" />
        </g>
      ) : (
        <g>
          {new Array(12).fill(0).map((_, i) => (
            <path key={i} d={`M ${sunX} ${sunY} L ${sunX + Math.cos((i / 12) * 6.283 + frame / 160) * 900} ${sunY + Math.sin((i / 12) * 6.283 + frame / 160) * 900} L ${sunX + Math.cos((i / 12) * 6.283 + 0.2 + frame / 160) * 900} ${sunY + Math.sin((i / 12) * 6.283 + 0.2 + frame / 160) * 900} Z`} fill="#FFF6D0" opacity={0.09} />
          ))}
          <circle cx={sunX} cy={sunY} r={mood === "gold" ? 120 : 84} fill={mood === "gold" ? "#FFE08A" : "#FFF3B8"} stroke={INK} strokeWidth={5} />
        </g>
      )}
      {clouds &&
        [0, 1, 2, 3].map((i) => {
          const x = ((i * 390 + frame * (0.8 + i * 0.3)) % (width + 700)) - 350;
          const y = 220 + i * 130;
          const c = mood === "night" ? "#2E3C6E" : mood === "day" ? "#FFFFFF" : "#FFD3B8";
          return (
            <g key={i} opacity={mood === "night" ? 0.6 : 0.88}>
              <ellipse cx={x} cy={y} rx={180} ry={32} fill={c} />
              <ellipse cx={x + 60} cy={y - 28} rx={96} ry={40} fill={c} />
              <ellipse cx={x - 70} cy={y - 16} rx={76} ry={30} fill={c} />
            </g>
          );
        })}
    </g>
  );
};

// Jagged range with lit left faces and snow caps.
export const Peaks: React.FC<{y: number; width: number; h: number; color?: string; shade?: string; seed?: string; n?: number; snow?: number; shift?: number; base?: number}> = ({
  y,
  width,
  h,
  color = AND.peak,
  shade = AND.peakShade,
  seed = "pk",
  n = 5,
  snow = 0.4,
  shift = 0,
  base = 700,
}) => (
  <g>
    {new Array(n + 2).fill(0).map((_, i) => {
      const step = width / n;
      const cx = (i - 0.5) * step + (random(`${seed}x${i}`) - 0.5) * step * 0.5 + shift;
      const hh = h * (0.62 + random(`${seed}h${i}`) * 0.5);
      const w = step * (0.95 + random(`${seed}w${i}`) * 0.5);
      const top = y - hh;
      const k = snow;
      return (
        <g key={i} strokeLinejoin="round">
          <path d={`M ${cx - w} ${y + base} L ${cx - w} ${y} L ${cx - w * 0.45} ${y - hh * 0.42} L ${cx - w * 0.3} ${y - hh * 0.5} L ${cx} ${top} L ${cx + w * 0.24} ${y - hh * 0.66} L ${cx + w * 0.4} ${y - hh * 0.5} L ${cx + w} ${y} L ${cx + w} ${y + base} Z`} fill={color} />
          <path d={`M ${cx - w} ${y} L ${cx - w * 0.45} ${y - hh * 0.42} L ${cx - w * 0.3} ${y - hh * 0.5} L ${cx} ${top} L ${cx + w * 0.24} ${y - hh * 0.66} L ${cx + w * 0.4} ${y - hh * 0.5} L ${cx + w} ${y}`} fill="none" stroke={INK} strokeWidth={6} />
          <path d={`M ${cx} ${top} L ${cx + w * 0.24} ${y - hh * 0.66} L ${cx + w * 0.4} ${y - hh * 0.5} L ${cx + w * 0.92} ${y} L ${cx + w * 0.1} ${y} L ${cx + w * 0.16} ${y - hh * 0.34} L ${cx - w * 0.04} ${y - hh * 0.56} Z`} fill={shade} opacity={0.75} />
          {k > 0 && (
            <path
              d={`M ${cx} ${top} L ${cx + w * 0.24} ${y - hh * 0.66} L ${cx + w * 0.2} ${y - hh * (1 - k * 1.05)} L ${cx + w * 0.1} ${y - hh * (1 - k * 0.78)} L ${cx + w * 0.02} ${y - hh * (1 - k * 1.15)} L ${cx - w * 0.09} ${y - hh * (1 - k * 0.8)} L ${cx - w * 0.2} ${y - hh * (1 - k * 1.05)} Z`}
              fill={AND.snow}
              stroke={INK}
              strokeWidth={5}
            />
          )}
        </g>
      );
    })}
  </g>
);

// Smooth slope band.
export const Slope: React.FC<{d: string; color: string; stroke?: number}> = ({d, color, stroke = 6}) => <path d={d} fill={color} stroke={INK} strokeWidth={stroke} strokeLinejoin="round" />;

// Farming terraces: stacked curved steps with stone risers.
export const Terraces: React.FC<{x: number; y: number; w: number; n?: number; step?: number; seed?: string}> = ({x, y, w, n = 6, step = 62, seed = "te"}) => (
  <g>
    {new Array(n).fill(0).map((_, i) => {
      const ww = w * (0.45 + (i / n) * 0.6);
      const yy = y - (n - 1 - i) * step;
      return (
        <g key={i}>
          <path d={`M ${x - ww / 2} ${yy} Q ${x} ${yy - 40} ${x + ww / 2} ${yy} L ${x + ww / 2} ${yy + step + 30} L ${x - ww / 2} ${yy + step + 30} Z`} fill={i % 2 ? AND.terrace : "#BFD070"} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d={`M ${x - ww / 2} ${yy + step - 22} Q ${x} ${yy + step - 60} ${x + ww / 2} ${yy + step - 22} L ${x + ww / 2} ${yy + step + 6} Q ${x} ${yy + step - 34} ${x - ww / 2} ${yy + step + 6} Z`} fill={AND.stone} stroke={INK} strokeWidth={4} />
          {new Array(9).fill(0).map((__, k) => (
            <path key={k} d={`M ${x - ww / 2 + ((k + 0.5) / 9) * ww} ${yy - 4 - Math.sin(((k + 0.5) / 9) * Math.PI) * 18} l ${random(`${seed}${i}${k}`) * 10 - 5} -22`} stroke={AND.terraceDark} strokeWidth={7} strokeLinecap="round" />
          ))}
        </g>
      );
    })}
  </g>
);

// Fitted polygonal Inca masonry filling a rectangle.
export const IncaWall: React.FC<{x: number; y: number; w: number; h: number; size?: number; seed?: string; color?: string}> = ({x, y, w, h, size = 110, seed = "iw", color}) => {
  const rows = Math.ceil(h / size);
  const cols = Math.ceil(w / (size * 1.25)) + 1;
  const id = `clip-${seed}`;
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <rect x={x} y={y} width={w} height={h} />
        </clipPath>
      </defs>
      <rect x={x} y={y} width={w} height={h} fill={AND.stoneDark} />
      <g clipPath={`url(#${id})`}>
        {new Array(rows).fill(0).map((_, r) =>
          new Array(cols + 1).fill(0).map((__, c) => {
            const cw = size * 1.25;
            const bx = x + (c - (r % 2 ? 0.55 : 0.1)) * cw;
            const by = y + r * size;
            const j = (k: string) => (random(`${seed}${r}${c}${k}`) - 0.5) * size * 0.14;
            const t = random(`${seed}${r}${c}t`);
            const fill = color ?? (t < 0.33 ? AND.stoneLight : t < 0.7 ? AND.stone : "#B3AA9C");
            return (
              <g key={`${r}-${c}`}>
                <path d={`M ${bx + 8 + j("a")} ${by + 5} L ${bx + cw * 0.5} ${by + 2 + j("b")} L ${bx + cw - 5} ${by + 6 + j("c")} L ${bx + cw - 3 + j("d")} ${by + size - 6} L ${bx + cw * 0.45} ${by + size - 3 + j("e")} L ${bx + 5} ${by + size - 7} Z`} fill={fill} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
                <path d={`M ${bx + 20} ${by + 18} L ${bx + cw * 0.5} ${by + 15}`} stroke="#FFFFFF" strokeWidth={5} opacity={0.35} strokeLinecap="round" />
              </g>
            );
          }),
        )}
      </g>
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={INK} strokeWidth={7} />
    </g>
  );
};

// Trapezoid Inca niche / doorway.
export const Trapezoid: React.FC<{x: number; y: number; w: number; h: number; fill?: string}> = ({x, y, w, h, fill = "#2A221C"}) => (
  <g>
    <path d={`M ${x - w * 0.4 - 16} ${y - h - 26} L ${x + w * 0.4 + 16} ${y - h - 26} L ${x + w / 2 + 18} ${y} L ${x - w / 2 - 18} ${y} Z`} fill={AND.stoneLight} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d={`M ${x - w * 0.4} ${y - h} L ${x + w * 0.4} ${y - h} L ${x + w / 2} ${y} L ${x - w / 2} ${y} Z`} fill={fill} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  </g>
);

// Chaskiwasi: small stone relay hut with a thatched roof. Origin: ground centre.
export const Hut: React.FC<{x: number; y: number; s?: number; lit?: number; seed?: string}> = ({x, y, s = 1, lit = 0, seed = "hut"}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={210} ry={20} fill="#000" opacity={0.22} />
    <IncaWall x={-150} y={-190} w={300} h={194} size={62} seed={seed} />
    <Trapezoid x={0} y={2} w={104} h={138} fill={lit > 0 ? "#7A3A12" : "#2A221C"} />
    {lit > 0 && <path d="M -40 -134 L 40 -134 L 50 0 L -50 0 Z" fill="#FFB347" opacity={lit * 0.75} />}
    <path d="M -206 -168 L -92 -346 Q 0 -372 92 -346 L 206 -168 Q 100 -140 0 -150 Q -100 -140 -206 -168 Z" fill={AND.thatch} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    {new Array(13).fill(0).map((_, i) => (
      <path key={i} d={`M ${-84 + i * 14} -340 L ${-186 + i * 31} ${-166 + (i % 2) * 8}`} stroke={AND.thatchDark} strokeWidth={5} strokeLinecap="round" />
    ))}
    <path d="M -96 -346 Q 0 -374 96 -346" stroke={AND.thatchDark} strokeWidth={18} fill="none" strokeLinecap="round" />
  </g>
);

// Perspective stone road running away from the camera.
export const PathAway: React.FC<{x0: number; y0: number; w0: number; x1: number; y1: number; w1: number; bend?: number; n?: number; shift?: number}> = ({x0, y0, w0, x1, y1, w1, bend = 0, n = 13, shift = 0}) => {
  const at = (t: number) => {
    const e = t * t;
    return {x: x1 + (x0 - x1) * e + Math.sin(t * Math.PI) * bend, y: y1 + (y0 - y1) * e, w: w1 + (w0 - w1) * e};
  };
  const L: string[] = [];
  const R: string[] = [];
  for (let i = 0; i <= 24; i++) {
    const p = at(i / 24);
    L.push(`${p.x - p.w / 2} ${p.y}`);
    R.unshift(`${p.x + p.w / 2} ${p.y}`);
  }
  return (
    <g>
      <path d={`M ${[...L, ...R].join(" L ")} Z`} fill={AND.road} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      {new Array(n).fill(0).map((_, i) => {
        const p = at(((i + (shift % 1)) / n) % 1);
        return <path key={i} d={`M ${p.x - p.w * 0.46} ${p.y} Q ${p.x} ${p.y + p.w * 0.05} ${p.x + p.w * 0.46} ${p.y}`} stroke={AND.roadEdge} strokeWidth={Math.max(2, p.w * 0.018)} fill="none" />;
      })}
    </g>
  );
};

// Side-on stone road strip with a low wall; scroll moves it left.
export const RoadStrip: React.FC<{y: number; width: number; h?: number; scroll?: number}> = ({y, width, h = 130, scroll = 0}) => (
  <g>
    <rect x={-60} y={y} width={width + 120} height={h} fill={AND.road} stroke={INK} strokeWidth={6} />
    {new Array(14).fill(0).map((_, i) => {
      const x = ((((i * 110 - scroll) % (width + 220)) + (width + 220)) % (width + 220)) - 110;
      return (
        <g key={i}>
          <path d={`M ${x} ${y + 6} L ${x - 16} ${y + h / 2} L ${x + 60} ${y + h / 2} L ${x + 48} ${y + h - 6}`} stroke={AND.roadEdge} strokeWidth={5} fill="none" />
        </g>
      );
    })}
    <path d={`M -60 ${y + h / 2} L ${width + 60} ${y + h / 2}`} stroke={AND.roadEdge} strokeWidth={5} />
    {new Array(12).fill(0).map((_, i) => {
      const x = ((((i * 130 - scroll) % (width + 260)) + (width + 260)) % (width + 260)) - 130;
      return <path key={`w${i}`} d={`M ${x} ${y + 4} L ${x + 8} ${y - 36} L ${x + 60} ${y - 44} L ${x + 118} ${y - 34} L ${x + 126} ${y + 4} Z`} fill={i % 2 ? AND.stone : AND.stoneLight} stroke={INK} strokeWidth={5} strokeLinejoin="round" />;
    })}
  </g>
);

// Tufts of golden ichu grass.
export const Ichu: React.FC<{y: number; width: number; frame: number; n?: number; seed?: string; s?: number; spread?: number; scroll?: number}> = ({y, width, frame, n = 16, seed = "ic", s = 1, spread = 90, scroll = 0}) => (
  <g>
    {new Array(n).fill(0).map((_, i) => {
      const span = width + 160;
      const x = ((((random(`${seed}${i}`) * span - scroll) % span) + span) % span) - 80;
      const yy = y + random(`${seed}y${i}`) * spread;
      const sw = Math.sin(frame / 8 + i) * 10;
      return (
        <g key={i} transform={`translate(${x} ${yy}) scale(${s * (0.8 + random(`${seed}z${i}`) * 0.6)})`}>
          {[-34, -20, -7, 7, 20, 34].map((a) => (
            <path key={a} d={`M ${a * 0.3} 0 Q ${a * 0.7} -34 ${a + sw} ${-64 + Math.abs(a) * 0.6}`} stroke={Math.abs(a) < 10 ? "#F0D070" : AND.ichu} strokeWidth={7} strokeLinecap="round" fill="none" />
          ))}
        </g>
      );
    })}
  </g>
);

// ---------- animals and food ----------
export const Llama: React.FC<{x: number; y: number; s?: number; frame: number; facing?: 1 | -1; color?: string; walk?: number; pack?: boolean}> = ({x, y, s = 1, frame, facing = 1, color = "#F3E9D6", walk = 0, pack = false}) => {
  const sw = Math.sin((frame / 7) * (walk || 0)) * 16 * Math.min(1, walk);
  const chew = Math.sin(frame / 5) * 3;
  const o = {stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const};
  return (
    <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`}>
      <ellipse cx={0} cy={4} rx={120} ry={14} fill="#000" opacity={0.25} />
      {[-66, -40, 44, 70].map((lx, i) => (
        <path key={lx} d={`M ${lx} -100 L ${lx + (i % 2 ? sw : -sw)} 0`} stroke={INK} strokeWidth={24} strokeLinecap="round" />
      ))}
      {[-66, -40, 44, 70].map((lx, i) => (
        <path key={`f${lx}`} d={`M ${lx} -100 L ${lx + (i % 2 ? sw : -sw)} -4`} stroke={color} strokeWidth={13} strokeLinecap="round" />
      ))}
      <path d="M -112 -140 Q -120 -210 -40 -206 Q 30 -204 66 -212 L 78 -330 Q 80 -366 116 -364 Q 156 -358 160 -334 Q 160 -314 126 -314 L 116 -300 L 112 -150 Q 96 -84 0 -88 Q -100 -84 -112 -140 Z" fill={color} {...o} />
      <path d="M -112 -186 Q -146 -196 -140 -160 Q -130 -150 -112 -160" fill={color} {...o} />
      <path d="M 90 -360 Q 80 -404 98 -412 Q 112 -394 106 -362 Z" fill={color} {...o} strokeWidth={6} />
      <circle cx={118} cy={-344} r={6} fill={INK} />
      <path d={`M 138 ${-326 + chew * 0.4} L 158 ${-326 + chew}`} stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <path d="M 78 -296 Q 98 -284 116 -296" stroke={palette.crimson} strokeWidth={12} fill="none" />
      {pack && <path d="M -72 -214 Q -20 -250 34 -214 L 40 -140 L -76 -140 Z" fill="#B83A2E" {...o} />}
      {pack && <path d="M -72 -190 L 38 -190 M -74 -164 L 40 -164" stroke={palette.gold} strokeWidth={7} />}
    </g>
  );
};

// Riding horse in profile, facing +x (used as a "they didn't have this" ghost).
export const Horse: React.FC<{x: number; y: number; s?: number; frame: number; color?: string}> = ({x, y, s = 1, frame, color = "#A8683C"}) => {
  const o = {stroke: INK, strokeWidth: 8, strokeLinejoin: "round" as const, strokeLinecap: "round" as const};
  const tail = Math.sin(frame / 8) * 14;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M -146 -188 Q -214 -170 ${-198 + tail} -52 Q ${-170 + tail} -90 -140 -150 Z`} fill="#3A2216" {...o} />
      {[-112, -78, 74, 108].map((lx, i) => (
        <g key={lx}>
          <path d={`M ${lx} -120 L ${lx + (i % 2 ? 6 : -6)} -58 L ${lx} 0`} stroke={INK} strokeWidth={40} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M ${lx} -120 L ${lx + (i % 2 ? 6 : -6)} -58 L ${lx} -4`} stroke={color} strokeWidth={25} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M ${lx - 18} 10 L ${lx + 20} 10 L ${lx + 13} -14 L ${lx - 13} -14 Z`} fill="#2A1A12" {...o} strokeWidth={5} />
        </g>
      ))}
      <path d="M -150 -150 Q -156 -224 -80 -222 Q -10 -204 50 -224 Q 84 -290 128 -356 L 142 -392 L 160 -360 Q 176 -350 184 -330 L 236 -262 Q 246 -238 224 -226 Q 200 -218 184 -240 L 156 -268 Q 150 -190 126 -138 Q 96 -88 0 -96 Q -130 -84 -150 -150 Z" fill={color} {...o} />
      <path d="M 40 -220 Q 70 -300 120 -362 L 146 -372 Q 118 -330 100 -290 Q 84 -250 72 -216 Z" fill="#3A2216" {...o} strokeWidth={6} />
      <path d="M 150 -366 Q 170 -352 166 -326 Q 154 -340 146 -344 Z" fill="#3A2216" />
      <circle cx={176} cy={-306} r={8} fill={INK} />
      <circle cx={224} cy={-246} r={5} fill={INK} />
    </g>
  );
};

export const Condor: React.FC<{x: number; y: number; s?: number; frame: number}> = ({x, y, s = 1, frame}) => {
  const fl = Math.sin(frame / 14) * 10;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <path d={`M 0 0 Q -60 ${-34 + fl} -150 ${-20 + fl * 2} L -170 ${-4 + fl * 2} L -146 ${0 + fl * 2} L -158 ${14 + fl * 2} L -120 ${10 + fl} Q -60 14 0 20 Q 60 14 120 ${10 + fl} L 158 ${14 + fl * 2} L 146 ${fl * 2} L 170 ${-4 + fl * 2} L 150 ${-20 + fl * 2} Q 60 ${-34 + fl} 0 0 Z`} fill="#26221F" stroke={INK} strokeWidth={5} />
      <path d={`M -40 ${-10 + fl * 0.5} Q -90 ${-18 + fl} -130 ${-6 + fl * 1.6}`} stroke="#F3EEE4" strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d={`M 40 ${-10 + fl * 0.5} Q 90 ${-18 + fl} 130 ${-6 + fl * 1.6}`} stroke="#F3EEE4" strokeWidth={9} fill="none" strokeLinecap="round" />
      <circle cx={0} cy={-6} r={12} fill="#F3EEE4" stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={-18} r={9} fill="#C9604A" stroke={INK} strokeWidth={4} />
    </g>
  );
};

// A shiny sea fish, facing +x; flop bends the tail.
export const Fish: React.FC<{x: number; y: number; s?: number; rot?: number; flop?: number; color?: string}> = ({x, y, s = 1, rot = 0, flop = 0, color = "#7FB6CC"}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} strokeLinejoin="round">
    <path d={`M -104 0 L -168 ${-46 + flop} L -150 ${flop} L -168 ${46 + flop} Z`} fill="#5C93AC" stroke={INK} strokeWidth={7} />
    <path d="M -30 -46 Q 10 -84 46 -44 Z" fill="#5C93AC" stroke={INK} strokeWidth={6} />
    <path d="M -110 0 Q -40 -62 50 -52 Q 116 -40 132 4 Q 110 42 46 50 Q -46 58 -110 0 Z" fill={color} stroke={INK} strokeWidth={8} />
    <path d="M -84 14 Q -10 52 60 42 Q 108 34 122 10 Q 60 28 -84 14 Z" fill="#EAF5F8" opacity={0.9} />
    {[-50, -20, 10, 40].map((k, i) => (
      <path key={k} d={`M ${k} -24 q 12 14 0 28`} stroke="#3F7490" strokeWidth={5} fill="none" opacity={0.8 - i * 0.1} />
    ))}
    <path d="M 66 -34 Q 52 0 66 32" stroke={INK} strokeWidth={5} fill="none" />
    <circle cx={92} cy={-12} r={12} fill={palette.white} stroke={INK} strokeWidth={5} />
    <circle cx={95} cy={-11} r={5} fill={INK} />
    <path d="M 130 6 L 108 12" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    <path d="M -20 -30 Q 20 -42 54 -34" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.75} />
  </g>
);

// Pacific surf: teal sea with rolling foam.
export const Surf: React.FC<{y: number; width: number; height: number; frame: number; shore?: number}> = ({y, width, height, frame, shore}) => (
  <g>
    <rect x={-60} y={y} width={width + 120} height={height - y} fill={AND.sea} />
    <path d={`M -60 ${y} L ${width + 60} ${y}`} stroke={INK} strokeWidth={5} />
    {new Array(7).fill(0).map((_, i) => {
      const yy = y + 26 + i * 40;
      const off = (frame * (1.4 + i * 0.4) + i * 77) % 240;
      return <path key={i} d={new Array(8).fill(0).map((__, k) => `M ${k * 240 - off} ${yy} q 40 -20 80 0 q 20 8 40 0`).join(" ")} stroke="#D8F4F6" strokeWidth={5 + i * 0.6} strokeLinecap="round" fill="none" opacity={0.75} />;
    })}
    {shore !== undefined && (
      <g>
        <path d={`M -60 ${shore + Math.sin(frame / 16) * 16} ${new Array(6).fill(0).map(() => "q 100 -46 200 0").join(" ")} L ${width + 260} ${height + 60} L -60 ${height + 60} Z`} fill="#F4FBFB" stroke={INK} strokeWidth={5} />
        <path d={`M -60 ${shore + 40 + Math.sin(frame / 16) * 10} ${new Array(6).fill(0).map(() => "q 100 -40 200 0").join(" ")} L ${width + 260} ${height + 60} L -60 ${height + 60} Z`} fill={AND.sand} />
      </g>
    )}
  </g>
);

// ---------- khipu ----------
// A primary cord with pendant cords. knots: per cord, a list of [position 0..1, count] single-knot clusters
// plus `long`: turns of one long knot at the end (units place).
export type Pendant = {color: string; len?: number; knots?: [number, number][]; long?: number; glow?: number};
export const KHIPU_COLORS = ["#E8D6AE", "#B83A2E", "#C98E4A", "#2F7A8A", "#F3E6C8", "#7A4A2C", "#D69E2E", "#8E9A5A"];
export const autoPendants = (n: number, seed: string): Pendant[] =>
  new Array(n).fill(0).map((_, i) => ({
    color: KHIPU_COLORS[Math.floor(random(`${seed}c${i}`) * KHIPU_COLORS.length)],
    len: 0.65 + random(`${seed}l${i}`) * 0.35,
    knots: [
      [0.22 + random(`${seed}a${i}`) * 0.08, 1 + Math.floor(random(`${seed}b${i}`) * 5)],
      [0.5 + random(`${seed}d${i}`) * 0.08, 1 + Math.floor(random(`${seed}e${i}`) * 6)],
    ],
    long: random(`${seed}f${i}`) > 0.4 ? 2 + Math.floor(random(`${seed}g${i}`) * 4) : 0,
  }));
export const Khipu: React.FC<{x: number; y: number; w: number; h: number; pendants: Pendant[]; frame: number; thick?: number; sway?: number; reveal?: number}> = ({x, y, w, h, pendants, frame, thick = 14, sway = 10, reveal = 1}) => {
  const n = pendants.length;
  const top = (t: number) => y + Math.sin(t * Math.PI) * w * 0.04;
  const main = `M ${x - w / 2 - thick} ${y} Q ${x} ${y + w * 0.08} ${x + w / 2 + thick} ${y}`;
  return (
    <g strokeLinecap="round" fill="none">
      {pendants.map((p, i) => {
        const t = n === 1 ? 0.5 : i / (n - 1);
        const vis = Math.max(0, Math.min(1, reveal * (n + 4) - i) / 1);
        if (vis <= 0) return null;
        const px = x - w / 2 + t * w;
        const py = top(t);
        const L = h * (p.len ?? 1) * vis;
        const sw = Math.sin(frame / 13 + i * 0.55) * sway;
        const at = (u: number): [number, number] => [px + sw * u * u, py + L * u];
        const [ex, ey] = at(1);
        const d = `M ${px} ${py} Q ${px} ${py + L * 0.5} ${ex} ${ey}`;
        return (
          <g key={i}>
            {p.glow ? <path d={d} stroke="#FFE27A" strokeWidth={thick * 2.6} opacity={p.glow * 0.7} /> : null}
            <path d={d} stroke={INK} strokeWidth={thick + 8} />
            <path d={d} stroke={p.color} strokeWidth={thick} />
            <path d={d} stroke={INK} strokeWidth={thick * 0.35} strokeDasharray={`${thick * 0.3} ${thick * 0.8}`} opacity={0.28} />
            {(p.knots ?? []).map(([u, c], k) =>
              new Array(c).fill(0).map((_, j) => {
                const [kx, ky] = at(Math.min(0.97, u + (j * thick * 1.55) / L));
                return <ellipse key={`${k}-${j}`} cx={kx} cy={ky} rx={thick * 0.98} ry={thick * 0.66} fill={p.color} stroke={INK} strokeWidth={thick * 0.32} />;
              }),
            )}
            {p.long
              ? (() => {
                  const [kx, ky] = at(0.82);
                  const lh = thick * 0.95 * p.long;
                  return (
                    <g>
                      <rect x={kx - thick * 1.02} y={ky - lh / 2} width={thick * 2.04} height={lh} rx={thick * 0.7} fill={p.color} stroke={INK} strokeWidth={thick * 0.32} />
                      {new Array(p.long - 1).fill(0).map((_, j) => (
                        <path key={j} d={`M ${kx - thick * 0.9} ${ky - lh / 2 + (j + 1) * thick * 0.95 + thick * 0.2} L ${kx + thick * 0.9} ${ky - lh / 2 + (j + 1) * thick * 0.95 - thick * 0.2}`} stroke={INK} strokeWidth={thick * 0.28} />
                      ))}
                    </g>
                  );
                })()
              : null}
          </g>
        );
      })}
      <path d={main} stroke={INK} strokeWidth={thick * 1.7 + 8} />
      <path d={main} stroke="#D9B77E" strokeWidth={thick * 1.7} />
      <path d={main} stroke="#8A6534" strokeWidth={thick * 0.6} strokeDasharray={`${thick * 0.6} ${thick * 0.9}`} opacity={0.7} />
    </g>
  );
};

// ---------- grass suspension bridge ----------
// Deck sags between (x1,y1) and (x2,y2); wobble animates it. deckY(t) gives the walking height.
export const bridgeAt = (x1: number, y1: number, x2: number, y2: number, sag: number, t: number, wob = 0): [number, number] => [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag + Math.sin(t * Math.PI * 2 + wob) * 7];
export const GrassBridge3: React.FC<{x1: number; y1: number; x2: number; y2: number; sag?: number; frame: number; rail?: number; front?: boolean}> = ({x1, y1, x2, y2, sag = 150, frame, rail = 130, front}) => {
  const wob = frame / 7;
  const N = 26;
  const pts = new Array(N + 1).fill(0).map((_, i) => bridgeAt(x1, y1, x2, y2, sag, i / N, wob));
  const up = pts.map(([a, b], i) => [a, b - rail * (1 - 0.35 * Math.sin((i / N) * Math.PI))] as const);
  const D = (p: readonly (readonly [number, number])[]) => p.map(([a, b], i) => `${i ? "L" : "M"} ${a} ${b}`).join(" ");
  const cord = (d: string, w: number, k: string) => (
    <g key={k} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={INK} strokeWidth={w + 9} />
      <path d={d} stroke="#D2A648" strokeWidth={w} />
      <path d={d} stroke="#8A6424" strokeWidth={w * 0.35} strokeDasharray={`${w * 0.7} ${w * 0.8}`} />
    </g>
  );
  const net = up.map(([a, b], i) => (i < N ? `M ${a} ${b} L ${pts[i][0]} ${pts[i][1]} M ${a} ${b} L ${pts[i + 1][0]} ${pts[i + 1][1]}` : "")).join(" ");
  const off = front ? 0 : -34;
  return (
    <g transform={`translate(0 ${off})`} opacity={front ? 1 : 0.92}>
      <path d={net} stroke={INK} strokeWidth={10} />
      <path d={net} stroke="#E0BE68" strokeWidth={5} />
      {cord(D(up), 18, "u")}
      {!front &&
        pts.map(([a, b], i) => <path key={i} d={`M ${a} ${b} l 10 36`} stroke="#8A6424" strokeWidth={26} strokeLinecap="round" />)}
      {cord(D(pts), 24, "d")}
    </g>
  );
};

// ---------- the painted relief map ----------
type LonLat = [number, number];
export const PLACES = {cusco: [-71.97, -13.53] as LonLat, coast: [-74.25, -15.84] as LonLat};
// schematic line of the coast-to-Cusco road
export const ROUTE: LonLat[] = [
  [-74.25, -15.84],
  [-74.12, -15.5],
  [-73.78, -15.32],
  [-73.66, -14.95],
  [-73.22, -14.78],
  [-73.06, -14.36],
  [-72.62, -14.2],
  [-72.44, -13.82],
  [-71.97, -13.53],
];
const PROJ = geoMercator()
  .center([-73.05, -14.62])
  .scale((300 * 180) / Math.PI)
  .translate([540, 780]);
export const P = (p: LonLat) => PROJ(p) as [number, number];
const RPTS = ROUTE.map(P);
const RSEG = RPTS.slice(1).map((p, i) => Math.hypot(p[0] - RPTS[i][0], p[1] - RPTS[i][1]));
const RLEN = RSEG.reduce((a, b) => a + b, 0);
export const routeAt = (t: number): [number, number] => {
  let r = Math.max(0, Math.min(1, t)) * RLEN;
  for (let i = 0; i < RSEG.length; i++) {
    if (r <= RSEG[i]) return [RPTS[i][0] + ((RPTS[i + 1][0] - RPTS[i][0]) * r) / RSEG[i], RPTS[i][1] + ((RPTS[i + 1][1] - RPTS[i][1]) * r) / RSEG[i]];
    r -= RSEG[i];
  }
  return RPTS[RPTS.length - 1];
};
const routeD = (a: number, b: number) => {
  const out: string[] = [];
  const N = 90;
  for (let i = 0; i <= N; i++) {
    const [x, y] = routeAt(a + ((b - a) * i) / N);
    out.push(`${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return out.join(" ");
};

const MapPeak: React.FC<{x: number; y: number; s: number; snow: boolean; k: number}> = ({x, y, s, snow, k}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M -56 30 L -14 -44 L 0 -58 L 16 -40 L 60 30 Q 0 44 -56 30 Z" fill={["#C08A58", "#A9784E", "#B98060"][k % 3]} stroke={INK} strokeWidth={5} />
    <path d="M 0 -58 L 16 -40 L 60 30 Q 34 38 10 38 L 18 0 L 2 -20 Z" fill="#7E5438" opacity={0.6} />
    {snow && <path d="M -22 -30 L -14 -44 L 0 -58 L 16 -40 L 24 -28 L 12 -18 L 2 -30 L -8 -16 Z" fill={AND.snow} stroke={INK} strokeWidth={4} />}
  </g>
);

// cam: [centre x, centre y, zoom] in map pixels. Children draw in map space (above the road, under the burn edge).
export const AndesMap: React.FC<{
  width: number;
  height: number;
  frame: number;
  cam?: [number, number, number];
  progress?: number;
  route?: boolean; // faint full road
  huts?: number; // 0..1 huts popped along the road
  hutCount?: number;
  labels?: boolean;
  cusco?: boolean;
  coastPin?: number;
  legs?: number; // 0..1: colour the road in short relay legs
  children?: React.ReactNode;
}> = ({width, height, frame, cam = [540, 780, 1], progress = 0, route = true, huts = 0, hutCount = 12, labels = true, cusco = true, coastPin = 1, legs = 0, children}) => {
  const land = useMemo(() => {
    const topo = land50 as unknown as Topology;
    return geoPath(PROJ)(feature(topo, topo.objects.land as GeometryCollection)) ?? "";
  }, []);
  const [cx, cy, z] = cam;
  const [qx, qy] = P(PLACES.cusco);
  const [bx, by] = P(PLACES.coast);
  // relief: peaks in the highland belt, skipping the road and the city
  const peaks = useMemo(() => {
    const out: {x: number; y: number; s: number; snow: boolean; k: number}[] = [];
    for (let r = 0; r < 26; r++)
      for (let c = 0; c < 15; c++) {
        const x = -160 + c * 100 + (r % 2) * 50 + (random(`mx${r}-${c}`) - 0.5) * 36;
        const y = -260 + r * 88 + (random(`my${r}-${c}`) - 0.5) * 30;
        // distance inland from the coast line through the beach pin (coast runs NW-SE here)
        const inland = (x - bx) * 0.52 - (y - by) * 0.854;
        if (inland < 190 || inland > 1180) continue;
        let near = Math.hypot(x - qx, y - qy) < 120;
        for (let t = 0; t <= 1 && !near; t += 0.02) {
          const [rx, ry] = routeAt(t);
          if (Math.abs(rx - x) < 62 && ry - y > -46 && ry - y < 66) near = true;
        }
        if (near) continue;
        out.push({x, y, s: 0.72 + random(`ms${r}-${c}`) * 0.5, snow: inland > 380 && random(`mn${r}-${c}`) > 0.35, k: r + c});
      }
    return out;
  }, [bx, by, qx, qy]);
  const legN = 14;
  const legC = ["#C2342B", "#1F7F93", "#E08A2E", "#8A3A6A"];
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{position: "absolute", inset: 0}}>
      <defs>
        <radialGradient id="am-burn" cx="50%" cy="42%" r="78%">
          <stop offset="0.55" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#2A1608" stopOpacity="0.72" />
        </radialGradient>
        <linearGradient id="am-land" gradientUnits="userSpaceOnUse" x1={bx} y1={by} x2={bx + 480} y2={by - 790}>
          <stop offset="0" stopColor="#F2D596" />
          <stop offset="0.2" stopColor="#E6BE78" />
          <stop offset="0.45" stopColor="#D6B878" />
          <stop offset="1" stopColor="#9DB56C" />
        </linearGradient>
      </defs>
      <rect width={width} height={height} fill="#6FB3B8" />
      <g transform={`translate(${width / 2} ${height * 0.42}) scale(${z}) translate(${-cx} ${-cy})`}>
        {/* painted waves */}
        {new Array(70).fill(0).map((_, i) => {
          const x = -500 + random(`wx${i}`) * 1500 + Math.sin(frame / 20 + i) * 8;
          const y = 600 + random(`wy${i}`) * 1700;
          return <path key={i} d={`M ${x} ${y} q 14 -14 28 0 q 14 14 28 0`} stroke="#E4F4F0" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.65} />;
        })}
        {[46, 24].map((w, i) => (
          <path key={w} d={land} fill="none" stroke="#D9F0EA" strokeWidth={w} opacity={0.22 + i * 0.16} strokeLinejoin="round" />
        ))}
        <path d={land} fill="url(#am-land)" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        {/* desert dots along the coast */}
        {new Array(150).fill(0).map((_, i) => {
          const u = random(`du${i}`) * 1900 - 850;
          const v = 34 + random(`dv${i}`) * 130;
          const x = bx + 0.854 * u + 0.52 * v;
          const y = by + 0.52 * u - 0.854 * v;
          return <circle key={i} cx={x} cy={y} r={3 + random(`dr${i}`) * 3} fill="#B07A3A" opacity={0.6} />;
        })}
        {peaks.map((p, i) => (
          <MapPeak key={i} {...p} />
        ))}
        {labels && (
          <g fontFamily={fonts.label} fontWeight={900} fill={palette.inkBrown}>
            <text transform="translate(350 1500) rotate(31)" fontSize={56} letterSpacing={10} fill="#0F4A58" textAnchor="middle">
              PACIFIC OCEAN
            </text>
          </g>
        )}
        {/* the road */}
        {route && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d={routeD(0, 1)} stroke={INK} strokeWidth={26} opacity={0.85} />
            <path d={routeD(0, 1)} stroke="#F6E7C4" strokeWidth={16} />
          </g>
        )}
        {legs > 0 &&
          new Array(legN).fill(0).map((_, i) => {
            const a = i / legN;
            const v = Math.max(0, Math.min(1, legs * legN - i));
            if (v <= 0) return null;
            return <path key={i} d={routeD(a, a + v / legN)} stroke={legC[i % 4]} strokeWidth={17} fill="none" strokeLinecap="round" />;
          })}
        {progress > 0 && <path d={routeD(0, progress)} stroke="#D62A1E" strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
        {/* relay huts */}
        {new Array(hutCount).fill(0).map((_, i) => {
          const v = Math.max(0, Math.min(1, huts * (hutCount + 2) - i));
          if (v <= 0) return null;
          const [x, y] = routeAt((i + 0.6) / hutCount);
          const pop = v < 1 ? 0.5 + 0.7 * Math.sin(v * Math.PI * 0.72) : 1;
          return (
            <g key={i} transform={`translate(${x} ${y - 4}) scale(${pop})`} strokeLinejoin="round">
              <rect x={-20} y={-22} width={40} height={28} fill={AND.stoneLight} stroke={INK} strokeWidth={5} />
              <rect x={-7} y={-14} width={14} height={20} fill="#2A221C" />
              <path d="M -31 -20 L 0 -50 L 31 -20 Z" fill={AND.thatch} stroke={INK} strokeWidth={5} />
            </g>
          );
        })}
        {/* beach pin and the city */}
        {coastPin > 0 && (
          <g transform={`translate(${bx} ${by}) scale(${coastPin})`}>
            <circle r={26 + Math.sin(frame / 5) * 3} fill={palette.crimson} stroke={INK} strokeWidth={6} />
            <circle r={9} fill={palette.white} />
          </g>
        )}
        {cusco && (
          <g transform={`translate(${qx} ${qy})`} strokeLinejoin="round">
            <circle r={78} fill="#F6E05E" opacity={0.28 + Math.sin(frame / 6) * 0.1} />
            <path d="M -62 30 L -52 -2 L 52 -2 L 62 30 Z" fill={AND.stone} stroke={INK} strokeWidth={6} />
            <path d="M -44 0 L -36 -30 L 36 -30 L 44 0 Z" fill={AND.stoneLight} stroke={INK} strokeWidth={6} />
            <path d="M -26 -30 L -22 -56 L 22 -56 L 26 -30 Z" fill="#D9CDB8" stroke={INK} strokeWidth={6} />
            <path d="M -34 -54 L 0 -84 L 34 -54 Z" fill={palette.gold} stroke={INK} strokeWidth={6} />
            <text x={0} y={78} textAnchor="middle" fontFamily={fonts.label} fontWeight={900} fontSize={46} fill={INK} stroke="#F6E7C4" strokeWidth={10} paintOrder="stroke">
              CUSCO
            </text>
          </g>
        )}
        {children}
      </g>
      <rect width={width} height={height} fill="url(#am-burn)" />
      <rect x={16} y={16} width={width - 32} height={height - 32} fill="none" stroke="#3B2410" strokeWidth={8} opacity={0.6} />
    </svg>
  );
};

// A chunky little runner for the map, feet at (x, y).
export const MapRunner: React.FC<{x: number; y: number; frame: number; s?: number; outfit?: Outfit; facing?: 1 | -1; still?: boolean}> = ({x, y, frame, s = 0.42, outfit = CHASKI, facing = 1, still = false}) => (
  <Character x={x} y={y} scale={s} facing={facing} outfit={outfit} holding="basket" frame={frame} expression={still ? "happy" : "determined"} pose={still ? {armFrontUpper: 62, armFrontLower: 34} : runPose(frame, 0, 1.1, true)} />
);
