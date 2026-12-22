import React from "react";
import {random} from "remotion";
import {INK, fonts, palette} from "../style/theme";
import {Character, blinkAt, breathe, type Outfit} from "./Character";

// Victorian London kit (1840s-1880s): winter night sky, brick terraces, gas lamps,
// candlelit rooms, envelopes, a fireplace and the 1843 Christmas card itself.

export const VC = {
  skyTop: "#0C1430",
  skyMid: "#25285A",
  skyLow: "#5A3C6E",
  brick: "#7A3E2E",
  brickDark: "#5A2C22",
  stone: "#B9AE98",
  stoneDark: "#8C8270",
  wall: "#6E2F33",
  wallStripe: "#5E272B",
  wainscot: "#4A2E1E",
  floor: "#3E2A1C",
  window: "#FFD27A",
  envelope: "#F3E6C8",
  envelopeShade: "#D9C69E",
  wax: "#A3221C",
  holly: "#2F6B3A",
  cardPaper: "#F4EAD2",
  trellis: "#6B4A2A",
};

// ---------- cast ----------
export const COLE: Outfit = {coat: "#2C3350", coatTrim: "#1C2238", hat: "topHat", hatColor: "#161616", hair: "#5A3A22", skin: "#F6D9BE"};
export const COLE_BARE: Outfit = {...COLE, hat: "none"};
export const HORSLEY: Outfit = {coat: "#5E4A7A", coatTrim: "#3E3058", hair: "#2E2016", skin: "#F3D3B2", beard: "mustache"};
export const GENT: Outfit = {coat: "#3E4A3A", coatTrim: "#2A3328", hat: "topHat", hatColor: "#22201C", beard: "full", skin: "#F1CFAA"};
export const LADY: Outfit = {coat: "#7A2E3E", coatTrim: "#E9C9A0", hat: "bonnet", hatColor: "#3E2A4A", skin: "#F7DCC4"};
export const LADY2: Outfit = {coat: "#2E5A5A", coatTrim: "#F2E6C8", hat: "bonnet", hatColor: "#E8D9B6", skin: "#F3D2B2"};
export const CLERK: Outfit = {coat: "#3A3A40", coatTrim: "#22222A", hair: "#2A2A2A", beard: "mustache", skin: "#F1CFAA"};
export const BOY: Outfit = {coat: "#2E4A7A", coatTrim: "#1E3050", hair: "#6A4428", skin: "#F8DEC6"};
export const POSTMAN: Outfit = {coat: "#9A2A22", coatTrim: palette.gold, hat: "schoolCap", hatColor: "#1E2A4A", skin: "#F1CFAA", beard: "mustache"};

// ---------- sky and street ----------
export const NightSky: React.FC<{w: number; h: number; id: string}> = ({w, h, id}) => (
  <g>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={VC.skyTop} />
        <stop offset="0.6" stopColor={VC.skyMid} />
        <stop offset="1" stopColor={VC.skyLow} />
      </linearGradient>
    </defs>
    <rect x={-200} y={-400} width={w + 400} height={h + 800} fill={`url(#${id})`} />
    <circle cx={w * 0.78} cy={h * 0.12} r={46} fill="#FFF4D6" opacity={0.9} />
    <circle cx={w * 0.78} cy={h * 0.12} r={80} fill="#FFF4D6" opacity={0.12} />
  </g>
);

