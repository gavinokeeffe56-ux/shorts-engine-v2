import React from "react";
import {random} from "remotion";
import {INK, fonts, palette} from "../style/theme";
import type {Outfit} from "./Character";

// Victorian London in summer (1850s-1860s): hazy hot sky, a low brown Thames with mudbanks,
// green stink wisps, the Gothic Palace of Westminster, wharves and river stairs, brick sewers,
// cholera germs under a lens, standpipes, and a schematic parchment map of London's sewers.

export const TS = {
  skyTop: "#7FA9C4",
  skyMid: "#C9C7A8",
  skyLow: "#F1D08E",
  sun: "#FFF6D6",
  river: "#6E6236",
  riverDark: "#4E4626",
  riverLight: "#8E8248",
  mud: "#6A4E2E",
  mudDark: "#4A3420",
  stink: "#9BCB4A",
  stinkDark: "#5E8A2A",
  stone: "#D2C29A",
  stoneDark: "#A8966C",
  brick: "#8A4632",
  brickDark: "#62301F",
  brickLight: "#A9583E",
  plank: "#7A5634",
  plankDark: "#553A20",
  water: "#BFE3F2",
  curtain: "#7A2232",
  curtainDark: "#561624",
};

// ---------- cast ----------
export const MP: Outfit = {coat: "#262A3A", coatTrim: "#14161F", hat: "topHat", hatColor: "#151515", beard: "mustache", skin: "#F3D3B2"};
export const MP2: Outfit = {coat: "#3A2E2A", coatTrim: "#211A17", hat: "topHat", hatColor: "#1C1A18", beard: "full", hair: "#5A4636", skin: "#F1CFAA"};
export const MP3: Outfit = {coat: "#2C3A30", coatTrim: "#18221B", hair: "#8A8A8A", beard: "none", skin: "#F6D9BE"};
export const CLERK_S: Outfit = {coat: "#4A4A52", coatTrim: "#2A2A30", hair: "#3A2A1E", skin: "#F8DEC6"};
export const DOCTOR: Outfit = {coat: "#1E2230", coatTrim: "#10131C", hair: "#3A2A1E", beard: "none", skin: "#F6D9BE"}; // clean-shaven
export const EXPERT: Outfit = {coat: "#3A3046", coatTrim: "#241C2E", hat: "topHat", hatColor: "#181818", beard: "full", hair: "#8A8A8A", skin: "#F1CFAA"};
export const ENGINEER: Outfit = {coat: "#3A3428", coatTrim: "#231F17", hair: "#2A2018", beard: "mustache", skin: "#F3D3B2"};
export const NAVVY: Outfit = {coat: "#7A5A3A", coatTrim: "#4E3A24", hat: "fedora", hatColor: "#3A2E22", beard: "full", hair: "#4A3020", skin: "#EBC09A"};
export const NAVVY2: Outfit = {coat: "#5A6A7A", coatTrim: "#3A4652", hat: "schoolCap", hatColor: "#2E2E36", beard: "mustache", skin: "#F1CFAA"};
export const LADY_S: Outfit = {coat: "#2E6A8A", coatTrim: "#F2E6C8", hat: "bonnet", hatColor: "#F2E2B8", skin: "#F7DCC4"};
export const LADY_S2: Outfit = {coat: "#8A4A5E", coatTrim: "#F2E6C8", hat: "bonnet", hatColor: "#D9C49A", skin: "#F3D2B2"};
export const WORKER: Outfit = {coat: "#FF7A1A", coatTrim: "#E0E0E0", hat: "schoolCap", hatColor: "#F2F2F2", skin: "#E9C29E"};

// ---------- sky, sun, heat ----------
export const HotSky: React.FC<{w: number; h: number; id: string; low?: string}> = ({w, h, id, low = TS.skyLow}) => (
  <g>
    <defs>
      <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={TS.skyTop} />
        <stop offset="0.5" stopColor={TS.skyMid} />
        <stop offset="1" stopColor={low} />
      </linearGradient>
    </defs>
    <rect x={-200} y={-400} width={w + 400} height={h + 800} fill={`url(#${id}-sky)`} />
  </g>
);

