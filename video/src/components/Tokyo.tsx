import React from "react";
import {random} from "remotion";
import {INK, LINE, palette} from "../style/theme";

// 1920s-30s Tokyo kit: dusk skies, a small wooden Shibuya station, electric trains,
// tiled-roof houses, lanterns, telegraph wires, weather and seasons. Reusable.

export const TK = {
  wood: "#6B4A2E",
  woodDark: "#4A321E",
  plaster: "#EADCC4",
  roof: "#3C4654",
  roofLight: "#56627A",
  trainGreen: "#3E6B4E",
  trainBrown: "#7A4A2E",
  window: "#FFD98A",
  lantern: "#E0483A",
  ginkgo: "#F2C230",
  blossom: "#F7C4D4",
};

export const DuskSky: React.FC<{width: number; height: number; id: string; sunY?: number; sunX?: number; night?: number}> = ({width, height, id, sunY = 1000, sunX = 760, night = 0}) => (
  <g>
    <defs>
      <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={night > 0.5 ? "#0C1226" : "#2A2350"} />
        <stop offset="0.45" stopColor={night > 0.5 ? "#1E2448" : "#8A3D78"} />
        <stop offset="0.75" stopColor={night > 0.5 ? "#3A3460" : "#E0675A"} />
        <stop offset="1" stopColor={night > 0.5 ? "#4A3A5A" : "#F7A65A"} />
      </linearGradient>
    </defs>
    <rect width={width} height={height} fill={`url(#${id}-sky)`} />
    {night <= 0.5 && <circle cx={sunX} cy={sunY} r={120} fill="#FFD27A" opacity={0.85} />}
    {night > 0.5 &&
      new Array(40).fill(0).map((_, i) => (
        <circle key={i} cx={random(`st${id}${i}`) * width} cy={random(`sy${id}${i}`) * height * 0.5} r={1.5 + random(`sr${i}`) * 2.5} fill="#FFF" opacity={0.6} />
      ))}
  </g>
);

// Low wooden station building with a tiled hip roof and a name board.
export const Station: React.FC<{x: number; y: number; s?: number; lit?: number; name?: string; snow?: boolean}> = ({x, y, s = 1, lit = 1, name = "SHIBUYA", snow = false}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* roof */}
    <path d="M -440 -330 L -330 -440 L 330 -440 L 440 -330 Z" fill={TK.roof} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
    {new Array(10).fill(0).map((_, i) => (
      <path key={i} d={`M ${-400 + i * 88} -335 L ${-310 + i * 70} -436`} stroke={TK.roofLight} strokeWidth={5} opacity={0.7} />
    ))}
    {snow && <path d="M -440 -330 L -330 -440 L 330 -440 L 440 -330 Q 300 -350 200 -340 Q 0 -360 -200 -340 Q -320 -352 -440 -330 Z" fill="#F4F6FB" stroke={INK} strokeWidth={4} />}
    {/* walls */}
    <rect x={-400} y={-330} width={800} height={330} fill={TK.plaster} stroke={INK} strokeWidth={LINE} />
    {[-400, -200, 0, 200].map((wx) => (
      <rect key={wx} x={wx} y={-330} width={14} height={330} fill={TK.wood} />
    ))}
    <rect x={-400} y={-330} width={800} height={20} fill={TK.woodDark} />
    {/* name board */}
    <rect x={-170} y={-420} width={340} height={70} rx={6} fill="#F6EEDC" stroke={INK} strokeWidth={6} />
    <text x={0} y={-370} textAnchor="middle" fontFamily="Cinzel" fontWeight={900} fontSize={46} fill="#2A1A10" letterSpacing={6}>
      {name}
    </text>
    {/* entrance and windows with warm light */}
    <rect x={-110} y={-230} width={220} height={230} fill="#2A1C12" stroke={INK} strokeWidth={6} />
    <rect x={-96} y={-216} width={192} height={216} fill={TK.window} opacity={0.35 + lit * 0.5} />
    {[-320, 170].map((wx) => (
      <g key={wx}>
        <rect x={wx} y={-250} width={150} height={120} fill="#2A1C12" stroke={INK} strokeWidth={5} />
        <rect x={wx + 8} y={-242} width={134} height={104} fill={TK.window} opacity={0.3 + lit * 0.55} />
        <path d={`M ${wx + 75} -250 L ${wx + 75} -130 M ${wx} -190 L ${wx + 150} -190`} stroke={TK.woodDark} strokeWidth={6} />
      </g>
    ))}
    {/* clock */}
    <circle cx={0} cy={-280} r={30} fill="#FFFDF2" stroke={INK} strokeWidth={5} />
    <path d="M 0 -280 L 0 -298 M 0 -280 L 12 -274" stroke={INK} strokeWidth={4} strokeLinecap="round" />
  </g>
);

