import React from "react";
import {random} from "remotion";
import {noise2D} from "@remotion/noise";
import {INK} from "../style/theme";
import type {Outfit} from "./Character";

// Reusable Australian outback / wheatbelt kit (1930s): big skies, wheat paddocks, red dirt,
// gum trees, a farm windmill and homestead, post-and-wire fences, a farm dam, emus,
// a Lewis gun and a 1930s flatbed truck. Flat cartoon, heavy ink line.

export const OB = {
  skyTop: "#2F7FD0",
  skyMid: "#79BDEB",
  skyLow: "#F4E7C2",
  wheat: "#E9B64A",
  wheatLight: "#F8D77A",
  wheatDark: "#C38A2A",
  wheatShade: "#9C6A22",
  dirt: "#B4552E",
  dirtLight: "#D27A45",
  dirtDark: "#7E3A22",
  scrub: "#7D8F4A",
  scrubDark: "#566637",
  gumLeaf: "#6E8A5A",
  gumLeafDark: "#4C6540",
  bark: "#E9E2D2",
  khaki: "#8C7D4F",
  khakiDark: "#6A5C38",
  emuBody: "#4B4139",
  emuDark: "#2F2823",
  emuNeck: "#6F8FA6",
  tin: "#B9C1C4",
  water: "#5E8FA8",
};

export const SKIN_AU = "#F3CDA6";
export const SKIN_AU2 = "#E2AE84";
export const SOLDIER: Outfit = {coat: OB.khaki, coatTrim: OB.khakiDark, hat: "slouch", hatColor: "#7C6B45", skin: SKIN_AU, feet: "#3A2A1A"};
export const SOLDIER2: Outfit = {coat: "#857649", coatTrim: OB.khakiDark, hat: "slouch", hatColor: "#736240", skin: SKIN_AU2, feet: "#3A2A1A"};
export const MAJOR: Outfit = {coat: "#7E7048", coatTrim: "#5A3A22", hat: "slouch", hatColor: "#6E5E3C", skin: SKIN_AU, beard: "mustache", feet: "#3A2A1A"};
export const FARMER: Outfit = {coat: "#A84A3A", coatTrim: "#5E2A22", hat: "slouch", hatColor: "#8A7A58", skin: SKIN_AU2, feet: "#4A3220"};
export const FARMER2: Outfit = {coat: "#3E6A8A", coatTrim: "#E8D6AE", hat: "fedora", hatColor: "#B8A27A", skin: SKIN_AU, beard: "full", feet: "#4A3220"};
export const CLERK: Outfit = {coat: "#3A3A44", coatTrim: "#22222A", hair: "#3A2A1A", skin: SKIN_AU, feet: "#1A1A1A"};

