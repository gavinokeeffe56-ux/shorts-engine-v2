import React from "react";
import {random} from "remotion";
import type {Outfit} from "./Character";
import {INK, fonts, palette} from "../style/theme";

// Copenhagen, 1940-1945: a physics institute laboratory, glassware, gold medals,
// a cobbled street of gabled brick houses with a copper-green spire, marching troops
// drawn as plain silhouettes (no insignia), and a Stockholm study.

export const CP = {
  skyTop: "#5E6E82",
  skyLow: "#A9B4BE",
  night: "#15202E",
  wall: "#D9D2BE",
  wallShade: "#B9B19A",
  tile: "#E9E4D4",
  wood: "#6A4A30",
  woodDark: "#463020",
  bench: "#3E3A34",
  benchTop: "#2A2824",
  brick: "#8E4A36",
  brickLight: "#A85E44",
  plaster: "#E3D2AE",
  copper: "#5FA38E",
  copperDark: "#3E7A68",
  cobble: "#6A6A6E",
  orange: "#FF4E00",
  orangeDeep: "#E03A00",
  aqua: "#F2E08A",
  gold: "#FFCF3A",
  goldDark: "#B8860B",
  uniform: "#5C6450",
  uniformDark: "#3E4436",
  glass: "#DDEBF2",
};

export const HEVESY: Outfit = {coat: "#F2F0EA", coatTrim: "#C9C6BC", beard: "mustache", glasses: true, skin: "#F3D3B2", feet: "#2A2220"};
export const HEVESY_SUIT: Outfit = {coat: "#2E3240", coatTrim: "#1A1D26", beard: "mustache", glasses: true, skin: "#F3D3B2", hat: "fedora", hatColor: "#26242A"};
export const LAUE: Outfit = {coat: "#3A3430", coatTrim: "#231F1C", hair: "#6A6A66", beard: "mustache", skin: "#F1CFAA"};
export const FRANCK: Outfit = {coat: "#2C3442", coatTrim: "#1A2030", hair: "#3A2A22", skin: "#F6D9BE", glasses: true};

// Hand position of a Character's front arm (same geometry as Character.tsx), in scene px.
export const handAt = (x: number, y: number, scale: number, upper: number, lower: number, facing: 1 | -1 = 1, bob = 0) => {
  const r = (d: number) => (d * Math.PI) / 180;
  const kx = 36 + Math.sin(r(upper)) * 62;
  const ky = -252 + Math.cos(r(upper)) * 62;
  const ex = kx + Math.sin(r(upper + lower)) * 56;
  const ey = ky + Math.cos(r(upper + lower)) * 56;
  return {x: x + ex * scale * facing, y: y + bob + ey * scale};
};

// ---------- Glassware ----------

