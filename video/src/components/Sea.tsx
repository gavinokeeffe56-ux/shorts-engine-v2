import React from "react";
import {random} from "remotion";
import {noise2D} from "@remotion/noise";
import {INK, palette} from "../style/theme";

// ---------- skies ----------
export const NightSky: React.FC<{frame: number; width: number; height: number; moonX?: number; moonY?: number; id?: string}> = ({
  frame,
  width,
  height,
  moonX = 780,
  moonY = 420,
  id = "n",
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
        <linearGradient id={`skyG${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#060B16" />
          <stop offset="0.55" stopColor="#13243C" />
          <stop offset="1" stopColor="#2A3A4C" />
        </linearGradient>
        <radialGradient id={`moonGlow${id}`}>
          <stop offset="0" stopColor="#FFF4D6" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FFF4D6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={width} height={height} fill={`url(#skyG${id})`} />
      {stars.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#FFF8E6" opacity={0.35 + 0.35 * Math.sin(frame / 9 + s.tw)} />
      ))}
      <circle cx={moonX} cy={moonY} r={260} fill={`url(#moonGlow${id})`} />
      <circle cx={moonX} cy={moonY} r={62} fill="#FFF1CC" stroke={INK} strokeWidth={5} />
      <circle cx={moonX - 18} cy={moonY - 10} r={12} fill="#EAD9AE" />
      <circle cx={moonX + 20} cy={moonY + 18} r={8} fill="#EAD9AE" />
      <Clouds frame={frame} width={width} y={300} colors={["#1C2C42", "#22344D"]} opacity={0.55} />
    </g>
  );
};

export const Clouds: React.FC<{frame: number; width: number; y: number; colors: [string, string]; opacity?: number; speed?: number; count?: number}> = ({
  frame,
  width,
  y,
  colors,
  opacity = 0.6,
  speed = 1,
  count = 3,
}) => (
  <g opacity={opacity}>
    {new Array(count).fill(0).map((_, i) => {
      const cx = ((i * 420 + frame * (0.6 + i * 0.2) * speed) % (width + 600)) - 300;
      const cy = y + i * 170;
      return (
        <g key={i}>
          <ellipse cx={cx} cy={cy} rx={220} ry={38} fill={colors[0]} />
          <ellipse cx={cx + 90} cy={cy - 22} rx={120} ry={34} fill={colors[1]} />
          <ellipse cx={cx - 100} cy={cy - 10} rx={90} ry={26} fill={colors[1]} />
        </g>
      );
    })}
  </g>
);

export const DawnSky: React.FC<{frame: number; width: number; height: number; sunY?: number}> = ({frame, width, height, sunY = 980}) => (
  <g>
    <defs>
      <linearGradient id="dawnG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2B3A62" />
        <stop offset="0.38" stopColor="#8C5A78" />
        <stop offset="0.6" stopColor="#E08A5A" />
        <stop offset="0.75" stopColor="#F6C27A" />
      </linearGradient>
      <radialGradient id="sunGlow">
        <stop offset="0" stopColor="#FFE2A0" stopOpacity="0.9" />
        <stop offset="1" stopColor="#FFB070" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width={width} height={height} fill="url(#dawnG)" />
    <circle cx={width * 0.68} cy={sunY} r={360} fill="url(#sunGlow)" />
    <circle cx={width * 0.68} cy={sunY} r={90} fill="#FFE9B8" stroke={INK} strokeWidth={5} />
    <Clouds frame={frame} width={width} y={360} colors={["#7A4E6A", "#A86A70"]} opacity={0.7} speed={0.6} />
  </g>
);

export const StormSky: React.FC<{frame: number; width: number; height: number; flash?: number}> = ({frame, width, height, flash = 0}) => (
  <g>
    <defs>
      <linearGradient id="stormG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0B0F14" />
        <stop offset="0.6" stopColor="#1E2A33" />
        <stop offset="1" stopColor="#33424A" />
      </linearGradient>
    </defs>
    <rect width={width} height={height} fill="url(#stormG)" />
    <rect width={width} height={height} fill="#C9D8F0" opacity={flash * 0.6} />
    <Clouds frame={frame} width={width} y={180} colors={["#151C22", "#232D35"]} opacity={0.95} speed={3} count={4} />
    <Clouds frame={frame + 300} width={width} y={420} colors={["#1B242B", "#2B363F"]} opacity={0.85} speed={4.5} count={3} />
  </g>
);

