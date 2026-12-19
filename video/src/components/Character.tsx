import React from "react";
import {INK, LINE, palette} from "../style/theme";

// Round-headed cartoon puppet in the Edison / Segment Zero style:
// big pill head, cylindrical torso, single-stroke limbs, heavy uniform outline.
// Every joint is a parameter so scenes can pose and animate it frame by frame.

export type Expression =
  | "neutral"
  | "happy"
  | "shocked"
  | "angry"
  | "smug"
  | "scared"
  | "sad"
  | "determined"
  | "laugh"
  | "thinking";

export type Hat = "none" | "morion" | "tudorCap" | "tricorn" | "crown" | "captain" | "plumed" | "sailorCap" | "turban" | "kufi" | "fedora" | "schoolCap";
export type Holding = "none" | "torch" | "axe" | "spyglass" | "barrel" | "hourglass" | "staff" | "quill" | "coin" | "briefcase" | "umbrella" | "newspaper" | "camera" | "flowers";
export type Beard = "none" | "pointed" | "full" | "mustache";

export type Pose = {
  // angles in degrees; 0 = limb hangs straight down, positive = swings forward (toward facing)
  armBackUpper?: number;
  armBackLower?: number;
  armFrontUpper?: number;
  armFrontLower?: number;
  legBackUpper?: number;
  legBackLower?: number;
  legFrontUpper?: number;
  legFrontLower?: number;
  headTilt?: number;
  bodyLean?: number;
  bob?: number; // vertical offset in px (breathing / walking)
};

export type Outfit = {
  coat?: string;
  coatTrim?: string;
  hat?: Hat;
  hatColor?: string;
  beard?: Beard;
  hair?: string; // colour of the hair cap; omit for bald
  ruff?: boolean;
  skin?: string;
};

export type CharacterProps = {
  x: number;
  y: number; // feet position
  scale?: number;
  facing?: 1 | -1;
  expression?: Expression;
  talk?: number; // 0..1 mouth openness, overrides expression mouth when > 0.05
  blink?: number; // 0..1 eyelid closure
  look?: number; // -1..1 horizontal pupil offset
  pose?: Pose;
  outfit?: Outfit;
  holding?: Holding;
  frame?: number; // drives animated props (torch flame)
};

const deg = (d: number) => (d * Math.PI) / 180;

// Two-segment limb from a root point. Angles measured from straight down,
// positive rotates toward +x (the facing side, since the group is mirrored for facing -1).
const limb = (ox: number, oy: number, a1: number, a2: number, l1: number, l2: number) => {
  const r1 = deg(a1);
  const kx = ox + Math.sin(r1) * l1;
  const ky = oy + Math.cos(r1) * l1;
  const r2 = deg(a1 + a2);
  const ex = kx + Math.sin(r2) * l2;
  const ey = ky + Math.cos(r2) * l2;
  return {kx, ky, ex, ey, d: `M ${ox} ${oy} L ${kx} ${ky} L ${ex} ${ey}`};
};

const Eyes: React.FC<{expression: Expression; blink: number; look: number}> = ({
  expression,
  blink,
  look,
}) => {
  const lx = -22 + look * 6;
  const rx = 22 + look * 6;
  const y = -4;
  const closed = blink > 0.6;
  if (closed || expression === "happy" || expression === "laugh") {
    // closed happy arcs
    const arc = (cx: number) => `M ${cx - 10} ${y + 3} Q ${cx} ${y - 9} ${cx + 10} ${y + 3}`;
    const flat = (cx: number) => `M ${cx - 9} ${y} L ${cx + 9} ${y}`;
    return (
      <g stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round">
        <path d={closed && expression !== "happy" && expression !== "laugh" ? flat(lx) : arc(lx)} />
        <path d={closed && expression !== "happy" && expression !== "laugh" ? flat(rx) : arc(rx)} />
      </g>
    );
  }
  if (expression === "shocked" || expression === "scared") {
    const pr = expression === "scared" ? 4 : 6;
    return (
      <g>
        {[lx, rx].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy={y} r={15} fill={palette.white} stroke={INK} strokeWidth={4.5} />
            <circle cx={cx + look * 4} cy={y + 1} r={pr} fill={INK} />
          </g>
        ))}
      </g>
    );
  }
  const r = 7;
  const lid = expression === "smug" ? 0.45 : 0;
  return (
    <g>
      {[lx, rx].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy={y} rx={r} ry={r * (1 - blink * 0.9)} fill={INK} />
          {lid > 0 && (
            <path d={`M ${cx - 11} ${y - 3} L ${cx + 11} ${y - 3}`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
          )}
        </g>
      ))}
    </g>
  );
};