// Round-bottom flask with a long neck; liquid level 0..1; optional glow for the orange solution.
export const Flask: React.FC<{x: number; y: number; s?: number; liquid?: string; level?: number; bubbles?: number; frame?: number; dust?: number; seed?: string; label?: string; children?: React.ReactNode}> = ({
  x,
  y,
  s = 1,
  children,
  liquid = CP.orange,
  level = 0.62,
  bubbles = 0,
  frame = 0,
  dust = 0,
  seed = "fl",
  label,
}) => {
  const R = 110;
  const top = -R * 2 - 150; // neck top
  const ly = R - level * 2 * R; // liquid surface, relative to bulb centre (0 = centre)
  const half = Math.sqrt(Math.max(0, R * R - ly * ly));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={R * 0.9} ry={16} fill="#000" opacity={0.3} />
      <defs>
        <clipPath id={`bulb-${seed}`}>
          <circle cx={0} cy={-R} r={R - 6} />
        </clipPath>
      </defs>
      {/* liquid */}
      {level > 0 && (
        <g clipPath={`url(#bulb-${seed})`}>
          <rect x={-R} y={-R + ly} width={R * 2} height={R * 2} fill={liquid} />
          <ellipse cx={0} cy={-R + ly} rx={half} ry={10} fill="#FFFFFF" opacity={0.28} />
          {children}
          {bubbles > 0 &&
            new Array(Math.round(10 * bubbles)).fill(0).map((_, i) => {
              const bx = (random(`${seed}b${i}`) - 0.5) * R * 1.3;
              const sp = 2 + random(`${seed}v${i}`) * 3;
              const by = -((frame * sp + random(`${seed}o${i}`) * 200) % (R * 2 - (R - ly)));
              return <circle key={i} cx={bx + Math.sin(frame / 6 + i) * 5} cy={by} r={4 + (i % 3) * 3} fill="#FFF6D8" opacity={0.7} />;
            })}
        </g>
      )}
      {/* glass */}
      <path
        d={`M -26 ${top} L -26 ${-R * 2 + 14} A ${R} ${R} 0 1 0 26 ${-R * 2 + 14} L 26 ${top} Z`}
        fill={CP.glass}
        fillOpacity={0.22}
        stroke={INK}
        strokeWidth={7}
        strokeLinejoin="round"
      />
      <rect x={-34} y={top - 14} width={68} height={18} rx={8} fill={CP.glass} fillOpacity={0.5} stroke={INK} strokeWidth={6} />
      <path d={`M ${-R * 0.62} ${-R * 1.55} Q ${-R * 0.82} ${-R * 1.05} ${-R * 0.6} ${-R * 0.52}`} stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={0.6} strokeLinecap="round" />
      <path d={`M -12 ${top + 10} L -12 ${-R * 2 - 10}`} stroke="#FFFFFF" strokeWidth={6} opacity={0.5} strokeLinecap="round" />
      {label && (
        <g transform={`translate(0 ${-R * 0.55})`}>
          <rect x={-48} y={-22} width={96} height={44} fill="#F4EAD2" stroke={INK} strokeWidth={4} />
          <text x={0} y={10} textAnchor="middle" fontFamily={fonts.label} fontSize={24} fontWeight={700} fill={palette.inkBrown}>
            {label}
          </text>
        </g>
      )}
      {dust > 0 && (
        <g opacity={dust}>
          <path d={`M ${-R * 0.75} ${-R * 1.62} Q 0 ${-R * 2.08} ${R * 0.75} ${-R * 1.62}`} stroke="#CFC6B0" strokeWidth={16} fill="none" opacity={0.75} strokeLinecap="round" />
          <path d={`M 30 ${top} L 90 ${top - 50} M 30 ${top + 30} L 100 ${top - 10} M 60 ${top - 24} L 70 ${top + 18}`} stroke="#E8E4DA" strokeWidth={2} opacity={0.8} />
          {new Array(14).fill(0).map((_, i) => (
            <circle key={i} cx={(random(`${seed}d${i}`) - 0.5) * R * 1.5} cy={-R * 1.7 + random(`${seed}e${i}`) * 30} r={2.5} fill="#E8E0CC" />
          ))}
        </g>
      )}
    </g>
  );
};

// Plain bottle / reagent jar for shelves.
export const Bottle: React.FC<{x: number; y: number; s?: number; color?: string; kind?: number; label?: boolean}> = ({x, y, s = 1, color = "#6A4A2A", kind = 0, label = true}) => {
  const w = [70, 90, 56, 80][kind % 4];
  const h = [150, 120, 190, 100][kind % 4];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-w / 2} y={-h} width={w} height={h} rx={kind % 2 ? 12 : 20} fill={color} stroke={INK} strokeWidth={5} />
      <rect x={-w / 5} y={-h - 30} width={(w * 2) / 5} height={34} fill={color} stroke={INK} strokeWidth={5} />
      <rect x={-w / 4} y={-h - 42} width={w / 2} height={16} rx={4} fill={kind % 2 ? "#2A2A2A" : "#C9B089"} stroke={INK} strokeWidth={4} />
      {label && <rect x={-w / 2 + 10} y={-h * 0.62} width={w - 20} height={h * 0.34} fill="#F2E8D2" stroke={INK} strokeWidth={3} />}
      <path d={`M ${-w / 2 + 12} ${-h + 14} L ${-w / 2 + 12} ${-h * 0.7}`} stroke="#FFFFFF" strokeWidth={6} opacity={0.35} strokeLinecap="round" />
    </g>
  );
};

