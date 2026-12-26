import React from "react";
import {random} from "remotion";
import {INK, palette} from "../style/theme";
import type {Outfit} from "./Character";

// Central Mexico around 1500-1550 (and a late-colonial street for later beats):
// cacao beans and pods, reed-mat market stalls, canal canoes, snow-capped volcanoes,
// tamales, tomatoes, turkeys, cotton cloaks, a metate, clay jars and lamps.

export const MX = {
  lake: "#3E8E8A",
  lakeDeep: "#2B6A6C",
  reed: "#C9A45E",
  reedDark: "#9C7A3C",
  mat: "#D9B77A",
  matLine: "#A8834A",
  adobe: "#D6A773",
  adobeShade: "#B6834F",
  plaster: "#EFE3CC",
  stone: "#B9A68A",
  stoneShade: "#8E7C62",
  volcano: "#7C8AA0",
  volcanoFar: "#9BA8BC",
  snow: "#F6F8FF",
  jungle: "#2E6B3A",
  jungleDark: "#1F4A2A",
  leaf: "#4C9A48",
  bean: "#6B3A22",
  beanLight: "#8E5434",
  beanDark: "#4A2414",
  pulp: "#F4EEDC",
  pod: "#C9772E",
  podRipe: "#D9A12E",
  podRed: "#B4452E",
  clay: "#B5643A",
  clayDark: "#8A4526",
  cotton: "#F5EEDC",
  turquoise: "#2FA39A",
  chocolate: "#5A2E1A",
  froth: "#C79A6E",
};

export const SKIN_MX = "#B77A4E";
export const SKIN_MX2 = "#9E6540";
export const SKIN_MX3 = "#C98C60";

export const CHEAT: Outfit = {coat: "#E9DFC6", coatTrim: "#6A4A2C", hair: "#16100C", skin: SKIN_MX2, tunic: true, feet: "#7A5234"};
export const BUYER: Outfit = {coat: "#F2EAD6", coatTrim: "#B83A2E", hair: "#16100C", skin: SKIN_MX, tunic: true, feet: "#7A5234"};
export const BUYER2: Outfit = {coat: "#EDE2C4", coatTrim: "#2F7A8A", hair: "#16100C", skin: SKIN_MX3, tunic: true, feet: "#7A5234"};
export const VENDOR: Outfit = {coat: "#F4ECD8", coatTrim: "#C2342B", hair: "#16100C", skin: SKIN_MX, tunic: true, robe: true, feet: "#7A5234"};
export const VENDOR2: Outfit = {coat: "#EFE6CF", coatTrim: "#2FA39A", hair: "#16100C", skin: SKIN_MX3, tunic: true, robe: true, feet: "#7A5234"};
export const MERCHANT: Outfit = {coat: "#2F7A8A", coatTrim: "#E8D6AE", hair: "#16100C", skin: SKIN_MX2, tunic: true, earDiscs: true, feet: "#7A5234"};
export const NOBLE: Outfit = {coat: "#2FA39A", coatTrim: "#C2342B", hair: "#16100C", skin: SKIN_MX, tunic: true, earDiscs: true, feet: "#C9A45E"};
export const WARRIOR: Outfit = {coat: "#F0E6CC", coatTrim: "#B83A2E", hair: "#16100C", skin: SKIN_MX2, tunic: true, feet: "#7A5234"};
export const CITY_BUYER: Outfit = {coat: "#6A4A8A", coatTrim: "#E8D6AE", hat: "fedora", hatColor: "#3A2A1A", skin: SKIN_MX, feet: "#3A2414"};
export const CITY_VENDOR: Outfit = {coat: "#C2342B", coatTrim: "#F4ECD8", hair: "#16100C", skin: SKIN_MX2, robe: true, feet: "#3A2414"};

const s6 = {stroke: INK, strokeWidth: 6, strokeLinejoin: "round" as const, strokeLinecap: "round" as const};

