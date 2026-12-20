import React from "react";
import {random} from "remotion";
import {INK, palette} from "../style/theme";
import type {Outfit} from "./Character";

// Rapa Nui (Easter Island) kit: moai (front and profile), stone platform (ahu), grass hills,
// volcanic cones, Pacific sea, island sky, ropes, dust and a parchment island map.

export const TUFF = {body: "#80766A", light: "#9C9182", shade: "#5F564C", deep: "#463F38", lichen: "#C08A4E", moss: "#A9A262"};
export const ISL = {
  sky0: "#5FA8D8",
  sky1: "#BFE3F0",
  sea: "#2C7DA8",
  seaDeep: "#1D5D84",
  foam: "#E8F6FA",
  grass: "#8FB25A",
  grassDark: "#6E9243",
  grassLight: "#B5CF74",
  hill: "#7FA34E",
  hillFar: "#9CB884",
  earth: "#9A6A44",
  earthDark: "#7A4F30",
  road: "#B78A5E",
  basalt: "#4E4A48",
  basaltLight: "#6A6560",
};

export const SKIN_RN = "#A9714A";
export const SKIN_RN2 = "#8E5A38";
export const ISLANDER: Outfit = {coat: "#D9C094", coatTrim: "#8A4E2E", hair: "#16110D", skin: SKIN_RN};
export const ISLANDER2: Outfit = {coat: "#C7A16A", coatTrim: "#5E3A22", hair: "#16110D", skin: SKIN_RN2, beard: "full"};
export const ISLANDER3: Outfit = {coat: "#E6D3AA", coatTrim: "#A3452E", hair: "#16110D", skin: "#B57D55"};
export const SCHOLAR: Outfit = {coat: "#E7DCC2", coatTrim: "#8C7B5A", hat: "fedora", hatColor: "#C9B48A", beard: "mustache", skin: palette.skin};
export const SCHOLAR2: Outfit = {coat: "#3E4A5A", coatTrim: "#232B36", hat: "captain", hatColor: "#1E2630", beard: "full", hair: "#6A5A4A", skin: "#F3D3B0"};
export const CREW: Outfit = {coat: "#D2572E", coatTrim: "#8E3318", hat: "schoolCap", hatColor: "#2B4A6A", skin: "#E9C29A"};
export const CREW2: Outfit = {coat: "#2F7A8A", coatTrim: "#1C4E5A", hair: "#3A2A1E", skin: "#C98E62"};
export const CREW3: Outfit = {coat: "#F0C53A", coatTrim: "#A07E1C", hat: "schoolCap", hatColor: "#5A3A22", skin: "#F1CFAA"};
export const PROF_DOUBT: Outfit = {coat: "#6B4E7A", coatTrim: "#3E2C48", hair: "#D8D2CA", skin: "#F3D3B0"};

// ---------- sky, sea, land ----------
export const IslandSky: React.FC<{width: number; height: number; id: string; frame: number; sunX?: number; sunY?: number; warm?: number}> = ({
  width,
  height,
  id,
  frame,
  sunX = 820,
  sunY = 300,
  warm = 0,
}) => {
  const c0 = mix(ISL.sky0, "#C9705A", warm);
  const c1 = mix(ISL.sky1, "#FFD08A", warm);
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c0} />
          <stop offset="1" stopColor={c1} />
        </linearGradient>
      </defs>
      <rect width={width} height={height} fill={`url(#${id}-sky)`} />
      <circle cx={sunX} cy={sunY} r={90} fill={warm > 0.5 ? "#FFE3A0" : "#FFF6D6"} opacity={0.9} />
      <circle cx={sunX} cy={sunY} r={150} fill="#FFF6D6" opacity={0.18} />
      {[0, 1, 2, 3].map((i) => {
        const cx = ((i * 360 + frame * (0.5 + i * 0.15)) % (width + 600)) - 300;
        const cy = 180 + i * 120;
        const w = mix("#FFFFFF", "#FFD9B0", warm);
        return (
          <g key={i} opacity={0.85}>
            <ellipse cx={cx} cy={cy} rx={190} ry={36} fill={w} />
            <ellipse cx={cx + 70} cy={cy - 26} rx={110} ry={40} fill={w} />
            <ellipse cx={cx - 80} cy={cy - 14} rx={80} ry={30} fill={w} />
          </g>
        );
      })}
    </g>
  );
};