// Wooden wall shelf loaded with bottles; `skip` leaves a gap where a flask goes.
export const Shelf: React.FC<{x: number; y: number; w: number; seed: string; skip?: [number, number]}> = ({x, y, w, seed, skip}) => {
  const n = Math.floor(w / 110);
  const colors = ["#5A3A22", "#2E4A3A", "#7A6A4A", "#3A4A6A", "#DDEBF2", "#6A2A22", "#4A3A2A"];
  return (
    <g>
      {new Array(n).fill(0).map((_, i) => {
        const bx = x + 50 + i * 110 + (random(`${seed}${i}`) - 0.5) * 20;
        if (skip && bx > skip[0] && bx < skip[1]) return null;
        return <Bottle key={i} x={bx} y={y} s={0.7 + random(`${seed}s${i}`) * 0.35} color={colors[Math.floor(random(`${seed}c${i}`) * colors.length)]} kind={Math.floor(random(`${seed}k${i}`) * 4)} />;
      })}
      <rect x={x} y={y} width={w} height={26} fill={CP.wood} stroke={INK} strokeWidth={6} />
      <path d={`M ${x + 40} ${y + 26} l 30 60 M ${x + w - 40} ${y + 26} l -30 60`} stroke={INK} strokeWidth={10} />
    </g>
  );
};

// ---------- Rooms ----------

// Institute laboratory: tiled lower wall, pale upper wall, tall window (view drawn by children), bench.
export const LabRoom: React.FC<{w: number; h: number; floorY: number; frame: number; windowX?: number; night?: number; children?: React.ReactNode}> = ({
  w,
  h,
  floorY,
  windowX = 620,
  night = 0,
  children,
}) => (
  <g>
    <rect x={-100} y={-100} width={w + 200} height={h + 200} fill={night ? "#3A4456" : CP.wall} />
    <rect x={-100} y={floorY - 360} width={w + 200} height={360} fill={night ? "#4A5468" : CP.tile} />
    {new Array(16).fill(0).map((_, i) => (
      <path key={i} d={`M ${-100 + i * 90} ${floorY - 360} L ${-100 + i * 90} ${floorY}`} stroke={night ? "#3A4456" : "#CFC8B4"} strokeWidth={3} />
    ))}
    {new Array(4).fill(0).map((_, i) => (
      <path key={i} d={`M -100 ${floorY - 360 + i * 90} L ${w + 100} ${floorY - 360 + i * 90}`} stroke={night ? "#3A4456" : "#CFC8B4"} strokeWidth={3} />
    ))}
    <rect x={-100} y={floorY - 372} width={w + 200} height={16} fill={CP.wood} stroke={INK} strokeWidth={5} />
    {/* tall window */}
    <g>
      <rect x={windowX} y={170} width={340} height={560} fill={night ? "#1E2A40" : "#C9D6E0"} stroke={INK} strokeWidth={12} />
      <g>{children}</g>
      <path d={`M ${windowX + 170} 170 L ${windowX + 170} 730 M ${windowX} 360 L ${windowX + 340} 360 M ${windowX} 550 L ${windowX + 340} 550`} stroke="#E8E4DA" strokeWidth={14} />
      <path d={`M ${windowX + 170} 170 L ${windowX + 170} 730 M ${windowX} 360 L ${windowX + 340} 360 M ${windowX} 550 L ${windowX + 340} 550`} stroke={INK} strokeWidth={3} />
      <rect x={windowX - 20} y={728} width={380} height={24} fill="#E8E4DA" stroke={INK} strokeWidth={6} />
    </g>
    <rect x={-100} y={floorY} width={w + 200} height={h - floorY + 100} fill={night ? "#2A2E38" : "#8A7A64"} />
    {new Array(10).fill(0).map((_, i) => (
      <path key={i} d={`M ${-100 + i * 140} ${floorY} L ${-300 + i * 180} ${h + 100}`} stroke={night ? "#222630" : "#7A6A54"} strokeWidth={4} />
    ))}
  </g>
);