// 1930s electric commuter car seen from the side. `door` 0..1 opens the doors.
export const TrainCar: React.FC<{x: number; y: number; s?: number; color?: string; lit?: number; door?: number}> = ({x, y, s = 1, color = TK.trainGreen, lit = 1, door = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -40 -360 L -60 -420 M -60 -420 L 40 -420 M 40 -420 L 20 -360" stroke={INK} strokeWidth={6} fill="none" />
    <rect x={-300} y={-360} width={600} height={300} rx={34} fill={color} stroke={INK} strokeWidth={LINE} />
    <rect x={-300} y={-370} width={600} height={30} rx={14} fill="#2C3A33" stroke={INK} strokeWidth={5} />
    <rect x={-300} y={-120} width={600} height={16} fill="#D9C27A" opacity={0.8} />
    {[-250, -120, 70, 200].map((wx) => (
      <g key={wx}>
        <rect x={wx} y={-310} width={84} height={90} rx={10} fill="#1C2428" stroke={INK} strokeWidth={5} />
        <rect x={wx + 6} y={-304} width={72} height={78} rx={6} fill={TK.window} opacity={0.25 + lit * 0.6} />
      </g>
    ))}
    {/* door */}
    <rect x={-30} y={-320} width={80} height={250} fill="#1C1410" stroke={INK} strokeWidth={5} />
    <rect x={-30 - door * 40} y={-320} width={40} height={250} fill={color} stroke={INK} strokeWidth={4} />
    <rect x={10 + door * 40} y={-320} width={40} height={250} fill={color} stroke={INK} strokeWidth={4} />
    {/* bogies */}
    {[-200, 200].map((bx) => (
      <g key={bx}>
        <rect x={bx - 70} y={-70} width={140} height={30} fill="#222" stroke={INK} strokeWidth={4} />
        <circle cx={bx - 40} cy={-30} r={30} fill="#333" stroke={INK} strokeWidth={5} />
        <circle cx={bx + 40} cy={-30} r={30} fill="#333" stroke={INK} strokeWidth={5} />
      </g>
    ))}
  </g>
);

// Steam locomotive with one carriage (for the puppy's journey from the north).
export const SteamTrain: React.FC<{x: number; y: number; s?: number; frame: number}> = ({x, y, s = 1, frame}) => {
  const wheel = frame * 9;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* carriage */}
      <rect x={-640} y={-300} width={440} height={230} rx={20} fill={TK.trainBrown} stroke={INK} strokeWidth={LINE} />
      <rect x={-650} y={-318} width={460} height={30} rx={12} fill="#3A2A1E" stroke={INK} strokeWidth={5} />
      {[-610, -500, -390].map((wx) => (
        <rect key={wx} x={wx} y={-260} width={80} height={70} rx={8} fill={TK.window} stroke={INK} strokeWidth={5} opacity={0.9} />
      ))}
      <rect x={-200} y={-140} width={40} height={14} fill="#222" />
      {/* engine */}
      <rect x={-160} y={-260} width={300} height={170} rx={24} fill="#22262C" stroke={INK} strokeWidth={LINE} />
      <rect x={-170} y={-330} width={140} height={240} rx={10} fill="#2E333A" stroke={INK} strokeWidth={LINE} />
      <rect x={-150} y={-300} width={70} height={60} rx={6} fill={TK.window} stroke={INK} strokeWidth={4} opacity={0.8} />
      <rect x={60} y={-350} width={50} height={100} rx={8} fill="#22262C" stroke={INK} strokeWidth={LINE} />
      <path d="M 140 -110 L 210 -70 L 140 -70 Z" fill="#8A2E26" stroke={INK} strokeWidth={5} />
      <circle cx={150} cy={-190} r={20} fill="#FFE9A8" stroke={INK} strokeWidth={5} />
      {[-560, -280, -100, 40].map((wx) => (
        <g key={wx} transform={`translate(${wx} -60) rotate(${wheel})`}>
          <circle r={wx > -200 ? 48 : 36} fill="#3A3A3A" stroke={INK} strokeWidth={6} />
          <path d="M -30 0 L 30 0 M 0 -30 L 0 30" stroke="#777" strokeWidth={6} />
        </g>
      ))}
      <path d={`M -100 -60 L 40 -60`} stroke="#8A8A8A" strokeWidth={10} transform={`translate(${Math.sin(deg(wheel)) * 14} 0)`} />
    </g>
  );
};
const deg = (d: number) => (d * Math.PI) / 180;

