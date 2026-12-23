import React from "react";
import {random} from "remotion";
import {INK, palette} from "../style/theme";
import type {Outfit} from "./Character";

// Space kit (1960s lunar orbit): starfield, a half-lit Earth, the grey lunar horizon and globe,
// the Apollo command and service module (no lunar module: Apollo 8 flew without one),
// a cabin interior with windows, a long-lens camera, film magazines and a photo print.

export const SP = {
  space: "#05070D",
  space2: "#0B1022",
  moon: "#9A968E",
  moonLight: "#BDB8AE",
  moonDark: "#6E6A63",
  crater: "#7E7A72",
  ocean: "#1E5FA8",
  oceanDeep: "#123F78",
  land: "#B98A56",
  land2: "#7E8F4E",
  cloud: "#F4F6FA",
  silver: "#D9DCE0",
  silverDark: "#9EA4AC",
  hull: "#E8E2D2",
  cabin: "#7C8078",
  cabinDark: "#565A54",
  panel: "#3E423E",
};

// ---------- crew (white coveralls; hair tells them apart) ----------
const suit = {coat: "#EEF0F2", coatTrim: "#2B6CB0", feet: "#D8DCE0"};
export const BORMAN: Outfit = {...suit, hair: "#3A2A1E", skin: "#F3D3B2"};
export const LOVELL: Outfit = {...suit, hair: "#8A6A44", skin: "#F6D9BE"};
export const ANDERS: Outfit = {...suit, hair: "#2A2220", skin: "#F1CFAA"};

// ---------- stars ----------
export const Starfield: React.FC<{frame: number; seed?: string; count?: number; w?: number; h?: number; drift?: number}> = ({
  frame,
  seed = "s",
  count = 140,
  w = 1080,
  h = 1920,
  drift = 0,
}) => (
  <g>
    {new Array(count).fill(0).map((_, i) => {
      const x = (((random(`${seed}x${i}`) * (w + 400) - frame * drift * (0.3 + random(`${seed}d${i}`))) % (w + 400)) + (w + 400)) % (w + 400) - 200;
      const y = random(`${seed}y${i}`) * h;
      const r = 1.2 + random(`${seed}r${i}`) * 2.8;
      const tw = 0.45 + 0.55 * Math.abs(Math.sin(frame / (9 + (i % 7)) + i));
      return <circle key={i} cx={x} cy={y} r={r} fill={i % 9 === 0 ? "#FFE9B8" : "#FFFFFF"} opacity={tw} />;
    })}
  </g>
);