// ---------- sky ----------
export const OutbackSky: React.FC<{w: number; h: number; frame: number; id: string; mode?: "day" | "golden" | "dusk" | "night"; sunX?: number; sunY?: number}> = ({
  w,
  h,
  frame,
  id,
  mode = "day",
  sunX = 800,
  sunY = 380,
}) => {
  const stops =
    mode === "day"
      ? [OB.skyTop, OB.skyMid, OB.skyLow]
      : mode === "golden"
        ? ["#3E6FB0", "#F0A860", "#FCE3A0"]
        : mode === "dusk"
          ? ["#2A2458", "#B4587A", "#F7A15A"]
          : ["#070B1E", "#142046", "#2A2F5A"];
  return (
    <g>
      <defs>
        <linearGradient id={`obsky-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={stops[0]} />
          <stop offset="0.6" stopColor={stops[1]} />
          <stop offset="1" stopColor={stops[2]} />
        </linearGradient>
        <radialGradient id={`obsun-${id}`}>
          <stop offset="0" stopColor="#FFF6D0" stopOpacity="0.95" />
          <stop offset="1" stopColor="#FFD46A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={w} height={h} fill={`url(#obsky-${id})`} />
      {mode === "night" ? (
        new Array(70).fill(0).map((_, i) => (
          <circle
            key={i}
            cx={random(`st${id}${i}`) * w}
            cy={random(`sy${id}${i}`) * h * 0.6}
            r={1.5 + random(`sr${id}${i}`) * 2.5}
            fill="#FFF8E0"
            opacity={0.5 + 0.5 * Math.sin(frame / 9 + i)}
          />
        ))
      ) : (
        <>
          <circle cx={sunX} cy={sunY} r={mode === "day" ? 300 : 420} fill={`url(#obsun-${id})`} />
          <circle cx={sunX} cy={sunY} r={78 + Math.sin(frame / 12) * 2} fill={mode === "day" ? "#FFF4C2" : "#FFC67A"} stroke={INK} strokeWidth={5} />
          {[0, 1, 2].map((i) => {
            const x = ((i * 420 + frame * (0.4 + i * 0.2)) % (w + 520)) - 260;
            return (
              <g key={i} opacity={mode === "day" ? 0.85 : 0.6}>
                <ellipse cx={x} cy={230 + i * 140} rx={160} ry={24} fill={mode === "day" ? "#FFFFFF" : "#F6B890"} />
                <ellipse cx={x + 70} cy={214 + i * 140} rx={90} ry={22} fill={mode === "day" ? "#FFFFFF" : "#F8C8A0"} />
              </g>
            );
          })}
        </>
      )}
    </g>
  );
};

// ---------- land ----------
// A noise-shaped band filled to the bottom of the frame (hills, paddock edges, ridges).
export const Ridge: React.FC<{y: number; w: number; h: number; color: string; edge?: string; amp?: number; seed?: string; shift?: number}> = ({
  y,
  w,
  h,
  color,
  edge,
  amp = 40,
  seed = "rg",
  shift = 0,
}) => {
  const pts: string[] = [];
  for (let x = -40; x <= w + 40; x += 30) {
    const yy = y + noise2D(seed, (x + shift) / 420, 0) * amp;
    pts.push(`${x},${yy.toFixed(1)}`);
  }
  const d = `M -40 ${h} L ${pts.join(" L ")} L ${w + 40} ${h} Z`;
  return (
    <g>
      <path d={d} fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {edge ? <path d={`M ${pts.join(" L ")}`} stroke={edge} strokeWidth={8} fill="none" opacity={0.7} transform="translate(0 8)" /> : null}
    </g>
  );
};

// Wheat: a gold band with swaying stalks and seed heads. `count` stalks between y and y+depth.
export const Wheat: React.FC<{y: number; w: number; h: number; frame: number; seed: string; depth?: number; count?: number; size?: number; base?: string; bent?: number}> = ({
  y,
  w,
  h,
  frame,
  seed,
  depth = 300,
  count = 140,
  size = 1,
  base = OB.wheat,
  bent = 0,
}) => {
  const stalks = new Array(count).fill(0).map((_, i) => {
    const r = random(`${seed}${i}`);
    const yy = y + Math.pow(random(`${seed}y${i}`), 0.8) * depth;
    const k = (0.55 + ((yy - y) / depth) * 0.8) * size;
    return {x: r * (w + 80) - 40, yy, k, i};
  });
  stalks.sort((a, b) => a.yy - b.yy);
  return (
    <g>
      <rect x={-40} y={y} width={w + 80} height={h - y} fill={base} />
      <rect x={-40} y={y} width={w + 80} height={10} fill={OB.wheatLight} opacity={0.6} />
      {stalks.map((s) => {
        const sway = noise2D(`${seed}w`, s.x / 300, frame / 45) * 14 * s.k + Math.sin(frame / 14 + s.x / 90) * 4 * s.k + bent * s.k;
        const len = 120 * s.k;
        const tipX = s.x + sway;
        const tipY = s.yy - len;
        const col = s.i % 3 === 0 ? OB.wheatDark : s.i % 3 === 1 ? OB.wheatLight : OB.wheat;
        return (
          <g key={s.i}>
            <path d={`M ${s.x} ${s.yy} Q ${s.x + sway * 0.3} ${s.yy - len * 0.5} ${tipX} ${tipY}`} stroke={OB.wheatShade} strokeWidth={3.5 * s.k} fill="none" />
            <ellipse cx={tipX} cy={tipY - 12 * s.k} rx={7 * s.k} ry={20 * s.k} fill={col} stroke={INK} strokeWidth={2.5 * s.k} transform={`rotate(${sway * 0.8} ${tipX} ${tipY})`} />
          </g>
        );
      })}
    </g>
  );
};

// A red dirt track receding to the horizon.
export const DirtTrack: React.FC<{y0: number; y1: number; x0: number; x1: number; topW: number; botW: number}> = ({y0, y1, x0, x1, topW, botW}) => (
  <g>
    <path
      d={`M ${x0 - topW / 2} ${y0} L ${x0 + topW / 2} ${y0} L ${x1 + botW / 2} ${y1} L ${x1 - botW / 2} ${y1} Z`}
      fill={OB.dirt}
      stroke={INK}
      strokeWidth={5}
    />
    <path d={`M ${x0 - topW / 6} ${y0} L ${x1 - botW / 5} ${y1} M ${x0 + topW / 6} ${y0} L ${x1 + botW / 5} ${y1}`} stroke={OB.dirtDark} strokeWidth={6} opacity={0.5} />
  </g>
);

// Eucalyptus: pale trunk, forked limbs, olive leaf clumps that breathe in the wind.
export const GumTree: React.FC<{x: number; y: number; s?: number; frame: number; seed?: string; dark?: boolean}> = ({x, y, s = 1, frame, seed = "gt", dark}) => {
  const sway = Math.sin(frame / 30 + x) * 3;
  const leaf = dark ? "#33402E" : OB.gumLeaf;
  const leafD = dark ? "#222B20" : OB.gumLeafDark;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -26 0 Q -18 -160 -10 -260 Q -70 -330 -110 -400 M -10 -260 Q 20 -340 60 -430 M -2 -300 Q 70 -330 120 -360" stroke={INK} strokeWidth={34} fill="none" strokeLinecap="round" />
      <path d="M -26 0 Q -18 -160 -10 -260 Q -70 -330 -110 -400 M -10 -260 Q 20 -340 60 -430 M -2 -300 Q 70 -330 120 -360" stroke={dark ? "#8A8478" : OB.bark} strokeWidth={24} fill="none" strokeLinecap="round" />
      {[
        [-120, -430, 90],
        [-40, -470, 80],
        [60, -470, 95],
        [130, -390, 80],
        [0, -400, 70],
        [-170, -370, 60],
      ].map(([cx, cy, r], i) => (
        <g key={i} transform={`translate(${sway * (1 + i * 0.2)} 0)`}>
          <ellipse cx={cx} cy={cy} rx={r * 1.2} ry={r * 0.75} fill={i % 2 ? leaf : leafD} stroke={INK} strokeWidth={5} />
          <ellipse cx={cx - r * 0.3} cy={cy - r * 0.25} rx={r * 0.5} ry={r * 0.25} fill="#FFFFFF" opacity={0.12} />
        </g>
      ))}
      <path d={`M -20 -80 Q -14 -90 -18 -120`} stroke="#B9AE98" strokeWidth={5} fill="none" opacity={dark ? 0 : 0.8} />
      {seed ? null : null}
    </g>
  );
};

// Farm windmill (lattice tower, bladed wheel, tail vane).
export const Windmill: React.FC<{x: number; y: number; s?: number; frame: number}> = ({x, y, s = 1, frame}) => {
  const rot = frame * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -70 0 L -12 -420 M 70 0 L 12 -420 M -60 -70 L 58 -70 M -48 -160 L 46 -160 M -36 -250 L 34 -250 M -24 -340 L 22 -340 M -60 -70 L 46 -160 M 58 -70 L -48 -160 M -48 -160 L 34 -250 M 46 -160 L -36 -250 M -36 -250 L 22 -340 M 34 -250 L -24 -340" stroke={INK} strokeWidth={9} fill="none" />
      <path d="M -70 0 L -12 -420 M 70 0 L 12 -420" stroke="#9AA2A6" strokeWidth={4} fill="none" />
      <path d="M 10 -440 L 170 -440 L 200 -500 L 200 -380 Z" fill="#C8513A" stroke={INK} strokeWidth={5} />
      <g transform={`translate(0 -440) rotate(${rot})`}>
        {new Array(16).fill(0).map((_, i) => (
          <path key={i} d="M 0 -26 L -14 -120 L 14 -120 Z" fill={i % 2 ? "#D8DDE0" : "#B9C1C4"} stroke={INK} strokeWidth={3} transform={`rotate(${i * 22.5})`} />
        ))}
        <circle r={26} fill="#5A5A5A" stroke={INK} strokeWidth={5} />
      </g>
    </g>
  );
};