// The view through the lab window: grey sky and rooftops (clipped to the window).
export const WindowView: React.FC<{x: number; frame: number; night?: number; seed?: string}> = ({x, frame, night = 0, seed = "wv"}) => (
  <g>
    <defs>
      <clipPath id={`win-${seed}`}>
        <rect x={x} y={170} width={340} height={560} />
      </clipPath>
    </defs>
    <g clipPath={`url(#win-${seed})`}>
      <rect x={x} y={170} width={340} height={560} fill={night ? CP.night : CP.skyLow} />
      {night > 0 && <circle cx={x + 250} cy={260} r={36} fill="#F2F0DA" />}
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M ${x + i * 130 - 20} 560 L ${x + i * 130 + 50} 480 L ${x + i * 130 + 120} 560 L ${x + i * 130 + 120} 740 L ${x + i * 130 - 20} 740 Z`} fill={night ? "#2A3242" : i % 2 ? CP.brickLight : CP.brick} stroke={INK} strokeWidth={4} />
      ))}
      <path d={`M ${x + 200} 470 L ${x + 215} 300 L ${x + 230} 470 Z`} fill={night ? "#2A4A44" : CP.copper} stroke={INK} strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => (
        <ellipse key={i} cx={x + ((frame * 0.4 + i * 120) % 460) - 60} cy={230 + i * 40} rx={70} ry={16} fill="#FFFFFF" opacity={night ? 0.06 : 0.35} />
      ))}
    </g>
  </g>
);

// Lab bench with drawers.
export const Bench: React.FC<{x: number; y: number; w: number; h?: number}> = ({x, y, w, h = 420}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={CP.bench} stroke={INK} strokeWidth={7} />
    <rect x={x - 20} y={y - 30} width={w + 40} height={36} fill={CP.benchTop} stroke={INK} strokeWidth={7} />
    {new Array(Math.max(1, Math.floor(w / 200))).fill(0).map((_, i) => (
      <g key={i}>
        <rect x={x + 30 + i * 200} y={y + 40} width={160} height={90} fill="#4A463E" stroke={INK} strokeWidth={5} />
        <circle cx={x + 110 + i * 200} cy={y + 85} r={8} fill="#C9B089" stroke={INK} strokeWidth={3} />
      </g>
    ))}
  </g>
);

// Retort stand with a ring and a small burner (unlit).
export const RingStand: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-120} y={-14} width={240} height={20} rx={4} fill="#3A3A3A" stroke={INK} strokeWidth={5} />
    <rect x={88} y={-520} width={16} height={510} fill="#8A8A8A" stroke={INK} strokeWidth={4} />
    <path d="M 96 -250 L 0 -250" stroke="#8A8A8A" strokeWidth={10} />
    <path d="M 96 -250 L 0 -250" stroke={INK} strokeWidth={2} />
  </g>
);

// Wall clock with spinning hands.
export const WallClock: React.FC<{x: number; y: number; r?: number; t: number}> = ({x, y, r = 70, t}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#F4EEDC" stroke={INK} strokeWidth={8} />
    {new Array(12).fill(0).map((_, i) => (
      <path key={i} d={`M 0 ${-r + 10} L 0 ${-r + 22}`} stroke={INK} strokeWidth={4} transform={`rotate(${i * 30})`} />
    ))}
    <path d={`M 0 0 L 0 ${-r * 0.5}`} stroke={INK} strokeWidth={8} strokeLinecap="round" transform={`rotate(${t * 30})`} />
    <path d={`M 0 0 L 0 ${-r * 0.75}`} stroke={INK} strokeWidth={5} strokeLinecap="round" transform={`rotate(${t * 360})`} />
    <circle r={7} fill={INK} />
  </g>
);

// ---------- Medals ----------

// Flat gold medal in the house style: rim, beaded edge, a profile bust (front) or an engraved name plate (back).
export const Medal: React.FC<{x: number; y: number; r?: number; rot?: number; back?: boolean; name?: string; glint?: number; opacity?: number; squash?: number}> = ({
  x,
  y,
  r = 120,
  rot = 0,
  back = false,
  name = "",
  glint = 0,
  opacity = 1,
  squash = 1,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${squash} 1)`} opacity={opacity}>
    <circle r={r + 8} fill={CP.goldDark} stroke={INK} strokeWidth={Math.max(4, r / 18)} />
    <circle r={r - 4} fill={CP.gold} />
    <circle r={r * 0.82} fill="none" stroke={CP.goldDark} strokeWidth={r / 30} />
    {new Array(40).fill(0).map((_, i) => {
      const a = (i / 40) * Math.PI * 2;
      return <circle key={i} cx={Math.cos(a) * r * 0.9} cy={Math.sin(a) * r * 0.9} r={r / 40} fill={CP.goldDark} />;
    })}
    {!back ? (
      <g fill={CP.goldDark} opacity={0.9}>
        {/* a bearded profile bust, facing left */}
        <path
          d={`M ${r * 0.28} ${r * 0.55} Q ${r * 0.34} ${r * 0.2} ${r * 0.18} ${r * 0.05} Q ${r * 0.34} ${-r * 0.2} ${r * 0.2} ${-r * 0.45} Q ${r * 0.02} ${-r * 0.62} ${-r * 0.2} ${-r * 0.45} Q ${-r * 0.32} ${-r * 0.3} ${-r * 0.3} ${-r * 0.15} L ${-r * 0.4} ${-r * 0.05} L ${-r * 0.3} ${r * 0.02} Q ${-r * 0.36} ${r * 0.22} ${-r * 0.16} ${r * 0.32} Q ${-r * 0.2} ${r * 0.48} ${-r * 0.36} ${r * 0.55} Z`}
        />
      </g>
    ) : (
      <g>
        <rect x={-r * 0.56} y={-r * 0.2} width={r * 1.12} height={r * 0.4} rx={r * 0.05} fill="#FFE27A" stroke={CP.goldDark} strokeWidth={r / 30} />
        <text x={0} y={r * 0.08} textAnchor="middle" fontFamily={fonts.label} fontWeight={900} fontSize={r * 0.17} fill="#7A5608">
          {name}
        </text>
        <path d={`M ${-r * 0.55} ${-r * 0.45} Q 0 ${-r * 0.7} ${r * 0.55} ${-r * 0.45}`} stroke={CP.goldDark} strokeWidth={r / 28} fill="none" />
        <path d={`M ${-r * 0.5} ${r * 0.45} Q 0 ${r * 0.66} ${r * 0.5} ${r * 0.45}`} stroke={CP.goldDark} strokeWidth={r / 28} fill="none" />
      </g>
    )}
    <ellipse cx={-r * 0.35} cy={-r * 0.45} rx={r * 0.35} ry={r * 0.12} fill="#FFFFFF" opacity={0.35 + glint * 0.4} transform={`rotate(-35 ${-r * 0.35} ${-r * 0.45})`} />
  </g>
);

