import React from "react";
import {interpolate, random} from "remotion";
import {INK, palette} from "../style/theme";

// Egypt kit: the Rosetta Stone (three carved bands), hieroglyph icons, a mud-brick fort,
// palms, the Nile, a temple wall. Reusable for any ancient or Napoleonic Egypt story.

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

export const STONE = {body: "#3B3E44", light: "#565B63", speck: "#8A7F7A", carve: "#A9AEB6", carveDark: "#22252A"};
export const MUD = {wall: "#C9925A", light: "#DDAA6E", shade: "#A06C3C", deep: "#7E5028"};
export const SANDSTONE = {base: "#D9B47A", light: "#EBCB92", shade: "#B48A52", carve: "#8E6636"};

// ---------- hieroglyph icons (drawn in a 40x40 box centred on 0,0) ----------
export const GLYPH_KINDS = 9;
export const Glyph: React.FC<{kind: number; x: number; y: number; s?: number; color: string; width?: number}> = ({kind, x, y, s = 1, color, width = 4}) => {
  const p = {fill: "none", stroke: color, strokeWidth: width / s, strokeLinecap: "round" as const, strokeLinejoin: "round" as const};
  const k = ((kind % GLYPH_KINDS) + GLYPH_KINDS) % GLYPH_KINDS;
  let d: React.ReactNode;
  switch (k) {
    case 0: // bird
      d = <path {...p} d="M -14 12 L -6 -2 Q -4 -14 6 -14 L 14 -10 L 6 -8 Q 10 4 2 10 L -14 12 M -2 10 L -4 18 M 4 10 L 4 18" />;
      break;
    case 1: // eye
      d = (
        <g>
          <path {...p} d="M -16 0 Q 0 -12 16 0 Q 0 10 -16 0 Z" />
          <circle cx={0} cy={0} r={4} fill={color} />
          <path {...p} d="M -4 8 L -8 18 M 4 8 Q 10 16 14 14" />
        </g>
      );
      break;
    case 2: // sun
      d = (
        <g>
          <circle {...p} cx={0} cy={0} r={11} />
          <circle cx={0} cy={0} r={3} fill={color} />
        </g>
      );
      break;
    case 3: // water
      d = <path {...p} d="M -16 -4 l 4 -5 l 4 5 l 4 -5 l 4 5 l 4 -5 l 4 5 l 4 -5 M -16 8 l 4 -5 l 4 5 l 4 -5 l 4 5 l 4 -5 l 4 5 l 4 -5" />;
      break;
    case 4: // reed leaf
      d = <path {...p} d="M -2 18 Q -8 0 0 -18 Q 8 0 2 18 Z M 0 -10 L 0 14" />;
      break;
    case 5: // bread loaf
      d = <path {...p} d="M -14 8 Q -14 -10 0 -10 Q 14 -10 14 8 Z" />;
      break;
    case 6: // snake
      d = <path {...p} d="M -16 10 Q -10 -6 -2 6 Q 6 18 12 0 L 16 -6 M 12 0 L 16 2" />;
      break;
    case 7: // ankh
      d = <path {...p} d="M 0 -4 Q -10 -10 0 -18 Q 10 -10 0 -4 Z M -12 -2 L 12 -2 M 0 -4 L 0 18" />;
      break;
    default: // seated figure
      d = (
        <g>
          <circle cx={-2} cy={-12} r={5} fill={color} />
          <path {...p} d="M -4 -6 L -4 8 L 10 8 L 10 18 M -4 0 L 8 -4" />
        </g>
      );
  }
  return <g transform={`translate(${x} ${y}) scale(${s})`}>{d}</g>;
};

// ---------- the Rosetta Stone ----------
// Local box: x -280..280, y -400..400 (s = 1). Top corners and bottom-right corner broken off.
const OUTLINE =
  "M -232 -330 L -150 -372 L -60 -352 L 20 -390 L 110 -366 L 170 -330 L 236 -300 L 268 -200 L 276 160 L 270 300 L 214 330 L 150 300 L 92 358 L -40 392 L -250 396 L -272 300 L -280 -120 L -262 -250 Z";