// ---------- Earth: ocean, generic land masses, drifting cloud bands, a night side ----------
// lit = fraction of the disc lit (0.5 = half). light comes from angle `sun` (deg, 0 = from the right, 90 = from above).
export const Earth: React.FC<{cx: number; cy: number; r: number; frame: number; id: string; lit?: number; sun?: number; outline?: boolean}> = ({
  cx,
  cy,
  r,
  frame,
  id,
  lit = 0.55,
  sun = 145,
  outline = true,
}) => {
  const a = (sun * Math.PI) / 180;
  // shadow = disc offset away from the sun
  const off = r * 2 * lit;
  const sx = cx - Math.cos(a) * off;
  const sy = cy + Math.sin(a) * off;
  const spin = frame * 0.25;
  return (
    <g>
      <defs>
        <clipPath id={`${id}-c`}>
          <circle cx={cx} cy={cy} r={r} />
        </clipPath>
        <radialGradient id={`${id}-o`} cx="0.45" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#3C8AD8" />
          <stop offset="0.7" stopColor={SP.ocean} />
          <stop offset="1" stopColor={SP.oceanDeep} />
        </radialGradient>
        <radialGradient id={`${id}-a`}>
          <stop offset="0.82" stopColor="#7FB8FF" stopOpacity="0" />
          <stop offset="0.9" stopColor="#7FB8FF" stopOpacity="0.55" />
          <stop offset="1" stopColor="#7FB8FF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={r * 1.14} fill={`url(#${id}-a)`} />
      <g clipPath={`url(#${id}-c)`}>
        <rect x={cx - r} y={cy - r} width={r * 2} height={r * 2} fill={`url(#${id}-o)`} />
        {/* land */}
        <g transform={`translate(${cx + ((spin % (r * 4)) - r * 2) * 0.15} ${cy})`}>
          <path
            d={`M ${-r * 0.55} ${-r * 0.35} q ${r * 0.25} ${-r * 0.25} ${r * 0.5} ${-r * 0.05} q ${r * 0.15} ${r * 0.2} ${-r * 0.05} ${r * 0.45} q ${-r * 0.2} ${r * 0.35} ${-r * 0.35} ${r * 0.15} q ${-r * 0.2} ${-r * 0.2} ${-r * 0.1} ${-r * 0.55} Z`}
            fill={SP.land}
            stroke={INK}
            strokeWidth={Math.max(2, r * 0.02)}
          />
          <path
            d={`M ${r * 0.15} ${r * 0.1} q ${r * 0.3} ${-r * 0.1} ${r * 0.45} ${r * 0.15} q ${r * 0.05} ${r * 0.3} ${-r * 0.2} ${r * 0.45} q ${-r * 0.3} ${-r * 0.1} ${-r * 0.25} ${-r * 0.6} Z`}
            fill={SP.land2}
            stroke={INK}
            strokeWidth={Math.max(2, r * 0.02)}
          />
        </g>
        {/* cloud swirls */}
        {new Array(14).fill(0).map((_, i) => {
          const bx = cx - r + random(`${id}cl${i}`) * r * 2;
          const by = cy - r * 0.9 + random(`${id}cy${i}`) * r * 1.8;
          const xx = bx + Math.sin(frame / 60 + i) * r * 0.04;
          const rr = r * (0.1 + random(`${id}cs${i}`) * 0.16);
          return (
            <g key={i} opacity={0.88}>
              <ellipse cx={xx} cy={by} rx={rr * 1.8} ry={rr * 0.55} fill={SP.cloud} transform={`rotate(${-20 + random(`${id}ca${i}`) * 40} ${xx} ${by})`} />
              <path
                d={`M ${xx - rr} ${by + rr * 0.2} q ${rr * 0.6} ${-rr * 0.9} ${rr * 1.3} ${-rr * 0.2} q ${rr * 0.4} ${rr * 0.5} ${-rr * 0.2} ${rr * 0.6}`}
                stroke={SP.cloud}
                strokeWidth={rr * 0.28}
                strokeLinecap="round"
                fill="none"
              />
            </g>
          );
        })}
        {/* night side */}
        <circle cx={sx} cy={sy} r={r * 1.04} fill="#03050C" opacity={0.96} />
      </g>
      {outline ? <circle cx={cx} cy={cy} r={r} fill="none" stroke={INK} strokeWidth={Math.max(2, r * 0.025)} opacity={0.6} /> : null}
    </g>
  );
};

// ---------- the Moon seen from low orbit: a vast grey curve with craters that scroll by ----------
export const MoonHorizon: React.FC<{y: number; frame: number; id: string; scroll?: number; w?: number; curve?: number; tone?: number}> = ({
  y,
  frame,
  id,
  scroll = 2,
  w = 1080,
  curve = 4200,
  tone = 1,
}) => {
  const cx = w / 2;
  const cy = y + curve;
  return (
    <g>
      <defs>
        <clipPath id={`${id}-m`}>
          <circle cx={cx} cy={cy} r={curve} />
        </clipPath>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={SP.moonLight} />
          <stop offset="0.25" stopColor={SP.moon} />
          <stop offset="1" stopColor={SP.moonDark} />
        </linearGradient>
      </defs>
      <circle cx={cx} cy={cy} r={curve} fill={`url(#${id}-g)`} stroke={INK} strokeWidth={6} opacity={tone} />
      <g clipPath={`url(#${id}-m)`}>
        {new Array(46).fill(0).map((_, i) => {
          const rr = 18 + random(`${id}cr${i}`) * 110;
          const depth = random(`${id}cy${i}`);
          const yy = y + 30 + depth * depth * 1400;
          const persp = 0.25 + depth * 0.5;
          const span = w + 600;
          const xx = ((((random(`${id}cx${i}`) * span - frame * scroll * (0.5 + depth)) % span) + span) % span) - 300;
          return (
            <g key={i}>
              <ellipse cx={xx} cy={yy} rx={rr} ry={rr * persp} fill={SP.crater} stroke={INK} strokeWidth={3} opacity={0.9} />
              <ellipse cx={xx + rr * 0.12} cy={yy + rr * persp * 0.15} rx={rr * 0.8} ry={rr * persp * 0.7} fill={SP.moonDark} opacity={0.55} />
              <path d={`M ${xx - rr} ${yy} A ${rr} ${rr * persp} 0 0 0 ${xx + rr} ${yy}`} stroke={SP.moonLight} strokeWidth={4} fill="none" opacity={0.7} />
            </g>
          );
        })}
      </g>
    </g>
  );
};

