import React from "react";
import {random} from "remotion";
import {noise2D} from "@remotion/noise";
import {INK, palette} from "../style/theme";

// Reusable desert, caravan and medieval-market kit: day skies, dunes, camels, a domed
// city skyline, market stalls, coins, sacks and a balance scale. Flat cartoon, heavy ink line.

export const SAND = {light: "#F2C97A", mid: "#E3A957", deep: "#C98B3E", shade: "#A86E2E", dusk: "#B5604A"};
export const SKIN_DARK = "#7A4A2C";
export const SKIN_MID = "#9A6440";
export const SKIN_WARM = "#C99670";

// ---------- skies ----------
export const DaySky: React.FC<{frame: number; width: number; height: number; sunX?: number; sunY?: number; id?: string; dusk?: number}> = ({
  frame,
  width,
  height,
  sunX = 780,
  sunY = 420,
  id = "d",
  dusk = 0,
}) => (
  <g>
    <defs>
      <linearGradient id={`daySky${id}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={dusk ? "#3A2A5E" : "#3E8FD0"} />
        <stop offset="0.55" stopColor={dusk ? "#C8607A" : "#8CC8EA"} />
        <stop offset="1" stopColor={dusk ? "#F6A25A" : "#F8E6B8"} />
      </linearGradient>
      <radialGradient id={`sunGlow${id}`}>
        <stop offset="0" stopColor="#FFF3C0" stopOpacity="0.95" />
        <stop offset="1" stopColor="#FFD46A" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width={width} height={height} fill={`url(#daySky${id})`} />
    <circle cx={sunX} cy={sunY} r={330} fill={`url(#sunGlow${id})`} />
    <circle cx={sunX} cy={sunY} r={84 + Math.sin(frame / 12) * 2} fill={dusk ? "#FFC27A" : "#FFF0B0"} stroke={INK} strokeWidth={5} />
    {/* thin high clouds drifting */}
    {[0, 1, 2].map((i) => {
      const x = ((i * 430 + frame * (0.5 + i * 0.25)) % (width + 500)) - 250;
      return (
        <g key={i} opacity={dusk ? 0.55 : 0.75}>
          <ellipse cx={x} cy={260 + i * 150} rx={170} ry={22} fill={dusk ? "#F1A27E" : "#FFFFFF"} />
          <ellipse cx={x + 80} cy={246 + i * 150} rx={90} ry={18} fill={dusk ? "#F6B890" : "#FFFFFF"} />
        </g>
      );
    })}
  </g>
);

// A dune band: a soft noise-shaped ridge filled to the bottom of the frame, with a lit crest.
export const Dune: React.FC<{y: number; width: number; height: number; color: string; crest?: string; amp?: number; seed?: string; shift?: number}> = ({
  y,
  width,
  height,
  color,
  crest,
  amp = 60,
  seed = "dn",
  shift = 0,
}) => {
  const pts: string[] = [];
  for (let x = -40; x <= width + 40; x += 30) {
    const yy = y + noise2D(seed, (x + shift) / 520, 0) * amp + Math.sin((x + shift) / 260) * amp * 0.35;
    pts.push(`${x},${yy}`);
  }
  const d = `M -40 ${height} L ${pts.join(" L ")} L ${width + 40} ${height} Z`;
  return (
    <g>
      <path d={d} fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {crest && <path d={`M ${pts.join(" L ")}`} fill="none" stroke={crest} strokeWidth={8} strokeLinecap="round" opacity={0.7} transform="translate(0 8)" />}
    </g>
  );
};

// Heat shimmer / blowing sand streaks low over the ground.
export const SandDrift: React.FC<{frame: number; width: number; y0: number; y1: number; count?: number; color?: string}> = ({
  frame,
  width,
  y0,
  y1,
  count = 16,
  color = "#FFF1C8",
}) => (
  <g opacity={0.55}>
    {new Array(count).fill(0).map((_, i) => {
      const y = y0 + ((i * 97) % Math.max(1, y1 - y0));
      const len = 80 + (i % 4) * 50;
      const x = ((frame * (10 + (i % 5) * 4) + i * 271) % (width + len * 2)) - len;
      return <path key={i} d={`M ${x} ${y} q ${len / 2} -8 ${len} 0`} stroke={color} strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.4 + (i % 3) * 0.2} />;
    })}
  </g>
);

// ---------- camel ----------
// One-hump dromedary, side view, facing +x. Legs swing with `walk` phase; `load` draws saddlebags of gold.
export const Camel: React.FC<{x: number; y: number; scale?: number; frame: number; walk?: number; load?: boolean; facing?: 1 | -1; color?: string; rider?: React.ReactNode; offset?: number}> = ({
  x,
  y,
  scale = 1,
  frame,
  walk = 1,
  load = false,
  facing = 1,
  color = "#C98B4E",
  rider,
  offset = 0,
}) => {
  const ph = ((frame + offset) / 8) * walk;
  const sw = Math.sin(ph) * 22 * Math.min(1, walk);
  const bob = walk ? -Math.abs(Math.cos(ph)) * 6 : 0;
  const s = {stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const};
  const leg = (lx: number, a: number) => (
    <path d={`M ${lx} -150 L ${lx + Math.sin((a * Math.PI) / 180) * 80} -70 L ${lx + Math.sin((a * Math.PI) / 180) * 70} 0`} fill="none" {...s} strokeWidth={18} stroke={INK} />
  );
  const legFill = (lx: number, a: number) => (
    <path d={`M ${lx} -150 L ${lx + Math.sin((a * Math.PI) / 180) * 80} -70 L ${lx + Math.sin((a * Math.PI) / 180) * 70} 0`} fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
  );
  const head = Math.sin(ph * 0.5) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale * facing} ${scale})`}>
      <ellipse cx={0} cy={4} rx={130} ry={14} fill="#000" opacity={0.22} />
      {/* back legs (far side) */}
      <g opacity={0.85}>
        {leg(-70, -sw)}
        {legFill(-70, -sw)}
        {leg(70, sw)}
        {legFill(70, sw)}
      </g>
      <g transform={`translate(0 ${bob})`}>
        {/* tail */}
        <path d="M -128 -190 q -26 30 -18 70" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
        {/* body + hump */}
        <path d="M -130 -200 Q -120 -260 -60 -262 Q -20 -330 30 -268 Q 90 -262 120 -220 Q 130 -160 80 -150 L -100 -150 Q -138 -160 -130 -200 Z" fill={color} {...s} />
        {/* neck + head */}
        <g transform={`rotate(${head} 110 -220)`}>
          <path d="M 100 -230 Q 150 -250 150 -300 Q 150 -340 180 -350 Q 230 -356 236 -330 Q 238 -312 214 -310 Q 190 -306 186 -290 Q 184 -230 126 -180 Z" fill={color} {...s} />
          <circle cx={200} cy={-336} r={5} fill={INK} />
          <path d="M 176 -352 q -4 -14 8 -16" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
          <path d="M 226 -318 q 6 2 8 -4" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        </g>
        {/* saddle blanket */}
        <path d="M -60 -258 Q -10 -300 50 -262 L 58 -196 Q -4 -186 -66 -196 Z" fill="#B83A2E" {...s} strokeWidth={5} />
        <path d="M -62 -214 L 56 -214" stroke={palette.gold} strokeWidth={6} />
        {load && (
          <g>
            {[-1, 1].map((k) => (
              <g key={k} transform={`translate(${k * 4} 0)`}>
                <path d="M -96 -236 Q -112 -170 -80 -150 L -30 -150 Q -18 -190 -40 -236 Z" fill="#8A5A2E" {...s} strokeWidth={5} />
                <circle cx={-60} cy={-232} r={14} fill={palette.gold} stroke={INK} strokeWidth={4} />
              </g>
            ))}
            <path d="M 40 -236 Q 24 -170 56 -150 L 106 -150 Q 118 -190 96 -236 Z" fill="#8A5A2E" {...s} strokeWidth={5} />
            <circle cx={70} cy={-234} r={14} fill={palette.gold} stroke={INK} strokeWidth={4} />
          </g>
        )}
        {rider}
      </g>
      {/* front legs (near side) */}
      {leg(-90, sw)}
      {legFill(-90, sw)}
      {leg(90, -sw)}
      {legFill(90, -sw)}
    </g>
  );
};

// ---------- architecture ----------
// Cairo skyline: domes, minarets, flat roofs, layered.
export const Skyline: React.FC<{y: number; width: number; color: string; seed?: string; scale?: number; windows?: string}> = ({
  y,
  width,
  color,
  seed = "sk",
  scale = 1,
  windows,
}) => {
  const items: React.ReactNode[] = [];
  let x = -40;
  let i = 0;
  while (x < width + 40) {
    const r = random(`${seed}${i}`);
    const w = (90 + r * 120) * scale;
    const h = (120 + random(`${seed}h${i}`) * 220) * scale;
    const kind = r < 0.22 ? "minaret" : r < 0.45 ? "dome" : "block";
    const s = {fill: color, stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const};
    if (kind === "minaret") {
      const mh = h + 200 * scale;
      items.push(
        <g key={i}>
          <rect x={x + w / 2 - 22 * scale} y={y - mh} width={44 * scale} height={mh} {...s} />
          <rect x={x + w / 2 - 34 * scale} y={y - mh * 0.7} width={68 * scale} height={14 * scale} {...s} />
          <path d={`M ${x + w / 2 - 24 * scale} ${y - mh} Q ${x + w / 2} ${y - mh - 70 * scale} ${x + w / 2 + 24 * scale} ${y - mh} Z`} {...s} />
        </g>,
      );
    } else if (kind === "dome") {
      items.push(
        <g key={i}>
          <rect x={x} y={y - h} width={w} height={h} {...s} />
          <path d={`M ${x + 6} ${y - h} Q ${x + w / 2} ${y - h - w * 0.95} ${x + w - 6} ${y - h} Z`} {...s} />
          {windows && <rect x={x + w / 2 - 10 * scale} y={y - h * 0.6} width={20 * scale} height={34 * scale} rx={10 * scale} fill={windows} />}
        </g>,
      );
    } else {
      items.push(
        <g key={i}>
          <rect x={x} y={y - h} width={w} height={h} {...s} />
          {windows &&
            [0, 1].map((k) => (
              <rect key={k} x={x + w * (0.25 + k * 0.35)} y={y - h * 0.7} width={18 * scale} height={26 * scale} rx={9 * scale} fill={windows} />
            ))}
        </g>,
      );
    }
    x += w - 8;
    i++;
  }
  return <g>{items}</g>;
};

// Striped market awning with posts and a counter.
export const Stall: React.FC<{x: number; y: number; w?: number; color?: string; frame?: number}> = ({x, y, w = 420, color = "#B83A2E", frame = 0}) => {
  const s = {stroke: INK, strokeWidth: 6, strokeLinejoin: "round" as const};
  const flap = Math.sin(frame / 10) * 4;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2 + 10} y={-360} width={16} height={360} fill={palette.wood} {...s} />
      <rect x={w / 2 - 26} y={-360} width={16} height={360} fill={palette.wood} {...s} />
      <path d={`M ${-w / 2 - 20} -360 L ${w / 2 + 20} -360 L ${w / 2 + 40} ${-280 + flap} L ${-w / 2 - 40} ${-280 + flap} Z`} fill={palette.white} {...s} />
      {new Array(6).fill(0).map((_, i) => {
        const x0 = -w / 2 - 20 + ((w + 40) / 6) * i;
        const x1 = -w / 2 - 40 + ((w + 80) / 6) * i;
        return i % 2 === 0 ? (
          <path key={i} d={`M ${x0} -360 L ${x0 + (w + 40) / 6} -360 L ${x1 + (w + 80) / 6} ${-280 + flap} L ${x1} ${-280 + flap} Z`} fill={color} />
        ) : null;
      })}
      <path d={`M ${-w / 2 - 20} -360 L ${w / 2 + 20} -360 L ${w / 2 + 40} ${-280 + flap} L ${-w / 2 - 40} ${-280 + flap} Z`} fill="none" {...s} />
      <rect x={-w / 2} y={-130} width={w} height={130} fill="#8A5A2E" {...s} />
      <rect x={-w / 2 - 10} y={-140} width={w + 20} height={22} rx={6} fill="#A8743E" {...s} />
    </g>
  );
};

// ---------- money ----------
export const Coin: React.FC<{x: number; y: number; r?: number; silver?: boolean; spin?: number; glint?: number}> = ({x, y, r = 40, silver = false, spin = 0, glint = 0}) => {
  const sx = Math.max(0.12, Math.abs(Math.cos(spin)));
  const face = silver ? "#D9DEE2" : palette.gold;
  const rim = silver ? "#A9B1B8" : palette.amber;
  return (
    <g transform={`translate(${x} ${y}) scale(${sx} 1)`}>
      <circle r={r} fill={rim} stroke={INK} strokeWidth={Math.max(3, r * 0.12)} />
      <circle r={r * 0.74} fill={face} stroke={rim} strokeWidth={r * 0.08} />
      <path d={`M ${-r * 0.3} ${-r * 0.42} Q ${-r * 0.05} ${-r * 0.55} ${r * 0.2} ${-r * 0.42}`} stroke="#FFFFFF" strokeOpacity={0.7} strokeWidth={r * 0.1} fill="none" strokeLinecap="round" />
      {glint > 0 && (
        <g opacity={glint} transform={`translate(${r * 0.45} ${-r * 0.45})`}>
          <path d={`M 0 ${-r * 0.7} L ${r * 0.12} 0 L 0 ${r * 0.7} L ${-r * 0.12} 0 Z`} fill="#FFFFFF" />
          <path d={`M ${-r * 0.7} 0 L 0 ${r * 0.12} L ${r * 0.7} 0 L 0 ${-r * 0.12} Z`} fill="#FFFFFF" />
        </g>
      )}
    </g>
  );
};

// Pile of gold coins / dust.
export const GoldPile: React.FC<{x: number; y: number; w?: number; seed?: string; frame?: number}> = ({x, y, w = 260, seed = "gp", frame = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M ${-w / 2} 0 Q ${-w / 4} ${-w * 0.42} 0 ${-w * 0.46} Q ${w / 4} ${-w * 0.42} ${w / 2} 0 Z`} fill={palette.amber} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {new Array(14).fill(0).map((_, i) => {
      const a = random(`${seed}a${i}`);
      const b = random(`${seed}b${i}`);
      const cx = (a - 0.5) * w * 0.8;
      const cy = -b * w * 0.36 * (1 - Math.abs(a - 0.5) * 1.6) - 8;
      return <ellipse key={i} cx={cx} cy={cy} rx={w * 0.07} ry={w * 0.035} fill={palette.gold} stroke={INK} strokeWidth={3} />;
    })}
    {new Array(4).fill(0).map((_, i) => {
      const t = (frame / 18 + i * 0.25) % 1;
      const gx = (random(`${seed}g${i}`) - 0.5) * w * 0.6;
      const gy = -random(`${seed}h${i}`) * w * 0.3 - 10;
      const o = Math.sin(t * Math.PI);
      return (
        <g key={`g${i}`} opacity={o} transform={`translate(${gx} ${gy}) scale(${0.5 + o * 0.6})`}>
          <path d="M 0 -18 L 4 0 L 0 18 L -4 0 Z" fill="#FFFFFF" />
          <path d="M -18 0 L 0 4 L 18 0 L 0 -4 Z" fill="#FFFFFF" />
        </g>
      );
    })}
  </g>
);

