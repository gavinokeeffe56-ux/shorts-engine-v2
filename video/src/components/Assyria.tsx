import React from "react";
import {random} from "remotion";
import {noise2D} from "@remotion/noise";
import {INK, palette} from "../style/theme";
import type {Outfit} from "./Character";

// Neo-Assyrian kit (Nineveh, 7th century BC): dusk sky over the Tigris, the city mound
// with crenellated mud-brick walls and palaces, carved stone reliefs, clay tablets with
// cuneiform wedges, library niches, a potter's kiln and an archaeologist's cross-section.

export const AS = {
  skyTop: "#2A1640",
  skyMid: "#8A2E5A",
  skyLow: "#F0874A",
  sun: "#FFD27A",
  brick: "#C48A58",
  brickLight: "#DDA56E",
  brickShade: "#93613A",
  brickDeep: "#6E4426",
  stone: "#B8A68A",
  stoneLight: "#D4C4A6",
  stoneShade: "#8A785E",
  clay: "#B98A5E",
  clayLight: "#D3A877",
  clayDark: "#8A5E3A",
  clayBaked: "#7E4A2E",
  wedge: "#5A3A22",
  river: "#4E6A8E",
  riverLight: "#7E9AC0",
  soil: "#8A6440",
  soilDark: "#5E4028",
  grass: "#6E8A3A",
  robe: "#7A2E3A",
  robeTrim: "#E2B04A",
};

// ---------- cast ----------
export const KING: Outfit = {coat: "#8E2A3A", coatTrim: palette.gold, robe: true, hat: "assyrianCrown", hatColor: "#F2E6CF", beard: "assyrian", skin: "#E7B98E", feet: "#6A3A22"};
export const SCRIBE: Outfit = {coat: "#E9DDC2", coatTrim: "#3E6A7A", robe: true, hat: "fillet", hatColor: "#3E6A7A", beard: "assyrian", skin: "#DDA97E", feet: "#6A3A22"};
export const SCRIBE2: Outfit = {coat: "#C7B48E", coatTrim: "#8E2A3A", robe: true, hat: "fillet", hatColor: "#8E2A3A", beard: "full", skin: "#D49C72", feet: "#6A3A22"};
export const GUARD: Outfit = {coat: "#5A4A7A", coatTrim: "#C9A04A", robe: true, hat: "fillet", hatColor: "#C9A04A", beard: "assyrian", skin: "#D49C72"};
export const SHEPHERD: Outfit = {coat: "#9A7A52", coatTrim: "#6A4A2A", robe: true, hat: "turban", hatColor: "#E9DDC2", beard: "full", skin: "#C99670"};
export const DIGGER: Outfit = {coat: "#E9DDC2", coatTrim: "#9A7A52", robe: true, hat: "turban", hatColor: "#F2E6CF", beard: "mustache", skin: "#B98058"};
export const DIGGER2: Outfit = {coat: "#6A7A8E", coatTrim: "#3A4A5E", robe: true, hat: "kufi", hatColor: "#E9DDC2", beard: "full", skin: "#C99670"};
export const EXCAVATOR: Outfit = {coat: "#3E4A3A", coatTrim: "#2A3328", hat: "slouch", hatColor: "#C9B48A", beard: "mustache", skin: "#F1CFAA"};
// The 1872 reader: early thirties, dark full beard, sober dark suit.
export const READER: Outfit = {coat: "#2E3240", coatTrim: "#1C1F2A", hair: "#3A2616", beard: "full", skin: "#F3D3B2"};
export const READER_VEST: Outfit = {coat: "#F2EDE2", coatTrim: "#C9C2B2", hair: "#3A2616", beard: "full", skin: "#F3D3B2"};
export const COLLEAGUE: Outfit = {coat: "#4A3A2E", coatTrim: "#2E241C", hair: "#8A8A8A", beard: "mustache", skin: "#F1CFAA", glasses: true};
export const COLLEAGUE2: Outfit = {coat: "#2E3E4A", coatTrim: "#1E2A34", hair: "#5A3A22", beard: "pointed", skin: "#F6D9BE"};
export const VISITOR: Outfit = {coat: "#3E7A6A", coatTrim: "#2A5A4A", hair: "#2A1C14", skin: "#C99670"};