export const Lightning: React.FC<{x: number; y: number; length: number; seed: number; opacity: number}> = ({x, y, length, seed, opacity}) => {
  if (opacity <= 0.01) return null;
  let d = `M ${x} ${y}`;
  let cx = x;
  let cy = y;
  const steps = 9;
  for (let i = 0; i < steps; i++) {
    cx += (random(`lx${seed}${i}`) - 0.5) * 120;
    cy += length / steps;
    d += ` L ${cx} ${cy}`;
  }
  return (
    <g opacity={opacity}>
      <path d={d} stroke="#9FC1FF" strokeWidth={26} fill="none" opacity={0.35} strokeLinejoin="round" />
      <path d={d} stroke="#FFFFFF" strokeWidth={9} fill="none" strokeLinejoin="round" />
    </g>
  );
};

export const Rain: React.FC<{frame: number; width: number; height: number; count?: number; slant?: number; opacity?: number}> = ({
  frame,
  width,
  height,
  count = 140,
  slant = -24,
  opacity = 0.5,
}) => (
  <g opacity={opacity}>
    {new Array(count).fill(0).map((_, i) => {
      const x = (random(`rx${i}`) * (width + 300) + frame * -slant * 0.8) % (width + 300) - 150;
      const y = (random(`ry${i}`) * height + frame * 70) % height;
      const l = 40 + random(`rl${i}`) * 50;
      return <line key={i} x1={x} y1={y} x2={x + slant} y2={y + l} stroke="#A9BED6" strokeWidth={3} strokeLinecap="round" />;
    })}
  </g>
);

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
  foam?: boolean;
}> = ({frame, y, amp, len, speed, color, width, height, highlight, foam}) => {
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
      {foam &&
        new Array(Math.ceil(width / 140)).fill(0).map((_, i) => {
          const x = i * 140 + 40;
          const yy = y + Math.sin(x / len + phase) * amp + Math.sin(x / (len * 0.47) + phase * 1.7) * amp * 0.35;
          return <path key={i} d={`M ${x - 26} ${yy + 4} q 14 -14 30 -4 q 10 -10 22 2`} stroke="#E8F0F6" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.75} />;
        })}
    </g>
  );
};

// ---------- fire ----------
// Layered flame: outer red tongue, orange body, yellow core and a white-hot heart,
// each with its own noise so the shape breathes instead of wobbling as one.
export const Flame: React.FC<{x: number; y: number; size: number; frame: number; seed: number}> = ({x, y, size, frame, seed}) => {
  const n = (k: number, sp = 6) => noise2D(`f${seed}-${k}`, frame / sp, k * 3.1);
  const tongue = (w: number, h: number, sway: number, lean = 0) =>
    `M ${-w} 0 C ${-w * 1.15} ${-h * 0.35} ${-w * 0.35 + sway + lean} ${-h * 0.62} ${sway * 1.7 + lean} ${-h} C ${w * 0.35 + sway + lean} ${-h * 0.62} ${w * 1.15} ${-h * 0.35} ${w} 0 Q 0 ${w * 0.35} ${-w} 0 Z`;
  const flick = 1 + n(9, 3) * 0.12;
  return (
    <g transform={`translate(${x} ${y}) scale(${flick} ${1 + n(8, 3) * 0.18})`}>
      {/* side licks */}
      <path d={tongue(size * 0.22, size * (0.75 + n(10) * 0.3), n(11) * size * 0.3, -size * 0.35)} transform={`translate(${-size * 0.35} 0)`} fill={palette.crimson} stroke={INK} strokeWidth={4} />
      <path d={tongue(size * 0.2, size * (0.7 + n(12) * 0.3), n(13) * size * 0.3, size * 0.3)} transform={`translate(${size * 0.35} 0)`} fill={palette.ember} stroke={INK} strokeWidth={4} />
      <path d={tongue(size * 0.58, size * (1.15 + n(1) * 0.28), n(2) * size * 0.28)} fill={palette.ember} stroke={INK} strokeWidth={4.5} />
      <path d={tongue(size * 0.42, size * (0.88 + n(3) * 0.22), n(4) * size * 0.22)} fill={palette.fire} />
      <path d={tongue(size * 0.26, size * (0.55 + n(5) * 0.15), n(6) * size * 0.14)} fill="#FFE9A6" />
      <ellipse cx={0} cy={-size * 0.12} rx={size * 0.12} ry={size * 0.16} fill="#FFFBEA" />
    </g>
  );
};

