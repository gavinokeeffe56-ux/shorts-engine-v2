import React from "react";
import {INK, LINE} from "../style/theme";

// Akita dog in the house style: chunky rounded shapes, heavy ink outline, cream coat with a
// white muzzle and chest, triangle ears (one tipped forward, as in photos of Hachiko) and a
// tail curled over the back. Side view facing +x; (x, y) is the ground point under the body.
// `bronze` draws the same dog as a statue (no blink, metallic shading).

export type DogPose = "sit" | "stand" | "walk" | "leap" | "lie";

export const DOG = {coat: "#E7B97A", coatShade: "#C9955A", white: "#FFF4E2", nose: "#1E1612"};
export const BRONZE = {coat: "#8A6638", coatShade: "#5E4424", white: "#B08A52", nose: "#3A2A16", patina: "#6E8C70"};

const deg = (d: number) => (d * Math.PI) / 180;

const Leg: React.FC<{x: number; y: number; len: number; angle?: number; knee?: number; fill: string; w?: number}> = ({x, y, len, angle = 0, knee = 0, fill, w = 34}) => {
  const a1 = deg(angle);
  const kx = x + Math.sin(a1) * len * 0.55;
  const ky = y + Math.cos(a1) * len * 0.55;
  const a2 = deg(angle + knee);
  const ex = kx + Math.sin(a2) * len * 0.45;
  const ey = ky + Math.cos(a2) * len * 0.45;
  return (
    <g>
      <path d={`M ${x} ${y} L ${kx} ${ky} L ${ex} ${ey}`} stroke={INK} strokeWidth={w + LINE * 1.6} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={`M ${x} ${y} L ${kx} ${ky} L ${ex} ${ey}`} stroke={fill} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <ellipse cx={ex + 8} cy={ey + 4} rx={w * 0.62} ry={w * 0.36} fill={fill} stroke={INK} strokeWidth={LINE - 2} />
    </g>
  );
};