// Weatherboard homestead with a corrugated-iron roof, verandah and a rainwater tank.
export const Homestead: React.FC<{x: number; y: number; s?: number; lit?: number}> = ({x, y, s = 1, lit = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-220} y={-200} width={440} height={200} fill="#EFE3C8" stroke={INK} strokeWidth={6} />
    {[-170, -130, -90, -50, -10, 30, 70, 110, 150].map((yy, i) => (
      <path key={i} d={`M -220 ${-200 + (i + 1) * 20} L 220 ${-200 + (i + 1) * 20}`} stroke="#C9B996" strokeWidth={3} />
    ))}
    <path d="M -250 -200 L 0 -330 L 250 -200 Z" fill={OB.tin} stroke={INK} strokeWidth={6} />
    {new Array(12).fill(0).map((_, i) => (
      <path key={i} d={`M ${-230 + i * 40} -205 L ${-10 + i * 1} -320`} stroke="#8D979B" strokeWidth={3} />
    ))}
    {/* verandah */}
    <path d="M -270 -150 L 270 -150 L 290 -110 L -290 -110 Z" fill="#A7B0B4" stroke={INK} strokeWidth={5} />
    {[-260, -120, 120, 260].map((px) => (
      <rect key={px} x={px - 7} y={-112} width={14} height={112} fill="#F6EEDC" stroke={INK} strokeWidth={4} />
    ))}
    <rect x={-160} y={-96} width={70} height={60} fill={lit ? "#FFD97A" : "#5E7F96"} stroke={INK} strokeWidth={5} />
    <rect x={90} y={-96} width={70} height={60} fill={lit ? "#FFD97A" : "#5E7F96"} stroke={INK} strokeWidth={5} />
    <rect x={-30} y={-110} width={60} height={110} fill="#7A4A2C" stroke={INK} strokeWidth={5} />
    {/* tank */}
    <g transform="translate(320 0)">
      <rect x={-60} y={-170} width={120} height={170} rx={10} fill={OB.tin} stroke={INK} strokeWidth={6} />
      {[-140, -110, -80, -50, -20].map((yy) => (
        <path key={yy} d={`M -60 ${yy} L 60 ${yy}`} stroke="#8D979B" strokeWidth={4} />
      ))}
      <ellipse cx={0} cy={-170} rx={60} ry={14} fill="#A7B0B4" stroke={INK} strokeWidth={5} />
    </g>
  </g>
);