// ---------- cacao ----------
// One cacao bean: almond-shaped, glossy brown, with a centre seam. `fake` greys it slightly; `crack` splits it.
export const Bean: React.FC<{x: number; y: number; s?: number; rot?: number; glint?: number; fake?: boolean; crack?: number; filler?: string}> = ({
  x,
  y,
  s = 1,
  rot = 0,
  glint = 0,
  fake = false,
  crack = 0,
  filler = "#9A9488",
}) => {
  const body = fake ? "#7A4A30" : MX.bean;
  const half = (side: -1 | 1) => (
    <g transform={`translate(${side * crack * 26} ${-crack * 10}) rotate(${side * crack * 24})`}>
      <path
        d={side === -1 ? "M 0 -30 Q -24 -26 -24 0 Q -24 26 0 30 Z" : "M 0 -30 Q 24 -26 24 0 Q 24 26 0 30 Z"}
        fill={body}
        stroke={INK}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      {crack > 0.05 && <path d={side === -1 ? "M 0 -26 Q -16 0 0 26 Z" : "M 0 -26 Q 16 0 0 26 Z"} fill={filler} stroke={INK} strokeWidth={2} />}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {crack > 0.02 ? (
        <>
          {half(-1)}
          {half(1)}
        </>
      ) : (
        <>
          <ellipse cx={0} cy={0} rx={24} ry={31} fill={body} stroke={INK} strokeWidth={4} />
          <path d="M 0 -26 Q 6 0 0 26" stroke={MX.beanDark} strokeWidth={4} fill="none" />
          <path d="M -12 -16 Q -16 -2 -11 10" stroke={MX.beanLight} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.9} />
        </>
      )}
      {glint > 0 && (
        <g opacity={glint} transform="translate(12 -18)">
          <path d="M 0 -22 L 4 0 L 0 22 L -4 0 Z" fill="#FFF6D0" />
          <path d="M -22 0 L 0 4 L 22 0 L 0 -4 Z" fill="#FFF6D0" />
        </g>
      )}
    </g>
  );
};

// A pile of beans: n beans heaped in a rough mound, revealed up to `shown` (0..1).
export const BeanPile: React.FC<{x: number; y: number; n: number; w?: number; s?: number; shown?: number; seed?: string; rows?: boolean}> = ({
  x,
  y,
  n,
  w = 240,
  s = 1,
  shown = 1,
  seed = "bp",
  rows = false,
}) => {
  const count = Math.round(n * shown);
  return (
    <g transform={`translate(${x} ${y})`}>
      {new Array(count).fill(0).map((_, i) => {
        if (rows) {
          const per = 10;
          const bx = ((i % per) - (per - 1) / 2) * (w / per);
          const by = -Math.floor(i / per) * 44 * s;
          return <Bean key={i} x={bx} y={by} s={0.62 * s} rot={(random(`${seed}r${i}`) - 0.5) * 40} />;
        }
        const t = i / Math.max(1, n);
        const a = random(`${seed}a${i}`) - 0.5;
        const layer = Math.floor(Math.sqrt(t) * 6);
        const spread = w * (1 - layer / 7) * 0.5;
        return <Bean key={i} x={a * spread * 2} y={-layer * 22 * s - random(`${seed}b${i}`) * 10} s={0.55 * s} rot={(random(`${seed}r${i}`) - 0.5) * 140} />;
      })}
    </g>
  );
};