const Brows: React.FC<{expression: Expression}> = ({expression}) => {
  const y = -26;
  const shapes: Record<Expression, [string, string]> = {
    neutral: [`M -32 ${y} L -14 ${y - 1}`, `M 14 ${y - 1} L 32 ${y}`],
    happy: [`M -32 ${y - 2} Q -23 ${y - 8} -14 ${y - 3}`, `M 14 ${y - 3} Q 23 ${y - 8} 32 ${y - 2}`],
    laugh: [`M -32 ${y - 3} Q -23 ${y - 9} -14 ${y - 4}`, `M 14 ${y - 4} Q 23 ${y - 9} 32 ${y - 3}`],
    shocked: [`M -34 ${y - 12} Q -24 ${y - 20} -13 ${y - 13}`, `M 13 ${y - 13} Q 24 ${y - 20} 34 ${y - 12}`],
    scared: [`M -33 ${y - 4} L -14 ${y - 14}`, `M 14 ${y - 14} L 33 ${y - 4}`],
    sad: [`M -32 ${y - 2} L -14 ${y - 10}`, `M 14 ${y - 10} L 32 ${y - 2}`],
    angry: [`M -32 ${y - 8} L -13 ${y + 3}`, `M 13 ${y + 3} L 32 ${y - 8}`],
    determined: [`M -32 ${y - 4} L -14 ${y + 1}`, `M 14 ${y + 1} L 32 ${y - 4}`],
    smug: [`M -32 ${y} L -14 ${y}`, `M 14 ${y - 6} Q 23 ${y - 13} 32 ${y - 7}`],
    thinking: [`M -32 ${y} L -14 ${y}`, `M 14 ${y - 8} Q 23 ${y - 14} 32 ${y - 9}`],
  };
  const [l, r] = shapes[expression];
  return (
    <g stroke={INK} strokeWidth={5} strokeLinecap="round" fill="none">
      <path d={l} />
      <path d={r} />
    </g>
  );
};

