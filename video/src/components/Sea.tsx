import React from "react";
import {random} from "remotion";
import {noise2D} from "@remotion/noise";
import {INK, palette} from "../style/theme";

// ---------- sky ----------
export const NightSky: React.FC<{frame: number; width: number; height: number; moonX?: number; moonY?: number}> = ({
  frame,
  width,
  height,
  moonX = 780,
  moonY = 420,
}) => {
  const stars = new Array(90).fill(0).map((_, i) => ({
    x: random(`sx${i}`) * width,
    y: random(`sy${i}`) * height * 0.55,
    r: 1 + random(`sr${i}`) * 2.2,
    tw: random(`st${i}`) * 6.28,
  }));
  return (
    <g>
      <defs>
        <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#060B16" />
          <stop offset="0.55" stopColor="#13243C" />
          <stop offset="1" stopColor="#2A3A4C" />
        </linearGradient>
        <radialGradient id="moonGlow">
          <stop offset="0" stopColor="#FFF4D6" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FFF4D6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={width} height={height} fill="url(#skyG)" />
      {stars.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#FFF8E6" opacity={0.35 + 0.35 * Math.sin(frame / 9 + s.tw)} />
      ))}
      <circle cx={moonX} cy={moonY} r={260} fill="url(#moonGlow)" />
      <circle cx={moonX} cy={moonY} r={62} fill="#FFF1CC" stroke={INK} strokeWidth={5} />
      <circle cx={moonX - 18} cy={moonY - 10} r={12} fill="#EAD9AE" />
      <circle cx={moonX + 20} cy={moonY + 18} r={8} fill="#EAD9AE" />
      {/* drifting cloud banks */}
      {[0, 1, 2].map((i) => {
        const cx = ((i * 420 + frame * (0.6 + i * 0.2)) % (width + 600)) - 300;
        const cy = 300 + i * 170;
        return (
          <g key={i} opacity={0.55}>
            <ellipse cx={cx} cy={cy} rx={220} ry={38} fill="#1C2C42" />
            <ellipse cx={cx + 90} cy={cy - 22} rx={120} ry={34} fill="#22344D" />
          </g>
        );
      })}
    </g>
  );
};

// ---------- waves ----------
const wavePath = (y: number, amp: number, len: number, phase: number, width: number, depth: number) => {
  let d = `M -50 ${depth}`;
  for (let x = -50; x <= width + 50; x += 18) {
    const yy = y + Math.sin(x / len + phase) * amp + Math.sin(x / (len * 0.47) + phase * 1.7) * amp * 0.35;
    d += ` L ${x} ${yy}`;
  }
  return d + ` L ${width + 50} ${depth} Z`;
};

export const SeaLayer: React.FC<{
  frame: number;
  y: number;
  amp: number;
  len: number;
  speed: number;
  color: string;
  width: number;
  height: number;
  highlight?: string;
}> = ({frame, y, amp, len, speed, color, width, height, highlight}) => {
  const phase = frame * speed;
  return (
    <g>
      <path d={wavePath(y, amp, len, phase, width, height + 50)} fill={color} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {highlight && (
        <path
          d={wavePath(y + amp * 0.6, amp * 0.5, len * 0.8, phase * 1.3 + 1, width, y + amp * 0.6)}
          fill="none"
          stroke={highlight}
          strokeWidth={3}
          strokeDasharray="40 70"
          opacity={0.5}
        />
      )}
    </g>
  );
};