export const BANDS = {hiero: [-350, -150], demotic: [-130, 90], greek: [110, 370]} as const;
const GREEK = "ΒΑΣΙΛΕΥΟΝΤΟΣΤΟΥΝΕΟΥΚΑΙΠΑΡΑΛΑΒΟΝΤΟΣΤΗΝΒΑΣΙΛΕΙΑΝΠΑΡΑΤΟΥΠΑΤΡΟΣΚΥΡΙΟΥΒΑΣΙΛΕΙΩΝΜΕΓΑΛΟΔΟΞΟΥΠΤΟΛΕΜΑΙΟΥΑΙΩΝΟΒΙΟΥ";

export const RosettaStone: React.FC<{
  x: number;
  y: number;
  s?: number;
  lit?: {hiero?: number; demotic?: number; greek?: number};
  cartouche?: number; // 0..1 glow on the PTOLEMY cartouche
  labels?: number; // 0..1 band labels on the right
  frame?: number;
  id?: string;
  rot?: number;
}> = ({x, y, s = 1, lit = {}, cartouche = 0, labels = 0, frame = 0, id = "rs", rot = 0}) => {
  const h = lit.hiero ?? 0;
  const dm = lit.demotic ?? 0;
  const g = lit.greek ?? 0;
  const gold = palette.gold;
  const mix = (a: number) => (a > 0.5 ? gold : STONE.carve);
  const shimmer = 0.85 + Math.sin(frame / 7) * 0.15;
  // glyph grid for the hieroglyph band
  const hieroRows: React.ReactNode[] = [];
  for (let r = 0; r < 4; r++) {
    const yy = -318 + r * 48;
    for (let c = 0; c < 10; c++) {
      const xx = -226 + c * 50 + (r % 2) * 10;
      if (r === 0 && (c < 1 || c > 7)) continue; // broken top
      if (r === 1 && c >= 4 && c <= 6) continue; // cartouche space
      const kind = Math.floor(random(`${id}h${r}-${c}`) * GLYPH_KINDS);
      hieroRows.push(<Glyph key={`h${r}-${c}`} kind={kind} x={xx} y={yy} s={1.05} color={mix(h)} width={4.5} />);
    }
  }
  const demRows: React.ReactNode[] = [];
  for (let r = 0; r < 7; r++) {
    const yy = -112 + r * 30;
    let xx = -250;
    let n = 0;
    while (xx < 246 && n < 30) {
      const w = 16 + random(`${id}d${r}-${n}`) * 26;
      const up = 6 + random(`${id}du${r}-${n}`) * 10;
      demRows.push(
        <path
          key={`d${r}-${n}`}
          d={`M ${xx} ${yy} q ${w * 0.3} ${-up} ${w * 0.55} 0 t ${w * 0.45} ${random(`${id}dt${r}-${n}`) > 0.5 ? -4 : 5}`}
          fill="none"
          stroke={mix(dm)}
          strokeWidth={4}
          strokeLinecap="round"
        />,
      );
      xx += w + 8;
      n++;
    }
  }
  const greekRows: React.ReactNode[] = [];
  for (let r = 0; r < 9; r++) {
    const yy = 140 + r * 27;
    const off = Math.floor(random(`${id}g${r}`) * 40);
    const right = r > 5 ? 170 - (r - 5) * 30 : 250; // broken bottom-right corner
    const chars = Math.max(10, Math.floor((right + 252) / 17.5));
    greekRows.push(
      <text key={`g${r}`} x={-252} y={yy} fontFamily="'DejaVu Serif', 'Noto Serif', serif" fontSize={24} letterSpacing={2.4} fill={mix(g)}>
        {(GREEK + GREEK).slice(off, off + chars)}
      </text>,
    );
  }
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <defs>
        <clipPath id={`${id}clip`}>
          <path d={OUTLINE} />
        </clipPath>
        <linearGradient id={`${id}grad`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={STONE.light} />
          <stop offset="1" stopColor={STONE.body} />
        </linearGradient>
      </defs>
      {/* thickness */}
      <path d={OUTLINE} transform="translate(18 16)" fill="#1E2024" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <path d={OUTLINE} fill={`url(#${id}grad)`} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <g clipPath={`url(#${id}clip)`}>
        {new Array(70).fill(0).map((_, i) => (
          <circle key={i} cx={-280 + random(`${id}sx${i}`) * 560} cy={-400 + random(`${id}sy${i}`) * 800} r={2 + random(`${id}sr${i}`) * 4} fill={STONE.speck} opacity={0.35} />
        ))}
        {/* band glows */}
        <rect x={-280} y={BANDS.hiero[0]} width={560} height={BANDS.hiero[1] - BANDS.hiero[0]} fill={gold} opacity={h * 0.16 * shimmer} />
        <rect x={-280} y={BANDS.demotic[0]} width={560} height={BANDS.demotic[1] - BANDS.demotic[0]} fill={gold} opacity={dm * 0.16 * shimmer} />
        <rect x={-280} y={BANDS.greek[0]} width={560} height={BANDS.greek[1] - BANDS.greek[0]} fill={gold} opacity={g * 0.16 * shimmer} />
        {/* carved text: dark offset for depth, then the light carve */}
        <g transform="translate(2 3)" opacity={0.6} style={{filter: "brightness(0.2)"}}>
          {hieroRows}
        </g>
        {hieroRows}
        {/* cartouche (PTOLEMY) */}
        <g transform="translate(46 -270)">
          <rect x={-78} y={-20} width={156} height={40} rx={20} fill={cartouche > 0.05 ? "#FFE58A" : "none"} fillOpacity={cartouche * 0.25} stroke={cartouche > 0.3 ? gold : STONE.carve} strokeWidth={5} />
          {[0, 1, 2, 3, 4].map((i) => (
            <Glyph key={i} kind={[5, 4, 6, 0, 8][i]} x={-56 + i * 28} y={0} s={0.55} color={cartouche > 0.3 ? gold : STONE.carve} width={4} />
          ))}
        </g>
        <path d="M -280 -140 L 280 -140" stroke={STONE.carveDark} strokeWidth={3} opacity={0.5} />
        <path d="M -280 100 L 280 100" stroke={STONE.carveDark} strokeWidth={3} opacity={0.5} />
        {demRows}
        {greekRows}
        {/* chips and cracks */}
        <path d="M 236 -300 L 200 -250 L 214 -210 M -262 -250 L -230 -230 M 150 300 L 130 260" stroke={INK} strokeWidth={4} fill="none" opacity={0.6} />
      </g>
      {cartouche > 0 && <ellipse cx={46} cy={-270} rx={120 * (0.8 + cartouche * 0.3)} ry={50} fill={gold} opacity={cartouche * 0.25 * shimmer} />}
      {labels > 0 && (
        <g opacity={labels} fontFamily="Cinzel" fontWeight={900} fontSize={34} fill={palette.white} stroke={INK} strokeWidth={8} paintOrder="stroke">
          <text x={300} y={-240}>HIEROGLYPHS</text>
          <text x={300} y={-10}>DEMOTIC</text>
          <text x={300} y={250}>GREEK</text>
        </g>
      )}
    </g>
  );
};