// Hex colour mix.
export const mix = (a: string, b: string, t: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  const k = Math.max(0, Math.min(1, t));
  return `#${pa.map((v, i) => Math.round(v + (pb[i] - v) * k).toString(16).padStart(2, "0")).join("")}`;
};

export const Ocean: React.FC<{y: number; width: number; height: number; frame: number; color?: string}> = ({y, width, height, frame, color = ISL.sea}) => (
  <g>
    <rect x={0} y={y} width={width} height={height - y} fill={color} />
    {new Array(6).fill(0).map((_, i) => {
      const yy = y + 18 + i * 26;
      const off = (frame * (1.2 + i * 0.3) + i * 90) % 160;
      return (
        <path
          key={i}
          d={new Array(10).fill(0).map((__, k) => `M ${k * 160 - off} ${yy} q 30 -8 60 0`).join(" ")}
          stroke={ISL.foam}
          strokeWidth={4}
          strokeLinecap="round"
          fill="none"
          opacity={0.55 - i * 0.06}
        />
      );
    })}
  </g>
);

// Rolling grass hill band with a crest line.
export const Hill: React.FC<{y: number; width: number; height: number; color: string; amp?: number; seed?: string; crest?: string}> = ({
  y,
  width,
  height,
  color,
  amp = 60,
  seed = "h",
  crest,
}) => {
  const pts = new Array(9).fill(0).map((_, i) => [(i / 8) * width, y + (random(`${seed}${i}`) - 0.5) * amp * 2] as const);
  let d = `M -20 ${height + 20} L -20 ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    d += ` Q ${x0 + (x1 - x0) / 2} ${y0 - amp * 0.4} ${x1} ${y1}`;
  }
  d += ` L ${width + 20} ${height + 20} Z`;
  return <path d={d} fill={color} stroke={crest ?? INK} strokeWidth={5} strokeLinejoin="round" />;
};

// A volcanic cone with a crater lip.
export const Volcano: React.FC<{x: number; y: number; w: number; h: number; color?: string}> = ({x, y, w, h, color = ISL.hillFar}) => (
  <g>
    <path
      d={`M ${x - w / 2} ${y} Q ${x - w * 0.22} ${y - h * 0.7} ${x - w * 0.16} ${y - h} L ${x + w * 0.16} ${y - h} Q ${x + w * 0.22} ${y - h * 0.7} ${x + w / 2} ${y} Z`}
      fill={color}
      stroke={INK}
      strokeWidth={5}
      strokeLinejoin="round"
    />
    <path d={`M ${x - w * 0.16} ${y - h} Q ${x} ${y - h + 22} ${x + w * 0.16} ${y - h}`} fill="none" stroke={INK} strokeWidth={4} opacity={0.6} />
  </g>
);

// Swaying grass tufts along a line.
export const Grass: React.FC<{y: number; width: number; frame: number; count?: number; color?: string; seed?: string; h?: number}> = ({
  y,
  width,
  frame,
  count = 26,
  color = ISL.grassDark,
  seed = "g",
  h = 40,
}) => (
  <g>
    {new Array(count).fill(0).map((_, i) => {
      const x = random(`${seed}x${i}`) * width;
      const yy = y + random(`${seed}y${i}`) * 60;
      const sway = Math.sin(frame / 9 + i) * 8;
      const hh = h * (0.7 + random(`${seed}h${i}`) * 0.6);
      return (
        <path
          key={i}
          d={`M ${x - 12} ${yy} Q ${x - 10 + sway / 2} ${yy - hh / 2} ${x - 16 + sway} ${yy - hh} M ${x} ${yy} Q ${x + sway / 2} ${yy - hh * 0.6} ${x + sway} ${yy - hh * 1.2} M ${x + 12} ${yy} Q ${x + 12 + sway / 2} ${yy - hh / 2} ${x + 18 + sway} ${yy - hh * 0.9}`}
          stroke={color}
          strokeWidth={5}
          strokeLinecap="round"
          fill="none"
        />
      );
    })}
  </g>
);

// ---------- the moai ----------
// Local coordinates: base centre at (0, 0), statue rises to about y = -640 at s = 1.
// rot rotates about the pivot (front or back bottom edge, or the base centre), in degrees (+ = tips toward +x).
export const Moai: React.FC<{
  x: number;
  y: number;
  s?: number;
  rot?: number;
  pivot?: "center" | "left" | "right";
  eyes?: number; // 0..1 coral eyes
  sockets?: boolean; // carved eye sockets
  pukao?: boolean;
  concrete?: boolean;
  glow?: number;
  look?: number; // pupil offset for eyes
  flip?: boolean;
}> = ({x, y, s = 1, rot = 0, pivot = "center", eyes = 0, sockets = false, pukao = false, concrete = false, glow = 0, look = 0, flip = false}) => {
  const C = concrete ? {body: "#9A9893", light: "#B4B2AC", shade: "#77756F", deep: "#5A5853", lichen: "#9A9893", moss: "#9A9893"} : TUFF;
  const px = pivot === "left" ? -130 : pivot === "right" ? 130 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) translate(${px} 0) rotate(${rot}) translate(${-px} 0)`}>
      {glow > 0 && <ellipse cx={0} cy={-330} rx={260} ry={380} fill="#FFE27A" opacity={glow * 0.35} />}
      {/* torso */}
      <path d="M -130 0 L -120 -300 Q -118 -330 -100 -340 L 100 -340 Q 118 -330 120 -300 L 130 0 Q 0 14 -130 0 Z" fill={C.body} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M 70 -330 L 110 -320 L 122 -4 L 84 -2 Z" fill={C.shade} opacity={0.55} />
      {/* arms and long fingers meeting over the belly */}
      <path d="M -112 -300 Q -96 -170 -60 -120 Q -20 -96 16 -104" fill="none" stroke={C.deep} strokeWidth={8} strokeLinecap="round" />
      <path d="M 112 -300 Q 96 -170 60 -120 Q 30 -100 -10 -96" fill="none" stroke={C.deep} strokeWidth={8} strokeLinecap="round" />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M ${-40 + i * 14} ${-118 + i * 2} L ${-10 + i * 14} ${-106 + i * 2}`} stroke={C.deep} strokeWidth={4} strokeLinecap="round" />
      ))}
      {/* navel */}
      <circle cx={0} cy={-70} r={7} fill={C.deep} opacity={0.7} />
      {/* head */}
      <path d="M -112 -330 L -120 -560 Q -118 -650 0 -656 Q 118 -650 120 -560 L 112 -330 Z" fill={C.light} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M 70 -640 Q 116 -640 120 -560 L 112 -334 L 78 -334 Z" fill={C.body} opacity={0.6} />
      {/* ears */}
      <path d="M -120 -540 Q -146 -520 -142 -440 Q -140 -400 -118 -392" fill={C.body} stroke={INK} strokeWidth={6} />
      <path d="M 120 -540 Q 146 -520 142 -440 Q 140 -400 118 -392" fill={C.shade} stroke={INK} strokeWidth={6} />
      {/* brow ridge */}
      <path d="M -100 -540 Q 0 -566 100 -540 L 96 -514 Q 0 -536 -96 -514 Z" fill={C.body} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {/* eye area: shadowed band, sockets, coral eyes */}
      <path d="M -92 -512 Q -50 -500 -14 -506 L -14 -478 Q -54 -470 -92 -484 Z" fill={C.shade} opacity={sockets || eyes > 0 ? 1 : 0.55} />
      <path d="M 92 -512 Q 50 -500 14 -506 L 14 -478 Q 54 -470 92 -484 Z" fill={C.shade} opacity={sockets || eyes > 0 ? 1 : 0.55} />
      {sockets && (
        <g>
          <ellipse cx={-52} cy={-494} rx={30} ry={14} fill={C.deep} stroke={INK} strokeWidth={4} />
          <ellipse cx={52} cy={-494} rx={30} ry={14} fill={C.deep} stroke={INK} strokeWidth={4} />
        </g>
      )}
      {eyes > 0 && (
        <g opacity={eyes}>
          <ellipse cx={-52} cy={-494} rx={28} ry={13} fill="#F6F1E4" stroke={INK} strokeWidth={4} />
          <ellipse cx={52} cy={-494} rx={28} ry={13} fill="#F6F1E4" stroke={INK} strokeWidth={4} />
          <circle cx={-52 + look * 10} cy={-494} r={9} fill="#2A2420" />
          <circle cx={52 + look * 10} cy={-494} r={9} fill="#2A2420" />
        </g>
      )}
      {/* long nose */}
      <path d="M -10 -520 L -30 -420 Q -34 -398 -14 -396 L 14 -396 Q 34 -398 30 -420 L 10 -520 Z" fill={C.body} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M -24 -404 Q -14 -394 -6 -402 M 24 -404 Q 14 -394 6 -402" stroke={INK} strokeWidth={4} fill="none" />
      {/* pursed lips and jutting chin */}
      <path d="M -50 -372 Q 0 -388 50 -372 Q 0 -360 -50 -372 Z" fill={C.shade} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -46 -352 Q 0 -340 46 -352" stroke={INK} strokeWidth={5} fill="none" />
      {/* lichen and weathering */}
      {!concrete &&
        [
          [-80, -220, 16],
          [60, -160, 12],
          [-30, -610, 14],
          [86, -460, 10],
          [-70, -40, 18],
          [40, -260, 9],
        ].map(([lx, ly, r], i) => <circle key={i} cx={lx} cy={ly} r={r} fill={i % 2 ? C.lichen : C.moss} opacity={0.55} />)}
      {pukao && (
        <g>
          <ellipse cx={0} cy={-662} rx={104} ry={26} fill="#8E3B26" stroke={INK} strokeWidth={6} />
          <path d="M -100 -662 L -92 -730 Q 0 -748 92 -730 L 100 -662 Z" fill="#A9472C" stroke={INK} strokeWidth={6} />
          <ellipse cx={0} cy={-730} rx={92} ry={20} fill="#B9573A" stroke={INK} strokeWidth={6} />
        </g>
      )}
    </g>
  );
};

// Profile moai, facing +x. Base is D-shaped in plan, shown here as a base with a rounded front edge.
// Local coords: base centre (0,0); front edge at x = +110. rot rotates about the given pivot.
export const MoaiSide: React.FC<{
  x: number;
  y: number;
  s?: number;
  rot?: number;
  pivot?: "front" | "back" | "center";
  concrete?: boolean;
  sockets?: boolean;
  eyes?: number;
  lean?: number; // the statue's own forward lean (deg), drawn into the stone
}> = ({x, y, s = 1, rot = 0, pivot = "center", concrete = false, sockets = false, eyes = 0, lean = 0}) => {
  const C = concrete ? {body: "#9A9893", light: "#B4B2AC", shade: "#77756F", deep: "#5A5853"} : TUFF;
  const px = pivot === "front" ? 110 : pivot === "back" ? -110 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) translate(${px} 0) rotate(${rot}) translate(${-px} 0)`}>
      <g transform={`rotate(${lean})`}>
        {/* body: back straight, belly gently rounded, rounded front base edge */}
        <path
          d="M -100 -6 L -92 -330 L -96 -560 Q -90 -650 -10 -656 Q 40 -650 56 -600 L 64 -530 L 96 -520 L 100 -500 L 86 -492 L 92 -430 L 118 -410 Q 124 -398 108 -392 L 92 -388 L 100 -370 L 90 -352 L 70 -340 L 76 -300 Q 112 -200 116 -60 Q 118 -14 96 -2 Q 0 6 -100 -6 Z"
          fill={C.body}
          stroke={INK}
          strokeWidth={7}
          strokeLinejoin="round"
        />
        <path d="M -92 -330 L -96 -560 Q -90 -640 -40 -652 L -60 -330 Z" fill={C.shade} opacity={0.5} />
        {/* brow and eye */}
        <path d="M 64 -530 L 96 -520 L 100 -500 L 60 -506 Z" fill={C.light} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 40 -500 L 84 -494 L 86 -470 L 44 -476 Z" fill={C.shade} />
        {sockets && <ellipse cx={66} cy={-486} rx={16} ry={9} fill={C.deep} stroke={INK} strokeWidth={4} />}
        {eyes > 0 && (
          <g opacity={eyes}>
            <ellipse cx={68} cy={-486} rx={15} ry={9} fill="#F6F1E4" stroke={INK} strokeWidth={4} />
            <circle cx={74} cy={-486} r={5} fill="#2A2420" />
          </g>
        )}
        {/* ear */}
        <path d="M -20 -540 Q 6 -536 6 -480 Q 6 -420 -14 -400 Q -34 -440 -30 -520 Z" fill={C.shade} stroke={INK} strokeWidth={5} />
        {/* arm and hand */}
        <path d="M -40 -300 Q -30 -170 30 -120 Q 70 -100 100 -110" fill="none" stroke={C.deep} strokeWidth={8} strokeLinecap="round" />
      </g>
    </g>
  );
};