// Smoke column: soft dark puffs rising and spreading.
export const Smoke: React.FC<{x: number; y: number; frame: number; seed: string; scale?: number; color?: string; count?: number}> = ({
  x,
  y,
  frame,
  seed,
  scale = 1,
  color = "#2A2622",
  count = 9,
}) => (
  <g>
    {new Array(count).fill(0).map((_, i) => {
      const life = 70;
      const t = ((frame + (i * life) / count) % life) / life;
      const px = x + noise2D(`${seed}${i}`, t * 1.5, i) * 60 * scale + t * 90 * scale;
      const py = y - t * 520 * scale;
      const r = (40 + t * 120) * scale;
      return <circle key={i} cx={px} cy={py} r={r} fill={color} opacity={(1 - t) * 0.42} />;
    })}
  </g>
);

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

// ---------- ships ----------
export type Flag = "spain" | "england" | "none";

const FlagShape: React.FC<{x: number; y: number; frame: number; seed: number; flag: Flag; dark: boolean}> = ({x, y, frame, seed, flag, dark}) => {
  if (flag === "none") return null;
  const w1 = Math.sin(frame / 4 + seed) * 7;
  const w2 = Math.sin(frame / 4 + seed + 1.6) * 7;
  const d = `M ${x} ${y} Q ${x + 28} ${y - 6 + w1} ${x + 60} ${y + w2} L ${x + 60} ${y + 38 + w2} Q ${x + 28} ${y + 32 + w1} ${x} ${y + 38} Z`;
  return (
    <g opacity={dark ? 0.55 : 1}>
      <path d={d} fill={palette.white} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {flag === "england" ? (
        <g stroke="#C8102E" strokeWidth={8}>
          <line x1={x + 30} y1={y - 2 + w1 * 0.5} x2={x + 30} y2={y + 36 + w1 * 0.5} />
          <line x1={x + 2} y1={y + 19} x2={x + 58} y2={y + 19 + w2 * 0.8} />
        </g>
      ) : (
        <g stroke={palette.crimson} strokeWidth={6} strokeLinecap="round">
          <line x1={x + 14} y1={y + 6} x2={x + 46} y2={y + 32 + w2 * 0.6} />
          <line x1={x + 46} y1={y + 6 + w2 * 0.6} x2={x + 14} y2={y + 32} />
        </g>
      )}
    </g>
  );
};