// Cloth sack, tied at the neck; `full` 0..1 sags it when empty; `gold` shows coins at the mouth.
export const Sack: React.FC<{x: number; y: number; scale?: number; full?: number; gold?: boolean; rot?: number; color?: string}> = ({
  x,
  y,
  scale = 1,
  full = 1,
  gold = true,
  rot = 0,
  color = "#B98A52",
}) => {
  const bw = 70 + full * 40;
  const bh = 90 + full * 60;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`}>
      <path
        d={`M ${-bw} 0 Q ${-bw - 14} ${-bh * 0.7} ${-30} ${-bh} L ${30} ${-bh} Q ${bw + 14} ${-bh * 0.7} ${bw} 0 Q 0 ${14 - (1 - full) * 30} ${-bw} 0 Z`}
        fill={color}
        stroke={INK}
        strokeWidth={6}
        strokeLinejoin="round"
      />
      <path d={`M -34 ${-bh - 2} Q 0 ${-bh - 40} 34 ${-bh - 2}`} fill={color} stroke={INK} strokeWidth={6} />
      <path d={`M -32 ${-bh + 6} L 32 ${-bh + 6}`} stroke="#5A3A22" strokeWidth={8} strokeLinecap="round" />
      {gold && full > 0.3 && <ellipse cx={0} cy={-bh - 18} rx={22} ry={10} fill={palette.gold} stroke={INK} strokeWidth={4} />}
      {full < 0.3 && (
        <g stroke="#6A4A2A" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7}>
          <path d={`M ${-bw * 0.5} ${-bh * 0.5} q 10 20 0 40`} />
          <path d={`M ${bw * 0.4} ${-bh * 0.6} q -10 20 0 40`} />
        </g>
      )}
    </g>
  );
};

// Balance scale on a stand: `tilt` in degrees, positive = right pan lower.
export const Balance: React.FC<{x: number; y: number; tilt: number; scale?: number; left?: React.ReactNode; right?: React.ReactNode}> = ({x, y, tilt, scale = 1, left, right}) => {
  const arm = 330;
  const rad = (tilt * Math.PI) / 180;
  const lx = -Math.cos(rad) * arm;
  const ly = -Math.sin(rad) * arm;
  const rx = Math.cos(rad) * arm;
  const ry = Math.sin(rad) * arm;
  const s = {stroke: INK, strokeWidth: 7, strokeLinejoin: "round" as const, strokeLinecap: "round" as const};
  const pan = (px: number, py: number, content: React.ReactNode) => (
    <g transform={`translate(${px} ${py})`}>
      <path d="M 0 0 L -110 220 M 0 0 L 110 220" fill="none" stroke={INK} strokeWidth={4} />
      <g transform="translate(0 220)">{content}</g>
      <path d="M -150 220 Q 0 290 150 220 Z" fill={palette.amber} {...s} />
      <circle r={12} fill={palette.gold} stroke={INK} strokeWidth={5} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x={-22} y={0} width={44} height={620} fill={palette.wood} {...s} />
      <path d="M -170 640 L 170 640 L 130 590 L -130 590 Z" fill={palette.woodDark} {...s} />
      <path d={`M ${lx} ${ly} L ${rx} ${ry}`} stroke={INK} strokeWidth={26} strokeLinecap="round" />
      <path d={`M ${lx} ${ly} L ${rx} ${ry}`} stroke={palette.amber} strokeWidth={14} strokeLinecap="round" />
      <circle cx={0} cy={0} r={30} fill={palette.gold} stroke={INK} strokeWidth={6} />
      <path d="M -18 -30 L 0 -80 L 18 -30 Z" fill={palette.gold} {...s} />
      {pan(lx, ly, left)}
      {pan(rx, ry, right)}
    </g>
  );
};

// Sparkle burst (gold glints) around a point, driven by t 0..1.
export const Sparkles: React.FC<{x: number; y: number; t: number; count?: number; spread?: number; seed?: string}> = ({x, y, t, count = 8, spread = 160, seed = "sp"}) => (
  <g>
    {new Array(count).fill(0).map((_, i) => {
      const a = random(`${seed}${i}`) * Math.PI * 2;
      const d = spread * (0.4 + random(`${seed}d${i}`) * 0.6) * Math.min(1, t * 1.6);
      const o = Math.max(0, Math.sin(Math.min(1, t) * Math.PI));
      const sc = 0.6 + random(`${seed}s${i}`) * 0.8;
      return (
        <g key={i} opacity={o} transform={`translate(${x + Math.cos(a) * d} ${y + Math.sin(a) * d}) scale(${sc})`}>
          <path d="M 0 -22 L 5 0 L 0 22 L -5 0 Z" fill="#FFF8D0" />
          <path d="M -22 0 L 0 5 L 22 0 L 0 -5 Z" fill="#FFF8D0" />
        </g>
      );
    })}
  </g>
);