export const Sun: React.FC<{x: number; y: number; r: number; frame: number}> = ({x, y, r, frame}) => (
  <g>
    {[3.2, 2.4, 1.7].map((k, i) => (
      <circle key={i} cx={x} cy={y} r={r * k + Math.sin(frame / 9 + i) * 8} fill="#FFF2C0" opacity={0.12 + i * 0.06} />
    ))}
    {new Array(12).fill(0).map((_, i) => {
      const a = (i / 12) * Math.PI * 2 + frame / 90;
      return (
        <path
          key={i}
          d={`M ${x + Math.cos(a) * r * 1.25} ${y + Math.sin(a) * r * 1.25} L ${x + Math.cos(a) * r * (1.6 + 0.1 * Math.sin(frame / 5 + i))} ${y + Math.sin(a) * r * (1.6 + 0.1 * Math.sin(frame / 5 + i))}`}
          stroke="#FFF6D6"
          strokeWidth={10}
          strokeLinecap="round"
          opacity={0.7}
        />
      );
    })}
    <circle cx={x} cy={y} r={r} fill={TS.sun} stroke={INK} strokeWidth={5} />
  </g>
);

export const HeatShimmer: React.FC<{frame: number; y0: number; y1: number; w: number; opacity?: number}> = ({frame, y0, y1, w, opacity = 0.35}) => (
  <g opacity={opacity}>
    {new Array(7).fill(0).map((_, i) => {
      const y = y0 + ((y1 - y0) * i) / 6 + Math.sin(frame / 10 + i) * 6;
      const ph = frame / 6 + i * 1.3;
      let d = `M -50 ${y}`;
      for (let x = -50; x <= w + 50; x += 60) d += ` Q ${x + 15} ${y + Math.sin(ph + x / 80) * 10} ${x + 30} ${y} T ${x + 60} ${y}`;
      return <path key={i} d={d} stroke="#FFF8E0" strokeWidth={4} fill="none" />;
    })}
  </g>
);

// ---------- the river ----------
export const River: React.FC<{y: number; w: number; h: number; frame: number; clean?: number}> = ({y, w, h, frame, clean = 0}) => {
  const base = clean > 0.5 ? "#4E7A8A" : TS.river;
  return (
    <g>
      <rect x={-200} y={y} width={w + 400} height={h - y + 400} fill={base} stroke={INK} strokeWidth={5} />
      <rect x={-200} y={y} width={w + 400} height={40} fill={clean > 0.5 ? "#6A98A6" : TS.riverLight} opacity={0.7} />
      {new Array(18).fill(0).map((_, i) => {
        const yy = y + 50 + ((i * 97) % (h - y));
        const x = ((frame * (1.2 + (i % 4) * 0.5) + i * 233) % (w + 300)) - 150;
        return <path key={i} d={`M ${x} ${yy} q 40 -10 80 0 t 80 0`} stroke={clean > 0.5 ? "#9CC6D2" : TS.riverLight} strokeWidth={5} fill="none" opacity={0.7} strokeLinecap="round" />;
      })}
      {clean < 0.5 &&
        new Array(10).fill(0).map((_, i) => {
          const x = (random(`scum${i}`) * (w + 200) + frame * 0.8) % (w + 200) - 100;
          const yy = y + 80 + random(`scumy${i}`) * (h - y - 200);
          return <ellipse key={i} cx={x} cy={yy} rx={30 + random(`sr${i}`) * 40} ry={8} fill={TS.riverDark} opacity={0.7} />;
        })}
    </g>
  );
};

export const Mudbank: React.FC<{x: number; y: number; w: number; flip?: boolean}> = ({x, y, w, flip}) => (
  <g transform={flip ? `translate(${x * 2 + w} 0) scale(-1 1)` : undefined}>
    <path d={`M ${x} ${y} Q ${x + w * 0.4} ${y - 34} ${x + w} ${y + 10} L ${x + w} ${y + 60} L ${x} ${y + 60} Z`} fill={TS.mud} stroke={INK} strokeWidth={5} />
    {new Array(6).fill(0).map((_, i) => (
      <ellipse key={i} cx={x + 40 + i * (w / 6)} cy={y + 14 + (i % 2) * 10} rx={16} ry={5} fill={TS.mudDark} />
    ))}
  </g>
);

// Sewer outfall: a brick arch in a river wall pouring brown water.
export const Outfall: React.FC<{x: number; y: number; frame: number; s?: number; flow?: number}> = ({x, y, frame, s = 1, flow = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-110} y={-150} width={220} height={170} fill={TS.stoneDark} stroke={INK} strokeWidth={5} />
    <path d="M -60 20 L -60 -50 A 60 60 0 0 1 60 -50 L 60 20 Z" fill="#1E160E" stroke={INK} strokeWidth={5} />
    {flow > 0 &&
      new Array(5).fill(0).map((_, i) => {
        const t = ((frame * 2 + i * 9) % 40) / 40;
        return <path key={i} d={`M ${-40 + i * 20} 10 q ${10} ${60 * t} ${20 + i * 4} ${130 * t + 20}`} stroke="#6A5428" strokeWidth={14 * flow} fill="none" strokeLinecap="round" opacity={0.9 - t * 0.5} />;
      })}
  </g>
);