// Post-and-wire fence between x0 and x1 at ground y. `burst` (0..1) knocks down the posts between bx0 and bx1.
export const Fence: React.FC<{y: number; x0: number; x1: number; s?: number; gap?: number; burst?: number; bx0?: number; bx1?: number}> = ({
  y,
  x0,
  x1,
  s = 1,
  gap = 150,
  burst = 0,
  bx0 = 0,
  bx1 = 0,
}) => {
  const posts: number[] = [];
  for (let x = x0; x <= x1; x += gap * s) posts.push(x);
  const inBurst = (x: number) => x >= bx0 && x <= bx1;
  return (
    <g>
      {[0.35, 0.6, 0.85].map((k, i) => {
        const yy = y - 110 * s * k;
        if (burst <= 0) return <path key={i} d={`M ${x0} ${yy} L ${x1} ${yy}`} stroke="#5A5A5A" strokeWidth={3 * s} />;
        const sag = burst * 70 * s;
        return (
          <g key={i}>
            <path d={`M ${x0} ${yy} L ${bx0} ${yy}`} stroke="#5A5A5A" strokeWidth={3 * s} />
            <path d={`M ${bx1} ${yy} L ${x1} ${yy}`} stroke="#5A5A5A" strokeWidth={3 * s} />
            <path d={`M ${bx0} ${yy} Q ${(bx0 + bx1) / 2 - 40} ${yy + sag + i * 20} ${bx0 + 60 + i * 30} ${y + 10}`} stroke="#5A5A5A" strokeWidth={3 * s} fill="none" />
            <path d={`M ${bx1} ${yy} Q ${(bx0 + bx1) / 2 + 40} ${yy + sag + i * 16} ${bx1 - 60 - i * 30} ${y + 10}`} stroke="#5A5A5A" strokeWidth={3 * s} fill="none" />
          </g>
        );
      })}
      {posts.map((px, i) => {
        const tilt = inBurst(px) ? burst * (i % 2 ? 70 : -60) : 0;
        return (
          <rect key={i} x={px - 9 * s} y={y - 130 * s} width={18 * s} height={130 * s} fill="#7A5634" stroke={INK} strokeWidth={4 * s} transform={`rotate(${tilt} ${px} ${y})`} />
        );
      })}
    </g>
  );
};

