import React from "react";
import {random} from "remotion";
import type {Outfit} from "./Character";
import {INK, fonts, palette} from "../style/theme";

// Dutch Republic, winter 1636-37 (tulip mania): stepped-gable brick houses, frozen canals,
// striped tulips and their bulbs, candlelit taverns, a printing press, a gilt legend frame.

export const DT = {
  skyTop: "#9FB3C8",
  skyLow: "#E4E6E0",
  brick: "#8E3B2A",
  brickDark: "#6E2A1E",
  brickLight: "#A84E36",
  stone: "#E6DCC6",
  ice: "#CFE0EA",
  iceDark: "#9DB8C8",
  snow: "#F6F7F4",
  wood: "#5A3A22",
  woodDark: "#3A2414",
  tavernWall: "#4A3222",
  tavernDark: "#2A1C12",
  black: "#1E1C1E",
  blackTrim: "#0F0E10",
  gilt: "#C99A2E",
  giltLight: "#F2CF6A",
  giltDark: "#7A5A14",
  tulipRed: "#C8283A",
  tulipWhite: "#FFF6EC",
  leaf: "#4E8A4A",
  leafDark: "#2E5E30",
  bulb: "#B98A5A",
  bulbDark: "#8A5E36",
  delft: "#2F5A9A",
  paper: "#EFE3C4",
};

// cast: merchants in black with ruffs (one falling collar), craftsmen, sailor, sweep, historian, Mackay
export const MERCHANT_D: Outfit = {coat: DT.black, coatTrim: DT.blackTrim, hat: "capotain", hatColor: "#1A1818", beard: "pointed", ruff: true, skin: "#F3D3B2"};
export const MERCHANT_D2: Outfit = {coat: "#2A2630", coatTrim: "#141218", hat: "capotain", hatColor: "#201C1C", beard: "mustache", collar: true, hair: "#6A4428", skin: "#F6D9BE"};
export const MERCHANT_D3: Outfit = {coat: "#262626", coatTrim: "#101010", beard: "full", ruff: true, hair: "#8A8A8A", skin: "#F1CFAA"};
export const BURGHER_W: Outfit = {coat: "#3A2E3E", coatTrim: palette.white, hat: "bonnet", hatColor: palette.white, ruff: true, skin: "#F7DCC4"};
export const CRAFTSMAN: Outfit = {coat: "#7A5A3A", coatTrim: "#4E3A24", hat: "sailorCap", hatColor: "#3A4A5A", beard: "mustache", hair: "#5A3A22", skin: "#EBC09A"};
export const SAILOR_D: Outfit = {coat: "#2E4A7A", coatTrim: palette.white, hat: "sailorCap", hatColor: "#B83A2E", beard: "full", skin: "#E9BC94"};
export const SWEEP: Outfit = {coat: "#2A2A2A", coatTrim: "#111", hat: "fedora", hatColor: "#1A1A1A", skin: "#C9B6A6", hair: "#1A1A1A"};
export const HISTORIAN: Outfit = {coat: "#3E5A7A", coatTrim: "#24384E", longHair: "#5A3A26", hair: "#5A3A26", glasses: true, skin: "#F6D9BE", feet: "#2A2A2A"};
export const MACKAY: Outfit = {coat: "#2A2E3A", coatTrim: "#161A22", hair: "#6A4428", skin: "#F6D9BE"};
export const SELLER: Outfit = {coat: "#4A3A2A", coatTrim: "#2A2016", hat: "capotain", hatColor: "#2A2420", beard: "mustache", collar: true, skin: "#F1CFAA"};
export const SINGER: Outfit = {coat: "#8A3A2A", coatTrim: "#E8D6AE", hat: "tudorCap", hatColor: "#2A4A3A", skin: "#F3D3B2", beard: "none", hair: "#A0682E"};