// One snow-capped London terrace house: brick, sash windows lit warm, chimney smoke.
export const Townhouse: React.FC<{x: number; y: number; w?: number; h?: number; frame: number; seed?: string; color?: string; lit?: number}> = ({
  x,
  y,
  w = 300,
  h = 620,
  frame,
  seed = "t",
  color = VC.brick,
  lit = 1,
}) => {
  const rows = Math.floor((h - 160) / 150);
  return (
    <g>
      <rect x={x + w * 0.7} y={y - h - 80} width={44} height={90} fill={VC.brickDark} stroke={INK} strokeWidth={4} />
      {[0, 1, 2].map((i) => {
        const t = ((frame * 0.6 + i * 40) % 120) / 120;
        return <circle key={i} cx={x + w * 0.7 + 22 + Math.sin(frame / 20 + i) * 10 + t * 40} cy={y - h - 90 - t * 160} r={18 + t * 26} fill="#C9C3D6" opacity={0.35 * (1 - t)} />;
      })}
      <rect x={x} y={y - h} width={w} height={h} fill={color} stroke={INK} strokeWidth={5} />
      <path d={`M ${x - 6} ${y - h} Q ${x + w / 2} ${y - h - 30} ${x + w + 6} ${y - h} L ${x + w + 6} ${y - h + 14} L ${x - 6} ${y - h + 14} Z`} fill="#F4F6FF" stroke={INK} strokeWidth={3} />
      {new Array(rows).fill(0).map((_, r) =>
        [0, 1].map((c) => {
          const wx = x + 40 + c * (w / 2 - 10);
          const wy = y - h + 60 + r * 150;
          const on = random(`${seed}${r}${c}`) < 0.7 * lit;
          const flick = on ? 0.85 + Math.sin(frame / 7 + r + c * 3) * 0.08 : 0;
          return (
            <g key={`${r}${c}`}>
              <rect x={wx} y={wy} width={w / 2 - 70} height={100} fill={on ? VC.window : "#2A2440"} opacity={on ? flick : 1} stroke={INK} strokeWidth={4} />
              <path d={`M ${wx + (w / 2 - 70) / 2} ${wy} L ${wx + (w / 2 - 70) / 2} ${wy + 100} M ${wx} ${wy + 50} L ${wx + w / 2 - 70} ${wy + 50}`} stroke={INK} strokeWidth={3} />
              <rect x={wx - 6} y={wy + 96} width={w / 2 - 58} height={10} fill="#F4F6FF" stroke={INK} strokeWidth={2} />
            </g>
          );
        }),
      )}
      <rect x={x + w / 2 - 36} y={y - 130} width={72} height={130} fill="#1E2A22" stroke={INK} strokeWidth={4} />
      <circle cx={x + w / 2 + 20} cy={y - 66} r={5} fill={palette.gold} />
      <circle cx={x + w / 2} cy={y - 100} r={16} fill="none" stroke={VC.holly} strokeWidth={8} />
    </g>
  );
};

export const GasLamp: React.FC<{x: number; y: number; h?: number; frame: number}> = ({x, y, h = 520, frame}) => {
  const fl = 0.85 + Math.sin(frame / 3) * 0.05 + Math.sin(frame / 7.3) * 0.05;
  return (
    <g>
      <rect x={x - 9} y={y - h} width={18} height={h} fill="#1E2420" stroke={INK} strokeWidth={4} />
      <rect x={x - 22} y={y - 30} width={44} height={30} fill="#1E2420" stroke={INK} strokeWidth={4} />
      <path d={`M ${x - 40} ${y - h + 10} L ${x + 40} ${y - h + 10}`} stroke={INK} strokeWidth={6} />
      <path d={`M ${x - 28} ${y - h + 6} L ${x - 34} ${y - h - 70} L ${x + 34} ${y - h - 70} L ${x + 28} ${y - h + 6} Z`} fill="#FFE29A" opacity={fl} stroke={INK} strokeWidth={5} />
      <path d={`M ${x - 40} ${y - h - 70} L ${x} ${y - h - 100} L ${x + 40} ${y - h - 70} Z`} fill="#1E2420" stroke={INK} strokeWidth={4} />
    </g>
  );
};

export const SnowGround: React.FC<{y: number; w: number; h: number}> = ({y, w, h}) => (
  <g>
    <rect x={-100} y={y} width={w + 200} height={h - y + 200} fill="#D9DEEE" stroke={INK} strokeWidth={5} />
    <path d={`M -100 ${y + 60} Q ${w * 0.3} ${y + 30} ${w * 0.6} ${y + 70} T ${w + 100} ${y + 50}`} stroke="#B8C0DA" strokeWidth={8} fill="none" />
    <path d={`M -100 ${y + 180} Q ${w * 0.4} ${y + 150} ${w * 0.7} ${y + 200} T ${w + 100} ${y + 170}`} stroke="#B8C0DA" strokeWidth={8} fill="none" />
  </g>
);