// Stone platform (ahu) of fitted basalt blocks.
export const Ahu: React.FC<{x: number; y: number; w: number; h?: number}> = ({x, y, w, h = 90}) => (
  <g>
    <rect x={x - w / 2} y={y - h} width={w} height={h} fill={ISL.basalt} stroke={INK} strokeWidth={6} />
    {new Array(Math.ceil(w / 90)).fill(0).map((_, i) => (
      <g key={i}>
        <rect x={x - w / 2 + i * 90 + 4} y={y - h + 6} width={82} height={h / 2 - 8} rx={8} fill={ISL.basaltLight} stroke={INK} strokeWidth={3} />
        <rect x={x - w / 2 + i * 90 + 49} y={y - h / 2 + 2} width={82} height={h / 2 - 8} rx={8} fill={ISL.basaltLight} stroke={INK} strokeWidth={3} opacity={i === Math.ceil(w / 90) - 1 ? 0 : 1} />
      </g>
    ))}
  </g>
);

// A rope with a slight sag between two points; taut 0..1 removes the sag.
export const Rope: React.FC<{x1: number; y1: number; x2: number; y2: number; taut?: number; width?: number}> = ({x1, y1, x2, y2, taut = 0.7, width = 9}) => {
  const sag = (1 - taut) * 80 + 6;
  const d = `M ${x1} ${y1} Q ${(x1 + x2) / 2} ${(y1 + y2) / 2 + sag} ${x2} ${y2}`;
  return (
    <g>
      <path d={d} stroke={INK} strokeWidth={width + 6} fill="none" strokeLinecap="round" />
      <path d={d} stroke="#C9A066" strokeWidth={width} fill="none" strokeLinecap="round" />
      <path d={d} stroke="#8A6534" strokeWidth={width * 0.4} strokeDasharray="6 10" fill="none" />
    </g>
  );
};