// A cacao pod: ridged football shape on a short stem. `open` 0..1 splits it to show beans in pulp.
export const Pod: React.FC<{x: number; y: number; s?: number; rot?: number; color?: string; open?: number; glint?: number}> = ({
  x,
  y,
  s = 1,
  rot = 0,
  color = MX.pod,
  open = 0,
  glint = 0,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M 0 -78 L 0 -96" stroke="#5A3A22" strokeWidth={10} strokeLinecap="round" />
    {open > 0.02 ? (
      <g>
        <g transform={`translate(${-open * 34} 0) rotate(${-open * 18})`}>
          <path d="M 0 -80 Q -52 -60 -50 0 Q -46 60 0 84 Z" fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <path d="M -8 -74 Q -40 -50 -36 4 Q -30 56 -8 76 Z" fill={MX.pulp} />
        </g>
        <g transform={`translate(${open * 34} 0) rotate(${open * 18})`}>
          <path d="M 0 -80 Q 52 -60 50 0 Q 46 60 0 84 Z" fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <path d="M 8 -74 Q 40 -50 36 4 Q 30 56 8 76 Z" fill={MX.pulp} />
        </g>
        <g opacity={Math.min(1, open * 1.5)}>
          <ellipse cx={0} cy={0} rx={30} ry={70} fill={MX.pulp} stroke={INK} strokeWidth={4} />
          {[-48, -24, 0, 24, 48].map((by, i) => (
            <g key={by}>
              <ellipse cx={-10} cy={by} rx={12} ry={14} fill="#E9D2B4" stroke={INK} strokeWidth={3} />
              <ellipse cx={11} cy={by + 10} rx={12} ry={14} fill={i % 2 ? "#DCC2A0" : "#E9D2B4"} stroke={INK} strokeWidth={3} />
            </g>
          ))}
        </g>
      </g>
    ) : (
      <g>
        <path d="M 0 -80 Q 56 -62 52 0 Q 48 62 0 86 Q -48 62 -52 0 Q -56 -62 0 -80 Z" fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        {[-30, -12, 12, 30].map((rx) => (
          <path key={rx} d={`M ${rx * 0.4} -76 Q ${rx * 1.3} 0 ${rx * 0.4} 80`} stroke={INK} strokeOpacity={0.35} strokeWidth={4} fill="none" />
        ))}
        <path d="M -30 -40 Q -36 0 -26 36" stroke="#FFE2A0" strokeOpacity={0.6} strokeWidth={8} fill="none" strokeLinecap="round" />
      </g>
    )}
    {glint > 0 && (
      <g opacity={glint} transform="translate(26 -40)">
        <path d="M 0 -30 L 5 0 L 0 30 L -5 0 Z" fill="#FFF6D0" />
        <path d="M -30 0 L 0 5 L 30 0 L 0 -5 Z" fill="#FFF6D0" />
      </g>
    )}
  </g>
);

// A cacao tree: a leaning trunk with pods growing straight off it, and a canopy of big leaves that sway.
export const CacaoTree: React.FC<{x: number; y: number; s?: number; frame: number; seed?: string; glint?: number; openIdx?: number; open?: number}> = ({
  x,
  y,
  s = 1,
  frame,
  seed = "ct",
  glint = 0,
  openIdx = -1,
  open = 0,
}) => {
  const sway = Math.sin(frame / 22) * 3;
  const pods: [number, number, number, string][] = [
    [-34, -220, -14, MX.pod],
    [40, -300, 12, MX.podRipe],
    [-38, -390, -8, MX.podRed],
    [36, -470, 16, MX.pod],
    [-20, -150, -20, MX.podRipe],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -40 0 Q -30 -300 -10 -560 L 26 -560 Q 20 -300 40 0 Z" fill="#6E4A2E" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M -14 -60 Q -8 -260 0 -520" stroke="#8A6040" strokeWidth={8} fill="none" opacity={0.7} />
      <g transform={`rotate(${sway} 0 -560)`}>
        <path d="M 0 -540 Q -160 -620 -280 -600" stroke="#6E4A2E" strokeWidth={18} fill="none" strokeLinecap="round" />
        <path d="M 6 -540 Q 170 -640 290 -610" stroke="#6E4A2E" strokeWidth={18} fill="none" strokeLinecap="round" />
        {new Array(16).fill(0).map((_, i) => {
          const a = random(`${seed}l${i}`);
          const lx = (a - 0.5) * 620;
          const ly = -600 - random(`${seed}m${i}`) * 220;
          const r = (random(`${seed}n${i}`) - 0.5) * 80 + Math.sin(frame / 18 + i) * 4;
          return (
            <g key={i} transform={`translate(${lx} ${ly}) rotate(${r})`}>
              <path d="M 0 0 Q 50 -40 120 0 Q 50 40 0 0 Z" fill={i % 3 ? MX.leaf : MX.jungle} stroke={INK} strokeWidth={5} />
              <path d="M 4 0 L 112 0" stroke={MX.jungleDark} strokeWidth={3} />
            </g>
          );
        })}
      </g>
      {pods.map(([px, py, pr, c], i) => (
        <Pod key={i} x={px} y={py} s={0.85} rot={pr + Math.sin(frame / 20 + i) * 1.5} color={c} open={i === openIdx ? open : 0} glint={glint * (i % 2 ? 1 : 0.6)} />
      ))}
    </g>
  );
};

// ---------- the market ----------
export const ReedMat: React.FC<{x: number; y: number; w: number; h: number; color?: string}> = ({x, y, w, h, color = MX.mat}) => (
  <g>
    <path d={`M ${x - w / 2} ${y} L ${x + w / 2} ${y} L ${x + w / 2 + 40} ${y + h} L ${x - w / 2 - 40} ${y + h} Z`} fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {new Array(Math.floor(w / 36)).fill(0).map((_, i) => {
      const t = (i + 0.5) / Math.floor(w / 36);
      const x0 = x - w / 2 + t * w;
      const x1 = x - w / 2 - 40 + t * (w + 80);
      return <path key={i} d={`M ${x0} ${y + 4} L ${x1} ${y + h - 4}`} stroke={MX.matLine} strokeWidth={3} />;
    })}
    {new Array(Math.floor(h / 22)).fill(0).map((_, i) => {
      const t = (i + 0.5) / Math.floor(h / 22);
      return <path key={`h${i}`} d={`M ${x - w / 2 - 40 * t} ${y + t * h} L ${x + w / 2 + 40 * t} ${y + t * h}`} stroke={MX.matLine} strokeWidth={2} opacity={0.6} />;
    })}
  </g>
);

// Reed-roofed market stall on four poles.
export const ReedStall: React.FC<{x: number; y: number; w?: number; s?: number; frame?: number; cloth?: string}> = ({x, y, w = 360, s = 1, frame = 0, cloth = "#C2342B"}) => {
  const flap = Math.sin(frame / 12) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-w / 2} y={-300} width={14} height={300} fill={palette.wood} {...s6} />
      <rect x={w / 2 - 14} y={-300} width={14} height={300} fill={palette.wood} {...s6} />
      <path d={`M ${-w / 2 - 40} -300 L 0 -370 L ${w / 2 + 40} -300 L ${w / 2 + 50} -276 L ${-w / 2 - 50} -276 Z`} fill={MX.reed} {...s6} />
      {new Array(12).fill(0).map((_, i) => {
        const t = i / 11;
        return <path key={i} d={`M ${(t - 0.5) * 40} -364 L ${(t - 0.5) * (w + 90)} -282`} stroke={MX.reedDark} strokeWidth={3} />;
      })}
      <path d={`M ${-w / 2 - 50} -276 L ${w / 2 + 50} -276 L ${w / 2 + 50} ${-246 + flap} L ${-w / 2 - 50} ${-246 + flap} Z`} fill={cloth} {...s6} />
      {new Array(8).fill(0).map((_, i) => (
        <path key={i} d={`M ${-w / 2 - 40 + i * ((w + 80) / 7)} ${-246 + flap} l 10 14 l 10 -14`} fill={palette.gold} stroke={INK} strokeWidth={3} />
      ))}
    </g>
  );
};