// ---------- sky, river, city ----------
export const DuskSky: React.FC<{w: number; h: number; id: string; frame: number; sunX?: number; sunY?: number; glow?: number}> = ({w, h, id, frame, sunX = 300, sunY = 760, glow = 1}) => (
  <g>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={AS.skyTop} />
        <stop offset="0.45" stopColor={AS.skyMid} />
        <stop offset="0.8" stopColor={AS.skyLow} />
        <stop offset="1" stopColor="#FFC07A" />
      </linearGradient>
    </defs>
    <rect x={-300} y={-400} width={w + 600} height={h + 800} fill={`url(#${id})`} />
    <circle cx={sunX} cy={sunY} r={90} fill={AS.sun} opacity={0.95 * glow} />
    <circle cx={sunX} cy={sunY} r={170} fill={AS.sun} opacity={0.18 * glow} />
    {[0, 1, 2, 3].map((i) => {
      const cx = ((random(`${id}c${i}`) * (w + 600) + frame * (0.6 + i * 0.2)) % (w + 600)) - 300;
      const cy = 180 + i * 130 + random(`${id}cy${i}`) * 60;
      return (
        <path
          key={i}
          d={`M ${cx - 160} ${cy} q 40 -36 90 -14 q 40 -40 100 -6 q 50 -10 70 20 Z`}
          fill={i % 2 ? "#C25A6A" : "#E07A5A"}
          opacity={0.5}
        />
      );
    })}
  </g>
);

export const River: React.FC<{y: number; w: number; h: number; frame: number; color?: string}> = ({y, w, h, frame, color = AS.river}) => (
  <g>
    <rect x={-300} y={y} width={w + 600} height={h} fill={color} stroke={INK} strokeWidth={5} />
    {new Array(10).fill(0).map((_, i) => {
      const lx = ((i * 211 + frame * 1.6) % (w + 300)) - 150;
      const ly = y + 18 + ((i * 47) % Math.max(20, h - 30));
      return <path key={i} d={`M ${lx} ${ly} l 70 0`} stroke={AS.riverLight} strokeWidth={5} strokeLinecap="round" opacity={0.7} />;
    })}
  </g>
);

// A crenellated wall run: mud brick with stepped merlons and brick courses.
export const Crenels: React.FC<{x: number; y: number; w: number; h: number; color?: string; shade?: string; seed?: string}> = ({x, y, w, h, color = AS.brick, shade = AS.brickShade, seed = "cr"}) => {
  const n = Math.max(3, Math.round(w / 54));
  const mw = w / n;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={color} stroke={INK} strokeWidth={5} />
      {new Array(n).fill(0).map((_, i) => (
        <path
          key={i}
          d={`M ${x + i * mw + mw * 0.15} ${y} l 0 -${mw * 0.35} l ${mw * 0.14} 0 l 0 -${mw * 0.2} l ${mw * 0.42} 0 l 0 ${mw * 0.2} l ${mw * 0.14} 0 l 0 ${mw * 0.35} Z`}
          fill={color}
          stroke={INK}
          strokeWidth={4}
        />
      ))}
      {new Array(Math.floor(h / 34)).fill(0).map((_, r) => (
        <path key={r} d={`M ${x + 6} ${y + 24 + r * 34} L ${x + w - 6} ${y + 24 + r * 34}`} stroke={shade} strokeWidth={3} opacity={0.55} />
      ))}
      {new Array(Math.floor(w / 120)).fill(0).map((_, i) => (
        <rect key={i} x={x + 40 + i * 120 + random(`${seed}${i}`) * 20} y={y + h * 0.35} width={16} height={h * 0.55} fill={shade} opacity={0.4} />
      ))}
    </g>
  );
};