// A curling green stink wisp that drifts upward.
export const StinkWisp: React.FC<{x: number; y: number; frame: number; seed: string; s?: number; opacity?: number; rise?: number}> = ({x, y, frame, seed, s = 1, opacity = 0.75, rise = 1}) => {
  const ph = frame / 14 + random(seed) * 6;
  const t = ((frame * 0.6 * rise + random(`${seed}t`) * 100) % 100) / 100;
  const yy = y - t * 260 * rise;
  const o = opacity * Math.sin(Math.PI * Math.min(1, t * 1.1 + 0.05));
  const wob = Math.sin(ph) * 30;
  return (
    <g transform={`translate(${x + wob * 0.5} ${yy}) scale(${s})`} opacity={o}>
      <path d={`M 0 120 C ${-50 + wob} 80 ${50 - wob} 40 0 0 S ${-40 + wob} -70 ${10} -110`} stroke={TS.stinkDark} strokeWidth={26} fill="none" strokeLinecap="round" />
      <path d={`M 0 120 C ${-50 + wob} 80 ${50 - wob} 40 0 0 S ${-40 + wob} -70 ${10} -110`} stroke={TS.stink} strokeWidth={14} fill="none" strokeLinecap="round" />
    </g>
  );
};

// A big rolling stink cloud.
export const StinkCloud: React.FC<{x: number; y: number; frame: number; s?: number; opacity?: number}> = ({x, y, frame, s = 1, opacity = 0.7}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity}>
    {new Array(9).fill(0).map((_, i) => {
      const a = (i / 9) * Math.PI * 2 + frame / 60;
      const r = 70 + (i % 3) * 22 + Math.sin(frame / 12 + i) * 8;
      return <circle key={i} cx={Math.cos(a) * 110} cy={Math.sin(a) * 50} r={r} fill={i % 2 ? TS.stink : "#B6DA6A"} stroke={TS.stinkDark} strokeWidth={5} />;
    })}
    <ellipse cx={0} cy={0} rx={150} ry={70} fill="#A8D25A" />
  </g>
);