// ---------- scenery ----------
export const Palm: React.FC<{x: number; y: number; s?: number; frame: number; seed?: number; color?: string}> = ({x, y, s = 1, frame, seed = 0, color = "#3E7A3A"}) => {
  const sway = Math.sin(frame / 22 + seed) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -10 0 Q -4 -160 18 -320 L 34 -320 Q 14 -160 12 0 Z" fill="#7A5230" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M 20 -240 l 0 4`} stroke="#5A3A22" strokeWidth={4} transform={`translate(${-2 + i} ${i * 40})`} />
      ))}
      <g transform={`translate(26 -322) rotate(${sway})`}>
        {[-150, -110, -60, -20, 20, 60, 110, 150].map((a, i) => (
          <path
            key={i}
            d="M 0 0 Q 70 -40 150 30 Q 80 -14 0 8 Z"
            transform={`rotate(${a + Math.sin(frame / 15 + i + seed) * 3}) scale(${0.9 + (i % 3) * 0.1})`}
            fill={i % 2 ? color : "#4E9446"}
            stroke={INK}
            strokeWidth={5}
            strokeLinejoin="round"
          />
        ))}
      </g>
    </g>
  );
};

export const Nile: React.FC<{y: number; width: number; h: number; frame: number; color?: string}> = ({y, width, h, frame, color = "#5A9AB0"}) => (
  <g>
    <rect x={0} y={y} width={width} height={h} fill={color} stroke={INK} strokeWidth={5} />
    {new Array(10).fill(0).map((_, i) => {
      const xx = ((i * 211 + frame * 1.2) % (width + 200)) - 100;
      const yy = y + 14 + ((i * 37) % Math.max(10, h - 24));
      return <path key={i} d={`M ${xx} ${yy} q 20 -8 40 0 t 40 0`} stroke="#DFF2F5" strokeWidth={4} fill="none" opacity={0.6} />;
    })}
  </g>
);