export const WinterSky: React.FC<{w: number; h: number; id: string; top?: string; low?: string}> = ({w, h, id, top = DT.skyTop, low = DT.skyLow}) => (
  <g>
    <defs>
      <linearGradient id={`ws-${id}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={top} />
        <stop offset="0.6" stopColor={low} />
        <stop offset="1" stopColor={low} />
      </linearGradient>
    </defs>
    <rect x={0} y={0} width={w} height={h} fill={`url(#ws-${id})`} />
  </g>
);

export const SnowFall: React.FC<{frame: number; w: number; h: number; count?: number; seed?: string; opacity?: number}> = ({frame, w, h, count = 60, seed = "sn", opacity = 0.85}) => (
  <g opacity={opacity}>
    {new Array(count).fill(0).map((_, i) => {
      const x0 = random(`${seed}x${i}`) * w;
      const sp = 1.4 + random(`${seed}s${i}`) * 2.2;
      const y = ((random(`${seed}y${i}`) * h + frame * sp) % (h + 40)) - 20;
      const x = x0 + Math.sin(frame / 30 + i) * 18;
      return <circle key={i} cx={x} cy={y} r={3 + random(`${seed}r${i}`) * 5} fill="#FFFFFF" />;
    })}
  </g>
);

// Stepped-gable canal house. (x, y) = bottom-left corner.
export const GableHouse: React.FC<{x: number; y: number; w?: number; h?: number; color?: string; seed?: string; lit?: number; steps?: number; snow?: boolean}> = ({
  x,
  y,
  w = 260,
  h = 520,
  color = DT.brick,
  seed = "gh",
  lit = 0,
  steps = 3,
  snow = true,
}) => {
  const body = h * 0.62;
  const gable = h - body;
  const stepW = w / (steps * 2 + 1);
  const stepH = gable / (steps + 1);
  let d = `M ${x} ${y} L ${x} ${y - body}`;
  for (let i = 0; i < steps; i++) d += ` L ${x + stepW * i} ${y - body - stepH * (i + 1)} L ${x + stepW * (i + 1)} ${y - body - stepH * (i + 1)}`;
  d += ` L ${x + stepW * steps} ${y - h} L ${x + w - stepW * steps} ${y - h}`;
  for (let i = steps - 1; i >= 0; i--) d += ` L ${x + w - stepW * (i + 1)} ${y - body - stepH * (i + 1)} L ${x + w - stepW * i} ${y - body - stepH * (i + 1)}`;
  d += ` L ${x + w} ${y - body} L ${x + w} ${y} Z`;
  const rows = 3;
  const cols = w > 220 ? 3 : 2;
  const winW = (w * 0.6) / cols;
  const winH = (body * 0.62) / rows;
  return (
    <g>
      <path d={d} fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {/* brick courses */}
      {new Array(10).fill(0).map((_, i) => (
        <path key={i} d={`M ${x + 6} ${y - 30 - i * (body / 10)} L ${x + w - 6} ${y - 30 - i * (body / 10)}`} stroke={INK} strokeWidth={2} opacity={0.12} />
      ))}
      {/* white stone bands */}
      <rect x={x} y={y - body - 6} width={w} height={14} fill={DT.stone} stroke={INK} strokeWidth={4} />
      {/* windows */}
      {new Array(rows).fill(0).map((_, r) =>
        new Array(cols).fill(0).map((__, c) => {
          const wx = x + w * 0.2 + c * (w * 0.6 / cols) + 6;
          const wy = y - body + 30 + r * (body * 0.75 / rows);
          const on = random(`${seed}${r}${c}`) < lit;
          return (
            <g key={`${r}-${c}`}>
              <rect x={wx} y={wy} width={winW - 12} height={winH - 10} fill={on ? "#FFD98A" : "#2E3A48"} stroke={DT.stone} strokeWidth={6} />
              <path d={`M ${wx + (winW - 12) / 2} ${wy} L ${wx + (winW - 12) / 2} ${wy + winH - 10} M ${wx} ${wy + (winH - 10) / 2} L ${wx + winW - 12} ${wy + (winH - 10) / 2}`} stroke={DT.stone} strokeWidth={3} />
              <rect x={wx} y={wy} width={winW - 12} height={winH - 10} fill="none" stroke={INK} strokeWidth={3} />
            </g>
          );
        }),
      )}
      {/* gable window and hoist beam */}
      <rect x={x + w / 2 - 22} y={y - body - gable * 0.55} width={44} height={56} rx={20} fill="#2E3A48" stroke={DT.stone} strokeWidth={6} />
      <path d={`M ${x + w / 2} ${y - h + 10} L ${x + w / 2} ${y - h - 24} L ${x + w / 2 + 40} ${y - h - 24}`} stroke={INK} strokeWidth={6} fill="none" />
      {/* door */}
      <path d={`M ${x + w * 0.38} ${y} L ${x + w * 0.38} ${y - 96} Q ${x + w * 0.5} ${y - 122} ${x + w * 0.62} ${y - 96} L ${x + w * 0.62} ${y} Z`} fill="#2E4A3A" stroke={INK} strokeWidth={5} />
      {snow && (
        <g fill={DT.snow} stroke={INK} strokeWidth={3}>
          {new Array(steps).fill(0).map((_, i) => (
            <rect key={`l${i}`} x={x + stepW * i - 2} y={y - body - stepH * (i + 1) - 8} width={stepW + 4} height={10} rx={5} />
          ))}
          {new Array(steps).fill(0).map((_, i) => (
            <rect key={`r${i}`} x={x + w - stepW * (i + 1) - 2} y={y - body - stepH * (i + 1) - 8} width={stepW + 4} height={10} rx={5} />
          ))}
          <rect x={x + stepW * steps - 2} y={y - h - 8} width={w - stepW * steps * 2 + 4} height={10} rx={5} />
        </g>
      )}
    </g>
  );
};

export const FrozenCanal: React.FC<{y: number; w: number; h: number; frame: number}> = ({y, w, h, frame}) => (
  <g>
    <rect x={0} y={y} width={w} height={h} fill={DT.ice} stroke={INK} strokeWidth={6} />
    {new Array(7).fill(0).map((_, i) => (
      <path key={i} d={`M ${-60 + i * 180} ${y + 40 + (i % 3) * 50} q 60 -12 140 6`} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.6 + Math.sin(frame / 20 + i) * 0.2} fill="none" />
    ))}
    {new Array(5).fill(0).map((_, i) => (
      <path key={`c${i}`} d={`M ${120 + i * 210} ${y + 30} l 30 50 l -20 40 l 34 50`} stroke={DT.iceDark} strokeWidth={3} fill="none" />
    ))}
  </g>
);

// A tulip; striped red-and-white by default. (x, y) = base of the stem.
export const Tulip: React.FC<{x: number; y: number; s?: number; sway?: number; droop?: number; color?: string; stripe?: string; stem?: number; open?: number}> = ({
  x,
  y,
  s = 1,
  sway = 0,
  droop = 0,
  color = DT.tulipWhite,
  stripe = DT.tulipRed,
  stem = 260,
  open = 0,
}) => {
  const bend = sway * 30 + droop * 120;
  const hx = bend;
  const hy = -stem + droop * 90;
  const st = {stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const};
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M 0 0 Q ${bend * 0.2} ${-stem * 0.5} ${hx} ${hy}`} stroke={DT.leafDark} strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d={`M 0 0 Q ${bend * 0.2} ${-stem * 0.5} ${hx} ${hy}`} stroke={DT.leaf} strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d="M 0 -10 Q -80 -80 -56 -190 Q -20 -110 0 -40 Z" fill={DT.leaf} {...st} />
      <path d="M 0 -10 Q 70 -70 60 -170 Q 22 -100 2 -40 Z" fill={DT.leaf} {...st} />
      <g transform={`translate(${hx} ${hy}) rotate(${sway * 8 + droop * 70})`}>
        <path d={`M -44 0 Q -${54 + open * 20} -70 -${26 + open * 16} -112 L -10 -80 L 0 -120 L 10 -80 L ${26 + open * 16} -112 Q ${54 + open * 20} -70 44 0 Q 0 22 -44 0 Z`} fill={color} {...st} />
        {/* flames */}
        <path d="M -30 -10 Q -40 -60 -24 -96 Q -22 -50 -12 -14 Z" fill={stripe} />
        <path d="M -6 -8 Q -8 -60 0 -110 Q 8 -60 6 -8 Z" fill={stripe} />
        <path d="M 30 -10 Q 40 -60 24 -96 Q 22 -50 12 -14 Z" fill={stripe} />
        <path d={`M -44 0 Q -${54 + open * 20} -70 -${26 + open * 16} -112 L -10 -80 L 0 -120 L 10 -80 L ${26 + open * 16} -112 Q ${54 + open * 20} -70 44 0 Q 0 22 -44 0 Z`} fill="none" {...st} />
      </g>
    </g>
  );
};

// A tulip bulb: papery brown skin, pale tip, roots. bite 0..1 takes a crescent out.
export const Bulb: React.FC<{x: number; y: number; s?: number; rot?: number; bite?: number; glint?: number}> = ({x, y, s = 1, rot = 0, bite = 0, glint = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {new Array(6).fill(0).map((_, i) => (
      <path key={i} d={`M ${-24 + i * 10} 36 q ${-6 + i * 3} 18 ${-4 + i * 2} 30`} stroke="#E8D6AE" strokeWidth={4} fill="none" strokeLinecap="round" />
    ))}
    <path d="M -46 20 Q -54 -20 -14 -52 Q -4 -76 0 -96 Q 4 -76 14 -52 Q 54 -20 46 20 Q 0 50 -46 20 Z" fill={DT.bulb} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -24 -40 Q -36 0 -20 30 M 6 -60 Q 2 -10 8 34 M 26 -36 Q 34 0 24 28" stroke={DT.bulbDark} strokeWidth={4} fill="none" />
    <path d="M -8 -70 Q 0 -90 8 -70 Q 4 -60 0 -58 Q -4 -60 -8 -70 Z" fill="#E8DCC0" stroke={INK} strokeWidth={3} />
    {bite > 0 && <circle cx={40} cy={-14} r={10 + bite * 26} fill="#F4EEDC" stroke={INK} strokeWidth={5} />}
    {glint > 0 && <path d="M -30 -30 Q -26 -14 -32 0" stroke="#FFFFFF" strokeWidth={6} opacity={glint} strokeLinecap="round" fill="none" />}
  </g>
);

export const DelftJar: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -70 0 Q -110 -120 -60 -200 L -44 -240 L 44 -240 L 60 -200 Q 110 -120 70 0 Z" fill="#F6F3EA" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -86 -120 Q 0 -100 86 -120" stroke={DT.delft} strokeWidth={8} fill="none" />
    <path d="M -60 -60 Q -30 -100 0 -70 Q 30 -100 60 -60 Q 30 -30 0 -50 Q -30 -30 -60 -60 Z" fill="none" stroke={DT.delft} strokeWidth={6} />
    <circle cx={0} cy={-60} r={10} fill={DT.delft} />
    <path d="M -50 -200 Q 0 -186 50 -200" stroke={DT.delft} strokeWidth={6} fill="none" />
    <rect x={-50} y={-252} width={100} height={18} rx={6} fill="#F6F3EA" stroke={INK} strokeWidth={6} />
  </g>
);

// Ornate gilt frame around the whole picture: the "legend" device. t 0..1 flies it in.
export const GiltFrame: React.FC<{w: number; h: number; t?: number; inset?: number; thick?: number; id: string}> = ({w, h, t = 1, inset = 34, thick = 58, id}) => {
  const s = 1 + (1 - t) * 0.5;
  const o = t;
  const x0 = inset;
  const y0 = inset;
  const x1 = w - inset;
  const y1 = h - inset;
  const corners: [number, number][] = [
    [x0, y0],
    [x1, y0],
    [x0, y1],
    [x1, y1],
  ];
  return (
    <g opacity={o} transform={`translate(${w / 2} ${h / 2}) scale(${s}) translate(${-w / 2} ${-h / 2})`}>
      <defs>
        <linearGradient id={`gf-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={DT.giltLight} />
          <stop offset="0.5" stopColor={DT.gilt} />
          <stop offset="1" stopColor={DT.giltDark} />
        </linearGradient>
      </defs>
      <path
        d={`M ${x0 - thick} ${y0 - thick} H ${x1 + thick} V ${y1 + thick} H ${x0 - thick} Z M ${x0} ${y0} V ${y1} H ${x1} V ${y0} Z`}
        fill={`url(#gf-${id})`}
        fillRule="evenodd"
        stroke={INK}
        strokeWidth={6}
      />
      <rect x={x0 + 8} y={y0 + 8} width={x1 - x0 - 16} height={y1 - y0 - 16} fill="none" stroke={DT.giltDark} strokeWidth={6} />
      <rect x={x0 - thick / 2} y={y0 - thick / 2} width={x1 - x0 + thick} height={y1 - y0 + thick} fill="none" stroke={DT.giltLight} strokeWidth={4} strokeDasharray="6 14" opacity={0.9} />
      {corners.map(([cx, cy], i) => (
        <g key={i} transform={`translate(${cx} ${cy})`}>
          <circle r={44} fill={DT.gilt} stroke={INK} strokeWidth={6} />
          <path d="M -26 0 Q 0 -30 26 0 Q 0 30 -26 0 Z" fill={DT.giltLight} stroke={INK} strokeWidth={4} />
          <circle r={8} fill={DT.giltDark} />
        </g>
      ))}
      {/* top cartouche */}
      <g transform={`translate(${w / 2} ${y0 - thick / 2})`}>
        <path d="M -90 0 Q -60 -40 0 -36 Q 60 -40 90 0 Q 60 40 0 36 Q -60 40 -90 0 Z" fill={DT.gilt} stroke={INK} strokeWidth={6} />
        <path d="M -40 0 Q 0 -22 40 0 Q 0 22 -40 0 Z" fill={DT.giltLight} stroke={INK} strokeWidth={4} />
      </g>
    </g>
  );
};