// The palace front: towers, a gateway and glowing windows. lit 0..1, burn 0..1 (orange roofs, smoke).
export const Palace: React.FC<{x: number; y: number; s?: number; frame: number; lit?: number; burn?: number; seed?: string}> = ({x, y, s = 1, frame, lit = 1, burn = 0, seed = "pl"}) => {
  const flick = 0.75 + noise2D(seed, frame / 6, 0) * 0.25;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Crenels x={-360} y={-300} w={720} h={300} seed={`${seed}a`} />
      <Crenels x={-420} y={-420} w={150} h={420} color={AS.brickLight} seed={`${seed}b`} />
      <Crenels x={270} y={-420} w={150} h={420} color={AS.brickLight} seed={`${seed}c`} />
      <Crenels x={-140} y={-480} w={280} h={180} color={AS.brickLight} seed={`${seed}d`} />
      {/* gateway */}
      <path d="M -70 0 L -70 -170 Q 0 -240 70 -170 L 70 0 Z" fill="#2A1810" stroke={INK} strokeWidth={6} />
      <path d="M -70 -170 Q 0 -240 70 -170" stroke={palette.gold} strokeWidth={8} fill="none" opacity={0.7} />
      <path d="M -60 -6 L -60 -160 Q 0 -222 60 -160 L 60 -6 Z" fill={palette.fire} opacity={0.35 * lit * flick} />
      {/* glazed frieze */}
      <rect x={-360} y={-292} width={720} height={26} fill="#3E6A9A" stroke={INK} strokeWidth={4} />
      {new Array(18).fill(0).map((_, i) => (
        <circle key={i} cx={-340 + i * 40} cy={-279} r={7} fill="#F2E6CF" />
      ))}
      {/* windows */}
      {[-300, -220, 180, 260, -60, 20].map((wx, i) => (
        <rect key={i} x={wx} y={i > 3 ? -430 : -220} width={36} height={56} rx={14} fill={palette.fire} opacity={(0.4 + 0.5 * lit) * (0.8 + 0.2 * Math.sin(frame / 7 + i))} stroke={INK} strokeWidth={4} />
      ))}
      {burn > 0 && (
        <g opacity={burn}>
          <rect x={-420} y={-520} width={840} height={520} fill="#FF7A1A" opacity={0.22 * flick} />
        </g>
      )}
    </g>
  );
};

// The city mound (tell) with walls and a palace on top, river in front.
export const CityMound: React.FC<{x: number; y: number; w: number; frame: number; lit?: number; burn?: number; seed?: string}> = ({x, y, w, frame, lit = 1, burn = 0, seed = "cm"}) => (
  <g>
    <path d={`M ${x - w / 2 - 120} ${y + 40} Q ${x - w / 2 + 40} ${y - 140} ${x - w / 4} ${y - 170} L ${x + w / 4} ${y - 175} Q ${x + w / 2 - 40} ${y - 140} ${x + w / 2 + 120} ${y + 40} Z`} fill="#B07A4A" stroke={INK} strokeWidth={6} />
    <path d={`M ${x - w / 2 - 60} ${y + 10} Q ${x} ${y - 60} ${x + w / 2 + 60} ${y + 10}`} stroke="#8A5A34" strokeWidth={8} fill="none" opacity={0.5} />
    <Crenels x={x - w / 2 + 20} y={y - 250} w={w - 40} h={110} color={AS.brickShade} shade={AS.brickDeep} seed={`${seed}w`} />
    <Palace x={x} y={y - 160} s={w / 1300} frame={frame} lit={lit} burn={burn} seed={`${seed}p`} />
  </g>
);

