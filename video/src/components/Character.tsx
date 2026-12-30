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

export type Hat = "none" | "morion" | "tudorCap" | "tricorn" | "crown" | "captain" | "plumed" | "sailorCap" | "turban" | "kufi" | "fedora" | "schoolCap" | "chaskiFeathers" | "mascapaicha" | "chullo" | "topHat" | "bonnet" | "wusha" | "yishan" | "slouch" | "capotain" | "hardHat" | "straw" | "sunHat" | "assyrianCrown" | "fillet";
export type Holding = "none" | "torch" | "axe" | "spyglass" | "barrel" | "hourglass" | "staff" | "quill" | "coin" | "briefcase" | "umbrella" | "newspaper" | "camera" | "flowers" | "shell" | "khipu" | "basket" | "scroll" | "brush" | "tablet" | "clipboard" | "stick";
export type Beard = "none" | "pointed" | "full" | "mustache" | "assyrian";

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
  tunic?: boolean; // woven Andean tunic: no buttons, a patterned waistband and hem
  earDiscs?: boolean; // gold ear ornaments (Inca nobility)
  feet?: string; // shoe colour (default ink)
  robe?: boolean; // long ankle-length robe (Ming court) with a contrasting hem
  badge?: string; // square rank badge on the chest (Ming officials)
  collar?: boolean; // flat white falling collar (1630s Dutch)
  glasses?: boolean; // round spectacles
  longHair?: string; // colour of shoulder-length hair falling behind the head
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
    case "assyrianCrown": // Neo-Assyrian royal tiara: tall truncated cone, banded, with a small peak
      return (
        <g>
          <path d="M -58 -50 L -50 -150 Q 0 -162 50 -150 L 58 -50 Q 0 -60 -58 -50 Z" fill={color} {...s} />
          <path d="M -16 -156 L 0 -192 L 16 -156 Z" fill={color} {...s} />
          <path d="M -55 -76 Q 0 -86 55 -76" stroke={palette.gold} strokeWidth={12} fill="none" />
          <path d="M -52 -122 Q 0 -132 52 -122" stroke={palette.gold} strokeWidth={8} fill="none" />
          {[-34, -12, 12, 34].map((rx) => (
            <circle key={rx} cx={rx} cy={-101} r={6} fill={palette.gold} stroke={INK} strokeWidth={2.5} />
          ))}
        </g>
      );
    case "fillet": // scribe's or courtier's plain headband over dark hair
      return (
        <g>
          <path d="M -68 -26 Q -70 -80 0 -82 Q 70 -80 68 -26 Q 50 -50 0 -52 Q -50 -50 -68 -26 Z" fill="#2A1C14" stroke={INK} strokeWidth={5} />
          <path d="M -66 -40 Q 0 -60 66 -40" stroke={color} strokeWidth={11} fill="none" strokeLinecap="round" />
        </g>
      );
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
    case "topHat": // Victorian silk top hat
      return (
        <g>
          <ellipse cx={0} cy={-60} rx={88} ry={15} fill={color} {...s} />
          <path d="M -50 -64 L -54 -168 Q 0 -178 54 -168 L 50 -64 Z" fill={color} {...s} />
          <path d="M -51 -80 L 51 -80" stroke="#6A1E1E" strokeWidth={12} />
          <path d="M -32 -150 L -30 -96" stroke="#FFFFFF" strokeWidth={5} opacity={0.18} strokeLinecap="round" />
        </g>
      );
    case "bonnet": // Victorian bonnet framing the face, tied with a ribbon
      return (
        <g>
          <path d="M -84 20 Q -96 -96 0 -104 Q 96 -96 84 20 Q 70 -60 0 -66 Q -70 -60 -84 20 Z" fill={color} {...s} />
          <path d="M -62 -40 Q 0 -80 62 -40" stroke="#F3E3C3" strokeWidth={7} fill="none" />
          <path d="M -70 40 Q -40 70 -10 74 M 70 40 Q 40 70 10 74" stroke="#B83A2E" strokeWidth={7} fill="none" strokeLinecap="round" />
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
    case "capotain": // 1630s Dutch tall felt hat: tapered crown, wide flat brim
      return (
        <g>
          <ellipse cx={0} cy={-58} rx={100} ry={17} fill={color} {...s} />
          <path d="M -54 -62 L -46 -150 Q 0 -160 46 -150 L 54 -62 Z" fill={color} {...s} />
          <path d="M -52 -76 L 52 -76" stroke="#3A2A1A" strokeWidth={10} />
          <path d="M -30 -138 L -34 -92" stroke="#FFFFFF" strokeWidth={5} opacity={0.15} strokeLinecap="round" />
        </g>
      );
    case "slouch": // Australian army slouch hat: wide brim, one side turned up with a badge, puggaree band
      return (
        <g>
          <path d="M -40 -54 Q 30 -70 104 -56 Q 112 -50 100 -44 Q 30 -38 -40 -46 Z" fill={color} {...s} />
          <path d="M -56 -60 Q -62 -122 -18 -124 Q 0 -110 18 -124 Q 62 -122 56 -60 Z" fill={color} {...s} />
          <path d="M -56 -64 L 56 -64 L 56 -84 L -56 -84 Z" fill="#C9B48A" stroke={INK} strokeWidth={3} />
          <path d="M -56 -71 L 56 -71 M -56 -77 L 56 -77" stroke="#9C8762" strokeWidth={2.5} />
          <path d="M -54 -58 Q -100 -64 -110 -128 Q -78 -118 -56 -96 Z" fill={color} {...s} />
          <circle cx={-84} cy={-104} r={10} fill={palette.gold} stroke={INK} strokeWidth={3} />
        </g>
      );
    case "hardHat": // modern work helmet: domed shell, ridge, short brim all round
      return (
        <g>
          <path d="M -60 -58 Q -64 -128 0 -132 Q 64 -128 60 -58 Z" fill={color} {...s} />
          <path d="M -86 -56 Q 0 -70 86 -56 Q 88 -46 78 -44 Q 0 -54 -78 -44 Q -88 -46 -86 -56 Z" fill={color} {...s} />
          <path d="M 0 -128 L 0 -62" stroke={INK} strokeWidth={5} opacity={0.35} />
          <path d="M -36 -112 Q -44 -90 -44 -72" stroke="#FFFFFF" strokeWidth={6} opacity={0.35} fill="none" strokeLinecap="round" />
        </g>
      );
    case "straw": // farmer's woven straw hat: wide brim, low crown, dark band
      return (
        <g>
          <ellipse cx={0} cy={-58} rx={110} ry={20} fill={color} {...s} />
          <path d="M -52 -62 Q -56 -116 0 -118 Q 56 -116 52 -62 Z" fill={color} {...s} />
          <rect x={-52} y={-80} width={104} height={13} fill="#5A3A22" stroke={INK} strokeWidth={3} />
          {[-80, -50, -20, 10, 40, 70].map((x) => (
            <path key={x} d={`M ${x} -66 L ${x + 14} -50`} stroke="#A8823E" strokeWidth={3} opacity={0.7} />
          ))}
        </g>
      );
    case "sunHat": // field researcher's soft bucket hat
      return (
        <g>
          <path d="M -84 -50 Q 0 -78 84 -50 Q 74 -40 0 -54 Q -74 -40 -84 -50 Z" fill={color} {...s} />
          <path d="M -56 -58 Q -58 -118 0 -120 Q 58 -118 56 -58 Z" fill={color} {...s} />
          <path d="M -55 -70 Q 0 -78 55 -70" stroke="#6A5A3A" strokeWidth={7} fill="none" />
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
    case "chaskiFeathers": // relay runner's headband with a fan of white feathers
      return (
        <g>
          {[-44, -24, 0, 24, 44].map((a) => (
            <g key={a} transform={`rotate(${a} 0 -52)`}>
              <path d="M -13 -62 Q -24 -120 0 -158 Q 24 -120 13 -62 Z" fill={palette.white} {...s} strokeWidth={5} />
              <path d="M 0 -66 L 0 -140" stroke="#B9B2A4" strokeWidth={3} />
            </g>
          ))}
          <path d="M -68 -34 Q 0 -66 68 -34 L 66 -58 Q 0 -90 -66 -58 Z" fill={color} {...s} strokeWidth={5} />
        </g>
      );
    case "mascapaicha": // the Sapa Inca's braided headband, red fringe and two feathers
      return (
        <g>
          <path d="M -8 -78 Q -34 -140 -14 -176 Q 4 -140 -2 -78 Z" fill="#2A2622" {...s} strokeWidth={5} />
          <path d="M 8 -78 Q 34 -140 14 -176 Q -4 -140 2 -78 Z" fill={palette.white} {...s} strokeWidth={5} />
          <path d="M -69 -32 Q 0 -64 69 -32 L 66 -62 Q 0 -96 -66 -62 Z" fill={color} {...s} strokeWidth={5} />
          <path d="M -60 -46 Q 0 -78 60 -46" stroke={palette.gold} strokeWidth={7} fill="none" strokeDasharray="12 8" />
          {[-30, -20, -10, 0, 10, 20, 30].map((fx) => (
            <path key={fx} d={`M ${fx} -58 L ${fx} -30`} stroke={palette.crimson} strokeWidth={8} strokeLinecap="round" />
          ))}
          <path d="M -36 -60 L 36 -60" stroke={palette.gold} strokeWidth={9} strokeLinecap="round" />
        </g>
      );
    case "chullo": // simple woven cap with earflaps
      return (
        <g>
          <path d="M -70 -20 Q -74 -88 0 -100 Q 74 -88 70 -20 L 58 14 L 48 -26 Q 0 -48 -48 -26 L -58 14 Z" fill={color} {...s} />
          <path d="M -62 -52 L -44 -68 L -26 -54 L -8 -70 L 10 -56 L 28 -70 L 46 -54 L 62 -62" stroke={palette.gold} strokeWidth={7} fill="none" strokeLinejoin="round" />
        </g>
      );
    case "wusha": // Ming official's black gauze cap with two flat side wings
      return (
        <g>
          <path d="M -64 -40 Q -66 -96 0 -100 Q 66 -96 64 -40 Z" fill="#1B1B1F" {...s} />
          <path d="M -40 -92 Q 0 -132 40 -92 Z" fill="#1B1B1F" {...s} />
          <path d="M -62 -66 L -150 -78 L -150 -58 L -62 -52 Z" fill="#1B1B1F" {...s} strokeWidth={4} />
          <path d="M 62 -66 L 150 -78 L 150 -58 L 62 -52 Z" fill="#1B1B1F" {...s} strokeWidth={4} />
          <path d="M -60 -48 L 60 -48" stroke="#3A3A44" strokeWidth={5} />
        </g>
      );
    case "yishan": // the Ming emperor's black cap with two upturned rear wings and gold trim
      return (
        <g>
          <path d="M -64 -40 Q -66 -100 0 -104 Q 66 -100 64 -40 Z" fill="#1B1B1F" {...s} />
          <path d="M -34 -98 Q 0 -140 34 -98 Z" fill="#1B1B1F" {...s} />
          <path d="M -30 -110 Q -78 -150 -96 -128 Q -74 -118 -36 -100 Z" fill="#1B1B1F" {...s} strokeWidth={4} />
          <path d="M 30 -110 Q 78 -150 96 -128 Q 74 -118 36 -100 Z" fill="#1B1B1F" {...s} strokeWidth={4} />
          <path d="M -62 -50 L 62 -50" stroke={palette.gold} strokeWidth={7} />
          <circle cx={0} cy={-76} r={9} fill={palette.gold} stroke={INK} strokeWidth={3} />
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
    case "shell": // conch trumpet (pututu)
      return (
        <g transform={`translate(${x} ${y})`}>
          <path d="M -34 4 Q -10 -34 40 -44 Q 92 -48 96 -6 Q 92 40 44 36 Q 0 34 -34 4 Z" fill="#F3D9B8" {...s} strokeWidth={6} />
          <path d="M 34 -40 Q 22 -6 36 34 M 8 -28 Q 0 0 10 24" stroke={INK} strokeWidth={4} fill="none" />
          <path d="M 62 -30 Q 88 -20 84 8 Q 72 26 56 20 Q 74 -4 62 -30 Z" fill="#E58E7A" stroke={INK} strokeWidth={4} />
          <path d="M -34 4 L -48 8" stroke={INK} strokeWidth={14} strokeLinecap="round" />
        </g>
      );
    case "khipu":
      return (
        <g transform={`translate(${x} ${y})`}>
          <path d="M -48 0 Q 0 16 48 0" stroke={INK} strokeWidth={15} fill="none" strokeLinecap="round" />
          <path d="M -48 0 Q 0 16 48 0" stroke="#D9B77E" strokeWidth={8} fill="none" strokeLinecap="round" />
          {[-38, -22, -6, 10, 26, 40].map((kx, i) => {
            const sw = Math.sin(frame / 6 + i * 0.6) * 9;
            const c = ["#B83A2E", "#E8D6AE", "#2F7A8A", "#D69E2E", "#E8D6AE", "#7A4A2C"][i];
            const kd = `M ${kx} 6 Q ${kx + sw * 0.3} 50 ${kx + sw} ${92 + (i % 3) * 14}`;
            return (
              <g key={kx}>
                <path d={kd} stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" />
                <path d={kd} stroke={c} strokeWidth={5} fill="none" strokeLinecap="round" />
                <circle cx={kx + sw * 0.4} cy={48 + (i % 2) * 16} r={7} fill={c} stroke={INK} strokeWidth={3} />
              </g>
            );
          })}
        </g>
      );
    case "scroll": // rolled memorial scroll with wooden ends
      return (
        <g transform={`translate(${x} ${y})`}>
          <rect x={-16} y={-58} width={32} height={116} rx={10} fill="#F3E6C8" {...s} />
          <rect x={-22} y={-66} width={44} height={14} rx={6} fill="#7A4A2C" {...s} strokeWidth={4} />
          <rect x={-22} y={52} width={44} height={14} rx={6} fill="#7A4A2C" {...s} strokeWidth={4} />
          <path d="M -6 -40 L -6 40 M 6 -40 L 6 30" stroke={INK} strokeWidth={3} opacity={0.35} strokeDasharray="8 6" />
        </g>
      );
    case "clipboard": // field clipboard with a sheet and a clip
      return (
        <g transform={`translate(${x} ${y}) rotate(-12)`}>
          <rect x={-40} y={-104} width={80} height={110} rx={6} fill="#8A5E3A" {...s} />
          <rect x={-32} y={-92} width={64} height={90} fill="#FFFDF7" stroke={INK} strokeWidth={3} />
          {[-76, -62, -48, -34].map((yy) => (
            <path key={yy} d={`M -24 ${yy} L 24 ${yy}`} stroke="#9AA6B2" strokeWidth={3} />
          ))}
          <rect x={-16} y={-112} width={32} height={14} rx={4} fill="#B8BCC2" stroke={INK} strokeWidth={3} />
        </g>
      );
    case "stick": // plain wooden digging stick
      return (
        <g transform={`translate(${x} ${y})`}>
          <rect x={-7} y={-170} width={14} height={250} rx={6} fill="#7A5232" {...s} />
          <path d="M -7 70 L 0 96 L 7 70 Z" fill="#5A3A22" {...s} strokeWidth={3} />
        </g>
      );
    case "tablet": // court audience tablet (hu), held upright
      return (
        <g transform={`translate(${x} ${y}) rotate(-8)`}>
          <rect x={-12} y={-96} width={24} height={110} rx={10} fill="#EFE6D2" {...s} />
        </g>
      );
    case "brush": // calligraphy brush
      return (
        <g transform={`translate(${x} ${y}) rotate(${rot + 160})`}>
          <rect x={-6} y={-80} width={12} height={84} rx={5} fill="#8A5A2E" {...s} strokeWidth={4} />
          <path d="M -8 2 Q -10 26 0 44 Q 10 26 8 2 Z" fill="#1B1B1F" {...s} strokeWidth={4} />
        </g>
      );
    case "basket": // woven carrying basket with a fish tail poking out
      return (
        <g transform={`translate(${x} ${y})`}>
          <path d="M 6 -34 Q 20 -78 2 -100 L 30 -84 L 56 -104 Q 46 -70 34 -32 Z" fill="#9FC4D2" {...s} />
          <path d="M -42 -36 L 50 -36 L 40 42 Q 4 54 -32 42 Z" fill="#C98E4A" {...s} strokeWidth={6} />
          <path d="M -38 -14 L 46 -14 M -35 10 L 43 10 M -16 -34 L -10 44 M 8 -34 L 8 46 M 30 -34 L 24 44" stroke="#7E5028" strokeWidth={5} />
          <path d="M -46 -36 L 54 -36" stroke={INK} strokeWidth={14} strokeLinecap="round" />
          <path d="M -46 -36 L 54 -36" stroke="#E0AE68" strokeWidth={7} strokeLinecap="round" />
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
    tunic: false,
    earDiscs: false,
    feet: INK,
    robe: false,
    badge: "",
    collar: false,
    glasses: false,
    longHair: "",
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
        <ellipse cx={legB.ex + 10} cy={legB.ey} rx={20} ry={10} fill={o.feet} stroke={INK} strokeWidth={o.feet === INK ? 0 : 4} />
        <path d={armB.d} {...limbStyle} />
        <circle cx={armB.ex} cy={armB.ey} r={11} fill={o.skin} stroke={INK} strokeWidth={5} />
        {/* front leg */}
        <path d={legF.d} {...limbStyle} />
        <ellipse cx={legF.ex + 10} cy={legF.ey} rx={20} ry={10} fill={o.feet} stroke={INK} strokeWidth={o.feet === INK ? 0 : 4} />
        {o.robe && (
          <g>
            <path d="M -50 -200 L -74 -18 Q 0 2 74 -18 L 50 -200 Z" fill={o.coat} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
            <path d="M -72 -36 Q 0 -16 72 -36" stroke={o.coatTrim} strokeWidth={12} fill="none" />
            <path d="M 0 -196 L 0 -12" stroke={INK} strokeWidth={4} opacity={0.25} />
          </g>
        )}
        {/* torso */}
        <rect x={-50} y={-282} width={100} height={142} rx={46} fill={o.coat} stroke={INK} strokeWidth={LINE} />
        {o.tunic ? (
          <g>
            <path d="M -20 -281 L 0 -256 L 20 -281" fill={o.skin} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <rect x={-48} y={-204} width={96} height={30} fill={o.coatTrim} stroke={INK} strokeWidth={3} />
            {[-36, -12, 12, 36].map((bx, i) => (
              <path key={bx} d={`M ${bx - 9} -189 L ${bx} -199 L ${bx + 9} -189 L ${bx} -179 Z`} fill={i % 2 ? palette.white : palette.gold} stroke={INK} strokeWidth={2} />
            ))}
            <path d="M -40 -154 L 40 -154" stroke={o.coatTrim} strokeWidth={9} strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <path d="M 0 -270 L 0 -150" stroke={o.coatTrim} strokeWidth={6} strokeLinecap="round" />
            <rect x={-48} y={-178} width={96} height={12} fill={INK} opacity={0.85} />
            {[-250, -224, -198].map((by) => (
              <circle key={by} cx={10} cy={by} r={4.5} fill={palette.gold} stroke={INK} strokeWidth={2} />
            ))}
          </g>
        )}
        {o.badge && (
          <g>
            <rect x={-30} y={-246} width={60} height={56} rx={4} fill={o.badge} stroke={INK} strokeWidth={4} />
            <path d="M -18 -206 Q -4 -236 18 -222 Q 4 -214 -2 -200" stroke={palette.gold} strokeWidth={5} fill="none" strokeLinecap="round" />
          </g>
        )}
        {/* front arm */}
        <path d={armF.d} {...limbStyle} />
        <circle cx={armF.ex} cy={armF.ey} r={11} fill={o.skin} stroke={INK} strokeWidth={5} />
        {holding !== "none" && (
          <HeldProp kind={holding} x={armF.ex} y={armF.ey} angle={p.armFrontUpper + p.armFrontLower} frame={frame} />
        )}
        {/* head */}
        <g transform={`translate(0 -350) rotate(${p.headTilt})`}>
          {o.longHair && (
            <path d="M -70 -20 Q -84 70 -60 96 L 60 96 Q 84 70 70 -20 Z" fill={o.longHair} stroke={INK} strokeWidth={LINE - 2} strokeLinejoin="round" />
          )}
          {o.collar && (
            <path d="M -66 62 Q -70 96 -20 100 L 0 84 L 20 100 Q 70 96 66 62 Q 0 80 -66 62 Z" fill={palette.white} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          )}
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
          {o.beard === "assyrian" && (
            <g>
              <path d="M -62 8 Q -64 70 -44 132 L 44 132 Q 64 70 62 8 Q 40 46 0 48 Q -40 46 -62 8 Z" fill="#24170F" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
              {[70, 96, 120].map((by) => (
                <path key={by} d={`M -44 ${by} q 11 -10 22 0 q 11 -10 22 0 q 11 -10 22 0 q 11 -10 22 0`} stroke="#6A4A30" strokeWidth={4} fill="none" />
              ))}
              <path d="M -26 16 Q -12 8 0 14 Q 12 8 26 16 Q 12 24 0 19 Q -12 24 -26 16 Z" fill="#24170F" stroke={INK} strokeWidth={3} />
            </g>
          )}
          {o.beard === "full" && (
            <path d="M -60 10 Q -58 84 0 90 Q 58 84 60 10 Q 40 50 0 50 Q -40 50 -60 10 Z" fill="#4A3524" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          )}
          {(o.beard === "mustache" || o.beard === "pointed") && (
            <path d="M -26 16 Q -12 8 0 14 Q 12 8 26 16 Q 12 22 0 18 Q -12 22 -26 16 Z" fill="#3A2A1E" stroke={INK} strokeWidth={3} />
          )}
          <Mouth expression={expression} talk={talk} />
          {o.glasses && (
            <g fill="none" stroke={INK} strokeWidth={4}>
              <circle cx={-24} cy={-8} r={17} />
              <circle cx={24} cy={-8} r={17} />
              <path d="M -7 -10 Q 0 -16 7 -10" />
            </g>
          )}
          {o.earDiscs &&
            [-70, 70].map((ex) => (
              <g key={ex}>
                <circle cx={ex} cy={22} r={21} fill={palette.amber} stroke={INK} strokeWidth={5} />
                <circle cx={ex} cy={22} r={11} fill={palette.gold} stroke={INK} strokeWidth={3} />
              </g>
            ))}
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