export const Galleon: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
  seed?: number;
  spanish?: boolean;
  dim?: number; // 0 = lit, 1 = silhouette
  burning?: number; // 0..1 sails on fire
  flag?: Flag;
  billow?: number; // -1..1: sails pushed back (-) or forward (+) by the wind
  tilt?: number; // extra list in degrees (storms, wrecks)
  broken?: boolean; // mainmast snapped
  rough?: number; // 1 = calm, >1 bigger roll and heave
  plain?: boolean; // no national emblem on the sails (merchant ships)
}> = ({x, y, scale = 1, frame, seed = 0, spanish = true, dim = 0.35, burning = 0, flag, billow = 0.4, tilt = 0, broken = false, rough = 1, plain = false}) => {
  const roll = Math.sin(frame / 22 + seed) * 2.2 * rough + tilt;
  const heave = Math.sin(frame / 17 + seed * 2) * 5 * rough;
  const dark = dim > 0.7;
  const hull = dark ? "#1A1712" : "#4A2E1A";
  const hullTop = dark ? "#221E18" : "#6A4426";
  const sail = burning > 0.6 ? "#5A4636" : dark ? "#3A3A40" : "#E3D4AE";
  const s = {stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const};
  const flagKind: Flag = flag ?? (spanish ? "spain" : "england");
  const masts: [number, number][] = [
    [-70, 250],
    [20, broken ? 150 : 290],
    [105, 220],
  ];
  const b = billow * 18;
  return (
    <g transform={`translate(${x} ${y + heave}) rotate(${roll}) scale(${scale})`}>
      {/* rigging behind the sails */}
      <g stroke={dark ? "#111" : "#2A1D12"} strokeWidth={2.5} opacity={0.8}>
        <line x1={-70} y1={-250} x2={-190} y2={-78} />
        <line x1={20} y1={masts[1][1] * -1} x2={-112} y2={-14} />
        <line x1={20} y1={masts[1][1] * -1} x2={150} y2={-14} />
        <line x1={105} y1={-220} x2={300} y2={-92} />
        <line x1={-70} y1={-250} x2={20} y2={masts[1][1] * -1} />
        <line x1={20} y1={masts[1][1] * -1} x2={105} y2={-220} />
      </g>
      {/* bowsprit with spritsail */}
      <line x1={190} y1={-24} x2={310} y2={-96} stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <path d={`M 236 -66 L 290 -86 L ${300 + b * 0.5} -40 L ${246 + b * 0.5} -24 Z`} fill={sail} {...s} />
      {/* masts */}
      {masts.map(([mx, h]) => (
        <line key={mx} x1={mx} y1={-12} x2={mx} y2={-h} stroke={INK} strokeWidth={8} strokeLinecap="round" />
      ))}
      {broken && <path d="M 20 -150 l -16 -18 l 24 -8 l -6 -14" stroke={INK} strokeWidth={8} fill="none" strokeLinejoin="round" />}
      {/* sails */}
      {[
        [-70, -230, 96, 80],
        [-70, -140, 110, 90],
        ...(broken ? [] : [[20, -270, 110, 90]]),
        [20, -170, 130, 110],
        [105, -200, 86, 70],
        [105, -120, 100, 80],
      ].map(([mx, top, w, h], i) => {
        const flap = Math.sin(frame / 7 + i + seed) * 3 * rough;
        return (
          <g key={i}>
            <line x1={mx - w / 2 - 8} y1={top} x2={mx + w / 2 + 8} y2={top} stroke={INK} strokeWidth={6} strokeLinecap="round" />
            <path
              d={`M ${mx - w / 2} ${top} Q ${mx} ${top - 10} ${mx + w / 2} ${top} Q ${mx + w / 2 + 10 + b + flap} ${top + h / 2} ${mx + w / 2 + 6} ${top + h} Q ${mx} ${top + h + 16} ${mx - w / 2 - 6} ${top + h} Q ${mx - w / 2 + 6 + b + flap} ${top + h / 2} ${mx - w / 2} ${top} Z`}
              fill={sail}
              {...s}
            />
            {/* fold shading */}
            <path d={`M ${mx + w * 0.18} ${top + 8} Q ${mx + w * 0.24 + b * 0.6} ${top + h / 2} ${mx + w * 0.18} ${top + h - 4}`} stroke="#000" strokeOpacity={0.14} strokeWidth={10} fill="none" />
            {spanish && !plain && h > 85 && (
              <g stroke={palette.crimson} strokeWidth={9} strokeLinecap="round" opacity={dark ? 0.4 : 0.9}>
                <line x1={mx - w * 0.28} y1={top + h * 0.2} x2={mx + w * 0.28 + b * 0.3} y2={top + h * 0.8} />
                <line x1={mx + w * 0.28 + b * 0.3} y1={top + h * 0.2} x2={mx - w * 0.28} y2={top + h * 0.8} />
              </g>
            )}
            {!spanish && !plain && h > 85 && (
              <g stroke="#C8102E" strokeWidth={9} opacity={dark ? 0.4 : 0.85}>
                <line x1={mx + b * 0.3} y1={top + h * 0.12} x2={mx + b * 0.3} y2={top + h * 0.9} />
                <line x1={mx - w * 0.36} y1={top + h * 0.5} x2={mx + w * 0.36 + b * 0.3} y2={top + h * 0.5} />
              </g>
            )}
          </g>
        );
      })}
      {!broken && <FlagShape x={20} y={-300} frame={frame} seed={seed} flag={flagKind} dark={dark} />}
      {/* hull with high stern castle and forecastle */}
      <path d="M -196 -84 L -112 -84 L -112 -14 L 120 -14 L 124 -50 L 182 -50 L 204 -16 L 168 46 L -156 46 L -170 0 Z" fill={hull} {...s} />
      <path d="M -196 -84 L -112 -84 L -112 -70 L -194 -70 Z" fill={hullTop} />
      <path d="M -180 -10 L 186 -10" stroke="#2C1A0E" strokeWidth={6} />
      <path d="M -168 16 L 172 16" stroke={palette.amber} strokeWidth={5} opacity={dark ? 0.2 : 0.6} />
      {/* railing posts */}
      {new Array(12).fill(0).map((_, i) => (
        <line key={i} x1={-100 + i * 19} y1={-14} x2={-100 + i * 19} y2={-28} stroke={INK} strokeWidth={4} />
      ))}
      <line x1={-108} y1={-28} x2={118} y2={-28} stroke={INK} strokeWidth={5} />
      {/* stern lanterns and gun ports */}
      {[-176, -152, -128].map((lx) => (
        <rect key={lx} x={lx} y={-66} width={14} height={18} rx={3} fill={palette.gold} opacity={0.9 - dim * 0.4} />
      ))}
      {[-80, -30, 20, 70, 120].map((gx) => (
        <rect key={gx} x={gx} y={22} width={16} height={13} rx={2} fill={INK} />
      ))}
      {/* waterline foam */}
      {!dark && <path d={`M -160 46 q 30 ${8 + Math.sin(frame / 5) * 4} 60 0 q 30 ${8 + Math.sin(frame / 5 + 1) * 4} 60 0 q 30 8 60 0 q 30 8 60 0 q 30 8 60 0 q 30 8 50 0`} stroke="#E8F0F6" strokeWidth={6} fill="none" opacity={0.7} strokeLinecap="round" />}
      {burning > 0 && <ShipFire frame={frame} seed={seed} intensity={burning} />}
    </g>
  );
};