// ---------- interiors ----------
export const Room: React.FC<{w: number; h: number; floorY: number; wall?: string; stripe?: string}> = ({w, h, floorY, wall = VC.wall, stripe = VC.wallStripe}) => (
  <g>
    <rect x={-200} y={-400} width={w + 400} height={floorY + 400} fill={wall} />
    {new Array(16).fill(0).map((_, i) => (
      <rect key={i} x={-200 + i * 100} y={-400} width={40} height={floorY + 400} fill={stripe} opacity={0.6} />
    ))}
    <rect x={-200} y={floorY - 260} width={w + 400} height={260} fill={VC.wainscot} stroke={INK} strokeWidth={5} />
    {new Array(9).fill(0).map((_, i) => (
      <rect key={i} x={-160 + i * 160} y={floorY - 230} width={120} height={200} fill="none" stroke="#2E1C12" strokeWidth={4} />
    ))}
    <rect x={-200} y={floorY} width={w + 400} height={h - floorY + 400} fill={VC.floor} stroke={INK} strokeWidth={5} />
    {new Array(10).fill(0).map((_, i) => (
      <path key={i} d={`M -200 ${floorY + 30 + i * 50} L ${w + 200} ${floorY + 30 + i * 50}`} stroke="#2E1E12" strokeWidth={3} opacity={0.7} />
    ))}
  </g>
);

export const SnowWindow: React.FC<{x: number; y: number; w: number; h: number; frame: number; id: string}> = ({x, y, w, h, frame, id}) => (
  <g>
    <defs>
      <clipPath id={id}>
        <rect x={x} y={y} width={w} height={h} />
      </clipPath>
    </defs>
    <rect x={x} y={y} width={w} height={h} fill="#1C2550" />
    <g clipPath={`url(#${id})`}>
      <rect x={x} y={y + h * 0.7} width={w} height={h * 0.3} fill="#2E3A6A" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={x + 20 + i * (w / 3)} y={y + h * 0.35 + (i % 2) * 40} width={w / 3 - 30} height={h} fill="#3A2A4A" stroke={INK} strokeWidth={3} />
      ))}
      {[0, 1, 2].map((i) => (
        <rect key={`w${i}`} x={x + 40 + i * (w / 3)} y={y + h * 0.45 + (i % 2) * 40} width={26} height={34} fill={VC.window} opacity={0.8} />
      ))}
      {new Array(28).fill(0).map((_, i) => {
        const sy = y + ((random(`sw${id}${i}`) * h + frame * (2 + random(`sv${id}${i}`) * 2)) % h);
        const sx = x + random(`sx${id}${i}`) * w + Math.sin(frame / 15 + i) * 12;
        return <circle key={i} cx={sx} cy={sy} r={3 + random(`sr${id}${i}`) * 4} fill="#FFF" opacity={0.9} />;
      })}
    </g>
    <rect x={x} y={y} width={w} height={h} fill="none" stroke="#3A2414" strokeWidth={22} />
    <path d={`M ${x + w / 2} ${y} L ${x + w / 2} ${y + h} M ${x} ${y + h / 2} L ${x + w} ${y + h / 2}`} stroke="#3A2414" strokeWidth={12} />
    <rect x={x - 20} y={y + h} width={w + 40} height={22} fill="#5A3A22" stroke={INK} strokeWidth={4} />
    <rect x={x - 12} y={y - 12} width={w + 24} height={h + 24} fill="none" stroke={INK} strokeWidth={4} />
  </g>
);