// Farm dam: an oval of water with drifting highlights and a muddy rim.
export const Dam: React.FC<{x: number; y: number; w: number; h: number; frame: number; dusk?: boolean}> = ({x, y, w, h, frame, dusk}) => (
  <g>
    <ellipse cx={x} cy={y} rx={w / 2 + 30} ry={h / 2 + 16} fill={OB.dirtDark} stroke={INK} strokeWidth={5} />
    <ellipse cx={x} cy={y} rx={w / 2} ry={h / 2} fill={dusk ? "#6A5E8A" : OB.water} stroke={INK} strokeWidth={4} />
    {[0, 1, 2, 3, 4].map((i) => {
      const xx = x - w / 3 + ((i * 97 + frame * 0.8) % (w * 0.66));
      return <path key={i} d={`M ${xx} ${y - h / 4 + i * (h / 8)} l 60 0`} stroke={dusk ? "#F7B28A" : "#CFE6F2"} strokeWidth={5} strokeLinecap="round" opacity={0.7} />;
    })}
  </g>
);

// Dust puffs rising and fading (truck wheels, running birds).
export const Dust: React.FC<{x: number; y: number; frame: number; seed: string; s?: number; n?: number; drift?: number; opacity?: number}> = ({
  x,
  y,
  frame,
  seed,
  s = 1,
  n = 7,
  drift = -1,
  opacity = 0.8,
}) => (
  <g>
    {new Array(n).fill(0).map((_, i) => {
      const life = 40;
      const t = ((frame + i * (life / n)) % life) / life;
      const r = (30 + t * 70) * s * (0.7 + random(`${seed}${i}`) * 0.6);
      return (
        <circle
          key={i}
          cx={x + drift * t * 160 * s + (random(`${seed}x${i}`) - 0.5) * 60 * s}
          cy={y - t * 90 * s - random(`${seed}y${i}`) * 20 * s}
          r={r}
          fill="#EBD3AA"
          opacity={(1 - t) * opacity * 0.6}
        />
      );
    })}
  </g>
);