// ---------- ships ----------
export const Galleon: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
  seed?: number;
  spanish?: boolean;
  dim?: number; // 0 = lit, 1 = silhouette
  burning?: number; // 0..1 sails on fire
}> = ({x, y, scale = 1, frame, seed = 0, spanish = true, dim = 0.35, burning = 0}) => {
  const roll = Math.sin(frame / 22 + seed) * 2.2;
  const heave = Math.sin(frame / 17 + seed * 2) * 5;
  const hull = dim > 0.7 ? "#1A1712" : "#4A2E1A";
  const sail = dim > 0.7 ? "#3A3A40" : "#D9C9A3";
  const s = {stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const};
  return (
    <g transform={`translate(${x} ${y + heave}) rotate(${roll}) scale(${scale})`}>
      {/* masts */}
      {[[-70, 250], [20, 290], [105, 220]].map(([mx, h]) => (
        <line key={mx} x1={mx} y1={-12} x2={mx} y2={-h} stroke={INK} strokeWidth={7} />
      ))}
      {/* sails */}
      {[
        [-70, -230, 96, 80],
        [-70, -140, 110, 90],
        [20, -270, 110, 90],
        [20, -170, 130, 110],
        [105, -200, 86, 70],
        [105, -120, 100, 80],
      ].map(([mx, top, w, h], i) => (
        <g key={i}>
          <path
            d={`M ${mx - w / 2} ${top} Q ${mx} ${top - 10} ${mx + w / 2} ${top} L ${mx + w / 2 + 8} ${top + h} Q ${mx} ${top + h + 14} ${mx - w / 2 - 8} ${top + h} Z`}
            fill={sail}
            {...s}
          />
          {spanish && h > 85 && (
            <g stroke={palette.crimson} strokeWidth={9} strokeLinecap="round" opacity={dim > 0.7 ? 0.4 : 0.9}>
              <line x1={mx - w * 0.28} y1={top + h * 0.2} x2={mx + w * 0.28} y2={top + h * 0.8} />
              <line x1={mx + w * 0.28} y1={top + h * 0.2} x2={mx - w * 0.28} y2={top + h * 0.8} />
            </g>
          )}
        </g>
      ))}
      {/* hull with high stern castle */}
      <path d="M -190 -78 L -112 -78 L -112 -14 L 120 -14 L 124 -46 L 178 -46 L 200 -14 L 168 44 L -150 44 Z" fill={hull} {...s} />
      <path d="M -176 -10 L 180 -10" stroke="#2C1A0E" strokeWidth={6} />
      <path d="M -170 14 L 168 14" stroke={palette.amber} strokeWidth={5} opacity={0.6} />
      {/* stern lanterns and gun ports */}
      {[-170, -146, -122].map((lx) => (
        <rect key={lx} x={lx} y={-62} width={14} height={18} rx={3} fill={palette.gold} opacity={0.9 - dim * 0.4} />
      ))}
      {[-80, -30, 20, 70, 120].map((gx) => (
        <rect key={gx} x={gx} y={22} width={14} height={12} fill={INK} />
      ))}
      {burning > 0 && <ShipFire frame={frame} seed={seed} intensity={burning} />}
    </g>
  );
};

// Layered, flickering flame tongues driven by noise.
export const Flame: React.FC<{x: number; y: number; size: number; frame: number; seed: number}> = ({
  x,
  y,
  size,
  frame,
  seed,
}) => {
  const n = (k: number) => noise2D(`f${seed}-${k}`, frame / 8, k);
  const tongue = (w: number, h: number, sway: number) =>
    `M ${-w} 0 C ${-w * 1.1} ${-h * 0.4} ${-w * 0.3 + sway} ${-h * 0.7} ${sway * 1.6} ${-h} C ${w * 0.3 + sway} ${-h * 0.7} ${w * 1.1} ${-h * 0.4} ${w} 0 Z`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={tongue(size * 0.55, size * (1.1 + n(1) * 0.25), n(2) * size * 0.25)} fill={palette.ember} stroke={INK} strokeWidth={4} />
      <path d={tongue(size * 0.38, size * (0.8 + n(3) * 0.2), n(4) * size * 0.2)} fill={palette.fire} />
      <path d={tongue(size * 0.2, size * (0.45 + n(5) * 0.12), n(6) * size * 0.12)} fill="#FFE9A6" />
    </g>
  );
};

const ShipFire: React.FC<{frame: number; seed: number; intensity: number}> = ({frame, seed, intensity}) => (
  <g opacity={intensity}>
    <Flame x={-80} y={-110} size={120} frame={frame} seed={seed * 10 + 1} />
    <Flame x={10} y={-150} size={160} frame={frame} seed={seed * 10 + 2} />
    <Flame x={95} y={-100} size={110} frame={frame} seed={seed * 10 + 3} />
    <Flame x={-150} y={-70} size={80} frame={frame} seed={seed * 10 + 4} />
  </g>
);

// Rising embers for any fire.
export const Embers: React.FC<{frame: number; x: number; y: number; spread: number; count?: number; seed?: string}> = ({
  frame,
  x,
  y,
  spread,
  count = 40,
  seed = "e",
}) => (
  <g>
    {new Array(count).fill(0).map((_, i) => {
      const life = 60 + random(`${seed}l${i}`) * 60;
      const t = ((frame + random(`${seed}o${i}`) * life) % life) / life;
      const px = x + (random(`${seed}x${i}`) - 0.5) * spread + noise2D(`${seed}n${i}`, t * 2, i) * 60;
      const py = y - t * (300 + random(`${seed}h${i}`) * 400);
      return <circle key={i} cx={px} cy={py} r={2 + random(`${seed}r${i}`) * 4} fill={i % 3 ? palette.fire : "#FFE9A6"} opacity={(1 - t) * 0.9} />;
    })}
  </g>
);