export const Desk: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 620}) => (
  <g>
    <rect x={x - w / 2} y={y} width={w} height={34} fill="#6A4428" stroke={INK} strokeWidth={5} />
    <rect x={x - w / 2 + 20} y={y + 34} width={w - 40} height={300} fill="#4E321C" stroke={INK} strokeWidth={5} />
    {[0, 1].map((i) => (
      <g key={i}>
        <rect x={x - w / 2 + 50 + i * (w / 2 - 20)} y={y + 70} width={w / 2 - 80} height={90} fill="#5A3A22" stroke={INK} strokeWidth={4} />
        <circle cx={x - w / 2 + 50 + i * (w / 2 - 20) + (w / 2 - 80) / 2} cy={y + 115} r={9} fill={palette.gold} stroke={INK} strokeWidth={3} />
      </g>
    ))}
  </g>
);

export const Candle: React.FC<{x: number; y: number; frame: number; s?: number}> = ({x, y, frame, s = 1}) => {
  const fl = Math.sin(frame / 2.3) * 3 + Math.sin(frame / 5.1) * 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={40} ry={10} fill="#B08A3A" stroke={INK} strokeWidth={4} />
      <rect x={-14} y={-90} width={28} height={90} fill="#F7EED8" stroke={INK} strokeWidth={4} />
      <path d={`M 0 -92 Q ${-14 + fl} -120 ${fl * 0.6} -146 Q ${14 + fl} -120 0 -92 Z`} fill="#FFC24A" stroke={INK} strokeWidth={3} />
      <path d={`M 0 -98 Q ${-6 + fl * 0.5} -114 ${fl * 0.3} -126 Q ${6 + fl * 0.5} -114 0 -98 Z`} fill="#FFF3C4" />
    </g>
  );
};

export const Envelope: React.FC<{x: number; y: number; rot?: number; s?: number; seal?: boolean; color?: string}> = ({x, y, rot = 0, s = 1, seal = true, color = VC.envelope}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-70} y={-45} width={140} height={90} rx={4} fill={color} stroke={INK} strokeWidth={5} />
    <path d="M -70 -45 L 0 8 L 70 -45" fill="none" stroke={INK} strokeWidth={4} />
    <path d="M -70 45 L -16 0 M 70 45 L 16 0" stroke={VC.envelopeShade} strokeWidth={4} />
    {seal && <circle cx={0} cy={8} r={13} fill={VC.wax} stroke={INK} strokeWidth={3} />}
  </g>
);

// A heap of envelopes whose height grows with `fill` (0..1).
export const LetterPile: React.FC<{x: number; y: number; fill: number; width?: number; seed?: string; max?: number}> = ({x, y, fill, width = 520, seed = "lp", max = 70}) => {
  const n = Math.round(max * fill);
  return (
    <g>
      {new Array(n).fill(0).map((_, i) => {
        const row = Math.floor(i / 7);
        const k = 1 - row * 0.09;
        const ex = x + (random(`${seed}x${i}`) - 0.5) * width * Math.max(0.2, k);
        const ey = y - row * 38 - random(`${seed}y${i}`) * 20;
        return <Envelope key={i} x={ex} y={ey} rot={(random(`${seed}r${i}`) - 0.5) * 60} s={0.8 + random(`${seed}s${i}`) * 0.3} seal={i % 3 === 0} color={i % 4 === 0 ? "#EADBB8" : VC.envelope} />;
      })}
    </g>
  );
};