// ---------- the emu ----------
// Feet at (x, y). Facing right by default. run 0..1 (0 = standing / walking slow), walk 0..1,
// neck: degrees, 0 = upright, positive = head down and forward (grazing).
export const Emu: React.FC<{
  x: number;
  y: number;
  s?: number;
  frame: number;
  facing?: 1 | -1;
  run?: number;
  walk?: number;
  neck?: number;
  blink?: number;
  look?: number;
  seed?: string;
  helmet?: boolean;
}> = ({x, y, s = 1, frame, facing = 1, run = 0, walk = 0, neck = 0, blink = 0, look = 0.3, seed = "e", helmet}) => {
  const off = random(`emu${seed}`) * 100;
  const speed = run > 0 ? 0.55 : walk > 0 ? 0.18 : 0;
  const ph = (frame + off) * speed;
  const amp = run > 0 ? 50 * run : walk > 0 ? 24 * walk : 0;
  const bob = run > 0 ? -Math.abs(Math.sin(ph)) * 22 * run : Math.sin((frame + off) / 16) * 3 + (walk ? -Math.abs(Math.sin(ph)) * 6 : 0);
  const lean = run * 14;
  const legs = [0, Math.PI].map((p) => {
    const a = Math.sin(ph + p) * amp; // thigh swing
    const lift = Math.max(0, Math.cos(ph + p)) * (run ? 60 : walk ? 26 : 0);
    const hip = {x: -6, y: -250 - bob};
    const knee = {x: hip.x + Math.sin(((a - 18) * Math.PI) / 180) * 110, y: hip.y + Math.cos(((a - 18) * Math.PI) / 180) * 110};
    const foot = {x: knee.x + Math.sin(((a + 20) * Math.PI) / 180) * 150 + (lift ? lift * 0.3 : 0), y: Math.min(0, knee.y + Math.cos(((a + 20) * Math.PI) / 180) * 150) - lift};
    return {hip, knee, foot};
  });
  const nr = ((neck + lean) * Math.PI) / 180;
  const base = {x: 70, y: -318 - bob};
  const head = {x: base.x + Math.sin(nr) * 175 + 20, y: base.y - Math.cos(nr) * 175};
  const ctrl = {x: base.x + 50 + Math.sin(nr) * 40, y: base.y - 70};
  const fringe: string[] = [];
  for (let i = 0; i <= 12; i++) {
    const fx = -140 + i * 22;
    const fy = -235 - bob + Math.sin(i * 1.7 + frame / 6) * 6 + (i % 2 ? 22 : 0);
    fringe.push(`${fx},${fy}`);
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`}>
      <ellipse cx={0} cy={4} rx={120} ry={16} fill="#000" opacity={0.18} />
      {legs.map((l, i) => (
        <g key={i} opacity={i === 0 ? 0.85 : 1}>
          <path d={`M ${l.hip.x} ${l.hip.y} L ${l.knee.x} ${l.knee.y} L ${l.foot.x} ${l.foot.y}`} stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M ${l.hip.x} ${l.hip.y} L ${l.knee.x} ${l.knee.y} L ${l.foot.x} ${l.foot.y}`} stroke={i === 0 ? "#6E6458" : "#8A7F70"} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M ${l.foot.x - 6} ${l.foot.y} l 44 2 M ${l.foot.x} ${l.foot.y} l 30 -14 M ${l.foot.x} ${l.foot.y} l -22 4`} stroke={INK} strokeWidth={9} strokeLinecap="round" />
        </g>
      ))}
      <g transform={`rotate(${-lean * 0.6} 0 ${-300 - bob})`}>
        {/* neck */}
        <path d={`M ${base.x - 20} ${base.y + 20} Q ${ctrl.x} ${ctrl.y} ${head.x} ${head.y}`} stroke={INK} strokeWidth={46} fill="none" strokeLinecap="round" />
        <path d={`M ${base.x - 20} ${base.y + 20} Q ${ctrl.x} ${ctrl.y} ${head.x} ${head.y}`} stroke={OB.emuBody} strokeWidth={34} fill="none" strokeLinecap="round" />
        <path d={`M ${(base.x + ctrl.x) / 2} ${(base.y + ctrl.y) / 2 - 10} Q ${ctrl.x} ${ctrl.y} ${head.x} ${head.y}`} stroke={OB.emuNeck} strokeWidth={24} fill="none" strokeLinecap="round" />
        {/* body: shaggy dome with a ragged fringe */}
        <path d={`M -150 ${-250 - bob} Q -160 ${-370 - bob} -40 ${-385 - bob} Q 90 ${-390 - bob} 110 ${-300 - bob} Q 118 ${-250 - bob} 90 ${-236 - bob} L ${fringe.reverse().join(" L ")} Z`} fill={OB.emuBody} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M ${-120 + i * 36} ${-340 - bob + (i % 2) * 14} q 14 30 4 60`} stroke={OB.emuDark} strokeWidth={6} fill="none" strokeLinecap="round" />
        ))}
        <path d={`M -100 ${-360 - bob} Q -30 ${-380 - bob} 50 ${-366 - bob}`} stroke="#7A6E60" strokeWidth={8} fill="none" opacity={0.6} strokeLinecap="round" />
        {/* head */}
        <g transform={`translate(${head.x} ${head.y}) rotate(${neck * 0.5})`}>
          <path d="M 14 -6 L 66 2 L 14 14 Z" fill="#3A332E" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <ellipse cx={0} cy={0} rx={34} ry={27} fill="#5A5048" stroke={INK} strokeWidth={6} />
          <path d="M -30 -10 Q -20 -34 6 -28" stroke={OB.emuDark} strokeWidth={8} fill="none" strokeLinecap="round" />
          <circle cx={8} cy={-6} r={11} fill="#FFFDF7" stroke={INK} strokeWidth={3.5} />
          <circle cx={8 + look * 4} cy={-6} r={6} fill="#C0601E" />
          <circle cx={8 + look * 4} cy={-6} r={3} fill={INK} />
          {blink > 0.05 ? <path d={`M -4 -6 a 12 ${12 * blink} 0 0 1 24 0`} fill="#5A5048" stroke={INK} strokeWidth={3} /> : null}
          {helmet ? (
            <g transform="translate(-4 -16)">
              <path d="M -44 4 Q -40 -40 0 -42 Q 40 -40 44 4 Z" fill={OB.khaki} stroke={INK} strokeWidth={5} />
              <path d="M -56 6 L 56 6" stroke={INK} strokeWidth={9} strokeLinecap="round" />
              <path d="M -56 6 L 56 6" stroke={OB.khakiDark} strokeWidth={5} strokeLinecap="round" />
            </g>
          ) : null}
        </g>
      </g>
    </g>
  );
};