// ---------- buildings ----------
// Gothic Palace of Westminster from the river; the clock tower is still in scaffolding (1858).
export const Westminster: React.FC<{x: number; y: number; s?: number; frame: number; dark?: boolean; lit?: number}> = ({x, y, s = 1, frame, dark, lit = 0}) => {
  const body = dark ? "#3A2E44" : TS.stone;
  const shade = dark ? "#2A2034" : TS.stoneDark;
  const win = lit > 0 ? "#FFD27A" : dark ? "#1E1828" : "#6E6650";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* Victoria Tower (left) */}
      <rect x={-470} y={-560} width={150} height={560} fill={body} stroke={INK} strokeWidth={5} />
      {[-470, -395, -320].map((px, i) => (
        <path key={i} d={`M ${px - 8} -560 L ${px} -620 L ${px + 8} -560 Z`} fill={shade} stroke={INK} strokeWidth={4} />
      ))}
      {new Array(4).fill(0).map((_, i) => (
        <path key={i} d={`M ${-450 + (i % 2) * 70} ${-500 + Math.floor(i / 2) * 140} l 0 80 l 40 0 l 0 -80 q -20 -30 -40 0 Z`} fill={win} stroke={INK} strokeWidth={3} />
      ))}
      {/* long river front */}
      <rect x={-330} y={-300} width={720} height={300} fill={body} stroke={INK} strokeWidth={5} />
      <path d="M -330 -300 L 390 -300" stroke={shade} strokeWidth={14} />
      {new Array(18).fill(0).map((_, i) => (
        <g key={i}>
          <path d={`M ${-312 + i * 40} -60 l 0 -150 q 12 -24 24 0 l 0 150 Z`} fill={win} stroke={INK} strokeWidth={3} opacity={lit > 0 && random(`wl${i}`) < 0.6 ? 1 : 0.9} />
          <path d={`M ${-316 + i * 40} -300 l 6 -34 l 6 34`} fill={shade} stroke={INK} strokeWidth={3} />
        </g>
      ))}
      {/* central lantern spire */}
      <path d="M 10 -300 L 10 -380 L 40 -420 L 70 -380 L 70 -300 Z" fill={shade} stroke={INK} strokeWidth={4} />
      <path d="M 40 -420 L 40 -520" stroke={INK} strokeWidth={6} />
      {/* clock tower (right), top still in scaffolding */}
      <rect x={390} y={-620} width={110} height={620} fill={body} stroke={INK} strokeWidth={5} />
      <rect x={380} y={-700} width={130} height={90} fill={shade} stroke={INK} strokeWidth={5} />
      <circle cx={445} cy={-560} r={34} fill={dark ? "#1E1828" : "#E8E0C8"} stroke={INK} strokeWidth={4} />
      <g stroke={TS.plankDark} strokeWidth={5}>
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M ${370 + i * 50} -840 L ${370 + i * 50} -690`} />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <path key={`h${i}`} d={`M 360 ${-830 + i * 45} L 530 ${-830 + i * 45}`} />
        ))}
        <path d="M 370 -830 L 520 -700 M 520 -830 L 370 -700" strokeWidth={3} />
      </g>
      <path d="M 405 -700 L 445 -820 L 485 -700 Z" fill={shade} stroke={INK} strokeWidth={4} opacity={0.6} />
      {/* crane on the scaffold */}
      <path d={`M 445 -840 L 445 -900 L ${530 + Math.sin(frame / 40) * 10} -890`} stroke={INK} strokeWidth={5} fill="none" />
      <rect x={-500} y={-6} width={1040} height={30} fill={shade} stroke={INK} strokeWidth={4} />
    </g>
  );
};

export const Warehouse: React.FC<{x: number; y: number; w: number; h: number; color?: string; seed?: string}> = ({x, y, w, h, color = TS.brick, seed = "wh"}) => (
  <g>
    <rect x={x} y={y - h} width={w} height={h} fill={color} stroke={INK} strokeWidth={5} />
    <path d={`M ${x - 10} ${y - h} L ${x + w / 2} ${y - h - 70} L ${x + w + 10} ${y - h} Z`} fill={TS.brickDark} stroke={INK} strokeWidth={5} />
    <rect x={x + w / 2 - 40} y={y - h + 40} width={80} height={h - 60} fill="#2A1E14" stroke={INK} strokeWidth={4} />
    {new Array(Math.max(1, Math.floor(h / 140))).fill(0).map((_, i) => (
      <path key={i} d={`M ${x + w / 2 - 40} ${y - h + 40 + (i + 1) * 120} l 80 0`} stroke={INK} strokeWidth={3} />
    ))}
    <path d={`M ${x + w / 2} ${y - h - 20} l 0 -40 l 60 0`} stroke={INK} strokeWidth={5} fill="none" />
    {[0, 1].map((c) =>
      new Array(Math.max(1, Math.floor(h / 150))).fill(0).map((_, r) => (
        <rect key={`${c}${r}`} x={x + 16 + c * (w - 62)} y={y - h + 50 + r * 140} width={30} height={60} fill={random(`${seed}${c}${r}`) < 0.5 ? "#3A2A1E" : "#5A4A34"} stroke={INK} strokeWidth={3} />
      )),
    )}
  </g>
);

// Wooden river stairs and a wharf edge (no stone embankment in 1858).
export const RiverStairs: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 560}) => (
  <g>
    <rect x={x} y={y} width={w} height={40} fill={TS.plank} stroke={INK} strokeWidth={5} />
    {new Array(Math.floor(w / 70)).fill(0).map((_, i) => (
      <path key={i} d={`M ${x + 35 + i * 70} ${y} l 0 40`} stroke={TS.plankDark} strokeWidth={4} />
    ))}
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={x + w - 220 + i * 40} y={y + 40 + i * 44} width={220} height={44} fill={i % 2 ? TS.plankDark : TS.plank} stroke={INK} strokeWidth={4} />
    ))}
    {[0, 1, 2, 3].map((i) => (
      <rect key={`p${i}`} x={x + 20 + i * (w / 4)} y={y + 30} width={26} height={260} fill={TS.plankDark} stroke={INK} strokeWidth={4} />
    ))}
    <path d={`M ${x} ${y - 70} L ${x + w - 220} ${y - 70}`} stroke={TS.plankDark} strokeWidth={10} />
    {[0, 1, 2].map((i) => (
      <path key={`r${i}`} d={`M ${x + 30 + i * ((w - 260) / 2)} ${y} l 0 -76`} stroke={TS.plankDark} strokeWidth={10} />
    ))}
  </g>
);

// Plain summer row house (no Christmas wreath).
export const RowHouse: React.FC<{x: number; y: number; w?: number; h?: number; color?: string; seed?: string; shutters?: boolean; shade?: number}> = ({
  x,
  y,
  w = 280,
  h = 640,
  color = TS.brick,
  seed = "rh",
  shutters,
  shade = 0,
}) => {
  const rows = Math.floor((h - 160) / 150);
  return (
    <g>
      <rect x={x + w * 0.66} y={y - h - 70} width={40} height={80} fill={TS.brickDark} stroke={INK} strokeWidth={4} />
      <rect x={x} y={y - h} width={w} height={h} fill={color} stroke={INK} strokeWidth={5} />
      <rect x={x - 8} y={y - h - 14} width={w + 16} height={20} fill={TS.stoneDark} stroke={INK} strokeWidth={4} />
      {new Array(rows).fill(0).map((_, r) =>
        [0, 1].map((c) => {
          const wx = x + 34 + c * (w / 2 - 6);
          const wy = y - h + 50 + r * 150;
          const ww = w / 2 - 62;
          const closed = shutters || random(`${seed}${r}${c}`) < 0.25;
          return (
            <g key={`${r}${c}`}>
              <rect x={wx} y={wy} width={ww} height={96} fill={closed ? "#3E4A3A" : "#2A2E3A"} stroke={INK} strokeWidth={4} />
              {closed ? (
                <path d={`M ${wx + ww / 2} ${wy} l 0 96 ${new Array(5)
                  .fill(0)
                  .map((_, k) => `M ${wx} ${wy + 16 + k * 16} l ${ww} 0`)
                  .join(" ")}`} stroke={INK} strokeWidth={2} />
              ) : (
                <path d={`M ${wx + ww / 2} ${wy} L ${wx + ww / 2} ${wy + 96} M ${wx} ${wy + 48} L ${wx + ww} ${wy + 48}`} stroke={INK} strokeWidth={3} />
              )}
              <rect x={wx - 6} y={wy + 92} width={ww + 12} height={10} fill={TS.stone} stroke={INK} strokeWidth={2} />
            </g>
          );
        }),
      )}
      <rect x={x + w / 2 - 34} y={y - 126} width={68} height={126} fill="#2A2A22" stroke={INK} strokeWidth={4} />
      <rect x={x + w / 2 - 46} y={y - 6} width={92} height={14} fill={TS.stone} stroke={INK} strokeWidth={3} />
      {shade > 0 && <rect x={x} y={y - h - 70} width={w} height={h + 80} fill="#1A1A2A" opacity={shade} />}
    </g>
  );
};

// ---------- small props ----------
export const Germ: React.FC<{x: number; y: number; s?: number; rot?: number; frame: number; seed?: number; color?: string}> = ({x, y, s = 1, rot = 0, frame, seed = 0, color = "#5E8A9A"}) => {
  const w = Math.sin(frame / 3 + seed) * 14;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d={`M 34 -6 C ${60 + w} -18 ${80 - w} 10 ${110 + w} 0`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M -36 14 C -42 -14 -14 -30 18 -22 C 40 -16 42 4 30 10 C 14 0 -6 -2 -20 10 Z" fill={color} stroke={INK} strokeWidth={5} />
      <circle cx={-6} cy={-8} r={4} fill="#DFF2F6" />
    </g>
  );
};

// A brass-rimmed magnifier: everything passed as children is clipped to the lens.
export const Lens: React.FC<{cx: number; cy: number; r: number; id: string; children?: React.ReactNode; handle?: boolean; bg?: string}> = ({cx, cy, r, id, children, handle = true, bg = "#D7E6D2"}) => (
  <g>
    <defs>
      <clipPath id={`${id}-clip`}>
        <circle cx={cx} cy={cy} r={r} />
      </clipPath>
    </defs>
    {handle && <path d={`M ${cx + r * 0.7} ${cy + r * 0.7} L ${cx + r * 1.35} ${cy + r * 1.35}`} stroke={palette.woodDark} strokeWidth={38} strokeLinecap="round" />}
    <circle cx={cx} cy={cy} r={r} fill={bg} />
    <g clipPath={`url(#${id}-clip)`}>{children}</g>
    <circle cx={cx} cy={cy} r={r} fill="none" stroke="#C9A04A" strokeWidth={22} />
    <circle cx={cx} cy={cy} r={r + 11} fill="none" stroke={INK} strokeWidth={5} />
    <path d={`M ${cx - r * 0.6} ${cy - r * 0.3} A ${r * 0.7} ${r * 0.7} 0 0 1 ${cx - r * 0.2} ${cy - r * 0.65}`} stroke="#FFFFFF" strokeWidth={12} fill="none" opacity={0.5} strokeLinecap="round" />
  </g>
);