// Two snow-capped volcanoes on the horizon.
export const Volcanoes: React.FC<{y: number; w: number; frame: number}> = ({y, w, frame}) => {
  const cone = (cx: number, cw: number, ch: number, color: string, k: number) => (
    <g>
      <path d={`M ${cx - cw / 2} ${y} Q ${cx - cw * 0.2} ${y - ch * 0.72} ${cx - cw * 0.1} ${y - ch} L ${cx + cw * 0.1} ${y - ch} Q ${cx + cw * 0.2} ${y - ch * 0.72} ${cx + cw / 2} ${y} Z`} fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path
        d={`M ${cx - cw * 0.17} ${y - ch * 0.8} Q ${cx - cw * 0.11} ${y - ch * 0.96} ${cx - cw * 0.1} ${y - ch} L ${cx + cw * 0.1} ${y - ch} Q ${cx + cw * 0.11} ${y - ch * 0.96} ${cx + cw * 0.17} ${y - ch * 0.8} L ${cx + cw * 0.1} ${y - ch * 0.74} L ${cx + cw * 0.04} ${y - ch * 0.82} L ${cx - cw * 0.03} ${y - ch * 0.72} L ${cx - cw * 0.1} ${y - ch * 0.8} Z`}
        fill={MX.snow}
        stroke={INK}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      {k > 0 && <ellipse cx={cx + Math.sin(frame / 30) * 6} cy={y - ch - 30 - (frame % 120) * 0.2} rx={40 + (frame % 120) * 0.2} ry={16} fill="#E8ECF4" opacity={0.6 - (frame % 120) / 260} />}
    </g>
  );
  return (
    <g>
      {cone(w * 0.28, 520, 360, MX.volcanoFar, 1)}
      {cone(w * 0.74, 480, 300, MX.volcano, 0)}
    </g>
  );
};