// Dust puff: t 0..1 from impact.
export const Dust: React.FC<{x: number; y: number; t: number; size?: number; color?: string}> = ({x, y, t, size = 1, color = "#D9BE92"}) => {
  if (t <= 0 || t >= 1) return null;
  return (
    <g opacity={1 - t}>
      {[-1, -0.5, 0.5, 1].map((d, i) => (
        <circle key={i} cx={x + d * (40 + t * 120) * size} cy={y - 14 - t * 40 * size - (i % 2) * 16} r={(26 + t * 40) * size} fill={color} stroke={INK} strokeWidth={3} />
      ))}
    </g>
  );
};

// Wooden sled with lashed timbers; logs is the roller offset in px (animated).
export const Sled: React.FC<{x: number; y: number; w: number; roll: number}> = ({x, y, w, roll}) => (
  <g>
    {new Array(Math.ceil(w / 120) + 2).fill(0).map((_, i) => {
      const lx = x - w / 2 - 120 + ((i * 120 + roll) % (w + 240));
      return (
        <g key={i}>
          <circle cx={lx} cy={y + 30} r={28} fill="#8A5A34" stroke={INK} strokeWidth={5} />
          <circle cx={lx} cy={y + 30} r={12} fill="#B07A48" stroke={INK} strokeWidth={3} />
          <path d={`M ${lx} ${y + 30} L ${lx + Math.cos(roll / 28) * 24} ${y + 30 + Math.sin(roll / 28) * 24}`} stroke={INK} strokeWidth={3} />
        </g>
      );
    })}
    <rect x={x - w / 2} y={y - 22} width={w} height={26} rx={6} fill="#A56E3E" stroke={INK} strokeWidth={5} />
    <rect x={x - w / 2 + 20} y={y - 40} width={w - 40} height={20} rx={6} fill="#B98250" stroke={INK} strokeWidth={4} />
  </g>
);