// Painted-legend wash inside the frame: warm varnish tone and craquelure.
export const Varnish: React.FC<{w: number; h: number; opacity?: number}> = ({w, h, opacity = 0.22}) => (
  <g opacity={opacity} style={{mixBlendMode: "multiply"}}>
    <rect x={0} y={0} width={w} height={h} fill="#C9962E" />
    {new Array(16).fill(0).map((_, i) => (
      <path key={i} d={`M ${random(`v${i}`) * w} ${random(`vy${i}`) * h} l 40 30 l -10 50 l 30 40`} stroke="#5A3A10" strokeWidth={2} fill="none" />
    ))}
  </g>
);

// Tavern back room: beams, plank walls, hearth glow, a slate of chalked prices.
export const TavernRoom: React.FC<{w: number; h: number; floorY: number; frame: number; slate?: boolean; hearthX?: number}> = ({w, h, floorY, frame, slate = true, hearthX = 860}) => (
  <g>
    <rect x={0} y={0} width={w} height={floorY} fill={DT.tavernWall} />
    {new Array(9).fill(0).map((_, i) => (
      <path key={i} d={`M ${i * 130} 0 L ${i * 130} ${floorY}`} stroke={DT.tavernDark} strokeWidth={5} opacity={0.6} />
    ))}
    <rect x={0} y={120} width={w} height={46} fill={DT.woodDark} stroke={INK} strokeWidth={5} />
    {[140, 520, 900].map((bx) => (
      <rect key={bx} x={bx} y={0} width={44} height={150} fill={DT.woodDark} stroke={INK} strokeWidth={5} />
    ))}
    <rect x={0} y={floorY} width={w} height={h - floorY} fill="#3A2718" />
    {new Array(8).fill(0).map((_, i) => (
      <path key={`f${i}`} d={`M 0 ${floorY + 30 + i * i * 14} L ${w} ${floorY + 30 + i * i * 14}`} stroke={INK} strokeWidth={3} opacity={0.3} />
    ))}
    {/* hearth */}
    <g transform={`translate(${hearthX} ${floorY})`}>
      <rect x={-150} y={-330} width={300} height={330} fill="#6A5A4A" stroke={INK} strokeWidth={6} />
      <rect x={-180} y={-360} width={360} height={40} fill={DT.woodDark} stroke={INK} strokeWidth={6} />
      <path d="M -100 0 L -100 -220 Q 0 -280 100 -220 L 100 0 Z" fill="#1A120C" stroke={INK} strokeWidth={6} />
      {[-40, 0, 40].map((fx, i) => (
        <path
          key={fx}
          d={`M ${fx - 34} -10 Q ${fx - 30 + Math.sin(frame / 4 + i) * 8} -${90 + Math.sin(frame / 3 + i * 2) * 20} ${fx} -${150 + Math.sin(frame / 5 + i) * 26} Q ${fx + 30} -90 ${fx + 34} -10 Z`}
          fill={i === 1 ? "#FFB347" : "#FF7A1A"}
          stroke={INK}
          strokeWidth={4}
        />
      ))}
      <rect x={-80} y={-24} width={160} height={24} rx={10} fill={DT.woodDark} stroke={INK} strokeWidth={4} />
    </g>
    {slate && (
      <g transform="translate(120 300)">
        <rect x={0} y={0} width={300} height={220} rx={8} fill="#2E3432" stroke={DT.wood} strokeWidth={16} />
        <rect x={0} y={0} width={300} height={220} rx={8} fill="none" stroke={INK} strokeWidth={4} />
        {new Array(4).fill(0).map((_, i) => (
          <g key={i} stroke="#E8E8E0" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.85}>
            <path d={`M 30 ${44 + i * 44} q 14 -16 28 0 q 14 16 28 0`} />
            <path d={`M 120 ${44 + i * 44} l 30 0 m 14 0 l 40 0 m 14 0 l 30 0`} />
          </g>
        ))}
      </g>
    )}
  </g>
);