// A canal of teal water with drifting ripples and a dugout canoe.
export const Canal: React.FC<{y: number; w: number; h: number; frame: number; canoeX?: number}> = ({y, w, h, frame, canoeX}) => (
  <g>
    <rect x={-20} y={y} width={w + 40} height={h} fill={MX.lake} stroke={INK} strokeWidth={5} />
    {new Array(10).fill(0).map((_, i) => {
      const rx = ((i * 173 + frame * 1.2) % (w + 200)) - 100;
      const ry = y + 14 + ((i * 37) % Math.max(10, h - 28));
      return <path key={i} d={`M ${rx} ${ry} q 20 -6 40 0`} stroke="#BFE6DE" strokeWidth={4} fill="none" opacity={0.7} strokeLinecap="round" />;
    })}
    {canoeX !== undefined && (
      <g transform={`translate(${canoeX} ${y + h * 0.45 + Math.sin(frame / 10) * 3})`}>
        <path d="M -130 -10 Q 0 30 130 -10 L 116 12 Q 0 40 -116 12 Z" fill="#6E4A2E" {...s6} />
        <ellipse cx={-30} cy={-24} rx={34} ry={22} fill={MX.podRipe} stroke={INK} strokeWidth={4} />
        <ellipse cx={20} cy={-22} rx={30} ry={20} fill="#C2342B" stroke={INK} strokeWidth={4} />
        <path d="M 80 -10 L 120 -120" stroke="#5A3A22" strokeWidth={8} strokeLinecap="round" />
      </g>
    )}
  </g>
);

// A distant temple platform (stepped pyramid) for the skyline.
export const StepTemple: React.FC<{x: number; y: number; s?: number; color?: string}> = ({x, y, s = 1, color = MX.plaster}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={-200 + i * 36} y={-60 - i * 56} width={400 - i * 72} height={60} fill={i % 2 ? MX.stone : color} stroke={INK} strokeWidth={5} />
    ))}
    <rect x={-22} y={-284} width={44} height={224} fill={MX.stoneShade} stroke={INK} strokeWidth={4} />
    <rect x={-70} y={-330} width={140} height={60} fill="#C2342B" stroke={INK} strokeWidth={5} />
    <path d="M -80 -330 L 0 -370 L 80 -330 Z" fill={MX.reed} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  </g>
);

// ---------- goods ----------
export const Jar: React.FC<{x: number; y: number; s?: number; color?: string; rot?: number}> = ({x, y, s = 1, color = MX.clay, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -34 -150 L 34 -150 L 30 -122 Q 90 -100 86 -46 Q 80 0 0 4 Q -80 0 -86 -46 Q -90 -100 -30 -122 Z" fill={color} {...s6} />
    <ellipse cx={0} cy={-150} rx={38} ry={10} fill={MX.clayDark} stroke={INK} strokeWidth={5} />
    <path d="M -76 -66 Q 0 -44 76 -66" stroke="#F0D2A8" strokeWidth={6} fill="none" opacity={0.8} />
    <path d="M -60 -84 l 14 -12 l 14 12 l 14 -12 l 14 12 l 14 -12 l 14 12 l 14 -12 l 14 12" stroke="#2A1A10" strokeWidth={4} fill="none" />
  </g>
);

export const Basket: React.FC<{x: number; y: number; w?: number; h?: number; children?: React.ReactNode}> = ({x, y, w = 200, h = 90, children}) => (
  <g transform={`translate(${x} ${y})`}>
    {children}
    <path d={`M ${-w / 2} ${-h} L ${w / 2} ${-h} L ${w / 2 - 20} 0 L ${-w / 2 + 20} 0 Z`} fill={MX.reed} {...s6} />
    {[0.25, 0.5, 0.75].map((t) => (
      <path key={t} d={`M ${-w / 2 + 20 * t} ${-h + h * t} L ${w / 2 - 20 * t} ${-h + h * t}`} stroke={MX.reedDark} strokeWidth={4} />
    ))}
    {new Array(7).fill(0).map((_, i) => (
      <path key={i} d={`M ${-w / 2 + (w / 6) * i} ${-h} L ${-w / 2 + 20 + ((w - 40) / 6) * i} 0`} stroke={MX.reedDark} strokeWidth={3} />
    ))}
    <ellipse cx={0} cy={-h} rx={w / 2} ry={12} fill="none" stroke={INK} strokeWidth={6} />
  </g>
);

export const Tamale: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -70 0 Q -40 -34 0 -36 Q 40 -34 70 0 Q 40 30 0 32 Q -40 30 -70 0 Z" fill="#E6C98A" {...s6} />
    <path d="M -70 0 L -100 -14 L -96 14 Z" fill="#D9B870" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 70 0 L 100 -14 L 96 14 Z" fill="#D9B870" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -50 -12 Q 0 -24 50 -12 M -54 10 Q 0 0 54 10" stroke="#B8954E" strokeWidth={4} fill="none" />
  </g>
);