const ShipFire: React.FC<{frame: number; seed: number; intensity: number}> = ({frame, seed, intensity}) => (
  <g opacity={Math.min(1, intensity * 1.4)}>
    <Smoke x={10} y={-260} frame={frame} seed={`sf${seed}`} scale={0.9 * intensity} />
    <g transform={`scale(${0.5 + intensity * 0.5})`}>
      <Flame x={-80} y={-100} size={130} frame={frame} seed={seed * 10 + 1} />
      <Flame x={10} y={-140} size={180} frame={frame} seed={seed * 10 + 2} />
      <Flame x={100} y={-90} size={120} frame={frame} seed={seed * 10 + 3} />
      <Flame x={-160} y={-80} size={90} frame={frame} seed={seed * 10 + 4} />
      <Flame x={160} y={-40} size={80} frame={frame} seed={seed * 10 + 5} />
    </g>
  </g>
);

// Splash for an anchor or a cannonball hitting water.
export const Splash: React.FC<{x: number; y: number; t: number; size?: number}> = ({x, y, t, size = 1}) => {
  if (t <= 0 || t >= 1) return null;
  const h = Math.sin(t * Math.PI) * 220 * size;
  return (
    <g transform={`translate(${x} ${y})`} opacity={1 - t * 0.6}>
      {[-1, -0.5, 0, 0.5, 1].map((k) => (
        <path key={k} d={`M ${k * 30 * size} 0 Q ${k * 70 * size} ${-h * (1 - Math.abs(k) * 0.4)} ${k * (110 + t * 60) * size} ${-h * 0.2}`} stroke="#DCEBF5" strokeWidth={14 * size} fill="none" strokeLinecap="round" />
      ))}
      {new Array(10).fill(0).map((_, i) => (
        <circle key={i} cx={(random(`sp${i}`) - 0.5) * 300 * size * t} cy={-h * random(`sq${i}`) * 1.2} r={(6 + random(`sr${i}`) * 10) * size} fill="#EAF4FA" />
      ))}
    </g>
  );
};

// Cannon smoke burst from a gun port.
export const CannonBlast: React.FC<{x: number; y: number; t: number; dir?: 1 | -1; scale?: number}> = ({x, y, t, dir = 1, scale = 1}) => {
  if (t < 0 || t > 3) return null;
  const flash = t < 0.12 ? 1 - t / 0.12 : 0;
  const k = Math.min(1, t / 1.2);
  return (
    <g transform={`translate(${x} ${y}) scale(${dir * scale} ${scale})`}>
      {flash > 0 && (
        <g opacity={flash}>
          <ellipse cx={70} cy={0} rx={110} ry={46} fill="#FFE9A6" />
          <ellipse cx={50} cy={0} rx={60} ry={26} fill="#FFFFFF" />
        </g>
      )}
      {new Array(7).fill(0).map((_, i) => (
        <circle key={i} cx={40 + i * 46 * (0.4 + k)} cy={-i * 10 * k - Math.sin(i) * 14} r={(30 + i * 10) * (0.5 + k)} fill="#D9D4C8" stroke={INK} strokeWidth={4} opacity={Math.max(0, 0.95 - t * 0.3)} />
      ))}
    </g>
  );
};