export const Tankard: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M 34 -70 Q 70 -66 66 -36 Q 62 -12 34 -16" stroke={INK} strokeWidth={16} fill="none" />
    <path d="M 34 -70 Q 70 -66 66 -36 Q 62 -12 34 -16" stroke="#9AA0A4" strokeWidth={8} fill="none" />
    <rect x={-40} y={-90} width={78} height={90} rx={8} fill="#9AA0A4" stroke={INK} strokeWidth={6} />
    <path d="M -44 -96 Q 0 -112 42 -96 L 42 -84 L -44 -84 Z" fill="#B8BEC2" stroke={INK} strokeWidth={5} />
    <path d="M -24 -76 L -24 -12" stroke="#FFFFFF" strokeWidth={6} opacity={0.4} />
  </g>
);

// A slip of paper (a promise to pay). Scribbles, a small seal.
export const PaperSlip: React.FC<{x: number; y: number; s?: number; rot?: number; seal?: boolean; color?: string}> = ({x, y, s = 1, rot = 0, seal = true, color = DT.paper}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-60} y={-40} width={120} height={80} fill={color} stroke={INK} strokeWidth={5} />
    {[-18, -2, 14].map((ly) => (
      <path key={ly} d={`M -44 ${ly} q 10 -6 20 0 q 10 6 20 0 q 10 -6 20 0 q 10 6 20 0`} stroke={palette.inkBrown} strokeWidth={3} fill="none" />
    ))}
    {seal && <circle cx={38} cy={26} r={10} fill={palette.crimson} stroke={INK} strokeWidth={3} />}
  </g>
);