// ---------- the Lewis gun ----------
// Side view, muzzle to the right. (x, y) = where the bipod feet touch the ground.
export const LewisGun: React.FC<{x: number; y: number; s?: number; frame: number; firing?: number; jam?: number; aim?: number}> = ({x, y, s = 1, frame, firing = 0, jam = 0, aim = -8}) => {
  const recoil = firing > 0 ? Math.sin(frame * 2.6) * 4 * firing : 0;
  const flash = firing > 0 && frame % 3 !== 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* bipod */}
      <path d="M 150 -120 L 110 0 M 150 -120 L 190 0" stroke={INK} strokeWidth={12} strokeLinecap="round" />
      <path d="M 150 -120 L 110 0 M 150 -120 L 190 0" stroke="#6A6A6A" strokeWidth={6} strokeLinecap="round" />
      <g transform={`rotate(${aim} 150 -130) translate(${-recoil} 0)`}>
        {/* stock */}
        <path d="M -220 -110 L -90 -138 L -90 -118 L -210 -80 Z" fill="#7A4A2C" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M -110 -122 L -80 -92 L -64 -96 L -84 -126 Z" fill="#5A3A22" stroke={INK} strokeWidth={5} />
        {/* receiver */}
        <rect x={-96} y={-160} width={110} height={44} rx={8} fill="#3E4246" stroke={INK} strokeWidth={6} />
        {/* cooling shroud */}
        <rect x={10} y={-168} width={250} height={58} rx={22} fill="#4A5056" stroke={INK} strokeWidth={6} />
        {[40, 70, 100, 130, 160, 190, 220].map((fx) => (
          <path key={fx} d={`M ${fx} -164 L ${fx} -114`} stroke="#2E3236" strokeWidth={4} />
        ))}
        <path d="M 20 -158 L 250 -158" stroke="#8A9298" strokeWidth={5} opacity={0.6} />
        <rect x={258} y={-150} width={60} height={20} rx={6} fill="#2E3236" stroke={INK} strokeWidth={5} />
        {/* pan magazine on top */}
        <g transform={`rotate(${jam * 12} -40 -176)`}>
          <rect x={-120} y={-200} width={160} height={30} rx={15} fill="#5A6066" stroke={INK} strokeWidth={6} />
          <circle cx={-40} cy={-185} r={10} fill="#2E3236" stroke={INK} strokeWidth={3} />
        </g>
        {/* muzzle flash */}
        {flash && !jam ? (
          <g transform="translate(330 -140)">
            <path d="M 0 0 L 70 -26 L 46 0 L 90 18 L 36 12 L 50 50 L 6 16 Z" fill="#FFE27A" stroke={INK} strokeWidth={4} />
            <circle cx={20} cy={4} r={16} fill="#FFFDF0" />
          </g>
        ) : null}
        {/* jam: smoke puffs and a popped spring */}
        {jam > 0 ? (
          <g>
            {[0, 1, 2].map((i) => (
              <circle key={i} cx={-30 + i * 34} cy={-200 - jam * (40 + i * 30)} r={18 + i * 8 + jam * 10} fill="#D8D8D0" stroke={INK} strokeWidth={4} opacity={1 - jam * 0.5} />
            ))}
            <path
              d={`M -60 -170 q 10 -20 20 0 q 10 -20 20 0 q 10 -20 20 0`}
              transform={`translate(${jam * 40} ${-jam * 120}) rotate(${jam * 200} -30 -170)`}
              stroke="#B9C1C4"
              strokeWidth={6}
              fill="none"
              strokeLinecap="round"
            />
          </g>
        ) : null}
      </g>
    </g>
  );
};