// ---------- the whole Moon, for orbit diagrams ----------
export const MoonGlobe: React.FC<{cx: number; cy: number; r: number; id: string}> = ({cx, cy, r, id}) => (
  <g>
    <defs>
      <radialGradient id={`${id}-mg`} cx="0.38" cy="0.35" r="0.8">
        <stop offset="0" stopColor="#D2CEC4" />
        <stop offset="0.65" stopColor={SP.moon} />
        <stop offset="1" stopColor={SP.moonDark} />
      </radialGradient>
      <clipPath id={`${id}-mc`}>
        <circle cx={cx} cy={cy} r={r} />
      </clipPath>
    </defs>
    <circle cx={cx} cy={cy} r={r} fill={`url(#${id}-mg)`} stroke={INK} strokeWidth={6} />
    <g clipPath={`url(#${id}-mc)`}>
      {new Array(18).fill(0).map((_, i) => (
        <circle
          key={i}
          cx={cx - r + random(`${id}gx${i}`) * r * 2}
          cy={cy - r + random(`${id}gy${i}`) * r * 2}
          r={r * (0.04 + random(`${id}gr${i}`) * 0.12)}
          fill={SP.crater}
          stroke={INK}
          strokeWidth={2.5}
          opacity={0.8}
        />
      ))}
    </g>
  </g>
);

// ---------- Apollo command + service module, side view, nose (command module) to the right ----------
export const CSM: React.FC<{x: number; y: number; s?: number; rot?: number; frame: number; lit?: boolean}> = ({x, y, s = 1, rot = 0, frame, lit = true}) => {
  const blinkOn = Math.floor(frame / 12) % 2 === 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {/* engine bell */}
      <path d="M -250 -34 L -330 -70 L -330 70 L -250 34 Z" fill="#4A4A4E" stroke={INK} strokeWidth={6} />
      <path d="M -300 -56 L -300 56" stroke="#6A6A70" strokeWidth={5} />
      {/* service module */}
      <rect x={-250} y={-78} width={220} height={156} fill={SP.silver} stroke={INK} strokeWidth={7} />
      {[-200, -150, -100, -60].map((xx) => (
        <path key={xx} d={`M ${xx} -78 L ${xx} 78`} stroke={SP.silverDark} strokeWidth={4} />
      ))}
      <rect x={-235} y={-62} width={40} height={124} fill="#F2F2F2" opacity={0.6} />
      {/* RCS quad */}
      <rect x={-150} y={-96} width={36} height={22} fill={SP.silverDark} stroke={INK} strokeWidth={4} />
      <rect x={-150} y={74} width={36} height={22} fill={SP.silverDark} stroke={INK} strokeWidth={4} />
      {/* high-gain antenna */}
      <path d="M -230 78 L -250 140" stroke={INK} strokeWidth={6} />
      <circle cx={-252} cy={150} r={20} fill={SP.silver} stroke={INK} strokeWidth={5} />
      {/* command module cone */}
      <path d="M -30 -78 L 120 -22 Q 136 0 120 22 L -30 78 Z" fill={SP.hull} stroke={INK} strokeWidth={7} />
      <path d="M -30 -78 L -30 78" stroke={INK} strokeWidth={8} />
      <path d="M 20 -60 L 20 60" stroke="#C9C1AE" strokeWidth={4} />
      {/* windows */}
      <path d="M 40 -44 L 70 -33 L 70 -14 L 40 -22 Z" fill={lit ? "#FFD98A" : "#1A2230"} stroke={INK} strokeWidth={4} />
      <path d="M 40 22 L 70 14 L 70 33 L 40 44 Z" fill={lit ? "#FFD98A" : "#1A2230"} stroke={INK} strokeWidth={4} />
      <circle cx={52} cy={0} r={9} fill={lit ? "#FFE7B0" : "#1A2230"} stroke={INK} strokeWidth={3} />
      {/* nav light */}
      <circle cx={-246} cy={-84} r={7} fill={blinkOn ? "#FF5A4A" : "#5A1A14"} />
    </g>
  );
};