export const TricolorFlag: React.FC<{x: number; y: number; frame: number; s?: number; white?: boolean}> = ({x, y, frame, s = 1, white = false}) => {
  const w = (k: number) => Math.sin(frame / 6 + k) * 8;
  const strip = (i: number, c: string) => (
    <path key={i} d={`M ${i * 40} ${w(i)} L ${(i + 1) * 40} ${w(i + 1)} L ${(i + 1) * 40} ${80 + w(i + 1)} L ${i * 40} ${80 + w(i)} Z`} fill={c} />
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-6} y={-10} width={10} height={250} fill="#5A3A22" stroke={INK} strokeWidth={4} />
      <g transform="translate(4 -6)">
        {white ? [strip(0, "#F6F2E6"), strip(1, "#FFFFFF"), strip(2, "#F0EBDD")] : [strip(0, "#2B4C9A"), strip(1, "#F6F2E6"), strip(2, "#C2362B")]}
        <path d={`M 0 ${w(0)} L 120 ${w(3)} L 120 ${80 + w(3)} L 0 ${80 + w(0)} Z`} fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      </g>
    </g>
  );
};

// Crumbling mud-brick fort wall with crenellations and a corner tower.
export const MudFort: React.FC<{x: number; y: number; w: number; h: number; seed?: string; cracks?: number}> = ({x, y, w, h, seed = "mf", cracks = 1}) => {
  const merlons = Math.floor(w / 70);
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={0} y={-h} width={w} height={h} fill={MUD.wall} stroke={INK} strokeWidth={7} />
      {new Array(merlons).fill(0).map((_, i) =>
        i % 2 === 0 ? <rect key={i} x={i * 70} y={-h - 50} width={70} height={52} fill={MUD.light} stroke={INK} strokeWidth={6} /> : null,
      )}
      {/* brick courses */}
      {new Array(Math.floor(h / 34)).fill(0).map((_, r) =>
        new Array(Math.floor(w / 80)).fill(0).map((__, c) =>
          random(`${seed}b${r}-${c}`) > 0.55 ? (
            <rect key={`${r}-${c}`} x={c * 80 + (r % 2) * 40 + 6} y={-h + r * 34 + 8} width={64} height={24} fill={MUD.shade} opacity={0.35} rx={3} />
          ) : null,
        ),
      )}
      <rect x={0} y={-h} width={w} height={h} fill="url(#none)" />
      {cracks > 0 && (
        <path
          d={`M ${w * 0.3} ${-h} l 20 60 l -16 50 l 24 70 M ${w * 0.72} ${-h + 40} l -18 50 l 22 40`}
          stroke={MUD.deep}
          strokeWidth={6}
          fill="none"
          strokeLinecap="round"
          opacity={cracks}
        />
      )}
      <rect x={0} y={-30} width={w} height={30} fill={MUD.shade} opacity={0.5} />
    </g>
  );
};