export const Windmill: React.FC<{x: number; y: number; s?: number; frame: number; color?: string}> = ({x, y, s = 1, frame, color = "#5A4A3E"}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -70 0 L -46 -300 L 46 -300 L 70 0 Z" fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -60 -300 Q 0 -380 60 -300 Z" fill="#3A2E26" stroke={INK} strokeWidth={6} />
    <rect x={-16} y={-70} width={32} height={70} fill="#2A2018" stroke={INK} strokeWidth={4} />
    <g transform={`translate(0 -320) rotate(${frame * 1.6})`}>
      {[0, 90, 180, 270].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <rect x={-6} y={-250} width={12} height={250} fill={DT.woodDark} stroke={INK} strokeWidth={3} />
          <rect x={6} y={-240} width={44} height={180} fill="#E8DCC0" stroke={INK} strokeWidth={4} />
          {[0, 1, 2, 3].map((k) => (
            <path key={k} d={`M 6 ${-220 + k * 44} L 50 ${-220 + k * 44}`} stroke={INK} strokeWidth={2} opacity={0.5} />
          ))}
        </g>
      ))}
      <circle r={16} fill="#3A2E26" stroke={INK} strokeWidth={5} />
    </g>
  </g>
);

// Wooden hand press with a platen lever. pull 0..1 lowers the platen.
export const PrintingPress: React.FC<{x: number; y: number; s?: number; pull: number}> = ({x, y, s = 1, pull}) => {
  const st = {stroke: INK, strokeWidth: 6, strokeLinejoin: "round" as const};
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-200} y={-560} width={50} height={560} fill={DT.wood} {...st} />
      <rect x={150} y={-560} width={50} height={560} fill={DT.wood} {...st} />
      <rect x={-220} y={-600} width={440} height={60} fill={DT.woodDark} {...st} />
      <rect x={-150} y={-380} width={300} height={40} fill={DT.woodDark} {...st} />
      {/* screw */}
      <rect x={-16} y={-540} width={32} height={150 + pull * 30} fill="#8A8A8A" {...st} />
      {/* platen */}
      <rect x={-110} y={-390 + pull * 40} width={220} height={30} fill="#6A6A6A" {...st} />
      {/* bed with sheet */}
      <rect x={-180} y={-300} width={360} height={36} fill={DT.wood} {...st} />
      <rect x={-120} y={-318} width={240} height={20} fill={DT.paper} stroke={INK} strokeWidth={4} />
      {/* lever */}
      <g transform={`translate(16 -470) rotate(${-20 + pull * 70})`}>
        <rect x={0} y={-10} width={230} height={20} rx={10} fill={DT.woodDark} {...st} />
        <circle cx={230} cy={0} r={18} fill={DT.wood} {...st} />
      </g>
      <rect x={-200} y={-120} width={400} height={30} fill={DT.woodDark} {...st} />
    </g>
  );
};