// ---------- writing ----------
// Rows of cuneiform wedges: a little triangle head with a tail, in random orientations.
export const Wedges: React.FC<{x: number; y: number; w: number; h: number; seed: string; rows?: number; color?: string; reveal?: number; size?: number}> = ({x, y, w, h, seed, rows = 6, color = AS.wedge, reveal = 1, size = 1}) => {
  const items: React.ReactNode[] = [];
  const per = Math.max(3, Math.round(w / (34 * size)));
  const total = rows * per;
  for (let r = 0; r < rows; r++) {
    const ry = y + (r + 0.6) * (h / rows);
    items.push(<path key={`l${r}`} d={`M ${x} ${ry + (h / rows) * 0.42} L ${x + w} ${ry + (h / rows) * 0.42}`} stroke={color} strokeWidth={1.5 * size} opacity={0.35} />);
    for (let c = 0; c < per; c++) {
      const idx = r * per + c;
      if (idx / total > reveal) continue;
      if (random(`${seed}g${r}-${c}`) < 0.14) continue;
      const k = random(`${seed}k${r}-${c}`);
      const wx = x + (c + 0.5) * (w / per);
      const sz = 9 * size;
      if (k < 0.55) {
        items.push(<path key={idx} d={`M ${wx - sz * 0.6} ${ry - sz * 0.5} L ${wx + sz * 0.6} ${ry - sz * 0.5} L ${wx} ${ry + sz * 0.2} Z M ${wx} ${ry} L ${wx} ${ry + sz * 1.3}`} fill={color} stroke={color} strokeWidth={2.2 * size} />);
      } else if (k < 0.85) {
        items.push(<path key={idx} d={`M ${wx - sz * 0.5} ${ry - sz * 0.6} L ${wx - sz * 0.5} ${ry + sz * 0.6} L ${wx + sz * 0.2} ${ry} Z M ${wx} ${ry} L ${wx + sz * 1.2} ${ry}`} fill={color} stroke={color} strokeWidth={2.2 * size} />);
      } else {
        items.push(<path key={idx} d={`M ${wx - sz * 0.5} ${ry - sz * 0.5} L ${wx + sz * 0.4} ${ry - sz * 0.2} L ${wx - sz * 0.2} ${ry + sz * 0.4} Z`} fill={color} stroke={color} strokeWidth={2 * size} />);
      }
    }
  }
  return <g>{items}</g>;
};

// A clay tablet. baked 0..1 darkens and hardens it; broken cuts a jagged corner; glow adds heat.
export const Tablet: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  rot?: number;
  seed?: string;
  baked?: number;
  broken?: number;
  glow?: number;
  reveal?: number;
  rows?: number;
  cracks?: number;
}> = ({x, y, w = 200, h = 280, rot = 0, seed = "tb", baked = 0, broken = 0, glow = 0, reveal = 1, rows = 7, cracks = 0}) => {
  const mix = (a: string, b: string, t: number) => {
    const pa = parseInt(a.slice(1), 16);
    const pb = parseInt(b.slice(1), 16);
    const ch = (sh: number) => Math.round(((pa >> sh) & 255) * (1 - t) + ((pb >> sh) & 255) * t);
    return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
  };
  const body = glow > 0 ? mix(mix(AS.clay, AS.clayBaked, baked), "#FF6A2A", glow * 0.7) : mix(AS.clay, AS.clayBaked, baked);
  const light = mix(AS.clayLight, "#A86A44", baked);
  const id = `tbc-${seed}`;
  const jag = broken
    ? `M ${-w / 2} ${-h / 2} L ${w / 2 - w * 0.36 * broken} ${-h / 2} L ${w / 2 - w * 0.22 * broken} ${-h / 2 + h * 0.12 * broken} L ${w / 2 - w * 0.3 * broken} ${-h / 2 + h * 0.22 * broken} L ${w / 2} ${-h / 2 + h * 0.4 * broken} L ${w / 2} ${h / 2 - h * 0.2 * broken} L ${w / 2 - w * 0.16 * broken} ${h / 2 - h * 0.06 * broken} L ${w / 2 - w * 0.28 * broken} ${h / 2} L ${-w / 2} ${h / 2} Z`
    : "";
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <defs>
        <clipPath id={id}>{broken ? <path d={jag} /> : <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.12} />}</clipPath>
      </defs>
      {glow > 0 && <ellipse cx={0} cy={0} rx={w * 0.9} ry={h * 0.8} fill="#FF8A3A" opacity={glow * 0.35} />}
      <g clipPath={`url(#${id})`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.12} fill={body} />
        <rect x={-w / 2} y={-h / 2} width={w} height={h * 0.1} fill={light} opacity={0.55} />
        <rect x={-w / 2 + w * 0.06} y={-h / 2} width={w * 0.06} height={h} fill={light} opacity={0.3} />
        <Wedges x={-w / 2 + w * 0.1} y={-h / 2 + h * 0.06} w={w * 0.8} h={h * 0.86} seed={seed} rows={rows} reveal={reveal} size={w / 200} color={mix(AS.wedge, "#2A160C", baked)} />
        {cracks > 0 && <path d={`M ${-w * 0.1} ${-h / 2} L ${w * 0.02} ${-h * 0.1} L ${-w * 0.12} ${h * 0.15} L ${w * 0.05} ${h / 2}`} stroke="#2A160C" strokeWidth={4} fill="none" opacity={cracks} />}
      </g>
      {broken ? <path d={jag} fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" /> : <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.12} fill="none" stroke={INK} strokeWidth={5} />}
    </g>
  );
};