export const Brick: React.FC<{x: number; y: number; rot?: number; s?: number}> = ({x, y, rot = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-34} y={-14} width={68} height={28} rx={4} fill={MUD.light} stroke={INK} strokeWidth={5} />
    <rect x={-28} y={-8} width={30} height={8} rx={3} fill={MUD.shade} opacity={0.5} />
  </g>
);

// Sandstone temple wall with carved glyph columns; `wake` 0..1 lights columns left to right.
export const TempleWall: React.FC<{y0: number; y1: number; width: number; wake?: number; frame?: number; seed?: string}> = ({y0, y1, width, wake = 0, frame = 0, seed = "tw"}) => {
  const cols = 7;
  const cw = width / cols;
  return (
    <g>
      <rect x={0} y={y0} width={width} height={y1 - y0} fill={SANDSTONE.base} stroke={INK} strokeWidth={6} />
      {new Array(cols).fill(0).map((_, c) => {
        const on = interpolate(wake * cols - c, [0, 1], [0, 1], clamp);
        const col = on > 0.5 ? palette.gold : SANDSTONE.carve;
        return (
          <g key={c}>
            <path d={`M ${c * cw + 6} ${y0 + 20} L ${c * cw + 6} ${y1 - 20}`} stroke={SANDSTONE.shade} strokeWidth={4} />
            {on > 0 && <rect x={c * cw + 10} y={y0 + 16} width={cw - 20} height={y1 - y0 - 32} fill={palette.gold} opacity={on * 0.18 * (0.85 + Math.sin(frame / 6 + c) * 0.15)} />}
            {new Array(Math.floor((y1 - y0 - 60) / 70)).fill(0).map((__, r) => (
              <Glyph key={r} kind={Math.floor(random(`${seed}${c}-${r}`) * GLYPH_KINDS)} x={c * cw + cw / 2} y={y0 + 60 + r * 70} s={1.4} color={col} width={5} />
            ))}
          </g>
        );
      })}
    </g>
  );
};

export const Candle: React.FC<{x: number; y: number; s?: number; frame: number}> = ({x, y, s = 1, frame}) => {
  const fl = 1 + Math.sin(frame / 2.3) * 0.08 + Math.sin(frame / 5.1) * 0.06;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-14} y={-80} width={28} height={80} fill="#F1E6C8" stroke={INK} strokeWidth={5} />
      <ellipse cx={0} cy={2} rx={34} ry={10} fill="#8A6A3A" stroke={INK} strokeWidth={5} />
      <g transform={`translate(0 -86) scale(${fl})`}>
        <path d="M 0 -46 Q 18 -14 0 4 Q -18 -14 0 -46 Z" fill={palette.fire} stroke={INK} strokeWidth={4} />
        <path d="M 0 -26 Q 8 -10 0 0 Q -8 -10 0 -26 Z" fill="#FFF3C2" />
      </g>
    </g>
  );
};

// Scattered paper sheets (loose notes) with scribble lines.
export const Sheet: React.FC<{x: number; y: number; rot?: number; s?: number; glyphs?: boolean; seed?: string}> = ({x, y, rot = 0, s = 1, glyphs = false, seed = "sh"}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-60} y={-80} width={120} height={160} fill="#F4ECD6" stroke={INK} strokeWidth={5} />
    {glyphs
      ? [0, 1, 2].map((r) => [0, 1, 2].map((c) => <Glyph key={`${r}${c}`} kind={Math.floor(random(`${seed}${r}${c}`) * GLYPH_KINDS)} x={-34 + c * 34} y={-46 + r * 46} s={0.7} color={palette.inkBrown} width={4} />))
      : [0, 1, 2, 3, 4, 5].map((r) => <path key={r} d={`M -44 ${-56 + r * 22} l ${50 + random(`${seed}${r}`) * 38} 0`} stroke={palette.inkBrown} strokeWidth={4} strokeLinecap="round" />)}
  </g>
);