// A 1637 pamphlet: title block, woodcut of a tulip and a jester's cap, text lines.
export const Pamphlet: React.FC<{x: number; y: number; s?: number; rot?: number; frame?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-150} y={-210} width={300} height={420} fill={DT.paper} stroke={INK} strokeWidth={6} />
    <rect x={-120} y={-180} width={240} height={30} fill="none" stroke={palette.inkBrown} strokeWidth={3} />
    <path d="M -100 -165 L 100 -165" stroke={palette.inkBrown} strokeWidth={10} />
    <rect x={-110} y={-130} width={220} height={190} fill="#F6EED6" stroke={palette.inkBrown} strokeWidth={4} />
    {/* woodcut tulip */}
    <path d="M 0 40 L 0 -40" stroke={palette.inkBrown} strokeWidth={6} />
    <path d="M -30 -40 Q -36 -90 -16 -110 L 0 -86 L 16 -110 Q 36 -90 30 -40 Q 0 -26 -30 -40 Z" fill="none" stroke={palette.inkBrown} strokeWidth={5} />
    {/* jester's cap */}
    <g transform="translate(-58 0)">
      <path d="M -30 30 Q -40 -10 -50 -20 Q -20 -6 0 -30 Q 20 -6 50 -20 Q 40 -10 30 30 Z" fill="none" stroke={palette.inkBrown} strokeWidth={4} />
      {[-50, 0, 50].map((bx) => (
        <circle key={bx} cx={bx} cy={bx === 0 ? -34 : -22} r={6} fill={palette.inkBrown} />
      ))}
    </g>
    {new Array(5).fill(0).map((_, i) => (
      <path key={i} d={`M -110 ${90 + i * 22} L ${90 - (i % 2) * 40} ${90 + i * 22}`} stroke={palette.inkBrown} strokeWidth={5} opacity={0.75} />
    ))}
  </g>
);