// ---------- cabin interior: grey panels and blinking switches ----------
export const CabinWall: React.FC<{frame: number; w?: number; h?: number; seed?: string}> = ({frame, w = 1080, h = 1920, seed = "cab"}) => (
  <g>
    <rect x={-300} y={-300} width={w + 600} height={h + 600} fill={SP.cabin} />
    {new Array(6).fill(0).map((_, i) => (
      <path key={i} d={`M ${-300 + i * 300} -300 L ${-300 + i * 300} ${h + 300}`} stroke={SP.cabinDark} strokeWidth={8} opacity={0.7} />
    ))}
    {[0, 1].map((p) => (
      <g key={p} transform={`translate(${p === 0 ? -60 : 760} ${p === 0 ? 1180 : 220})`}>
        <rect x={0} y={0} width={380} height={300} rx={12} fill={SP.panel} stroke={INK} strokeWidth={6} />
        {new Array(4).fill(0).map((_, r) =>
          new Array(6).fill(0).map((_, c) => {
            const on = random(`${seed}${p}${r}${c}`) < 0.5 ? Math.floor((frame + r * 7 + c * 13) / 18) % 3 !== 0 : false;
            return (
              <g key={`${r}${c}`}>
                <rect x={24 + c * 58} y={24 + r * 66} width={34} height={20} rx={4} fill={on ? (c % 3 === 0 ? "#FFB347" : "#7CFF9A") : "#22261F"} stroke={INK} strokeWidth={3} />
                <path d={`M ${41 + c * 58} ${52 + r * 66} l ${Math.sin(r + c) * 8} 14`} stroke="#D0D0C8" strokeWidth={5} strokeLinecap="round" />
              </g>
            );
          }),
        )}
      </g>
    ))}
  </g>
);

// A trapezoid spacecraft window: children are drawn inside it (the view out).
export const CabinWindow: React.FC<{x: number; y: number; w: number; h: number; id: string; children?: React.ReactNode}> = ({x, y, w, h, id, children}) => {
  const d = `M ${x + w * 0.12} ${y} L ${x + w * 0.88} ${y} L ${x + w} ${y + h} L ${x} ${y + h} Z`;
  return (
    <g>
      <defs>
        <clipPath id={`${id}-wc`}>
          <path d={d} />
        </clipPath>
      </defs>
      <path d={d} fill={SP.space} transform={`translate(0 0)`} />
      <g clipPath={`url(#${id}-wc)`}>{children}</g>
      <path d={d} fill="none" stroke="#2A2C2A" strokeWidth={34} strokeLinejoin="round" />
      <path d={d} fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d={`M ${x + w * 0.2} ${y + h * 0.15} L ${x + w * 0.35} ${y + h * 0.15}`} stroke="#FFFFFF" strokeWidth={6} opacity={0.18} strokeLinecap="round" />
    </g>
  );
};