const Mouth: React.FC<{expression: Expression; talk: number}> = ({expression, talk}) => {
  const y = 26;
  if (talk > 0.05) {
    const h = 4 + talk * 16;
    return <ellipse cx={0} cy={y} rx={9 + talk * 3} ry={h / 2} fill={INK} />;
  }
  switch (expression) {
    case "happy":
      return <path d={`M -16 ${y - 4} Q 0 ${y + 10} 16 ${y - 4}`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />;
    case "laugh":
      return <path d={`M -18 ${y - 6} Q 0 ${y + 22} 18 ${y - 6} Z`} fill={INK} stroke={INK} strokeWidth={3} strokeLinejoin="round" />;
    case "shocked":
      return <ellipse cx={0} cy={y + 2} rx={9} ry={12} fill={INK} />;
    case "scared":
      return <path d={`M -16 ${y + 2} q 4 -6 8 0 q 4 6 8 0 q 4 -6 8 0 q 4 6 8 0`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />;
    case "sad":
    case "angry":
      return <path d={`M -14 ${y + 6} Q 0 ${y - 6} 14 ${y + 6}`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />;
    case "smug":
      return <path d={`M -12 ${y + 2} Q 4 ${y + 6} 16 ${y - 6}`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />;
    case "thinking":
      return <path d={`M -2 ${y + 2} L 14 ${y}`} stroke={INK} strokeWidth={5} strokeLinecap="round" />;
    case "determined":
      return <path d={`M -12 ${y + 1} L 12 ${y + 1}`} stroke={INK} strokeWidth={5} strokeLinecap="round" />;
    default:
      return <path d={`M -10 ${y} Q 0 ${y + 4} 10 ${y}`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />;
  }
};

const HatShape: React.FC<{hat: Hat; color: string}> = ({hat, color}) => {
  const s = {stroke: INK, strokeWidth: LINE - 1, strokeLinejoin: "round" as const};
  switch (hat) {
    case "morion": // Spanish crested helmet with curved brim
      return (
        <g>
          <path d="M -98 -36 Q -70 -18 0 -30 Q 70 -18 98 -36 Q 80 -10 0 -14 Q -80 -10 -98 -36 Z" fill="#9AA3A8" {...s} />
          <path d="M -58 -32 Q -58 -98 0 -100 Q 58 -98 58 -32 Z" fill="#B8C0C4" {...s} />
          <path d="M -6 -100 Q 0 -132 22 -124 Q 30 -104 18 -98 Z" fill="#9AA3A8" {...s} />
          <path d="M -40 -70 Q -20 -88 10 -86" stroke="#FFFFFF" strokeOpacity={0.6} strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      );
    case "tudorCap":
      return (
        <g>
          <ellipse cx={0} cy={-62} rx={84} ry={26} fill={color} {...s} />
          <path d="M 40 -78 q 30 -30 44 -6" stroke={palette.white} strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      );
    case "tricorn":
      return <path d="M -96 -52 Q -40 -40 0 -66 Q 40 -40 96 -52 Q 60 -112 0 -108 Q -60 -112 -96 -52 Z" fill={color} {...s} />;
    case "crown":
      return (
        <path d="M -52 -62 L -56 -112 L -28 -86 L 0 -122 L 28 -86 L 56 -112 L 52 -62 Z" fill={palette.gold} {...s} />
      );
    case "captain":
      return (
        <g>
          <path d="M -72 -58 Q 0 -128 72 -58 Z" fill={color} {...s} />
          <rect x={-80} y={-64} width={160} height={16} rx={8} fill={INK} />
          <circle cx={0} cy={-84} r={8} fill={palette.gold} stroke={INK} strokeWidth={3} />
        </g>
      );
    case "plumed": // Spanish noble's tall hat with a feather
      return (
        <g>
          <ellipse cx={0} cy={-56} rx={92} ry={18} fill={color} {...s} />
          <path d="M -50 -60 L -42 -134 Q 0 -150 42 -134 L 50 -60 Z" fill={color} {...s} />
          <rect x={-46} y={-80} width={92} height={14} fill={palette.gold} stroke={INK} strokeWidth={3} />
          <path d="M 30 -120 Q 90 -170 130 -120 Q 96 -138 60 -112 Z" fill={palette.white} {...s} />
        </g>
      );
    case "turban": // wrapped turban with a jewel
      return (
        <g>
          <path d="M -74 -30 Q -86 -96 0 -104 Q 86 -96 74 -30 Q 40 -50 0 -48 Q -40 -50 -74 -30 Z" fill={color} {...s} />
          <path d="M -70 -50 Q 0 -86 70 -62" stroke={INK} strokeWidth={4} fill="none" opacity={0.5} />
          <path d="M -74 -72 Q 0 -104 66 -84" stroke={INK} strokeWidth={4} fill="none" opacity={0.5} />
          <circle cx={0} cy={-58} r={9} fill={palette.crimson} stroke={INK} strokeWidth={3} />
        </g>
      );
    case "kufi": // round brimless cap
      return (
        <g>
          <path d="M -60 -40 Q -62 -92 0 -94 Q 62 -92 60 -40 Z" fill={color} {...s} />
          <path d="M -58 -54 L 58 -54" stroke={palette.gold} strokeWidth={6} />
        </g>
      );
    case "sailorCap": // knitted Monmouth cap
      return (
        <g>
          <path d="M -66 -40 Q -70 -96 0 -98 Q 58 -100 84 -70 Q 70 -60 66 -40 Z" fill={color} {...s} />
          <path d="M -68 -44 L 68 -44" stroke={INK} strokeWidth={10} strokeLinecap="round" />
        </g>
      );
    case "fedora": // 1920s-30s felt hat with a band
      return (
        <g>
          <ellipse cx={0} cy={-58} rx={92} ry={16} fill={color} {...s} />
          <path d="M -54 -62 Q -58 -120 -20 -122 Q 0 -110 20 -122 Q 58 -120 54 -62 Z" fill={color} {...s} />
          <rect x={-54} y={-78} width={108} height={14} fill="#1A1A1A" stroke={INK} strokeWidth={3} />
        </g>
      );
    case "schoolCap": // peaked uniform cap (station staff, students)
      return (
        <g>
          <path d="M -64 -54 Q -66 -104 0 -106 Q 66 -104 64 -54 Z" fill={color} {...s} />
          <path d="M 10 -56 Q 70 -60 96 -40 Q 50 -44 10 -48 Z" fill="#111" {...s} />
          <rect x={-64} y={-66} width={128} height={12} fill={palette.gold} stroke={INK} strokeWidth={3} />
        </g>
      );
    default:
      return null;
  }
};

const HeldProp: React.FC<{kind: Holding; x: number; y: number; angle: number; frame: number}> = ({kind, x, y, angle, frame}) => {
  const s = {stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const};
  // angle: direction of the forearm, degrees from straight down (positive toward facing)
  const rot = -angle;
  switch (kind) {
    case "torch": {
      const fl = Math.sin(frame / 2.3) * 4;
      return (
        <g transform={`translate(${x} ${y}) rotate(${rot})`}>
          <rect x={-7} y={-70} width={14} height={110} rx={5} fill="#6A4426" {...s} />
          <g transform={`rotate(${-rot} 0 -70)`}>
            <path d={`M -22 -70 Q -26 -110 ${fl} -150 Q 26 -110 22 -70 Z`} fill={palette.ember} {...s} />
            <path d={`M -12 -72 Q -12 -100 ${fl * 0.6} -124 Q 12 -100 12 -72 Z`} fill={palette.fire} />
            <ellipse cx={0} cy={-80} rx={7} ry={10} fill="#FFF5D0" />
          </g>
        </g>
      );
    }
    case "axe":
      return (
        <g transform={`translate(${x} ${y}) rotate(${rot})`}>
          <rect x={-7} y={-20} width={14} height={150} rx={5} fill="#7A5230" {...s} />
          <path d="M -6 100 Q -60 90 -70 140 Q -30 132 -6 136 Z" fill="#B8C0C4" {...s} />
        </g>
      );
    case "spyglass":
      return (
        <g transform={`translate(${x} ${y}) rotate(${rot})`}>
          <rect x={-10} y={-10} width={20} height={110} rx={6} fill={palette.amber} {...s} />
          <rect x={-13} y={70} width={26} height={44} rx={6} fill="#8A6A2A" {...s} />
        </g>
      );
    case "hourglass":
      return (
        <g transform={`translate(${x} ${y - 30})`}>
          <rect x={-34} y={-58} width={68} height={10} rx={4} fill="#6A4426" {...s} />
          <rect x={-34} y={48} width={68} height={10} rx={4} fill="#6A4426" {...s} />
          <path d="M -26 -48 Q -26 -8 -4 0 Q -26 8 -26 48 L 26 48 Q 26 8 4 0 Q 26 -8 26 -48 Z" fill="#EAF4FA" fillOpacity={0.8} {...s} />
          <path d="M -16 48 Q 0 24 16 48 Z" fill={palette.amber} />
        </g>
      );
    case "staff": // royal gold staff
      return (
        <g transform={`translate(${x} ${y})`}>
          <rect x={-8} y={-190} width={16} height={260} rx={6} fill={palette.gold} {...s} />
          <circle cx={0} cy={-200} r={22} fill={palette.gold} {...s} />
          <circle cx={-6} cy={-206} r={6} fill="#FFFFFF" opacity={0.7} />
        </g>
      );
    case "quill":
      return (
        <g transform={`translate(${x} ${y}) rotate(${rot - 150})`}>
          <path d="M 0 0 L 0 -40 Q 30 -100 6 -160 Q -24 -100 -6 -40 Z" fill={palette.white} {...s} strokeWidth={4} />
          <path d="M 0 0 L 0 -130" stroke={INK} strokeWidth={3} />
        </g>
      );
    case "coin":
      return (
        <g transform={`translate(${x} ${y - 14})`}>
          <circle r={24} fill={palette.amber} {...s} />
          <circle r={16} fill={palette.gold} />
        </g>
      );
    case "barrel":
      return (
        <g transform={`translate(${x + 10} ${y - 10})`}>
          <path d="M -56 -70 Q -66 0 -56 70 L 56 70 Q 66 0 56 -70 Z" fill="#7A5230" {...s} />
          <line x1={-60} y1={-34} x2={60} y2={-34} stroke={INK} strokeWidth={7} />
          <line x1={-60} y1={34} x2={60} y2={34} stroke={INK} strokeWidth={7} />
          <text x={0} y={12} textAnchor="middle" fontFamily="Cinzel" fontWeight={900} fontSize={30} fill={INK}>
            TAR
          </text>
        </g>
      );
    case "briefcase":
      return (
        <g transform={`translate(${x} ${y + 34})`}>
          <rect x={-40} y={-26} width={80} height={56} rx={8} fill="#5A3A22" {...s} />
          <path d="M -14 -26 Q -14 -42 0 -42 Q 14 -42 14 -26" fill="none" stroke={INK} strokeWidth={6} />
          <rect x={-40} y={-6} width={80} height={6} fill={INK} opacity={0.5} />
        </g>
      );
    case "umbrella":
      return (
        <g transform={`translate(${x} ${y})`}>
          <rect x={-5} y={-170} width={10} height={180} rx={4} fill="#3A2A1A" {...s} />
          <path d="M -120 -150 Q 0 -260 120 -150 Q 90 -168 60 -150 Q 30 -168 0 -150 Q -30 -168 -60 -150 Q -90 -168 -120 -150 Z" fill={palette.crimson} {...s} />
        </g>
      );
    case "newspaper":
      return (
        <g transform={`translate(${x} ${y - 30}) rotate(-8)`}>
          <rect x={-46} y={-60} width={92} height={120} rx={4} fill="#F2EBDD" {...s} />
          {[-40, -24, -8, 8, 24, 40].map((yy) => (
            <path key={yy} d={`M -34 ${yy} L 34 ${yy}`} stroke="#8A8378" strokeWidth={5} />
          ))}
          <rect x={-34} y={-52} width={68} height={8} fill={INK} />
        </g>
      );
    case "camera":
      return (
        <g transform={`translate(${x} ${y - 20})`}>
          <rect x={-40} y={-30} width={80} height={54} rx={8} fill="#2A2A2A" {...s} />
          <circle cx={0} cy={-2} r={18} fill="#555" {...s} />
          <rect x={18} y={-44} width={20} height={14} fill="#888" {...s} />
        </g>
      );
    case "flowers":
      return (
        <g transform={`translate(${x} ${y - 20})`}>
          <path d="M 0 30 L -14 -30 M 0 30 L 0 -36 M 0 30 L 14 -30" stroke="#3E7A3A" strokeWidth={6} />
          {[[-14, -34, "#F7C4D4"], [0, -42, "#FFFDF7"], [14, -34, "#F7C4D4"]].map(([fx, fy, c], i) => (
            <circle key={i} cx={fx as number} cy={fy as number} r={13} fill={c as string} {...s} strokeWidth={4} />
          ))}
        </g>
      );
    default:
      return null;
  }
};

export const Character: React.FC<CharacterProps> = ({
  x,
  y,
  scale = 1,
  facing = 1,
  expression = "neutral",
  talk = 0,
  blink = 0,
  look = 0,
  pose = {},
  outfit = {},
  holding = "none",
  frame = 0,
}) => {
  const p: Required<Pose> = {
    armBackUpper: -12,
    armBackLower: 8,
    armFrontUpper: 14,
    armFrontLower: 10,
    legBackUpper: -6,
    legBackLower: 4,
    legFrontUpper: 6,
    legFrontLower: -2,
    headTilt: 0,
    bodyLean: 0,
    bob: 0,
    ...pose,
  };
  const o: Required<Outfit> = {
    coat: palette.hero,
    coatTrim: "#1D4E85",
    hat: "none",
    hatColor: "#2A2A2A",
    beard: "none",
    hair: "",
    ruff: false,
    skin: palette.skin,
    ...outfit,
  };

  const hipY = -150;
  const shoulderY = -252;
  const legB = limb(-14, hipY, p.legBackUpper, p.legBackLower, 74, 70);
  const legF = limb(14, hipY, p.legFrontUpper, p.legFrontLower, 74, 70);
  const armB = limb(-36, shoulderY, p.armBackUpper, p.armBackLower, 62, 56);
  const armF = limb(36, shoulderY, p.armFrontUpper, p.armFrontLower, 62, 56);
  const limbStyle = {stroke: INK, strokeWidth: 12, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const};

  return (
    <g transform={`translate(${x} ${y + p.bob}) scale(${scale * facing} ${scale})`}>
      {/* soft contact shadow */}
      <ellipse cx={0} cy={4} rx={70} ry={12} fill="#000" opacity={0.28} />
      <g transform={`rotate(${p.bodyLean} 0 ${hipY})`}>
        {/* back limbs */}
        <path d={legB.d} {...limbStyle} />
        <ellipse cx={legB.ex + 10} cy={legB.ey} rx={20} ry={10} fill={INK} />
        <path d={armB.d} {...limbStyle} />
        <circle cx={armB.ex} cy={armB.ey} r={11} fill={o.skin} stroke={INK} strokeWidth={5} />
        {/* front leg */}
        <path d={legF.d} {...limbStyle} />
        <ellipse cx={legF.ex + 10} cy={legF.ey} rx={20} ry={10} fill={INK} />
        {/* torso */}
        <rect x={-50} y={-282} width={100} height={142} rx={46} fill={o.coat} stroke={INK} strokeWidth={LINE} />
        <path d="M 0 -270 L 0 -150" stroke={o.coatTrim} strokeWidth={6} strokeLinecap="round" />
        <rect x={-48} y={-178} width={96} height={12} fill={INK} opacity={0.85} />
        {[-250, -224, -198].map((by) => (
          <circle key={by} cx={10} cy={by} r={4.5} fill={palette.gold} stroke={INK} strokeWidth={2} />
        ))}
        {/* front arm */}
        <path d={armF.d} {...limbStyle} />
        <circle cx={armF.ex} cy={armF.ey} r={11} fill={o.skin} stroke={INK} strokeWidth={5} />
        {holding !== "none" && (
          <HeldProp kind={holding} x={armF.ex} y={armF.ey} angle={p.armFrontUpper + p.armFrontLower} frame={frame} />
        )}
        {/* head */}
        <g transform={`translate(0 -350) rotate(${p.headTilt})`}>
          {o.ruff && (
            <ellipse cx={0} cy={72} rx={62} ry={18} fill={palette.white} stroke={INK} strokeWidth={5} strokeDasharray="10 4" />
          )}
          <ellipse cx={0} cy={0} rx={68} ry={78} fill={o.skin} stroke={INK} strokeWidth={LINE} />
          {o.hair && (
            <path d="M -66 -12 Q -70 -76 0 -80 Q 70 -76 66 -12 Q 50 -46 0 -50 Q -50 -46 -66 -12 Z" fill={o.hair} stroke={INK} strokeWidth={LINE - 2} />
          )}
          {/* cheek blush for warmth */}
          <ellipse cx={-38} cy={18} rx={10} ry={6} fill="#F2A48C" opacity={0.45} />
          <ellipse cx={38} cy={18} rx={10} ry={6} fill="#F2A48C" opacity={0.45} />
          <Brows expression={expression} />
          <Eyes expression={expression} blink={blink} look={look} />
          {o.beard === "pointed" && (
            <path d="M -20 40 Q 0 92 20 40 Q 0 52 -20 40 Z" fill="#3A2A1E" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          )}
          {o.beard === "full" && (
            <path d="M -60 10 Q -58 84 0 90 Q 58 84 60 10 Q 40 50 0 50 Q -40 50 -60 10 Z" fill="#4A3524" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          )}
          {(o.beard === "mustache" || o.beard === "pointed") && (
            <path d="M -26 16 Q -12 8 0 14 Q 12 8 26 16 Q 12 22 0 18 Q -12 22 -26 16 Z" fill="#3A2A1E" stroke={INK} strokeWidth={3} />
          )}
          <Mouth expression={expression} talk={talk} />
          <HatShape hat={o.hat} color={o.hatColor} />
        </g>
      </g>
    </g>
  );
};

// Deterministic blink: a quick close every few seconds, offset per character.
export const blinkAt = (frame: number, offset = 0) => {
  const t = (frame + offset) % 97;
  return t < 3 ? [0.5, 1, 0.5][t] : 0;
};

// Breathing bob for idle characters.
export const breathe = (frame: number, offset = 0) => Math.sin((frame + offset) / 14) * 2.5;

// Walk cycle: legs and arms swing in opposition, body bobs twice per stride.
export const walkPose = (frame: number, speed = 1, offset = 0): Pose => {
  const ph = ((frame + offset) / 7) * speed;
  const sw = Math.sin(ph);
  return {
    legFrontUpper: sw * 26,
    legFrontLower: Math.max(0, -sw) * 30,
    legBackUpper: -sw * 26,
    legBackLower: Math.max(0, sw) * 30,
    armFrontUpper: -sw * 24,
    armFrontLower: 14,
    armBackUpper: sw * 24,
    armBackLower: 14,
    bob: -Math.abs(Math.cos(ph)) * 10,
    bodyLean: 4,
  };
};

// Running in a panic: bigger strides, arms thrown up.
export const panicPose = (frame: number, offset = 0): Pose => {
  const ph = (frame + offset) / 4;
  const sw = Math.sin(ph);
  return {
    legFrontUpper: sw * 40,
    legFrontLower: Math.max(0, -sw) * 50,
    legBackUpper: -sw * 40,
    legBackLower: Math.max(0, sw) * 50,
    armFrontUpper: 150 + sw * 18,
    armFrontLower: -20,
    armBackUpper: -150 - sw * 18,
    armBackLower: 20,
    bob: -Math.abs(Math.cos(ph)) * 18,
    bodyLean: 10,
  };
};