// Velvet-lined open case.
export const MedalCase: React.FC<{x: number; y: number; w?: number; h?: number}> = ({x, y, w = 760, h = 420}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2 - 20} y={-h / 2 - 20} width={w + 40} height={h + 40} rx={26} fill="#2A1C14" stroke={INK} strokeWidth={8} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill="#5A1E2A" stroke={INK} strokeWidth={5} />
    <path d={`M ${-w / 2 + 30} ${-h / 2 + 24} Q 0 ${-h / 2 + 60} ${w / 2 - 30} ${-h / 2 + 24}`} stroke="#8A3A4A" strokeWidth={10} fill="none" opacity={0.6} />
  </g>
);

// ---------- Street ----------

export const GreySky: React.FC<{w: number; h: number; id: string; top?: string; low?: string}> = ({w, h, id, top = CP.skyTop, low = CP.skyLow}) => (
  <g>
    <defs>
      <linearGradient id={`gs-${id}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={top} />
        <stop offset="1" stopColor={low} />
      </linearGradient>
    </defs>
    <rect x={-100} y={-100} width={w + 200} height={h + 200} fill={`url(#gs-${id})`} />
  </g>
);

// Danish gabled town house (brick or plaster) with tall windows.
export const Gable: React.FC<{x: number; y: number; w?: number; h?: number; color?: string; seed?: string; lit?: number; curtain?: number}> = ({x, y, w = 280, h = 520, color = CP.brick, seed = "g", lit = 0, curtain = 0}) => {
  const roof = 140 + random(`${seed}r`) * 60;
  const stepped = random(`${seed}t`) > 0.5;
  return (
    <g>
      {stepped ? (
        <path
          d={`M ${x} ${y} L ${x} ${y - h} L ${x + w * 0.15} ${y - h} L ${x + w * 0.15} ${y - h - roof * 0.35} L ${x + w * 0.32} ${y - h - roof * 0.35} L ${x + w * 0.32} ${y - h - roof * 0.7} L ${x + w * 0.68} ${y - h - roof * 0.7} L ${x + w * 0.68} ${y - h - roof * 0.35} L ${x + w * 0.85} ${y - h - roof * 0.35} L ${x + w * 0.85} ${y - h} L ${x + w} ${y - h} L ${x + w} ${y} Z`}
          fill={color}
          stroke={INK}
          strokeWidth={7}
          strokeLinejoin="round"
        />
      ) : (
        <path d={`M ${x} ${y} L ${x} ${y - h} L ${x + w / 2} ${y - h - roof} L ${x + w} ${y - h} L ${x + w} ${y} Z`} fill={color} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      )}
      {[0, 1, 2].map((r) =>
        [0, 1].map((c) => {
          const wx = x + w * 0.2 + c * w * 0.38;
          const wy = y - h + 60 + r * (h / 3.4);
          const on = lit > 0 && random(`${seed}${r}${c}`) > 0.5;
          return (
            <g key={`${r}${c}`}>
              <rect x={wx} y={wy} width={w * 0.22} height={h / 5} fill={on ? "#FFD98A" : "#3A4656"} stroke={INK} strokeWidth={5} />
              {r === 1 && c === 1 && curtain > 0 && <rect x={wx + 4} y={wy + 4} width={(w * 0.22 - 8) * (1 - curtain * 0.5)} height={h / 5 - 8} fill="#E8DCC0" />}
              <path d={`M ${wx + w * 0.11} ${wy} L ${wx + w * 0.11} ${wy + h / 5}`} stroke={INK} strokeWidth={3} />
            </g>
          );
        }),
      )}
    </g>
  );
};

// Copper-green church spire.
export const Spire: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-70} y={-420} width={140} height={420} fill={CP.brick} stroke={INK} strokeWidth={7} />
    <rect x={-40} y={-380} width={80} height={110} rx={40} fill="#2A2E36" stroke={INK} strokeWidth={5} />
    <path d="M -86 -420 L 86 -420 L 60 -480 L -60 -480 Z" fill={CP.copper} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -50 -480 L 0 -900 L 50 -480 Z" fill={CP.copper} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -20 -480 L 0 -880" stroke={CP.copperDark} strokeWidth={8} />
    <path d="M 0 -900 L 0 -960 M -18 -940 L 18 -940" stroke={INK} strokeWidth={7} />
  </g>
);