// Parchment map of the island, hand-traced from the real triangular coastline.
// lon/lat outline (approximate): Rano Kau SW, Poike E, Terevaka/Anakena N.
const COAST: [number, number][] = [
  [-109.44, -27.185],
  [-109.452, -27.168],
  [-109.445, -27.15],
  [-109.436, -27.135],
  [-109.428, -27.118],
  [-109.414, -27.1],
  [-109.398, -27.082],
  [-109.372, -27.066],
  [-109.345, -27.06],
  [-109.322, -27.068],
  [-109.3, -27.074],
  [-109.272, -27.084],
  [-109.246, -27.088],
  [-109.226, -27.098],
  [-109.222, -27.113],
  [-109.238, -27.124],
  [-109.262, -27.127],
  [-109.29, -27.14],
  [-109.322, -27.156],
  [-109.36, -27.17],
  [-109.392, -27.181],
  [-109.415, -27.192],
  [-109.432, -27.195],
];
export const RN = {
  quarry: [-109.288, -27.122] as [number, number],
  hangaRoa: [-109.43, -27.148] as [number, number],
  anakena: [-109.322, -27.072] as [number, number],
  tongariki: [-109.276, -27.126] as [number, number],
  vinapu: [-109.405, -27.175] as [number, number],
};
export const islandProject = (p: [number, number], w: number, h: number): [number, number] => {
  const [lon, lat] = p;
  const x0 = -109.47,
    x1 = -109.2,
    y0 = -27.05,
    y1 = -27.21;
  const sc = Math.min(w / (x1 - x0), h / ((y1 - y0) * -1)) * 0.92;
  const ox = (w - (x1 - x0) * sc) / 2;
  const oy = (h - (y0 - y1) * sc) / 2;
  return [ox + (lon - x0) * sc, oy + (y0 - lat) * sc * 1.12];
};
export const IslandMap: React.FC<{
  width: number;
  height: number;
  roads?: [number, number][][];
  roadProgress?: number;
  marks?: {at: [number, number]; t: number}[];
  labels?: {text: string; at: [number, number]; size?: number; dy?: number}[];
  quarryPin?: number;
}> = ({width, height, roads = [], roadProgress = 1, marks = [], labels = [], quarryPin = 0}) => {
  const P = (p: [number, number]) => islandProject(p, width, height);
  const coastD = COAST.map((p, i) => `${i ? "L" : "M"} ${P(p).join(" ")}`).join(" ") + " Z";
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{position: "absolute", inset: 0}}>
      <defs>
        <radialGradient id="im-burn" cx="50%" cy="50%" r="75%">
          <stop offset="0.55" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#3B2410" stopOpacity="0.75" />
        </radialGradient>
        <pattern id="im-hatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <line x1="0" y1="0" x2="0" y2="14" stroke={palette.inkBrown} strokeWidth="1.6" opacity="0.18" />
        </pattern>
      </defs>
      <rect width={width} height={height} fill="#E3CFA0" />
      <rect width={width} height={height} fill="url(#im-hatch)" />
      {[30, 16].map((w, i) => (
        <path key={w} d={coastD} fill="none" stroke={palette.inkBrown} strokeWidth={w} opacity={0.06 + i * 0.05} strokeLinejoin="round" />
      ))}
      <path d={coastD} fill="#D8BE88" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {/* volcano symbols */}
      {[
        [-109.43, -27.18],
        [-109.235, -27.104],
        [-109.38, -27.09],
        [-109.288, -27.122],
      ].map((p, i) => {
        const [x, y] = P(p as [number, number]);
        return <path key={i} d={`M ${x - 34} ${y + 18} L ${x - 10} ${y - 18} L ${x + 10} ${y - 18} L ${x + 34} ${y + 18}`} fill="none" stroke={palette.inkBrown} strokeWidth={5} opacity={0.7} />;
      })}
      {/* roads, drawn on progressively */}
      {roads.map((r, i) => {
        const pts = r.map(P);
        const d = pts.map((p, k) => `${k ? "L" : "M"} ${p[0]} ${p[1]}`).join(" ");
        const len = pts.slice(1).reduce((a, p, k) => a + Math.hypot(p[0] - pts[k][0], p[1] - pts[k][1]), 0);
        const pr = Math.max(0, Math.min(1, roadProgress * 1.3 - i * 0.1));
        return (
          <g key={i}>
            <path d={d} fill="none" stroke="#5A0E08" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" opacity={0.2} strokeDasharray={`${len * pr} ${len}`} />
            <path d={d} fill="none" stroke={palette.crimson} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={pr >= 1 ? "2 20" : `${len * pr} ${len}`} />
          </g>
        );
      })}
      {/* fallen statue marks */}
      {marks.map((m, i) => {
        const [x, y] = P(m.at);
        const k = Math.max(0, Math.min(1, m.t));
        if (k <= 0) return null;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * k}) rotate(${(i * 37) % 90})`} opacity={k}>
            <rect x={-18} y={-7} width={36} height={14} rx={6} fill="#6A625A" stroke={INK} strokeWidth={4} />
          </g>
        );
      })}
      {quarryPin > 0 &&
        (() => {
          const [x, y] = P(RN.quarry);
          return (
            <g transform={`translate(${x} ${y}) scale(${quarryPin})`}>
              <circle r={26} fill={palette.crimson} stroke={INK} strokeWidth={5} />
              <circle r={9} fill={palette.white} />
            </g>
          );
        })()}
      {labels.map((l) => {
        const [x, y] = P(l.at);
        return (
          <text key={l.text} x={x} y={y + (l.dy ?? 0)} textAnchor="middle" fontFamily="Cinzel" fontWeight={900} fontSize={l.size ?? 40} fill={palette.inkBrown} letterSpacing={4}>
            {l.text}
          </text>
        );
      })}
      <rect width={width} height={height} fill="url(#im-burn)" />
    </svg>
  );
};