export const Fireplace: React.FC<{x: number; y: number; frame: number; s?: number; cards?: number}> = ({x, y, frame, s = 1, cards = 0}) => {
  const fl = (i: number) => Math.sin(frame / 3 + i) * 8;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-260} y={-420} width={520} height={420} fill="#D8CDB8" stroke={INK} strokeWidth={6} />
      <rect x={-300} y={-450} width={600} height={40} fill="#E8DFCC" stroke={INK} strokeWidth={6} />
      <path d="M -170 0 L -170 -260 Q 0 -340 170 -260 L 170 0 Z" fill="#1A120C" stroke={INK} strokeWidth={6} />
      {[-80, -20, 40, 90].map((fx, i) => (
        <path key={fx} d={`M ${fx - 50} -30 Q ${fx - 40 + fl(i)} -140 ${fx + fl(i) * 0.6} -${200 + (i % 2) * 40} Q ${fx + 40 + fl(i)} -120 ${fx + 50} -30 Z`} fill={i % 2 ? "#FF8A2A" : "#FFB347"} stroke={INK} strokeWidth={4} />
      ))}
      <path d="M -120 -30 L -40 -60 L 40 -30 L 120 -60" stroke="#3A2414" strokeWidth={22} strokeLinecap="round" />
      {new Array(cards).fill(0).map((_, i) => {
        const cx = -270 + (i % 11) * 54;
        const tint = ["#F4EAD2", "#E9D6E8", "#D6E8DA", "#F2D7C2", "#DCE2F2"][i % 5];
        return (
          <g key={i} transform={`translate(${cx} -452) rotate(${(i % 3) - 1 + Math.sin(frame / 30 + i) * 0.4})`}>
            <rect x={-22} y={-64} width={44} height={64} fill={tint} stroke={INK} strokeWidth={3} />
            <circle cx={0} cy={-34} r={10} fill={i % 2 ? palette.crimson : VC.holly} />
          </g>
        );
      })}
    </g>
  );
};

// ---------- the 1843 card ----------
// Card space: 1000 x 700. Centre panel x 300..700 (family toast, in colour), side panels
// in black-and-white line style (left: feeding the hungry, right: clothing the poor),
// "TO:" line at the top and the greeting banner beneath the centre scene.
const FAM_DAD: Outfit = {coat: "#2B3A66", coatTrim: "#1C2848", hair: "#4A3020", skin: "#F6D9BE"};
const FAM_MUM: Outfit = {coat: "#8A2E3E", coatTrim: "#E9C9A0", hair: "#5A3820", skin: "#F7DCC4"};
const FAM_GRAN: Outfit = {coat: "#4A3A5A", coatTrim: "#2E2440", hair: "#E8E4DC", skin: "#F1D2B8", beard: "full"};
const FAM_KID: Outfit = {coat: "#2E6A4A", coatTrim: "#1E4A32", hair: "#7A4A28", skin: "#F8DEC6"};
const FAM_KID2: Outfit = {coat: "#C25A2E", coatTrim: "#8A3A1E", hair: "#5A3A22", skin: "#F8DEC6"};

export const WineGlass: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -22 -60 L 22 -60 Q 24 -20 0 -10 Q -24 -20 -22 -60 Z" fill="#F4F0F8" stroke={INK} strokeWidth={4} />
    <path d="M -20 -46 L 20 -46 Q 20 -20 0 -14 Q -20 -20 -20 -46 Z" fill="#8E1B2E" />
    <path d="M 0 -10 L 0 22 M -16 24 L 16 24" stroke={INK} strokeWidth={5} strokeLinecap="round" />
  </g>
);