const Head: React.FC<{c: typeof DOG; blink: number; bronze: boolean; tilt: number; ear: number; mouth: number; look: number}> = ({c, blink, bronze, tilt, ear, mouth, look}) => (
  <g transform={`rotate(${tilt})`}>
    {/* far ear */}
    <path d="M -30 -34 L -44 -96 L 2 -52 Z" fill={c.coatShade} stroke={INK} strokeWidth={LINE - 1} strokeLinejoin="round" />
    {/* skull */}
    <ellipse cx={0} cy={0} rx={62} ry={54} fill={c.coat} stroke={INK} strokeWidth={LINE} />
    {/* white cheek and muzzle */}
    <path d="M -10 22 Q 20 52 70 34 Q 96 22 92 4 Q 80 -10 40 -6 Q 4 -4 -10 22 Z" fill={c.white} stroke={INK} strokeWidth={LINE - 1} strokeLinejoin="round" />
    <ellipse cx={-20} cy={-28} rx={14} ry={7} fill={c.white} opacity={0.9} />
    {/* nose and mouth */}
    <ellipse cx={90} cy={0} rx={12} ry={9} fill={c.nose} stroke={INK} strokeWidth={3} />
    <path d={`M 84 14 Q 70 ${24 + mouth * 12} 52 ${20 + mouth * 6}`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
    {mouth > 0.3 && <path d={`M 62 ${24 + mouth * 6} Q 70 ${34 + mouth * 14} 78 ${24 + mouth * 8}`} fill="#E07A7A" stroke={INK} strokeWidth={3} />}
    {/* eye */}
    {bronze ? (
      <path d="M 16 -14 Q 26 -20 34 -14" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
    ) : blink > 0.6 ? (
      <path d="M 14 -12 L 34 -12" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    ) : (
      <g>
        <ellipse cx={24 + look * 3} cy={-12} rx={8} ry={9 * (1 - blink * 0.8)} fill={INK} />
        <circle cx={27 + look * 3} cy={-16} r={2.6} fill="#FFF" />
      </g>
    )}
    <path d="M 10 -30 Q 22 -36 36 -30" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
    {/* near ear: tips forward a little (ear 0..1 perks it up) */}
    <g transform={`rotate(${-14 + ear * 14} -6 -40)`}>
      <path d="M -26 -38 L -10 -104 L 22 -46 Z" fill={c.coat} stroke={INK} strokeWidth={LINE - 1} strokeLinejoin="round" />
      <path d="M -16 -46 L -10 -84 L 8 -50 Z" fill={c.coatShade} opacity={0.7} />
    </g>
  </g>
);

// Thick curled tail: a fluffy ring over the back.
const Tail: React.FC<{x: number; y: number; c: typeof DOG; wag: number}> = ({x, y, c, wag}) => (
  <g transform={`translate(${x} ${y}) rotate(${wag * 10})`}>
    <ellipse cx={8} cy={-22} rx={30} ry={30} fill={c.coatShade} stroke={INK} strokeWidth={4} />
    <path d="M 20 30 Q -40 10 -30 -36 Q -16 -76 26 -62 Q 58 -48 44 -14 Q 34 6 10 -6" fill="none" stroke={INK} strokeWidth={46} strokeLinecap="round" />
    <path d="M 20 30 Q -40 10 -30 -36 Q -16 -76 26 -62 Q 58 -48 44 -14 Q 34 6 10 -6" fill="none" stroke={c.coat} strokeWidth={32} strokeLinecap="round" />
    <path d="M -22 -30 Q -10 -62 24 -54" fill="none" stroke={c.white} strokeWidth={10} strokeLinecap="round" opacity={0.8} />
  </g>
);

export const Dog: React.FC<{
  x: number;
  y: number;
  scale?: number;
  facing?: 1 | -1;
  pose?: DogPose;
  frame?: number;
  bronze?: boolean;
  blink?: number;
  headTilt?: number;
  ear?: number;
  mouth?: number;
  look?: number;
  wag?: number;
  walkSpeed?: number;
  leap?: number; // 0..1 how far into the leap
}> = ({x, y, scale = 1, facing = 1, pose = "sit", frame = 0, bronze = false, blink = 0, headTilt = 0, ear = 0.6, mouth = 0, look = 0, wag, walkSpeed = 1, leap = 1}) => {
  const c = bronze ? BRONZE : DOG;
  const breath = bronze ? 0 : Math.sin(frame / 13) * 2;
  const tailWag = wag ?? (bronze ? 0 : Math.sin(frame / 5) * 0.4);
  const shadow = <ellipse cx={0} cy={4} rx={150} ry={16} fill="#000" opacity={bronze ? 0 : 0.28} />;

  if (pose === "sit") {
    return (
      <g transform={`translate(${x} ${y}) scale(${scale * facing} ${scale})`}>
        {shadow}
        {/* back haunch */}
        <ellipse cx={-50} cy={-78 + breath * 0.3} rx={92} ry={78} fill={c.coat} stroke={INK} strokeWidth={LINE} />
        <ellipse cx={-30} cy={-8} rx={46} ry={16} fill={c.coat} stroke={INK} strokeWidth={LINE - 2} />
        <Tail x={-112} y={-150} c={c} wag={tailWag} />
        {/* chest */}
        <g transform={`translate(0 ${breath})`}>
          <ellipse cx={34} cy={-150} rx={66} ry={104} fill={c.coat} stroke={INK} strokeWidth={LINE} transform="rotate(14 34 -150)" />
          <path d="M 54 -230 Q 96 -170 74 -70 Q 52 -96 40 -150 Q 36 -200 54 -230 Z" fill={c.white} />
        </g>
        <Leg x={46} y={-110} len={112} fill={c.coat} />
        <Leg x={78} y={-112} len={112} fill={c.coat} />
        <g transform={`translate(66 ${-268 + breath})`}>
          <Head c={c} blink={blink} bronze={bronze} tilt={headTilt} ear={ear} mouth={mouth} look={look} />
        </g>
      </g>
    );
  }

  if (pose === "lie") {
    return (
      <g transform={`translate(${x} ${y}) scale(${scale * facing} ${scale})`}>
        {shadow}
        <Tail x={-150} y={-70} c={c} wag={tailWag * 0.3} />
        <ellipse cx={-20} cy={-56 + breath * 0.4} rx={150} ry={56} fill={c.coat} stroke={INK} strokeWidth={LINE} />
        <path d="M 60 -20 Q 120 -10 190 -14" stroke={INK} strokeWidth={34 + LINE * 1.6} strokeLinecap="round" />
        <path d="M 60 -20 Q 120 -10 190 -14" stroke={c.coat} strokeWidth={34} strokeLinecap="round" />
        <g transform={`translate(120 ${-100 + breath})`}>
          <Head c={c} blink={blink} bronze={bronze} tilt={headTilt + 8} ear={ear * 0.6} mouth={0} look={look} />
        </g>
      </g>
    );
  }

  // stand / walk / leap share one body
  const ph = (frame / 6) * walkSpeed;
  const sw = pose === "walk" ? Math.sin(ph) : 0;
  const bob = pose === "walk" ? -Math.abs(Math.cos(ph)) * 6 : breath;
  const rise = pose === "leap" ? leap : 0;
  const bodyRot = -38 * rise;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale * facing} ${scale})`}>
      {shadow}
      <g transform={`rotate(${bodyRot} -80 0) translate(0 ${bob})`}>
        <Leg x={-92} y={-150} len={150} angle={sw * 22 - rise * 10} knee={12 + Math.max(0, sw) * 20} fill={c.coatShade} />
        <Leg x={84} y={-150} len={150} angle={-sw * 22 + rise * 70} knee={-6 - rise * 70} fill={c.coatShade} />
        <ellipse cx={-4} cy={-170} rx={132} ry={66} fill={c.coat} stroke={INK} strokeWidth={LINE} />
        <path d="M 80 -200 Q 130 -160 110 -118 Q 70 -120 56 -150 Z" fill={c.white} />
        <Tail x={-118} y={-226} c={c} wag={tailWag} />
        <Leg x={-66} y={-140} len={150} angle={-sw * 22 - rise * 14} knee={14 + Math.max(0, -sw) * 20} fill={c.coat} />
        <Leg x={104} y={-140} len={150} angle={sw * 22 + rise * 80} knee={-8 - rise * 80} fill={c.coat} />
        <g transform={`translate(150 -252) rotate(${rise * 20})`}>
          <Head c={c} blink={blink} bronze={bronze} tilt={headTilt} ear={ear} mouth={mouth} look={look} />
        </g>
      </g>
    </g>
  );
};

// Stone pedestal for the statue (top surface at y).
export const Pedestal: React.FC<{x: number; y: number; w?: number; h?: number; plaque?: string; color?: string}> = ({x, y, w = 300, h = 320, plaque, color = "#8F8A82"}) => (
  <g>
    <rect x={x - w / 2 - 14} y={y - 18} width={w + 28} height={30} rx={4} fill="#A59F96" stroke={INK} strokeWidth={LINE - 1} />
    <rect x={x - w / 2} y={y + 12} width={w} height={h - 40} fill={color} stroke={INK} strokeWidth={LINE - 1} />
    <rect x={x - w / 2 - 22} y={y + h - 30} width={w + 44} height={36} rx={4} fill="#A59F96" stroke={INK} strokeWidth={LINE - 1} />
    <path d={`M ${x - w / 2 + 20} ${y + 40} L ${x - w / 2 + 20} ${y + h - 50}`} stroke="#FFF" strokeOpacity={0.25} strokeWidth={8} />
    {plaque && (
      <g>
        <rect x={x - 90} y={y + 70} width={180} height={64} rx={6} fill="#6B5432" stroke={INK} strokeWidth={4} />
        <text x={x} y={y + 113} textAnchor="middle" fontFamily="Cinzel" fontWeight={900} fontSize={30} fill="#E8CF8A">
          {plaque}
        </text>
      </g>
    )}
  </g>
);