// A wall of library niches packed with tablets. heat tints it orange.
export const NicheWall: React.FC<{x: number; y: number; cols: number; rows: number; cw?: number; rh?: number; seed?: string; heat?: number}> = ({x, y, cols, rows, cw = 190, rh = 210, seed = "nw", heat = 0}) => (
  <g>
    <rect x={x - 20} y={y - 20} width={cols * cw + 40} height={rows * rh + 40} fill={AS.brickShade} stroke={INK} strokeWidth={6} />
    {new Array(rows).fill(0).map((_, r) =>
      new Array(cols).fill(0).map((__, c) => {
        const nx = x + c * cw + 10;
        const ny = y + r * rh + 10;
        const n = 3 + Math.floor(random(`${seed}${r}${c}`) * 3);
        return (
          <g key={`${r}-${c}`}>
            <rect x={nx} y={ny} width={cw - 20} height={rh - 20} rx={10} fill="#3A2214" stroke={INK} strokeWidth={4} />
            {new Array(n).fill(0).map((___, k) => {
              const tw = (cw - 40) / n - 6;
              const th = rh * 0.55 + random(`${seed}h${r}${c}${k}`) * rh * 0.15;
              return (
                <rect
                  key={k}
                  x={nx + 12 + k * (tw + 6)}
                  y={ny + rh - 32 - th}
                  width={tw}
                  height={th}
                  rx={8}
                  fill={random(`${seed}c${r}${c}${k}`) > 0.5 ? AS.clay : AS.clayLight}
                  stroke={INK}
                  strokeWidth={3}
                />
              );
            })}
          </g>
        );
      }),
    )}
    {heat > 0 && <rect x={x - 20} y={y - 20} width={cols * cw + 40} height={rows * rh + 40} fill="#FF6A1A" opacity={heat * 0.25} />}
  </g>
);