export const XmasCard: React.FC<{frame: number; bannerT?: number; toast?: number; x?: number; y?: number; s?: number; rot?: number}> = ({
  frame,
  bannerT = 1,
  toast = 0,
  x = 0,
  y = 0,
  s = 1,
  rot = 0,
}) => {
  const cheer = Math.sin(frame / 9) * 4;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <defs>
        <filter id="bw">
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncR type="linear" slope="1.25" intercept="0.05" />
            <feFuncG type="linear" slope="1.25" intercept="0.05" />
            <feFuncB type="linear" slope="1.25" intercept="0.05" />
          </feComponentTransfer>
        </filter>
        <clipPath id="xc-centre">
          <path d="M 310 520 L 310 200 Q 500 60 690 200 L 690 520 Z" />
        </clipPath>
        <clipPath id="xc-left">
          <rect x={40} y={170} width={240} height={420} rx={20} />
        </clipPath>
        <clipPath id="xc-right">
          <rect x={720} y={170} width={240} height={420} rx={20} />
        </clipPath>
      </defs>
      <rect x={8} y={10} width={1000} height={700} rx={10} fill="#000" opacity={0.3} />
      <rect x={0} y={0} width={1000} height={700} rx={10} fill={VC.cardPaper} stroke={INK} strokeWidth={6} />
      <rect x={18} y={18} width={964} height={664} rx={6} fill="none" stroke={VC.trellis} strokeWidth={3} />
      {/* "TO:" line at the top */}
      <text x={330} y={70} fontFamily={fonts.label} fontSize={34} fill={INK} fontWeight={700}>
        TO:
      </text>
      <path d="M 400 72 L 680 72" stroke={INK} strokeWidth={3} strokeDasharray="8 6" />
      {/* left panel: feeding the hungry */}
      <g clipPath="url(#xc-left)">
        <rect x={40} y={170} width={240} height={420} fill="#EFE7D6" />
        <g filter="url(#bw)">
          <rect x={40} y={500} width={240} height={90} fill="#BFB6A4" />
          <Character x={110} y={540} scale={0.42} outfit={GENT} expression="happy" pose={{armFrontUpper: 80, armFrontLower: -10, bob: breathe(frame)}} blink={blinkAt(frame, 4)} />
          <rect x={150} y={410} width={46} height={30} rx={8} fill="#D8C6A0" stroke={INK} strokeWidth={3} />
          <Character x={215} y={560} scale={0.38} facing={-1} outfit={{coat: "#6A6A6A", coatTrim: "#4A4A4A", hair: "#555", skin: "#EED8C0"}} expression="happy" pose={{armFrontUpper: 70, legFrontUpper: 60, legFrontLower: 80, legBackUpper: 50, legBackLower: 90, bob: 30}} blink={blinkAt(frame, 11)} />
        </g>
      </g>
      <rect x={40} y={170} width={240} height={420} rx={20} fill="none" stroke={INK} strokeWidth={5} />
      {/* right panel: clothing the poor */}
      <g clipPath="url(#xc-right)">
        <rect x={720} y={170} width={240} height={420} fill="#EFE7D6" />
        <g filter="url(#bw)">
          <rect x={720} y={500} width={240} height={90} fill="#BFB6A4" />
          <Character x={790} y={560} scale={0.4} outfit={{coat: "#5E5E5E", coatTrim: "#3E3E3E", hair: "#4A4A4A", skin: "#EED8C0"}} expression="sad" pose={{armFrontUpper: 20, bob: breathe(frame, 3)}} blink={blinkAt(frame, 7)} />
          <path d={`M 742 ${458 + cheer * 0.5} Q 790 ${436 + cheer * 0.5} 838 ${458 + cheer * 0.5} L 846 540 L 734 540 Z`} fill="#8A8A8A" stroke={INK} strokeWidth={4} />
          <Character x={895} y={545} scale={0.42} facing={-1} outfit={LADY} expression="happy" pose={{armFrontUpper: 100, armFrontLower: -20, bob: breathe(frame, 6)}} blink={blinkAt(frame, 14)} />
        </g>
      </g>
      <rect x={720} y={170} width={240} height={420} rx={20} fill="none" stroke={INK} strokeWidth={5} />
      {/* centre panel: three generations raise a toast */}
      <g clipPath="url(#xc-centre)">
        <rect x={300} y={60} width={400} height={470} fill="#E9C27A" />
        <rect x={300} y={60} width={400} height={300} fill="#C98A4A" opacity={0.5} />
        <path d="M 360 140 L 360 300 M 640 140 L 640 300" stroke="#8A5A2A" strokeWidth={10} />
        <path d="M 380 160 Q 500 120 620 160" stroke={VC.holly} strokeWidth={10} fill="none" />
        {[400, 470, 540, 610].map((hx, i) => (
          <circle key={hx} cx={hx} cy={150 - (i % 2) * 6} r={7} fill={palette.crimson} />
        ))}
        <Character x={370} y={470} scale={0.4} outfit={FAM_GRAN} expression="laugh" pose={{armFrontUpper: 140 + toast * 10 + cheer, armFrontLower: -40, bob: breathe(frame)}} blink={blinkAt(frame, 2)} />
        <Character x={450} y={460} scale={0.42} outfit={FAM_DAD} expression="happy" pose={{armFrontUpper: 150 + toast * 12 - cheer, armFrontLower: -30, bob: breathe(frame, 5)}} blink={blinkAt(frame, 9)} />
        <Character x={560} y={460} scale={0.4} outfit={FAM_MUM} expression="happy" pose={{armFrontUpper: 70, armFrontLower: 10, bob: breathe(frame, 7)}} blink={blinkAt(frame, 13)} />
        <Character x={618} y={480} scale={0.27} facing={-1} outfit={FAM_KID} expression="happy" pose={{armFrontUpper: 60, armFrontLower: 10, bob: breathe(frame, 1)}} blink={blinkAt(frame, 19)} />
        <Character x={512} y={485} scale={0.25} outfit={FAM_KID2} expression="laugh" pose={{bob: breathe(frame, 4)}} blink={blinkAt(frame, 23)} />
        {/* raised glasses */}
        <WineGlass x={398} y={330 - toast * 6 + cheer * 0.6} s={0.5} />
        <WineGlass x={482} y={318 - toast * 8 - cheer * 0.6} s={0.5} />
        {/* the mother holds a big glass to the small child's lips */}
        <WineGlass x={596} y={392} s={0.46} rot={-28} />
        {/* table */}
        <rect x={300} y={440} width={400} height={90} fill="#FBF6EC" stroke={INK} strokeWidth={4} />
        <ellipse cx={500} cy={448} rx={46} ry={18} fill="#5A2C18" stroke={INK} strokeWidth={3} />
        <path d="M 478 434 Q 500 410 522 434" fill="#3A1E10" stroke={INK} strokeWidth={3} />
        <path d="M 494 416 L 506 416 M 500 410 L 500 422" stroke={VC.holly} strokeWidth={4} />
      </g>
      <path d="M 310 520 L 310 200 Q 500 60 690 200 L 690 520 Z" fill="none" stroke={INK} strokeWidth={6} />
      {/* rustic trellis frame with vines */}
      <g stroke={VC.trellis} strokeWidth={9} fill="none" strokeLinecap="round">
        <path d="M 296 530 L 296 196 Q 500 40 704 196 L 704 530" />
        <path d="M 290 120 L 160 170 M 710 120 L 840 170 M 280 600 L 160 640 M 720 600 L 840 640" />
      </g>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
        const t = i / 8;
        const lx = 296 + 0 * t;
        return (
          <g key={i}>
            <ellipse cx={lx - 8} cy={520 - t * 320} rx={12} ry={7} fill={VC.holly} stroke={INK} strokeWidth={2} transform={`rotate(-30 ${lx - 8} ${520 - t * 320})`} />
            <ellipse cx={712} cy={520 - t * 320} rx={12} ry={7} fill={VC.holly} stroke={INK} strokeWidth={2} transform={`rotate(30 712 ${520 - t * 320})`} />
          </g>
        );
      })}
      {/* greeting banner beneath the family */}
      <g>
        <defs>
          <clipPath id="xc-banner">
            <rect x={500 - 330 * bannerT} y={530} width={660 * bannerT} height={110} />
          </clipPath>
        </defs>
        <g clipPath="url(#xc-banner)">
          <path d="M 170 548 L 830 548 L 810 590 L 830 632 L 170 632 L 190 590 Z" fill="#FBF3DC" stroke={INK} strokeWidth={4} />
          <text x={500} y={584} textAnchor="middle" fontFamily={fonts.label} fontSize={25} fontWeight={700} fill={palette.crimson}>
            A Merry Christmas and a Happy New Year
          </text>
          <text x={500} y={616} textAnchor="middle" fontFamily={fonts.label} fontSize={25} fontWeight={700} fill={palette.crimson}>
            to You
          </text>
        </g>
      </g>
      <text x={960} y={672} textAnchor="end" fontFamily={fonts.label} fontSize={16} fill={INK} opacity={0.7}>
        XMASSE 1843
      </text>
    </g>
  );
};