// ---------- a boxy medium-format camera with a long lens ----------
export const LongLensCamera: React.FC<{x: number; y: number; s?: number; rot?: number; flash?: number}> = ({x, y, s = 1, rot = 0, flash = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-70} y={-60} width={140} height={120} rx={10} fill="#C9CCD0" stroke={INK} strokeWidth={7} />
    <rect x={-70} y={-60} width={140} height={34} fill="#2A2A2E" stroke={INK} strokeWidth={6} />
    <rect x={70} y={-38} width={150} height={76} rx={8} fill="#1E1E22" stroke={INK} strokeWidth={7} />
    {[100, 140, 180].map((xx) => (
      <path key={xx} d={`M ${xx} -38 L ${xx} 38`} stroke="#3A3A40" strokeWidth={6} />
    ))}
    <rect x={216} y={-46} width={22} height={92} rx={6} fill="#2A2A2E" stroke={INK} strokeWidth={6} />
    <rect x={-110} y={-50} width={40} height={100} rx={6} fill="#8A8E94" stroke={INK} strokeWidth={6} />
    {flash > 0 ? <circle cx={238} cy={0} r={60 + flash * 80} fill="#FFFFFF" opacity={flash * 0.6} /> : null}
  </g>
);

// ---------- a film magazine (colour-coded tape) ----------
export const FilmMag: React.FC<{x: number; y: number; s?: number; rot?: number; tape?: string}> = ({x, y, s = 1, rot = 0, tape = "#E04A3A"}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-60} y={-45} width={120} height={90} rx={8} fill="#B9BDC2" stroke={INK} strokeWidth={6} />
    <rect x={-60} y={-12} width={120} height={24} fill={tape} stroke={INK} strokeWidth={4} />
    <circle cx={-34} cy={-28} r={7} fill="#4A4E54" />
    <circle cx={34} cy={28} r={7} fill="#4A4E54" />
  </g>
);

// ---------- the Earthrise view itself: black sky, Earth just above a grey lunar horizon ----------
export const EarthriseView: React.FC<{w: number; h: number; frame: number; id: string; rise?: number; earthR?: number; scroll?: number}> = ({
  w,
  h,
  frame,
  id,
  rise = 1,
  earthR,
  scroll = 0.6,
}) => {
  const r = earthR ?? w * 0.13;
  const horizon = h * 0.62;
  const ey = horizon + r * 1.2 - rise * (r * 2.1 + h * 0.08);
  return (
    <g>
      <rect x={0} y={0} width={w} height={h} fill={SP.space} />
      <Starfield frame={frame} seed={`${id}st`} count={Math.round((w * h) / 16000)} w={w} h={h} />
      <Earth cx={w * 0.5} cy={ey} r={r} frame={frame} id={`${id}e`} lit={0.55} sun={150} />
      <MoonHorizon y={horizon} frame={frame} id={`${id}m`} scroll={scroll} w={w} curve={w * 4} />
    </g>
  );
};

// ---------- a photo print with a white border; grey = black-and-white print ----------
export const PhotoPrint: React.FC<{x: number; y: number; w: number; frame: number; id: string; grey?: boolean; rot?: number; develop?: number}> = ({
  x,
  y,
  w,
  frame,
  id,
  grey = false,
  rot = 0,
  develop = 1,
}) => {
  const ih = w * 0.92;
  const b = w * 0.06;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <defs>
        <filter id={`${id}-bw`}>
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <clipPath id={`${id}-pc`}>
          <rect x={-w / 2 + b} y={-ih / 2 - b} width={w - b * 2} height={ih} />
        </clipPath>
      </defs>
      <rect x={-w / 2 + 14} y={-ih / 2 - b * 2 + 18} width={w} height={ih + b * 4} fill="#000" opacity={0.35} />
      <rect x={-w / 2} y={-ih / 2 - b * 2} width={w} height={ih + b * 4} fill={palette.white} stroke={INK} strokeWidth={6} />
      <g clipPath={`url(#${id}-pc)`}>
        <g transform={`translate(${-w / 2 + b} ${-ih / 2 - b})`} filter={grey ? `url(#${id}-bw)` : undefined} opacity={develop}>
          <EarthriseView w={w - b * 2} h={ih} frame={frame * 0} id={`${id}v`} rise={1} scroll={0} />
        </g>
      </g>
      <rect x={-w / 2 + b} y={-ih / 2 - b} width={w - b * 2} height={ih} fill="none" stroke={INK} strokeWidth={4} />
    </g>
  );
};