// Small stamp-style verdict on art (MYTH / REAL).
export const VerdictStamp: React.FC<{x: number; y: number; t: number; text: string; color?: string; rot?: number; s?: number}> = ({x, y, t, text, color = palette.crimson, rot = -12, s = 1}) =>
  t <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * (2.2 - Math.min(1, t) * 1.2)})`} opacity={Math.min(1, t)}>
      <rect x={-text.length * 40 - 30} y={-72} width={text.length * 80 + 60} height={144} rx={16} fill="none" stroke={color} strokeWidth={13} />
      <text x={0} y={36} textAnchor="middle" fontFamily={fonts.label} fontSize={104} fontWeight={900} fill={color}>
        {text}
      </text>
    </g>
  );

// Herring on a plate.
export const Herring: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -70 0 Q -20 -30 50 -6 L 80 -26 L 72 0 L 80 26 L 50 6 Q -20 30 -70 0 Z" fill="#A9B4BC" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -40 -8 Q 0 -18 40 -4" stroke="#6A7A86" strokeWidth={4} fill="none" />
    <circle cx={-50} cy={-4} r={5} fill={INK} />
  </g>
);

// Rope coil seen from the side.
export const RopeCoil: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2, 3].map((i) => (
      <ellipse key={i} cx={0} cy={-i * 22} rx={110 - i * 6} ry={30} fill="#B8935A" stroke={INK} strokeWidth={5} />
    ))}
    <ellipse cx={0} cy={-66} rx={40} ry={12} fill="#6A5234" stroke={INK} strokeWidth={4} />
  </g>
);

// Bound archive volume (spine out) and an open record.
export const RecordBook: React.FC<{x: number; y: number; w?: number; h?: number; color?: string}> = ({x, y, w = 70, h = 260, color = "#6A3A2A"}) => (
  <g>
    <rect x={x} y={y - h} width={w} height={h} rx={4} fill={color} stroke={INK} strokeWidth={5} />
    <path d={`M ${x + 8} ${y - h + 30} L ${x + w - 8} ${y - h + 30} M ${x + 8} ${y - 40} L ${x + w - 8} ${y - 40}`} stroke={DT.gilt} strokeWidth={5} />
    <rect x={x + 14} y={y - h * 0.62} width={w - 28} height={40} fill={DT.paper} stroke={INK} strokeWidth={3} />
  </g>
);

export const GreenLamp: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-50} y={-14} width={100} height={14} rx={6} fill="#B8935A" stroke={INK} strokeWidth={5} />
    <rect x={-6} y={-130} width={12} height={120} fill="#B8935A" stroke={INK} strokeWidth={4} />
    <path d="M -90 -130 Q 0 -190 90 -130 Z" fill="#2E7A4A" stroke={INK} strokeWidth={6} />
    <path d="M -80 -132 L 80 -132" stroke="#FFE9A8" strokeWidth={6} />
  </g>
);