export const Tomato: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -50 0 Q -54 -46 -12 -50 Q 0 -44 12 -50 Q 54 -46 50 0 Q 46 42 0 44 Q -46 42 -50 0 Z" fill="#D8402E" {...s6} />
    <path d="M -26 -26 Q -34 -8 -28 8" stroke="#FF9A80" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.8} />
    <path d="M 0 -50 l -16 -10 l 10 4 l 6 -16 l 6 16 l 10 -4 Z" fill="#3E8A3A" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

export const Rabbit: React.FC<{x: number; y: number; s?: number; frame: number; blink?: number}> = ({x, y, s = 1, frame, blink = 0}) => {
  const tw = Math.sin(frame / 3) * (Math.sin(frame / 25) > 0.4 ? 3 : 0);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -10 -110 Q -40 -230 -14 -240 Q 10 -230 6 -110 Z" fill="#B8987A" {...s6} />
      <path d="M 24 -110 Q 30 -230 58 -232 Q 74 -220 42 -108 Z" fill="#B8987A" {...s6} />
      <path d="M -4 -130 Q -24 -210 -14 -222" stroke="#E8B8A8" strokeWidth={8} fill="none" strokeLinecap="round" />
      <ellipse cx={-10} cy={-20} rx={96} ry={62} fill="#B8987A" {...s6} />
      <ellipse cx={30} cy={-92} rx={58} ry={52} fill="#C6A88A" {...s6} />
      <ellipse cx={52} cy={-100} rx={9} ry={blink > 0.5 ? 2 : 10} fill={INK} />
      <ellipse cx={84 + tw * 0.3} cy={-78} rx={9} ry={7} fill="#E8908A" stroke={INK} strokeWidth={3} />
      <path d={`M 84 -76 l 30 ${-6 + tw} M 84 -74 l 30 ${6 + tw}`} stroke={INK} strokeWidth={2} />
      <circle cx={-104} cy={-30} r={20} fill="#F4ECE0" stroke={INK} strokeWidth={5} />
    </g>
  );
};