// A cut reed stylus, held at an angle.
export const Stylus: React.FC<{x: number; y: number; rot?: number; s?: number}> = ({x, y, rot = -35, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -10 0 L 10 0 L 8 -260 L -8 -260 Z" fill="#D8C27A" stroke={INK} strokeWidth={5} />
    {[-60, -140, -210].map((ny) => (
      <path key={ny} d={`M -9 ${ny} L 9 ${ny}`} stroke="#8A7A3A" strokeWidth={6} />
    ))}
    <path d="M -10 0 L 0 22 L 10 0 Z" fill="#C2A85E" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

// Carved stone relief panel: processional figures in low relief.
export const ReliefPanel: React.FC<{x: number; y: number; w: number; h: number; seed?: string}> = ({x, y, w, h, seed = "rp"}) => {
  const figs = Math.max(2, Math.round(w / 150));
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={AS.stone} stroke={INK} strokeWidth={6} />
      <rect x={x} y={y + h * 0.48} width={w} height={10} fill={AS.stoneShade} />
      {[0, 1].map((band) =>
        new Array(figs).fill(0).map((_, i) => {
          const fx = x + (i + 0.5) * (w / figs);
          const fy = y + (band ? h * 0.94 : h * 0.44);
          const fh = h * 0.36;
          return (
            <g key={`${band}-${i}`} opacity={0.9}>
              <path d={`M ${fx - fh * 0.12} ${fy} L ${fx - fh * 0.16} ${fy - fh * 0.62} Q ${fx} ${fy - fh * 0.72} ${fx + fh * 0.16} ${fy - fh * 0.62} L ${fx + fh * 0.12} ${fy} Z`} fill={AS.stoneLight} stroke={AS.stoneShade} strokeWidth={4} />
              <circle cx={fx} cy={fy - fh * 0.8} r={fh * 0.13} fill={AS.stoneLight} stroke={AS.stoneShade} strokeWidth={4} />
              <path d={`M ${fx - fh * 0.08} ${fy - fh * 0.72} L ${fx} ${fy - fh * 0.56} L ${fx + fh * 0.08} ${fy - fh * 0.72}`} fill={AS.stoneShade} />
              <path d={`M ${fx + fh * 0.1} ${fy - fh * 0.55} L ${fx + fh * 0.32} ${fy - fh * 0.75 + random(`${seed}${i}`) * 10}`} stroke={AS.stoneShade} strokeWidth={6} strokeLinecap="round" />
            </g>
          );
        }),
      )}
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={AS.stoneShade} strokeWidth={10} opacity={0.5} />
    </g>
  );
};

// Domed potter's kiln with a glowing firing mouth.
export const Kiln: React.FC<{x: number; y: number; s?: number; frame: number; heat?: number}> = ({x, y, s = 1, frame, heat = 1}) => {
  const fl = 0.8 + noise2D("kiln", frame / 5, 1) * 0.2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -260 0 L -250 -220 Q 0 -440 250 -220 L 260 0 Z" fill={AS.brickShade} stroke={INK} strokeWidth={7} />
      {[-160, -100, -40].map((ry) => (
        <path key={ry} d={`M ${-250 + (ry + 220) * 0.0} ${ry} Q 0 ${ry - 40} 250 ${ry}`} stroke={AS.brickDeep} strokeWidth={4} fill="none" opacity={0.6} />
      ))}
      <path d="M -120 0 L -120 -110 Q 0 -190 120 -110 L 120 0 Z" fill="#2A120A" stroke={INK} strokeWidth={6} />
      <path d="M -108 0 L -108 -104 Q 0 -176 108 -104 L 108 0 Z" fill="#FF7A1A" opacity={0.65 * heat * fl} />
      <path d="M -70 0 L -70 -80 Q 0 -130 70 -80 L 70 0 Z" fill="#FFD27A" opacity={0.6 * heat * fl} />
      <path d="M -30 -330 L -30 -390 L 30 -390 L 30 -330" fill={AS.brickDeep} stroke={INK} strokeWidth={6} />
    </g>
  );
};

// A clay pot.
export const Pot: React.FC<{x: number; y: number; s?: number; color?: string; rot?: number}> = ({x, y, s = 1, color = "#B0603A", rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -36 -150 L 36 -150 L 30 -128 Q 80 -96 70 -40 Q 60 0 0 4 Q -60 0 -70 -40 Q -80 -96 -30 -128 Z" fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -60 -70 Q 0 -54 60 -70" stroke="#2A160C" strokeWidth={5} fill="none" opacity={0.5} />
    <path d="M -64 -90 Q 0 -74 64 -90" stroke="#F2E6CF" strokeWidth={4} fill="none" opacity={0.5} />
  </g>
);

// Rubble chunks of mud brick.
export const Rubble: React.FC<{x: number; y: number; w: number; seed: string; n?: number; drop?: number; color?: string}> = ({x, y, w, seed, n = 14, drop = 0, color = AS.brick}) => (
  <g>
    {new Array(n).fill(0).map((_, i) => {
      const rx = x + (random(`${seed}x${i}`) - 0.5) * w;
      const ry = y - random(`${seed}y${i}`) * 60 - drop * (1 - i / n) * 0;
      const s = 30 + random(`${seed}s${i}`) * 50;
      const r = random(`${seed}r${i}`) * 60 - 30;
      return (
        <g key={i} transform={`translate(${rx} ${ry}) rotate(${r})`}>
          <rect x={-s / 2} y={-s * 0.32} width={s} height={s * 0.64} rx={6} fill={i % 3 ? color : AS.brickShade} stroke={INK} strokeWidth={4} />
        </g>
      );
    })}
  </g>
);