export const Glass: React.FC<{x: number; y: number; s?: number; water: string; level?: number}> = ({x, y, s = 1, water, level = 0.8}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M -70 ${-180 + 180 * (1 - level)} L -60 0 L 60 0 L 70 ${-180 + 180 * (1 - level)} Z`} fill={water} opacity={0.9} />
    <path d="M -76 -190 L -62 6 L 62 6 L 76 -190" fill="none" stroke={INK} strokeWidth={6} />
    <path d="M -50 -150 L -44 -20" stroke="#FFFFFF" strokeWidth={8} opacity={0.6} strokeLinecap="round" />
  </g>
);

export const StreetPump: React.FC<{x: number; y: number; s?: number; handle?: number}> = ({x, y, s = 1, handle = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-46} y={-420} width={92} height={420} rx={14} fill="#2E3A34" stroke={INK} strokeWidth={6} />
    <ellipse cx={0} cy={-430} rx={62} ry={22} fill="#3E4C44" stroke={INK} strokeWidth={6} />
    <path d="M 0 -470 L 0 -440" stroke={INK} strokeWidth={10} />
    <circle cx={0} cy={-480} r={16} fill="#3E4C44" stroke={INK} strokeWidth={5} />
    <path d={`M 40 -330 L 120 -330 L 120 -300`} stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d={`M 40 -330 L 120 -330 L 120 -300`} stroke="#3E4C44" strokeWidth={12} fill="none" strokeLinecap="round" />
    <g transform={`rotate(${-20 + handle * 30} -40 -300)`}>
      <path d="M -40 -300 L -200 -360" stroke={INK} strokeWidth={22} strokeLinecap="round" />
      <path d="M -40 -300 L -200 -360" stroke="#3E4C44" strokeWidth={12} strokeLinecap="round" />
    </g>
    <rect x={-70} y={-20} width={140} height={24} fill="#2E3A34" stroke={INK} strokeWidth={5} />
  </g>
);

// Water-company standpipe: a tap on a post.
export const Standpipe: React.FC<{x: number; y: number; s?: number; flow?: number; frame?: number; clear?: boolean}> = ({x, y, s = 1, flow = 0, frame = 0, clear = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-22} y={-300} width={44} height={300} fill="#3A4A5A" stroke={INK} strokeWidth={5} />
    <rect x={-34} y={-320} width={68} height={30} rx={8} fill="#4A5A6A" stroke={INK} strokeWidth={5} />
    <path d="M 22 -240 L 90 -240 L 90 -210" stroke={INK} strokeWidth={20} fill="none" strokeLinecap="round" />
    <path d="M 22 -240 L 90 -240 L 90 -210" stroke="#B88A3A" strokeWidth={10} fill="none" strokeLinecap="round" />
    <rect x={60} y={-275} width={60} height={14} rx={6} fill="#B88A3A" stroke={INK} strokeWidth={4} />
    {flow > 0 && (
      <g>
        <rect x={82} y={-205} width={16} height={205 * flow} fill={clear ? TS.water : "#8E8248"} opacity={0.85} />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={84} y={-200 + ((frame * 9 + i * 60) % 190)} width={6} height={24} fill="#FFFFFF" opacity={0.7} />
        ))}
      </g>
    )}
    <rect x={-40} y={-10} width={80} height={14} fill="#2A3440" stroke={INK} strokeWidth={4} />
  </g>
);

export const Bucket: React.FC<{x: number; y: number; s?: number; label?: string; liquid?: string}> = ({x, y, s = 1, label, liquid = "#E8F0D8"}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -110 -170 L -90 0 L 90 0 L 110 -170 Z" fill="#8A6A44" stroke={INK} strokeWidth={6} />
    <ellipse cx={0} cy={-170} rx={110} ry={26} fill={liquid} stroke={INK} strokeWidth={6} />
    <path d="M -100 -110 L 100 -110 M -95 -50 L 95 -50" stroke="#4A3A22" strokeWidth={8} />
    <path d="M -110 -170 Q 0 -300 110 -170" stroke={INK} strokeWidth={6} fill="none" />
    {label && (
      <g>
        <rect x={-90} y={-100} width={180} height={44} fill="#F4EAD2" stroke={INK} strokeWidth={3} />
        <text x={0} y={-80} textAnchor="middle" fontFamily={fonts.label} fontSize={17} fontWeight={700} fill={INK}>
          {label.split("|")[0]}
        </text>
        <text x={0} y={-62} textAnchor="middle" fontFamily={fonts.label} fontSize={17} fontWeight={700} fill={INK}>
          {label.split("|")[1] ?? ""}
        </text>
      </g>
    )}
  </g>
);

// Brick wall fill (running bond) inside a rect.
export const BrickWall: React.FC<{x: number; y: number; w: number; h: number; color?: string; mortar?: string; bw?: number; bh?: number}> = ({
  x,
  y,
  w,
  h,
  color = TS.brick,
  mortar = TS.brickDark,
  bw = 90,
  bh = 40,
}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={color} />
    {new Array(Math.ceil(h / bh)).fill(0).map((_, r) => (
      <g key={r}>
        <path d={`M ${x} ${y + r * bh} L ${x + w} ${y + r * bh}`} stroke={mortar} strokeWidth={4} />
        {new Array(Math.ceil(w / bw) + 1).fill(0).map((_, c) => (
          <path key={c} d={`M ${x + c * bw + (r % 2) * (bw / 2)} ${y + r * bh} l 0 ${bh}`} stroke={mortar} strokeWidth={4} />
        ))}
      </g>
    ))}
  </g>
);

// Looking down the length of an egg-shaped brick sewer: receding rings.
export const EggTunnel: React.FC<{cx: number; cy: number; s?: number; frame: number; lit?: number; flow?: string}> = ({cx, cy, s = 1, frame, lit = 1, flow = "#5E5428"}) => {
  const egg = (k: number) => {
    const rx = 520 * k;
    const top = -620 * k;
    const bot = 520 * k;
    return `M ${-rx} 0 C ${-rx} ${top * 0.9} ${-rx * 0.35} ${top} 0 ${top} C ${rx * 0.35} ${top} ${rx} ${top * 0.9} ${rx} 0 C ${rx} ${bot * 0.6} ${rx * 0.3} ${bot} 0 ${bot} C ${-rx * 0.3} ${bot} ${-rx} ${bot * 0.6} ${-rx} 0 Z`;
  };
  const rings = [1, 0.8, 0.62, 0.47, 0.35, 0.25, 0.17, 0.11];
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      {rings.map((k, i) => (
        <path key={i} d={egg(k)} fill={i % 2 ? TS.brickDark : TS.brick} stroke={INK} strokeWidth={Math.max(2, 6 * k)} opacity={lit} />
      ))}
      <path d={egg(0.07)} fill="#120C08" />
      {/* brick joints on the nearest ring */}
      {new Array(26).fill(0).map((_, i) => {
        const a = (i / 26) * Math.PI * 2;
        return <path key={i} d={`M ${Math.cos(a) * 470} ${Math.sin(a) * (a > Math.PI ? 560 : 470)} L ${Math.cos(a) * 520} ${Math.sin(a) * (a > Math.PI ? 620 : 520)}`} stroke={TS.brickDark} strokeWidth={5} />;
      })}
      {/* flowing water in the invert */}
      <path d={`M -300 ${400} Q 0 ${460} 300 400 L 60 120 Q 0 126 -60 120 Z`} fill={flow} stroke={INK} strokeWidth={4} opacity={0.95} />
      {new Array(6).fill(0).map((_, i) => {
        const t = ((frame * 0.02 + i / 6) % 1);
        const y = 400 - t * 280;
        const half = 300 - t * 240;
        return <path key={i} d={`M ${-half * 0.6} ${y} q ${half * 0.3} -8 ${half * 0.6} 0`} stroke="#8E8248" strokeWidth={6 - t * 4} fill="none" opacity={1 - t} />;
      })}
    </g>
  );
};

// ---------- schematic London sewer map (parchment) ----------
// The Thames runs west to east across the sheet; five intercepting sewers follow it east
// (three north, two south) to outfalls downriver; branches are the street sewers.
const thamesPath = "M -40 1010 C 120 980 200 1080 320 1060 C 430 1040 420 940 540 930 C 660 920 680 1030 790 1040 C 900 1050 960 990 1120 1000";
export const SewerMap: React.FC<{
  frame: number;
  mains?: number; // 0..1 drawn
  branches?: number; // 0..1 drawn
  glow?: number; // 0..1 gold glow on the network
  eastDark?: number; // 0..1 the unconnected East End stays unlit
  circle?: number; // 0..1 red circle drawn round the East End
}> = ({frame, mains = 1, branches = 0, glow = 0, eastDark = 0, circle = 0}) => {
  const lines = [
    "M 40 700 C 260 690 460 760 660 760 C 820 760 920 800 1060 820",
    "M 40 820 C 260 820 460 860 660 870 C 820 880 920 900 1060 900",
    "M 40 920 C 240 930 420 900 560 880 C 700 860 860 940 1060 950",
    "M 40 1180 C 260 1170 460 1120 660 1130 C 820 1140 920 1100 1060 1090",
    "M 40 1280 C 280 1280 500 1240 700 1250 C 860 1260 960 1220 1060 1200",
  ];
  const stroke = glow > 0 ? `rgba(246,224,94,${0.6 + glow * 0.4})` : palette.crimson;
  return (
    <g>
      <rect x={-200} y={-200} width={1480} height={2320} fill={palette.parchment} />
      {new Array(40).fill(0).map((_, i) => (
        <circle key={i} cx={random(`pm${i}`) * 1080} cy={random(`pmy${i}`) * 1920} r={20 + random(`pmr${i}`) * 80} fill={palette.parchmentDark} opacity={0.12} />
      ))}
      <rect x={30} y={420} width={1020} height={1100} fill="none" stroke={palette.inkBrown} strokeWidth={6} />
      <rect x={46} y={436} width={988} height={1068} fill="none" stroke={palette.inkBrown} strokeWidth={2} />
      <text x={540} y={500} textAnchor="middle" fontFamily={fonts.label} fontSize={44} fontWeight={700} fill={palette.inkBrown}>
        LONDON MAIN DRAINAGE
      </text>
      {/* the river */}
      <path d={thamesPath} stroke="#7FA6B6" strokeWidth={46} fill="none" strokeLinecap="round" />
      <path d={thamesPath} stroke={palette.inkBrown} strokeWidth={4} fill="none" strokeDasharray="2 0" opacity={0.6} />
      <text x={300} y={1000} fontFamily={fonts.label} fontStyle="italic" fontSize={30} fill={palette.inkBrown}>
        River Thames
      </text>
      {/* street sewers: thin branches */}
      {new Array(36).fill(0).map((_, i) => {
        const bx = 80 + ((i * 131) % 940);
        const north = i % 5 < 3;
        const by = north ? [700, 820, 920][i % 5] + (bx / 1080) * 80 : [1180, 1280][(i % 5) - 3] - (bx / 1080) * 60;
        const len = 80 + random(`bl${i}`) * 120;
        const t = Math.max(0, Math.min(1, branches * 1.4 - (i / 36) * 0.4));
        return (
          <path
            key={i}
            d={`M ${bx} ${by} l ${random(`bx${i}`) * 60 - 30} ${north ? -len : len}`}
            stroke={glow > 0 ? stroke : palette.inkBrown}
            strokeWidth={4}
            strokeDasharray={`${len * 1.1}`}
            strokeDashoffset={len * 1.1 * (1 - t)}
            opacity={0.85}
          />
        );
      })}
      {/* intercepting sewers */}
      {lines.map((d, i) => (
        <g key={i}>
          {glow > 0 && <path d={d} stroke="#FFE88A" strokeWidth={30} fill="none" opacity={glow * 0.35} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - mains} />}
          <path d={d} stroke={stroke} strokeWidth={12} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - mains} />
        </g>
      ))}
      {/* outfalls downriver */}
      {mains > 0.95 && (
        <g>
          <circle cx={1040} cy={860} r={18} fill={palette.inkBrown} />
          <circle cx={1040} cy={1150} r={18} fill={palette.inkBrown} />
        </g>
      )}
      <text x={130} y={640} fontFamily={fonts.label} fontSize={28} fill={palette.inkBrown}>
        Westminster
      </text>
      <text x={470} y={640} fontFamily={fonts.label} fontSize={28} fill={palette.inkBrown}>
        The City
      </text>
      <text x={790} y={640} fontFamily={fonts.label} fontSize={28} fill={palette.inkBrown}>
        East End
      </text>
      {eastDark > 0 && <path d="M 720 560 C 860 540 1030 560 1040 640 C 1050 760 1000 800 860 810 C 740 816 700 760 700 680 C 700 620 690 570 720 560 Z" fill="#3A2A1A" opacity={eastDark * 0.55} />}
      {circle > 0 && (
        <path
          d="M 870 545 C 1060 545 1080 650 1060 740 C 1040 830 900 840 790 830 C 690 820 670 700 690 620 C 710 560 780 545 870 545"
          stroke={palette.crimson}
          strokeWidth={12}
          fill="none"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={1 - circle}
          transform={`rotate(${Math.sin(frame / 30) * 1} 870 690)`}
        />
      )}
      <g transform="translate(940 1400)">
        <circle r={56} fill="none" stroke={palette.inkBrown} strokeWidth={4} />
        <path d="M 0 -50 L 12 0 L 0 50 L -12 0 Z" fill={palette.inkBrown} />
        <text y={-64} textAnchor="middle" fontFamily={fonts.label} fontSize={24} fill={palette.inkBrown}>
          N
        </text>
      </g>
    </g>
  );
};

// Handkerchief held over the nose: a white cloth patch drawn over a character's face.
export const Hanky: React.FC<{x: number; y: number; s?: number; frame: number}> = ({x, y, s = 1, frame}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(frame / 8) * 4})`}>
    <path d="M -34 -14 Q 0 -26 34 -14 L 30 22 Q 0 34 -30 22 Z" fill="#FFFDF7" stroke={INK} strokeWidth={4} />
    <path d="M -20 -4 L 20 -4 M -18 10 L 18 10" stroke="#D9D2C2" strokeWidth={3} />
  </g>
);