// A plump turkey hen with a bobbing head; `strut` 0..1 animates the step.
export const Turkey: React.FC<{x: number; y: number; s?: number; frame: number; facing?: 1 | -1; strut?: number; blink?: number}> = ({x, y, s = 1, frame, facing = 1, strut = 0, blink = 0}) => {
  const ph = (frame / 6) * strut;
  const bob = Math.sin(ph * 2) * 8 * strut;
  const leg = Math.sin(ph) * 16 * strut;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`}>
      <path d={`M -10 -60 l ${-leg} 60 M 24 -60 l ${leg} 60`} stroke="#C98A3A" strokeWidth={9} strokeLinecap="round" />
      <g transform={`translate(0 ${bob * 0.4})`}>
        {new Array(7).fill(0).map((_, i) => (
          <path key={i} d={`M -60 -110 Q ${-150 - i * 4} ${-200 + i * 26} ${-110 + i * 6} ${-60 + i * 6}`} stroke={INK} strokeWidth={34} fill="none" strokeLinecap="round" />
        ))}
        {new Array(7).fill(0).map((_, i) => (
          <path key={`c${i}`} d={`M -60 -110 Q ${-150 - i * 4} ${-200 + i * 26} ${-110 + i * 6} ${-60 + i * 6}`} stroke={i % 2 ? "#6A4A2E" : "#4A3424"} strokeWidth={24} fill="none" strokeLinecap="round" />
        ))}
        <ellipse cx={0} cy={-110} rx={92} ry={66} fill="#4A3424" {...s6} />
        <path d="M -60 -120 Q 0 -150 60 -110" stroke="#7A9A8A" strokeWidth={6} fill="none" opacity={0.8} />
        <path d="M -50 -96 Q 0 -120 50 -90" stroke="#8A6A44" strokeWidth={5} fill="none" />
      </g>
      <g transform={`translate(0 ${bob})`}>
        <path d="M 60 -130 Q 90 -170 84 -220" stroke={INK} strokeWidth={30} fill="none" strokeLinecap="round" />
        <path d="M 60 -130 Q 90 -170 84 -220" stroke="#8AA6B8" strokeWidth={20} fill="none" strokeLinecap="round" />
        <circle cx={86} cy={-228} r={26} fill="#9AB6C4" {...s6} />
        <circle cx={94} cy={-236} r={6} fill={INK} transform={blink > 0.5 ? "scale(1 0.2)" : undefined} />
        <path d="M 108 -232 L 128 -226 L 108 -220 Z" fill="#E0B050" stroke={INK} strokeWidth={3} />
        <path d="M 104 -214 Q 112 -186 100 -176" stroke="#C2342B" strokeWidth={12} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
};

// A stack of folded white cotton cloaks (quachtli), `n` high.
export const CloakStack: React.FC<{x: number; y: number; n?: number; s?: number}> = ({x, y, n = 5, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {new Array(n).fill(0).map((_, i) => (
      <g key={i} transform={`translate(${(i % 2) * 8 - 4} ${-i * 34})`}>
        <rect x={-110} y={-34} width={220} height={34} rx={10} fill={MX.cotton} {...s6} />
        <path d="M -104 -12 L 104 -12" stroke={i % 2 ? "#B83A2E" : "#2F7A8A"} strokeWidth={6} />
      </g>
    ))}
  </g>
);

// Grinding stone on three legs with a hand stone; `t` drives the stroke; `paste` 0..1 builds up chocolate.
export const Metate: React.FC<{x: number; y: number; s?: number; t: number; paste?: number}> = ({x, y, s = 1, t, paste = 0}) => {
  const hx = Math.sin(t) * 70;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -150 -10 L -130 40 M 140 -10 L 120 40 M 0 0 L 0 40" stroke={INK} strokeWidth={22} strokeLinecap="round" />
      <path d="M -150 -10 L -130 40 M 140 -10 L 120 40" stroke={MX.stoneShade} strokeWidth={12} strokeLinecap="round" />
      <path d="M -180 -60 L 170 -90 Q 190 -40 160 -10 L -170 0 Q -196 -30 -180 -60 Z" fill={MX.stone} {...s6} />
      <path d={`M ${-120} -50 Q 0 ${-64 - paste * 10} 120 -74`} stroke={MX.chocolate} strokeWidth={10 + paste * 24} fill="none" strokeLinecap="round" opacity={0.4 + paste * 0.6} />
      <g transform={`translate(${hx} ${-96 + Math.abs(Math.cos(t)) * -4})`}>
        <rect x={-90} y={-22} width={180} height={44} rx={22} fill={MX.stoneShade} {...s6} />
      </g>
    </g>
  );
};

// A clay oil lamp with a flickering flame.
export const OilLamp: React.FC<{x: number; y: number; s?: number; frame: number}> = ({x, y, s = 1, frame}) => {
  const fl = 1 + Math.sin(frame / 2.3) * 0.08 + Math.sin(frame / 5.1) * 0.06;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -60 0 Q -64 -40 0 -44 Q 64 -40 60 0 Q 0 16 -60 0 Z" fill={MX.clay} {...s6} />
      <path d="M 50 -30 L 84 -44 L 80 -26 Z" fill={MX.clayDark} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <g transform={`translate(84 -48) scale(${fl} ${fl * (1 + Math.sin(frame / 3) * 0.1)})`}>
        <path d="M 0 0 Q -18 -26 0 -66 Q 18 -26 0 0 Z" fill={palette.fire} stroke={INK} strokeWidth={3} />
        <path d="M 0 -4 Q -8 -20 0 -40 Q 8 -20 0 -4 Z" fill="#FFF3C0" />
      </g>
    </g>
  );
};

// A modern chocolate bar half out of its foil wrapper; `unwrap` 0..1.
export const ChocolateBar: React.FC<{x: number; y: number; s?: number; unwrap: number; rot?: number}> = ({x, y, s = 1, unwrap, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-150} y={-260} width={300} height={520} rx={16} fill={MX.chocolate} {...s6} />
    {[0, 1, 2, 3, 4].map((r) =>
      [0, 1].map((c) => <rect key={`${r}${c}`} x={-130 + c * 136} y={-240 + r * 100} width={124} height={88} rx={8} fill="#6A3820" stroke="#3A1A0C" strokeWidth={5} />),
    )}
    <g transform={`translate(0 ${unwrap * 300})`}>
      <path d="M -160 -60 L 160 -60 L 160 280 L -160 280 Z" fill="#D8DDE2" {...s6} />
      <path d="M -160 -60 l 20 -16 l 20 16 l 20 -16 l 20 16 l 20 -16 l 20 16 l 20 -16 l 20 16 l 20 -16 l 20 16 l 20 -16 l 20 16 l 20 -16 l 20 16 l 20 -16 l 20 16" fill="#D8DDE2" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -120 0 L -60 200 M -40 -20 L 20 220" stroke="#FFFFFF" strokeWidth={14} opacity={0.6} strokeLinecap="round" />
      <rect x={-160} y={60} width={320} height={120} fill="#B83A2E" stroke={INK} strokeWidth={5} />
      <rect x={-120} y={92} width={240} height={56} rx={28} fill="none" stroke={palette.gold} strokeWidth={6} />
    </g>
  </g>
);

// Rounded stone arches of a colonial arcade.
export const Arcade: React.FC<{y: number; w: number; h: number; n?: number; color?: string}> = ({y, w, h, n = 4, color = MX.plaster}) => {
  const aw = w / n;
  return (
    <g>
      <rect x={-20} y={y - h} width={w + 40} height={h} fill={color} stroke={INK} strokeWidth={6} />
      {new Array(n).fill(0).map((_, i) => (
        <path key={i} d={`M ${i * aw + 40} ${y} L ${i * aw + 40} ${y - h * 0.55} Q ${i * aw + aw / 2} ${y - h * 0.95} ${(i + 1) * aw - 40} ${y - h * 0.55} L ${(i + 1) * aw - 40} ${y} Z`} fill="#5A4636" stroke={INK} strokeWidth={6} />
      ))}
      <rect x={-20} y={y - h - 30} width={w + 40} height={30} fill={MX.stone} stroke={INK} strokeWidth={6} />
    </g>
  );
};

// Feather headdress for nobles and warriors: a fan of long plumes behind the head (draw BEFORE the
// Character) and a gold band across the brow (draw AFTER it). (x, y) is the head centre, s the
// Character scale.
export const HeadFeathers: React.FC<{x: number; y: number; s?: number; color?: string; tip?: string; frame: number}> = ({x, y, s = 1, color = "#2E8A4A", tip = "#2FA39A", frame}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {new Array(9).fill(0).map((_, i) => {
      const a = -64 + i * 16 + Math.sin(frame / 14 + i) * 2;
      return (
        <g key={i} transform={`rotate(${a} 0 -40)`}>
          <path d="M 0 -40 Q -20 -130 0 -200 Q 20 -130 0 -40 Z" fill={i % 2 ? color : tip} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 0 -50 L 0 -190" stroke={INK} strokeWidth={2} opacity={0.5} />
        </g>
      );
    })}
  </g>
);

export const HeadBand: React.FC<{x: number; y: number; s?: number; tilt?: number}> = ({x, y, s = 1, tilt = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${tilt})`}>
    <path d="M -66 -36 Q 0 -62 66 -36" stroke={INK} strokeWidth={20} fill="none" strokeLinecap="round" />
    <path d="M -66 -36 Q 0 -62 66 -36" stroke={palette.gold} strokeWidth={11} fill="none" strokeLinecap="round" />
    <circle cx={0} cy={-50} r={13} fill="#2FA39A" stroke={INK} strokeWidth={4} />
  </g>
);