export const Cobbles: React.FC<{y: number; w: number; h: number; seed?: string}> = ({y, w, h, seed = "cb"}) => (
  <g>
    <rect x={-100} y={y} width={w + 200} height={h - y + 100} fill={CP.cobble} />
    {new Array(70).fill(0).map((_, i) => {
      const row = Math.floor(i / 10);
      const cx = ((i % 10) * 130 + (row % 2) * 65 + random(`${seed}${i}`) * 20) - 40;
      const cy = y + 30 + row * (40 + row * 12);
      return <ellipse key={i} cx={cx} cy={cy} rx={40 + row * 8} ry={12 + row * 4} fill="#7A7A80" stroke="#55555A" strokeWidth={3} />;
    })}
  </g>
);

// One marching soldier in silhouette: helmet, greatcoat, rifle on shoulder; plain, no insignia.
export const Soldier: React.FC<{x: number; y: number; s?: number; step: number; color?: string}> = ({x, y, s = 1, step, color = CP.uniformDark}) => {
  const a = Math.sin(step) * 22;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M -8 -150 L ${-8 - Math.sin((a * Math.PI) / 180) * 150} 0`} stroke={INK} strokeWidth={24} strokeLinecap="round" />
      <path d={`M 8 -150 L ${8 + Math.sin((a * Math.PI) / 180) * 150} 0`} stroke={INK} strokeWidth={24} strokeLinecap="round" />
      <path d="M -46 -330 Q -50 -200 -56 -120 L 56 -120 Q 50 -200 46 -330 Q 0 -350 -46 -330 Z" fill={color} stroke={INK} strokeWidth={6} />
      <path d="M -50 -200 L 50 -200" stroke={INK} strokeWidth={6} />
      <circle cx={0} cy={-370} r={34} fill="#D8BFA2" stroke={INK} strokeWidth={5} />
      <path d="M -50 -372 Q -46 -430 0 -432 Q 46 -430 50 -372 L 58 -360 L -58 -360 Z" fill={CP.uniform} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M 30 -320 L 70 -470" stroke="#3A2A1E" strokeWidth={12} strokeLinecap="round" />
    </g>
  );
};

// A column of soldiers marching left to right across y, as dark silhouettes.
export const MarchColumn: React.FC<{y: number; frame: number; w: number; s?: number; count?: number; speed?: number; color?: string; seed?: string}> = ({y, frame, w, s = 1, count = 7, speed = 3.2, color, seed = "mc"}) => (
  <g>
    {new Array(count).fill(0).map((_, i) => {
      const gap = 170 * s;
      const span = count * gap;
      const x = ((frame * speed + i * gap + random(`${seed}${i}`) * 20) % span) - gap + (w - span) / 2;
      return <Soldier key={i} x={x} y={y} s={s} step={frame / 4 + i * 0.6} color={color} />;
    })}
  </g>
);

// Cardboard parcel tied with string.
export const Parcel: React.FC<{x: number; y: number; s?: number; rot?: number; label?: string; glint?: number}> = ({x, y, s = 1, rot = 0, label, glint = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-120} y={-80} width={240} height={160} rx={8} fill="#B88A56" stroke={INK} strokeWidth={7} />
    <path d="M 0 -80 L 0 80 M -120 0 L 120 0" stroke="#F2E2B8" strokeWidth={9} />
    <path d="M -30 -80 Q 0 -120 0 -80 Q 0 -120 30 -80" stroke="#F2E2B8" strokeWidth={8} fill="none" />
    {label && (
      <g>
        <rect x={-4} y={14} width={120} height={54} fill="#F4EAD2" stroke={INK} strokeWidth={4} />
        <text x={56} y={49} textAnchor="middle" fontFamily={fonts.label} fontWeight={700} fontSize={17} fill={palette.inkBrown}>
          {label}
        </text>
      </g>
    )}
    {glint > 0 && <path d="M -70 -40 l 12 -30 l 12 30 l 30 12 l -30 12 l -12 30 l -12 -30 l -30 -12 Z" fill="#FFF2A8" opacity={glint} />}
  </g>
);

// Dust motes drifting in a light beam.
export const Motes: React.FC<{frame: number; x0: number; x1: number; y0: number; y1: number; count?: number; seed?: string}> = ({frame, x0, x1, y0, y1, count = 24, seed = "m"}) => (
  <g>
    {new Array(count).fill(0).map((_, i) => {
      const x = x0 + random(`${seed}x${i}`) * (x1 - x0) + Math.sin(frame / 30 + i) * 20;
      const y = y0 + ((random(`${seed}y${i}`) * (y1 - y0) + frame * (0.4 + (i % 3) * 0.2)) % (y1 - y0));
      return <circle key={i} cx={x} cy={y} r={2 + (i % 3)} fill="#FFF6DA" opacity={0.55} />;
    })}
  </g>
);

// Soft dark band behind the caption zone (y 1220-1400) for pale interiors, so white captions stay legible.
export const CaptionShade: React.FC<{id: string; strength?: number}> = ({id, strength = 0.5}) => (
  <g>
    <defs>
      <linearGradient id={`cs-${id}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#000" stopOpacity="0" />
        <stop offset="0.35" stopColor="#000" stopOpacity={strength} />
        <stop offset="0.7" stopColor="#000" stopOpacity={strength} />
        <stop offset="1" stopColor="#000" stopOpacity="0" />
      </linearGradient>
    </defs>
    <rect x={-100} y={1120} width={1280} height={420} fill={`url(#cs-${id})`} />
  </g>
);