// Steam / smoke puffs drifting back from a chimney.
export const Steam: React.FC<{x: number; y: number; frame: number; dir?: 1 | -1; count?: number}> = ({x, y, frame, dir = -1, count = 7}) => (
  <g>
    {new Array(count).fill(0).map((_, i) => {
      const t = ((frame / 30 + i / count) % 1);
      return <circle key={i} cx={x + dir * t * 520} cy={y - t * 240 - Math.sin(i) * 20} r={30 + t * 90} fill="#F2EEF6" opacity={0.85 * (1 - t)} stroke={INK} strokeWidth={3} strokeOpacity={0.4 * (1 - t)} />;
    })}
  </g>
);

// Japanese house front: tiled roof, sliding doors with paper panes.
export const House: React.FC<{x: number; y: number; w?: number; s?: number; color?: string; lit?: number; seed?: string}> = ({x, y, w = 360, s = 1, color = TK.plaster, lit = 0.6, seed = "h"}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M ${-w / 2 - 50} -260 L ${-w / 2 + 20} -340 L ${w / 2 - 20} -340 L ${w / 2 + 50} -260 Z`} fill={TK.roof} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
    <rect x={-w / 2} y={-260} width={w} height={260} fill={color} stroke={INK} strokeWidth={LINE} />
    {new Array(Math.floor(w / 60)).fill(0).map((_, i) => (
      <g key={i}>
        <rect x={-w / 2 + 14 + i * 60} y={-200} width={50} height={190} fill="#FFF3D6" opacity={0.5 + lit * 0.5 * (random(`${seed}${i}`) > 0.3 ? 1 : 0.3)} stroke={TK.woodDark} strokeWidth={4} />
        <path d={`M ${-w / 2 + 39 + i * 60} -200 L ${-w / 2 + 39 + i * 60} -10 M ${-w / 2 + 14 + i * 60} -105 L ${-w / 2 + 64 + i * 60} -105`} stroke={TK.woodDark} strokeWidth={3} />
      </g>
    ))}
  </g>
);

export const Lantern: React.FC<{x: number; y: number; s?: number; frame: number; seed?: number; color?: string}> = ({x, y, s = 1, frame, seed = 0, color = TK.lantern}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(frame / 20 + seed) * 4})`}>
    <path d="M 0 -60 L 0 -30" stroke={INK} strokeWidth={4} />
    <ellipse cx={0} cy={20} rx={40} ry={52} fill={color} stroke={INK} strokeWidth={5} />
    <rect x={-24} y={-34} width={48} height={12} fill="#222" />
    <rect x={-24} y={68} width={48} height={12} fill="#222" />
    <ellipse cx={-10} cy={10} rx={10} ry={30} fill="#FFF" opacity={0.25} />
  </g>
);

// Telegraph pole with sagging wires running off-frame.
export const Pole: React.FC<{x: number; y: number; h?: number}> = ({x, y, h = 700}) => (
  <g>
    <rect x={x - 10} y={y - h} width={20} height={h} fill="#3A2A1E" stroke={INK} strokeWidth={4} />
    <rect x={x - 70} y={y - h + 40} width={140} height={14} fill="#3A2A1E" stroke={INK} strokeWidth={4} />
    {[-60, -20, 20, 60].map((dx) => (
      <path key={dx} d={`M ${x + dx} ${y - h + 40} Q ${x + dx + 400} ${y - h + 120} ${x + dx + 1200} ${y - h + 30}`} stroke={INK} strokeWidth={2.5} fill="none" opacity={0.6} />
    ))}
  </g>
);