// ---------- 1930s flatbed truck ----------
// (x, y) = ground under the middle of the truck; faces right.
export const Truck: React.FC<{x: number; y: number; s?: number; frame: number; bounce?: number; wheelSpin?: number; children?: React.ReactNode; color?: string}> = ({
  x,
  y,
  s = 1,
  frame,
  bounce = 0,
  wheelSpin = 1,
  children,
  color = "#3F5E4A",
}) => {
  const b = Math.abs(Math.sin(frame / 3.2)) * -22 * bounce;
  const tilt = Math.sin(frame / 4.1) * 3 * bounce;
  const wheel = (cx: number) => (
    <g transform={`translate(${cx} -62)`}>
      <circle r={62} fill="#1E1E1E" stroke={INK} strokeWidth={6} />
      <circle r={34} fill="#B9B2A2" stroke={INK} strokeWidth={5} />
      <g transform={`rotate(${frame * 14 * wheelSpin})`}>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <path key={i} d="M 0 0 L 0 -32" stroke="#5A5246" strokeWidth={5} transform={`rotate(${i * 45})`} />
        ))}
      </g>
      <circle r={9} fill="#5A5246" stroke={INK} strokeWidth={3} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={330} ry={18} fill="#000" opacity={0.2} />
      {wheel(-200)}
      {wheel(190)}
      <g transform={`translate(0 ${b}) rotate(${tilt} 0 -100)`}>
        {/* chassis + tray */}
        <rect x={-320} y={-150} width={380} height={26} fill="#4A3A2A" stroke={INK} strokeWidth={6} />
        <rect x={-320} y={-200} width={380} height={52} fill="#9A7A4A" stroke={INK} strokeWidth={6} />
        {[-260, -200, -140, -80, -20].map((px) => (
          <path key={px} d={`M ${px} -200 L ${px} -148`} stroke="#6E5430" strokeWidth={4} />
        ))}
        {children}
        {/* cab */}
        <path d="M 60 -124 L 60 -330 Q 66 -350 90 -352 L 190 -352 Q 214 -350 216 -326 L 230 -210 L 230 -124 Z" fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M 86 -330 L 186 -330 L 198 -236 L 86 -236 Z" fill="#AFD3E6" stroke={INK} strokeWidth={5} />
        <path d="M 100 -320 L 130 -320 L 110 -250" stroke="#FFFFFF" strokeWidth={5} opacity={0.6} fill="none" />
        {/* bonnet + grille */}
        <path d="M 230 -230 L 360 -222 Q 380 -220 380 -200 L 380 -128 L 230 -124 Z" fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <rect x={366} y={-222} width={22} height={92} rx={6} fill="#B9C1C4" stroke={INK} strokeWidth={5} />
        <circle cx={360} cy={-250} r={20} fill="#FFF2B0" stroke={INK} strokeWidth={5} />
        {/* mudguards */}
        <path d="M 110 -110 Q 190 -200 280 -110 Z" fill="#2A3A30" stroke={INK} strokeWidth={6} />
        <path d="M -280 -128 Q -200 -196 -120 -128 Z" fill="#2A3A30" stroke={INK} strokeWidth={6} />
      </g>
    </g>
  );
};

// Ammunition crate. open 0..1 lifts the lid; full shows cartridges.
export const AmmoCrate: React.FC<{x: number; y: number; s?: number; open?: number; full?: boolean; label?: string}> = ({x, y, s = 1, open = 0, full = true, label = ".303"}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-110} y={-120} width={220} height={120} fill="#6E7A44" stroke={INK} strokeWidth={6} />
    <rect x={-110} y={-120} width={220} height={20} fill="#5A6638" stroke={INK} strokeWidth={4} />
    <text x={0} y={-40} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill="#EDE3C4" stroke={INK} strokeWidth={1.5}>
      {label}
    </text>
    {full && open > 0.2 ? (
      <g>
        {new Array(9).fill(0).map((_, i) => (
          <rect key={i} x={-96 + i * 22} y={-150} width={14} height={40} rx={5} fill="#D9A43A" stroke={INK} strokeWidth={3} />
        ))}
      </g>
    ) : null}
    <g transform={`rotate(${-open * 70} -110 -120)`}>
      <rect x={-114} y={-140} width={228} height={22} fill="#7E8A50" stroke={INK} strokeWidth={6} />
    </g>
  </g>
);