type FallKind = "snow" | "petal" | "ginkgo" | "rain";
// Falling particles: snow, cherry petals, ginkgo leaves or rain.
export const Fall: React.FC<{frame: number; kind: FallKind; width: number; height: number; count?: number; seed?: string; opacity?: number}> = ({frame, kind, width, height, count = 50, seed = "f", opacity = 1}) => (
  <g opacity={opacity}>
    {new Array(count).fill(0).map((_, i) => {
      const sp = kind === "rain" ? 40 + random(`${seed}v${i}`) * 20 : 2 + random(`${seed}v${i}`) * 3;
      const y = ((random(`${seed}y${i}`) * height + frame * sp) % (height + 100)) - 50;
      const x = random(`${seed}x${i}`) * width + (kind === "rain" ? -y * 0.15 : Math.sin(frame / 18 + i) * 30);
      if (kind === "rain") return <path key={i} d={`M ${x} ${y} l -10 50`} stroke="#BFD0E8" strokeWidth={3} opacity={0.5} />;
      if (kind === "snow") return <circle key={i} cx={x} cy={y} r={4 + random(`${seed}r${i}`) * 6} fill="#FFF" opacity={0.85} />;
      const rot = frame * 3 + i * 40;
      const c = kind === "petal" ? TK.blossom : TK.ginkgo;
      return (
        <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
          {kind === "petal" ? <ellipse rx={12} ry={7} fill={c} stroke={INK} strokeWidth={2} /> : <path d="M 0 0 L -14 -16 Q 0 -24 14 -16 Z" fill={c} stroke={INK} strokeWidth={2} />}
        </g>
      );
    })}
  </g>
);

// A simple commuter silhouette crowd band (far background, no faces).
export const CrowdBand: React.FC<{y: number; width: number; frame: number; color?: string; speed?: number; seed?: string; umbrellas?: boolean}> = ({y, width, frame, color = "#2A2440", speed = 1.5, seed = "cb", umbrellas = false}) => (
  <g>
    {new Array(16).fill(0).map((_, i) => {
      const dir = i % 2 ? 1 : -1;
      const x = (((random(`${seed}${i}`) * (width + 200) + dir * frame * speed * (0.8 + (i % 3) * 0.3)) % (width + 200)) + width + 200) % (width + 200) - 100;
      const h = 150 + (i % 4) * 16;
      const bob = Math.abs(Math.sin(frame / 5 + i)) * 6;
      return (
        <g key={i} transform={`translate(${x} ${y - bob})`}>
          <rect x={-24} y={-h} width={48} height={h - 30} rx={22} fill={color} />
          <circle cx={0} cy={-h - 20} r={24} fill={color} />
          {i % 3 === 0 && <ellipse cx={0} cy={-h - 36} rx={38} ry={9} fill={color} />}
          {umbrellas && i % 2 === 0 && <path d={`M -70 ${-h - 30} Q 0 ${-h - 120} 70 ${-h - 30} Z`} fill={[palette.crimson, "#2E4A6A", "#3A3A3A"][i % 3]} stroke={INK} strokeWidth={4} />}
          <rect x={-20} y={-32} width={14} height={32} fill={color} />
          <rect x={6} y={-32} width={14} height={32} fill={color} />
        </g>
      );
    })}
  </g>
);

// Ginkgo tree (autumn gold) for the university campus.
export const Ginkgo: React.FC<{x: number; y: number; s?: number; frame: number; seed?: number}> = ({x, y, s = 1, frame, seed = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -20 0 L -14 -320 L 14 -320 L 20 0 Z" fill="#4A321E" stroke={INK} strokeWidth={5} />
    {[[-0, -520, 190], [-120, -420, 140], [120, -430, 150], [0, -360, 170]].map(([cx, cy, r], i) => (
      <ellipse key={i} cx={cx + Math.sin(frame / 30 + seed + i) * 6} cy={cy} rx={r} ry={r * 0.9} fill={i % 2 ? "#E8B020" : TK.ginkgo} stroke={INK} strokeWidth={5} />
    ))}
  </g>
);

// Newspaper page with a headline bar and a sketch of a sitting dog.
export const NewsPage: React.FC<{x: number; y: number; s?: number; rot?: number; children?: React.ReactNode}> = ({x, y, s = 1, rot = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-300} y={-400} width={600} height={800} fill="#F2EBDD" stroke={INK} strokeWidth={LINE} />
    <rect x={-270} y={-370} width={540} height={70} fill="#2A2420" />
    <rect x={-270} y={-280} width={540} height={10} fill="#2A2420" />
    {new Array(14).fill(0).map((_, i) => (
      <g key={i}>
        <path d={`M -270 ${110 + i * 20} L -20 ${110 + i * 20}`} stroke="#9A9286" strokeWidth={7} />
        <path d={`M 20 ${110 + i * 20} L 270 ${110 + i * 20}`} stroke="#9A9286" strokeWidth={7} />
      </g>
    ))}
    <rect x={-200} y={-250} width={400} height={330} fill="#E4DACA" stroke={INK} strokeWidth={5} />
    {children}
  </g>
);
