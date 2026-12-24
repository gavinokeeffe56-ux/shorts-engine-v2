import React from "react";
import {random} from "remotion";
import {noise2D} from "@remotion/noise";
import {geoMercator} from "d3-geo";
import type {Outfit} from "./Character";
import {INK} from "../style/theme";
import {ParchmentMap} from "./ParchmentMap";

// Ming China kit (first used by the ming-giraffe episode): palace hall, roofs,
// ruyi clouds, a giraffe, a qilin, a junk, scrolls, a museum case and a zoo.

export const MC = {
  red: "#A3241C",
  redDeep: "#6E1712",
  redLight: "#C8402E",
  gold: "#E8B53A",
  goldLight: "#F6D77A",
  jade: "#2F7A6A",
  jadeLight: "#4FA08A",
  blue: "#2F5A8A",
  tile: "#D9A62E",
  tileShade: "#A87A1E",
  floor: "#B89A72",
  floorDark: "#8E7454",
  silk: "#EADBB8",
  silkDark: "#CDB78C",
  sea: "#1F7A82",
  seaDeep: "#14555E",
  sky: "#9CCBE0",
  skyWarm: "#F6D9A8",
  coat: "#F3DDB0",
  patch: "#B8642A",
  patchDark: "#8E4A1E",
};

export const SKIN_M = "#F1CFA2";
export const SKIN_M2 = "#E6BC8A";
export const SKIN_B = "#B57C52";

export const EMPEROR_M: Outfit = {coat: "#E2B42E", coatTrim: "#A3241C", hat: "yishan", hair: "#17110D", skin: SKIN_M, robe: true, beard: "mustache", badge: "#E2B42E", feet: "#1B1B1F"};
export const OFFICIAL_RED: Outfit = {coat: "#B8322A", coatTrim: "#6E1712", hat: "wusha", skin: SKIN_M, robe: true, badge: "#2F5A8A", feet: "#1B1B1F"};
export const OFFICIAL_BLUE: Outfit = {coat: "#2F5A8A", coatTrim: "#1E3A5E", hat: "wusha", skin: SKIN_M2, robe: true, badge: "#B8322A", feet: "#1B1B1F", beard: "pointed"};
export const OFFICIAL_GREEN: Outfit = {coat: "#2F7A6A", coatTrim: "#1E5046", hat: "wusha", skin: SKIN_M, robe: true, badge: "#E8B53A", feet: "#1B1B1F"};
export const SCRIBE: Outfit = {coat: "#5E4A7A", coatTrim: "#3E3058", hat: "wusha", skin: SKIN_M2, robe: true, feet: "#1B1B1F"};
export const PAINTER: Outfit = {coat: "#3E6A8A", coatTrim: "#E8D6AE", hat: "wusha", skin: SKIN_M, robe: true, beard: "full", feet: "#1B1B1F"};
export const ATTENDANT: Outfit = {coat: "#D9C094", coatTrim: "#7A4A2C", hat: "kufi", hatColor: "#7A4A2C", skin: SKIN_B, feet: "#5A3A22"};
export const ENVOY: Outfit = {coat: "#F3EEE2", coatTrim: "#2F7A6A", hat: "turban", hatColor: "#F3EEE2", skin: SKIN_B, beard: "full", feet: "#7A4A2C"};
export const ENVOY2: Outfit = {coat: "#2F7A6A", coatTrim: "#E8B53A", hat: "turban", hatColor: "#E8B53A", skin: SKIN_B, beard: "pointed", feet: "#7A4A2C"};
export const SAILOR_M: Outfit = {coat: "#6A5A44", coatTrim: "#3A2E22", hat: "chullo", hatColor: "#3A2E22", skin: SKIN_M2, feet: "#3A2E22"};
export const VISITOR: Outfit = {coat: "#E26A4A", coatTrim: "#2E4A7A", hair: "#2A1E16", skin: SKIN_M, feet: "#2E4A7A"};
export const VISITOR2: Outfit = {coat: "#4A8A5A", coatTrim: "#E8D6AE", hair: "#5A3A22", skin: "#F6D9BE", feet: "#3A2E22"};

// ---------- ruyi cloud: lobed cloud with spiral curls ----------
export const RuyiCloud: React.FC<{x: number; y: number; s?: number; frame?: number; color?: string; edge?: string; seed?: string}> = ({
  x,
  y,
  s = 1,
  frame = 0,
  color = "#FFF6E2",
  edge = MC.gold,
  seed = "rc",
}) => {
  const dx = noise2D(seed, frame / 90, 0) * 14;
  const lobes = [
    [-120, 10, 56],
    [-60, -24, 70],
    [10, -36, 78],
    [84, -14, 62],
    [140, 14, 46],
  ];
  return (
    <g transform={`translate(${x + dx} ${y}) scale(${s})`}>
      <path d="M -170 40 Q 0 66 186 40 Q 196 24 170 18 L -160 20 Q -186 26 -170 40 Z" fill={color} stroke={INK} strokeWidth={6} />
      {lobes.map(([lx, ly, r], i) => (
        <circle key={i} cx={lx} cy={ly} r={r} fill={color} stroke={INK} strokeWidth={6} />
      ))}
      <path d="M -170 40 Q 0 66 186 40 L 180 22 L -166 22 Z" fill={color} />
      {lobes.slice(1, 4).map(([lx, ly, r], i) => (
        <path
          key={`c${i}`}
          d={`M ${lx - r * 0.45} ${ly + r * 0.1} q ${r * 0.1} ${-r * 0.5} ${r * 0.5} ${-r * 0.35} q ${r * 0.3} ${r * 0.2} ${r * 0.05} ${r * 0.45} q ${-r * 0.2} ${r * 0.1} ${-r * 0.25} ${-r * 0.1}`}
          stroke={edge}
          strokeWidth={6}
          fill="none"
          strokeLinecap="round"
        />
      ))}
    </g>
  );
};

// ---------- spotted (reticulated) or scaled coat, clipped to a shape ----------
const CoatPattern: React.FC<{id: string; d: string; x0: number; y0: number; w: number; h: number; scales?: number; cell?: number}> = ({
  id,
  d,
  x0,
  y0,
  w,
  h,
  scales = 0,
  cell = 46,
}) => {
  const cols = Math.ceil(w / cell) + 1;
  const rows = Math.ceil(h / cell) + 1;
  const patches: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx = x0 + c * cell + (r % 2) * (cell / 2);
      const cy = y0 + r * cell;
      const k = `${id}-${r}-${c}`;
      const pts = new Array(6).fill(0).map((_, i) => {
        const a = (i / 6) * Math.PI * 2 + 0.3;
        const rr = cell * (0.38 + random(`${k}-${i}`) * 0.1);
        return `${cx + Math.cos(a) * rr},${cy + Math.sin(a) * rr * 0.9}`;
      });
      patches.push(<polygon key={k} points={pts.join(" ")} fill={MC.patch} />);
    }
  }
  const scaleRows: React.ReactNode[] = [];
  const sc = 30;
  for (let r = 0; r < Math.ceil(h / (sc * 0.6)) + 1; r++) {
    for (let c = 0; c < Math.ceil(w / sc) + 1; c++) {
      const cx = x0 + c * sc + (r % 2) * (sc / 2);
      const cy = y0 + r * sc * 0.6;
      scaleRows.push(<path key={`s${r}-${c}`} d={`M ${cx - sc / 2} ${cy} A ${sc / 2} ${sc / 2} 0 0 0 ${cx + sc / 2} ${cy}`} fill="#7FA86A" stroke={MC.gold} strokeWidth={3} />);
    }
  }
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <path d={d} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <g opacity={1 - scales}>{patches}</g>
        {scales > 0 && <g opacity={scales}>{scaleRows}</g>}
      </g>
    </g>
  );
};

// Two-toed (cloven) hoof at the end of a leg.
const Hoof: React.FC<{x: number; y: number; s?: number; color?: string}> = ({x, y, s = 1, color = "#3A2A1E"}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -18 -14 L -16 4 Q -10 8 -2 4 L -1 -14 Z" fill={color} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 1 -14 L 2 4 Q 10 8 18 4 L 16 -14 Z" fill={color} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

const legPath = (ox: number, oy: number, a1: number, a2: number, l1: number, l2: number) => {
  const r1 = (a1 * Math.PI) / 180;
  const kx = ox + Math.sin(r1) * l1;
  const ky = oy + Math.cos(r1) * l1;
  const r2 = ((a1 + a2) * Math.PI) / 180;
  const ex = kx + Math.sin(r2) * l2;
  const ey = ky + Math.cos(r2) * l2;
  return {d: `M ${ox} ${oy} L ${kx} ${ky} L ${ex} ${ey}`, ex, ey};
};

// ---------- the giraffe: side view facing right, feet on y=0 ----------
export const Giraffe: React.FC<{
  x: number;
  y: number;
  s?: number;
  frame: number;
  facing?: 1 | -1;
  walk?: number; // 0 = standing, 1 = full walk cycle
  neck?: number; // degrees, positive = neck forward/down
  headTilt?: number;
  blink?: number;
  scales?: number; // 0..1 spots turn into qilin scales
  id: string;
  tint?: string; // optional overlay colour (silhouette / silk painting)
  tintAmt?: number;
}> = ({x, y, s = 1, frame, facing = 1, walk = 0, neck = 0, headTilt = 0, blink = 0, scales = 0, id, tint, tintAmt = 0}) => {
  const ph = frame / 9;
  const sw = (k: number) => Math.sin(ph + k) * 22 * walk;
  const lift = (k: number) => Math.max(0, Math.sin(ph + k)) * 26 * walk;
  const bob = -Math.abs(Math.cos(ph)) * 6 * walk + Math.sin(frame / 20) * 1.5;
  const tailSw = Math.sin(frame / 11) * 12;
  const body = "M -160 -330 Q -165 -392 -110 -398 L 60 -436 Q 132 -446 140 -380 L 134 -300 Q 120 -262 66 -266 L -112 -272 Q -158 -282 -160 -330 Z";
  const neckD = "M 54 -420 L 168 -760 Q 196 -786 222 -760 L 150 -360 Q 120 -330 80 -350 Z";
  const legC = (ox: number, oy: number, a: number, b: number, far: boolean, k: string) => {
    const L = legPath(ox, oy, a, b, 150, 150);
    const col = far ? "#D9BC8A" : MC.coat;
    return (
      <g key={k}>
        <path d={L.d} stroke={INK} strokeWidth={34} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={L.d} stroke={col} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <Hoof x={L.ex + 2} y={L.ey + 8} color={far ? "#2A1E16" : "#3A2A1E"} />
      </g>
    );
  };
  const eyeOpen = 1 - blink;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s * facing} ${s})`}>
      <ellipse cx={-10} cy={6} rx={190} ry={20} fill="#000" opacity={0.22} />
      {/* far legs */}
      {legC(-92, -300, sw(Math.PI) - 4, lift(Math.PI) * 0.6, true, "fb")}
      {legC(80, -300, sw(0) + 4, -lift(0) * 0.4, true, "ff")}
      {/* tail */}
      <path d={`M -152 -356 Q ${-186 + tailSw * 0.4} -290 ${-178 + tailSw} -200`} stroke={INK} strokeWidth={12} fill="none" strokeLinecap="round" />
      <path d={`M ${-178 + tailSw} -210 q -14 30 0 52 q 14 -22 0 -52 Z`} fill="#2A1E16" stroke={INK} strokeWidth={4} />
      {/* near legs */}
      {legC(-118, -296, sw(0) - 2, lift(0) * 0.6, false, "nb")}
      {legC(104, -296, sw(Math.PI) + 2, -lift(Math.PI) * 0.4, false, "nf")}
      {/* body */}
      <path d={body} fill={MC.coat} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <CoatPattern id={`${id}-b`} d={body} x0={-170} y0={-450} w={320} h={200} scales={scales} />
      <path d={body} fill="none" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      {/* neck + head, pivot at the shoulder */}
      <g transform={`rotate(${neck} 100 -390)`}>
        <path d={neckD} fill={MC.coat} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        <CoatPattern id={`${id}-n`} d={neckD} x0={40} y0={-790} w={200} h={460} scales={scales} cell={40} />
        <path d={neckD} fill="none" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        {/* mane */}
        <path d="M 60 -430 L 170 -752" stroke={INK} strokeWidth={22} strokeLinecap="round" />
        <path d="M 60 -430 L 170 -752" stroke={MC.patchDark} strokeWidth={12} strokeLinecap="round" strokeDasharray="10 6" />
        <g transform={`rotate(${headTilt} 200 -770)`}>
          {/* ossicones: skin-covered horns with dark tufts */}
          <path d="M 186 -800 L 180 -862" stroke={INK} strokeWidth={20} strokeLinecap="round" />
          <path d="M 186 -800 L 180 -862" stroke={MC.coat} strokeWidth={11} strokeLinecap="round" />
          <circle cx={180} cy={-866} r={11} fill="#2A1E16" stroke={INK} strokeWidth={4} />
          <path d="M 212 -796 L 214 -858" stroke={INK} strokeWidth={20} strokeLinecap="round" />
          <path d="M 212 -796 L 214 -858" stroke={MC.coat} strokeWidth={11} strokeLinecap="round" />
          <circle cx={214} cy={-862} r={11} fill="#2A1E16" stroke={INK} strokeWidth={4} />
          {/* ear */}
          <path d="M 168 -792 Q 120 -812 128 -788 Q 150 -778 172 -780 Z" fill={MC.coat} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          {/* head */}
          <path d="M 164 -790 Q 200 -822 250 -790 L 318 -742 Q 336 -720 312 -708 Q 276 -700 234 -716 Q 180 -730 164 -760 Z" fill={MC.coat} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <path d="M 300 -738 Q 320 -730 316 -716" stroke={INK} strokeWidth={4} fill="none" />
          <ellipse cx={306} cy={-730} rx={5} ry={3.5} fill={INK} />
          <path d="M 286 -712 Q 300 -706 312 -710" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
          {/* eye with lashes */}
          <ellipse cx={214} cy={-772} rx={11} ry={12 * eyeOpen + 1} fill={INK} />
          <circle cx={217} cy={-776} r={3} fill="#FFFFFF" opacity={eyeOpen > 0.5 ? 0.9 : 0} />
          <path d="M 202 -786 l -6 -8 M 212 -790 l -2 -10 M 222 -788 l 3 -9" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
        </g>
      </g>
      {tint && tintAmt > 0 && (
        <g opacity={tintAmt} style={{mixBlendMode: "multiply"}}>
          <path d={body} fill={tint} />
          <g transform={`rotate(${neck} 100 -390)`}>
            <path d={neckD} fill={tint} />
          </g>
        </g>
      )}
    </g>
  );
};

// ---------- close-up giraffe head (for the 'look closely' shot) ----------
export const GiraffeHeadBig: React.FC<{x: number; y: number; s?: number; frame: number; blink?: number; id: string}> = ({x, y, s = 1, frame, blink = 0, id}) => {
  const chew = Math.sin(frame / 7) * 3;
  const neck = "M -120 120 Q -60 -40 20 -60 L 140 -40 Q 120 200 60 520 L -200 520 Z";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={neck} fill={MC.coat} stroke={INK} strokeWidth={9} />
      <CoatPattern id={`${id}-hn`} d={neck} x0={-220} y0={-80} w={380} h={620} cell={80} />
      <path d={neck} fill="none" stroke={INK} strokeWidth={9} />
      {/* ossicones */}
      {[
        [-40, -150, -60, -300],
        [60, -150, 76, -300],
      ].map(([x1, y1, x2, y2], i) => (
        <g key={i}>
          <path d={`M ${x1} ${y1} L ${x2} ${y2}`} stroke={INK} strokeWidth={50} strokeLinecap="round" />
          <path d={`M ${x1} ${y1} L ${x2} ${y2}`} stroke={MC.coat} strokeWidth={34} strokeLinecap="round" />
          <path d={`M ${x1 + 4} ${y1 - 20} L ${x2 + 2} ${y2 + 20}`} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.35} />
          <ellipse cx={x2} cy={y2 - 6} rx={28} ry={24} fill="#2A1E16" stroke={INK} strokeWidth={6} />
        </g>
      ))}
      {/* ears */}
      <path d="M -90 -110 Q -230 -150 -210 -96 Q -160 -70 -96 -80 Z" fill={MC.coat} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M 110 -110 Q 250 -150 230 -96 Q 180 -70 116 -80 Z" fill={MC.coat} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      {/* face, front view, long muzzle */}
      <path d="M -110 -120 Q 10 -210 130 -120 Q 140 0 96 150 Q 80 230 10 236 Q -60 230 -76 150 Q -120 0 -110 -120 Z" fill={MC.coat} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <path d="M -20 -150 Q 10 -170 40 -150 Q 30 -110 10 -100 Q -10 -110 -20 -150 Z" fill={MC.patch} opacity={0.9} />
      <path d={`M -52 196 Q 10 ${236 + chew} 72 196`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
      <ellipse cx={-20} cy={170} rx={12} ry={8} fill={INK} />
      <ellipse cx={40} cy={170} rx={12} ry={8} fill={INK} />
      {/* eyes with long lashes */}
      {[-60, 80].map((ex, i) => (
        <g key={ex}>
          <ellipse cx={ex} cy={-40} rx={24} ry={26 * (1 - blink) + 2} fill={INK} />
          <circle cx={ex + 7} cy={-50} r={7} fill="#FFFFFF" opacity={blink < 0.5 ? 0.9 : 0} />
          {[-1, 0, 1].map((k) => (
            <path key={k} d={`M ${ex + k * 14} -66 l ${k * 6 + (i ? 4 : -4)} -16`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
          ))}
        </g>
      ))}
    </g>
  );
};

// ---------- the qilin: scaled deer body, ox tail, cloven hooves, single soft horn, flame wisps ----------
export const Qilin: React.FC<{x: number; y: number; s?: number; frame: number; facing?: 1 | -1; gallop?: number; id: string; glow?: number}> = ({
  x,
  y,
  s = 1,
  frame,
  facing = 1,
  gallop = 0,
  id,
  glow = 0,
}) => {
  const ph = frame / 6;
  const sw = (k: number) => Math.sin(ph + k) * 30 * gallop;
  const bob = Math.sin(ph * 2) * 8 * gallop;
  const body = "M -150 -250 Q -160 -320 -90 -330 L 70 -344 Q 140 -350 150 -290 L 140 -220 Q 120 -190 70 -194 L -100 -196 Q -150 -206 -150 -250 Z";
  const neckD = "M 60 -330 Q 100 -420 150 -470 L 200 -440 Q 170 -360 150 -280 Z";
  const leg = (ox: number, a: number, b: number, far: boolean, k: string) => {
    const L = legPath(ox, -220, a, b, 110, 100);
    return (
      <g key={k}>
        <path d={L.d} stroke={INK} strokeWidth={28} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={L.d} stroke={far ? "#4E8A64" : "#6FA87A"} strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <Hoof x={L.ex + 2} y={L.ey + 8} s={0.9} color="#C9932A" />
        {/* flame wisp at the elbow */}
        <path d={`M ${ox} -200 q -30 -10 -40 -40 q 20 10 30 0 q -10 20 10 40 Z`} fill="#F08A3A" stroke={INK} strokeWidth={4} opacity={far ? 0.7 : 1} />
      </g>
    );
  };
  const flick = Math.sin(frame / 5) * 6;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s * facing} ${s})`}>
      {glow > 0 && <ellipse cx={0} cy={-260} rx={300} ry={240} fill={MC.goldLight} opacity={0.25 * glow} />}
      {leg(-80, sw(Math.PI) - 10, 20, true, "fb")}
      {leg(90, sw(0) + 10, -10, true, "ff")}
      {/* ox tail with a curling flame tuft */}
      <path d="M -148 -270 Q -230 -300 -220 -380" stroke={INK} strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d={`M -222 -370 q -40 -40 -10 -80 q 10 30 40 20 q -20 ${30 + flick} -30 60 Z`} fill="#E25A2A" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {leg(-110, sw(0) - 6, 26, false, "nb")}
      {leg(110, sw(Math.PI) + 6, -14, false, "nf")}
      <path d={body} fill="#6FA87A" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <CoatPattern id={`${id}-q`} d={body} x0={-160} y0={-360} w={320} h={180} scales={1} />
      <path d={body} fill="none" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M -120 -200 Q 0 -186 120 -200" stroke={MC.goldLight} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.8} />
      <path d={neckD} fill="#6FA87A" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      {/* flame mane */}
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M ${70 + i * 22} ${-336 - i * 36} q -50 ${-6 + flick * 0.5} -60 -46 q 26 12 44 4 Z`}
          fill={i % 2 ? "#F08A3A" : "#E25A2A"}
          stroke={INK}
          strokeWidth={5}
          strokeLinejoin="round"
        />
      ))}
      {/* head: dragon-deer, single soft horn */}
      <path d="M 150 -476 Q 200 -510 246 -480 L 290 -446 Q 300 -420 270 -414 L 200 -410 Q 160 -420 150 -476 Z" fill="#6FA87A" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M 192 -500 Q 196 -560 226 -590" stroke={INK} strokeWidth={18} fill="none" strokeLinecap="round" />
      <path d="M 192 -500 Q 196 -560 226 -590" stroke={MC.goldLight} strokeWidth={9} fill="none" strokeLinecap="round" />
      <circle cx={228} cy={-592} r={10} fill={MC.goldLight} stroke={INK} strokeWidth={4} />
      <path d="M 270 -430 q 30 10 40 40 M 262 -424 q 20 24 18 56" stroke={MC.goldLight} strokeWidth={6} fill="none" strokeLinecap="round" />
      <ellipse cx={218} cy={-466} rx={9} ry={10} fill={INK} />
      <circle cx={221} cy={-469} r={3} fill="#FFFFFF" />
      <path d="M 230 -490 q 14 -6 24 4" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>
  );
};

// ---------- palace hall interior ----------
export const PalaceHall: React.FC<{w: number; h: number; frame: number; id: string; doors?: number; throne?: boolean; floorY?: number; light?: string}> = ({
  w,
  h,
  frame,
  id,
  doors = 0,
  throne = false,
  floorY = 1180,
  light = "#FFE7A8",
}) => {
  const vpx = w / 2;
  const wallTop = 260;
  const backY = floorY - 200;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5A120E" />
          <stop offset="1" stopColor={MC.red} />
        </linearGradient>
        <linearGradient id={`${id}-fl`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={MC.floorDark} />
          <stop offset="1" stopColor={MC.floor} />
        </linearGradient>
        <linearGradient id={`${id}-door`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF4D2" />
          <stop offset="1" stopColor={light} />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={w} height={h} fill={`url(#${id}-wall)`} />
      {/* painted ceiling beams */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={-20} y={60 + i * 74} width={w + 40} height={58} fill={i % 2 ? MC.blue : MC.jade} stroke={INK} strokeWidth={5} />
          {new Array(9).fill(0).map((_, j) => (
            <g key={j}>
              <ellipse cx={j * 130 + (i % 2) * 65} cy={89 + i * 74} rx={34} ry={18} fill={MC.gold} stroke={INK} strokeWidth={3} />
              <circle cx={j * 130 + (i % 2) * 65} cy={89 + i * 74} r={8} fill={MC.red} />
            </g>
          ))}
        </g>
      ))}
      {/* back wall with lattice doors */}
      <rect x={120} y={wallTop + 40} width={w - 240} height={backY - wallTop - 40} fill={MC.redDeep} stroke={INK} strokeWidth={6} />
      {[0, 1, 2, 3].map((i) => {
        const dw = (w - 300) / 4;
        const dx = 150 + i * dw;
        const centre = i === 1 || i === 2;
        const open = centre ? doors : 0;
        const shift = (i === 1 ? -1 : 1) * open * dw * 0.9;
        return (
          <g key={i}>
            {centre && <rect x={dx} y={wallTop + 70} width={dw - 8} height={backY - wallTop - 70} fill={`url(#${id}-door)`} />}
            <g transform={`translate(${shift} 0)`}>
              <rect x={dx} y={wallTop + 70} width={dw - 8} height={backY - wallTop - 70} fill="#7A2A18" stroke={INK} strokeWidth={5} />
              {new Array(6).fill(0).map((_, r) => (
                <path key={r} d={`M ${dx + 10} ${wallTop + 100 + r * 50} L ${dx + dw - 18} ${wallTop + 100 + r * 50}`} stroke={MC.gold} strokeWidth={4} opacity={0.75} />
              ))}
              {new Array(4).fill(0).map((_, c) => (
                <path key={c} d={`M ${dx + 18 + c * ((dw - 36) / 3)} ${wallTop + 90} L ${dx + 18 + c * ((dw - 36) / 3)} ${wallTop + 380}`} stroke={MC.gold} strokeWidth={4} opacity={0.75} />
              ))}
              <rect x={dx + 10} y={wallTop + 400} width={dw - 28} height={backY - wallTop - 420} fill="#5E1E12" stroke={INK} strokeWidth={4} />
            </g>
          </g>
        );
      })}
      {/* floor in perspective */}
      <rect x={0} y={backY} width={w} height={h - backY} fill={`url(#${id}-fl)`} />
      {new Array(15).fill(0).map((_, i) => {
        const bx = -900 + i * ((w + 1800) / 14);
        return <path key={i} d={`M ${vpx + (bx - vpx) * 0.18} ${backY} L ${bx} ${h}`} stroke={INK} strokeWidth={3} opacity={0.22} />;
      })}
      {new Array(8).fill(0).map((_, i) => {
        const t = Math.pow((i + 1) / 8, 1.8);
        const yy = backY + (h - backY) * t;
        return <path key={`r${i}`} d={`M 0 ${yy} L ${w} ${yy}`} stroke={INK} strokeWidth={3} opacity={0.2} />;
      })}
      <path d={`M 0 ${backY} L ${w} ${backY}`} stroke={INK} strokeWidth={6} />
      {/* red carpet runner */}
      <path d={`M ${vpx - 70} ${backY} L ${vpx + 70} ${backY} L ${vpx + 330} ${h} L ${vpx - 330} ${h} Z`} fill={MC.redLight} stroke={INK} strokeWidth={5} opacity={0.92} />
      <path d={`M ${vpx - 52} ${backY} L ${vpx - 250} ${h} M ${vpx + 52} ${backY} L ${vpx + 250} ${h}`} stroke={MC.gold} strokeWidth={6} opacity={0.8} />
      {throne && (
        <g>
          {/* dais and throne before a gold screen */}
          <rect x={vpx - 300} y={backY - 360} width={600} height={300} rx={14} fill={MC.gold} stroke={INK} strokeWidth={6} />
          {new Array(5).fill(0).map((_, i) => (
            <rect key={i} x={vpx - 270 + i * 110} y={backY - 330} width={90} height={240} rx={8} fill="#F2CC5A" stroke={INK} strokeWidth={3} />
          ))}
          <path d={`M ${vpx - 140} ${backY - 210} Q ${vpx} ${backY - 300} ${vpx + 140} ${backY - 210} L ${vpx + 130} ${backY - 40} L ${vpx - 130} ${backY - 40} Z`} fill="#C8402E" stroke={INK} strokeWidth={6} />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={vpx - 260 + i * 40} y={backY - 40 + i * 30} width={520 - i * 80} height={30} fill={i % 2 ? "#D9C9A8" : "#EFE6D2"} stroke={INK} strokeWidth={4} />
          ))}
        </g>
      )}
    </g>
  );
};

// Red lacquer pillar with gold bands (foreground parallax).
export const Pillar: React.FC<{x: number; y0: number; y1: number; r?: number}> = ({x, y0, y1, r = 56}) => (
  <g>
    <rect x={x - r} y={y0} width={r * 2} height={y1 - y0} fill={MC.red} stroke={INK} strokeWidth={7} />
    <rect x={x - r * 0.55} y={y0} width={r * 0.28} height={y1 - y0} fill="#FFFFFF" opacity={0.12} />
    <rect x={x - r - 6} y={y0 + 40} width={r * 2 + 12} height={36} fill={MC.gold} stroke={INK} strokeWidth={5} />
    <rect x={x - r - 10} y={y1 - 40} width={r * 2 + 20} height={40} fill="#E9E2D0" stroke={INK} strokeWidth={5} />
  </g>
);

// Hanging lantern.
export const Lantern: React.FC<{x: number; y: number; frame: number; s?: number; seed?: string}> = ({x, y, frame, s = 1, seed = "ln"}) => {
  const sway = noise2D(seed, frame / 50, 0) * 4;
  return (
    <g transform={`translate(${x} ${y}) rotate(${sway}) scale(${s})`}>
      <path d="M 0 -300 L 0 -60" stroke={INK} strokeWidth={5} />
      <rect x={-34} y={-66} width={68} height={14} fill={MC.gold} stroke={INK} strokeWidth={4} />
      <ellipse cx={0} cy={0} rx={54} ry={62} fill="#E0442E" stroke={INK} strokeWidth={6} />
      <ellipse cx={0} cy={0} rx={24} ry={58} fill="none" stroke={INK} strokeWidth={3} opacity={0.5} />
      <ellipse cx={0} cy={-6} rx={30} ry={34} fill="#FFD27A" opacity={0.35} />
      <rect x={-34} y={52} width={68} height={14} fill={MC.gold} stroke={INK} strokeWidth={4} />
      <path d="M -10 68 L -14 120 M 0 68 L 0 126 M 10 68 L 14 120" stroke={MC.red} strokeWidth={5} />
    </g>
  );
};

// Incense smoke curls rising from a censer.
export const Incense: React.FC<{x: number; y: number; frame: number; seed?: string}> = ({x, y, frame, seed = "in"}) => (
  <g>
    <path d={`M ${x - 46} ${y} L ${x + 46} ${y} L ${x + 34} ${y + 60} L ${x - 34} ${y + 60} Z`} fill="#8A6A2E" stroke={INK} strokeWidth={5} />
    <ellipse cx={x} cy={y} rx={50} ry={12} fill="#A8843E" stroke={INK} strokeWidth={5} />
    {[0, 1, 2].map((i) => {
      const t = ((frame + i * 40) % 120) / 120;
      const yy = y - 20 - t * 300;
      const xx = x + noise2D(`${seed}${i}`, t * 3, frame / 80) * 40;
      return <path key={i} d={`M ${xx} ${yy} q 20 -30 0 -60 q -20 -30 0 -60`} stroke="#F2E8D6" strokeWidth={10 - t * 6} fill="none" strokeLinecap="round" opacity={0.5 * (1 - t)} />;
    })}
  </g>
);

// ---------- palace roofs (exterior) ----------
export const PalaceRoof: React.FC<{x: number; y: number; w: number; s?: number; wall?: string; tile?: string}> = ({x, y, w, s = 1, wall = MC.red, tile = MC.tile}) => {
  const hw = w / 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-hw + 40} y={0} width={w - 80} height={240} fill={wall} stroke={INK} strokeWidth={6} />
      {new Array(Math.max(2, Math.floor(w / 140))).fill(0).map((_, i, arr) => (
        <rect key={i} x={-hw + 70 + i * ((w - 140) / (arr.length - 1)) - 14} y={20} width={28} height={220} fill="#8A1C16" stroke={INK} strokeWidth={3} />
      ))}
      <rect x={-hw + 40} y={0} width={w - 80} height={40} fill={MC.jade} stroke={INK} strokeWidth={5} />
      <path d={`M ${-hw - 40} -10 Q ${-hw + 30} 4 ${-hw + 60} -40 L ${hw - 60} -40 Q ${hw - 30} 4 ${hw + 40} -10 L ${hw - 30} -150 L ${-hw + 30} -150 Z`} fill={tile} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {new Array(Math.floor(w / 36)).fill(0).map((_, i) => {
        const xx = -hw + 50 + i * 36;
        return <path key={i} d={`M ${xx} -146 L ${xx + (xx / hw) * 14} -44`} stroke={MC.tileShade} strokeWidth={5} />;
      })}
      <path d={`M ${-hw + 30} -150 L ${hw - 30} -150`} stroke={INK} strokeWidth={14} strokeLinecap="round" />
      <path d={`M ${-hw + 30} -150 L ${hw - 30} -150`} stroke={MC.tileShade} strokeWidth={6} strokeLinecap="round" />
      <path d={`M ${-hw + 30} -150 q -24 -30 -8 -50 q 10 20 26 22 Z`} fill={MC.tile} stroke={INK} strokeWidth={4} />
      <path d={`M ${hw - 30} -150 q 24 -30 8 -50 q -10 20 -26 22 Z`} fill={MC.tile} stroke={INK} strokeWidth={4} />
    </g>
  );
};

// ---------- the junk: high stern, eye on the bow, red battened sails ----------
export const Junk: React.FC<{x: number; y: number; s?: number; frame: number; masts?: number; sails?: number; seed?: string; children?: React.ReactNode}> = ({
  x,
  y,
  s = 1,
  frame,
  masts = 5,
  sails = 1,
  seed = "jk",
  children,
}) => {
  const roll = noise2D(seed, frame / 40, 0) * 2.2;
  const heave = noise2D(`${seed}h`, frame / 30, 0) * 8;
  const mx = [-330, -170, 0, 160, 300].slice(0, masts);
  const mh = [360, 520, 620, 500, 340];
  return (
    <g transform={`translate(${x} ${y + heave}) rotate(${roll}) scale(${s})`}>
      {/* masts and sails */}
      {mx.map((m, i) => {
        const H = mh[i] ?? 400;
        const sw = H * 0.55;
        const billow = Math.sin(frame / 18 + i) * 6;
        const furled = 1 - sails;
        const top = -H + (H - 120) * furled * 0.8;
        return (
          <g key={i}>
            <path d={`M ${m} -40 L ${m} ${-H - 30}`} stroke={INK} strokeWidth={14} />
            <path d={`M ${m} -40 L ${m} ${-H - 30}`} stroke="#6A4426" strokeWidth={7} />
            {sails > 0.05 && (
              <g>
                <path
                  d={`M ${m - sw * 0.42} ${top} L ${m + sw * 0.5} ${top - 30} Q ${m + sw * 0.62 + billow} ${(top - 90) / 2} ${m + sw * 0.56} -110 L ${m - sw * 0.46} -100 Q ${m - sw * 0.5 + billow} ${(top - 100) / 2} ${m - sw * 0.42} ${top} Z`}
                  fill="#B83A2E"
                  stroke={INK}
                  strokeWidth={6}
                  strokeLinejoin="round"
                />
                {new Array(Math.max(2, Math.floor((-110 - top) / 60))).fill(0).map((_, b, arr) => {
                  const yy = top + 20 + (b + 1) * ((-120 - top) / (arr.length + 1));
                  return <path key={b} d={`M ${m - sw * 0.46} ${yy + 8} L ${m + sw * 0.58} ${yy - 4}`} stroke={INK} strokeWidth={5} />;
                })}
              </g>
            )}
            {sails <= 0.05 && <rect x={m - 70} y={-150} width={140} height={40} rx={14} fill="#8A2A22" stroke={INK} strokeWidth={5} />}
            <path d={`M ${m} ${-H - 30} l 50 12 l -50 14 Z`} fill={MC.gold} stroke={INK} strokeWidth={3} />
          </g>
        );
      })}
      {children}
      {/* hull */}
      <path d="M -470 -150 Q -430 -60 -380 40 L 400 40 Q 470 -40 520 -120 L 440 -110 L 430 -60 L -360 -60 L -380 -170 Z" fill="#6A4426" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M -400 -6 L 470 -6" stroke={INK} strokeWidth={5} opacity={0.6} />
      <path d="M -380 20 L 430 20" stroke={MC.gold} strokeWidth={6} opacity={0.8} />
      <rect x={-470} y={-240} width={160} height={110} fill="#8A5A34" stroke={INK} strokeWidth={6} />
      <path d="M -480 -240 L -300 -240" stroke={MC.red} strokeWidth={14} strokeLinecap="round" />
      {new Array(4).fill(0).map((_, i) => (
        <rect key={i} x={-452 + i * 36} y={-210} width={22} height={30} fill="#FFD27A" stroke={INK} strokeWidth={3} />
      ))}
      {/* bow eye */}
      <circle cx={450} cy={-70} r={22} fill="#FFFDF7" stroke={INK} strokeWidth={5} />
      <circle cx={456} cy={-70} r={10} fill={INK} />
    </g>
  );
};

// Teal sea band with rolling crests.
export const TealSea: React.FC<{w: number; y: number; h: number; frame: number; id: string; dark?: boolean}> = ({w, y, h, frame, id, dark}) => {
  const rows = 6;
  return (
    <g>
      <rect x={0} y={y} width={w} height={h} fill={dark ? "#2A3E5A" : MC.sea} />
      {new Array(rows).fill(0).map((_, r) => {
        const yy = y + 30 + r * (h / rows);
        const amp = 8 + r * 3;
        const ph = frame * (0.05 + r * 0.012) + r;
        let d = `M 0 ${yy}`;
        for (let xx = 0; xx <= w + 40; xx += 40) d += ` L ${xx} ${yy + Math.sin(xx / (60 + r * 20) + ph) * amp}`;
        return <path key={`${id}${r}`} d={d} stroke={dark ? "#5A7AA0" : "#7FD0CC"} strokeWidth={4 + r} fill="none" opacity={0.35 + r * 0.06} strokeLinecap="round" />;
      })}
    </g>
  );
};

// ---------- hanging silk scroll (a painting) ----------
export const HangingScroll: React.FC<{x: number; y: number; w: number; h: number; unroll?: number; children?: React.ReactNode; id: string}> = ({
  x,
  y,
  w,
  h,
  unroll = 1,
  children,
  id,
}) => {
  const hh = h * unroll;
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <clipPath id={`${id}-c`}>
          <rect x={-w / 2} y={0} width={w} height={hh} />
        </clipPath>
      </defs>
      <rect x={-w / 2 - 30} y={-20} width={w + 60} height={hh + 40} fill="#3E6A5A" stroke={INK} strokeWidth={6} />
      <rect x={-w / 2} y={0} width={w} height={hh} fill={MC.silk} stroke={INK} strokeWidth={4} />
      <g clipPath={`url(#${id}-c)`}>{children}</g>
      <rect x={-w / 2 - 50} y={-40} width={w + 100} height={30} rx={14} fill="#7A4A2C" stroke={INK} strokeWidth={5} />
      <rect x={-w / 2 - 50} y={hh + 12} width={w + 100} height={30} rx={14} fill="#7A4A2C" stroke={INK} strokeWidth={5} />
    </g>
  );
};

// Columns of brush strokes standing in for written characters.
export const BrushColumns: React.FC<{x: number; y: number; cols: number; rows: number; reveal: number; seed: string; color?: string; gap?: number; size?: number}> = ({
  x,
  y,
  cols,
  rows,
  reveal,
  seed,
  color = "#1B1B1F",
  gap = 70,
  size = 46,
}) => {
  const total = cols * rows;
  const shown = Math.floor(total * reveal);
  const out: React.ReactNode[] = [];
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const idx = c * rows + r;
      if (idx >= shown) continue;
      const cx = x - c * gap;
      const cy = y + r * (size + 16);
      const k = `${seed}${idx}`;
      const strokes = 3 + Math.floor(random(k) * 3);
      out.push(
        <g key={k}>
          {new Array(strokes).fill(0).map((_, j) => {
            const kind = random(`${k}-${j}`);
            const ox = (random(`${k}x${j}`) - 0.5) * size * 0.6;
            const oy = (random(`${k}y${j}`) - 0.5) * size * 0.6;
            const d =
              kind < 0.35
                ? `M ${cx - size / 2 + 4} ${cy + oy} L ${cx + size / 2 - 4} ${cy + oy - 2}`
                : kind < 0.65
                  ? `M ${cx + ox} ${cy - size / 2 + 4} L ${cx + ox + 2} ${cy + size / 2 - 4}`
                  : kind < 0.85
                    ? `M ${cx + ox - 6} ${cy - 10} Q ${cx + ox} ${cy + 4} ${cx + ox - 16} ${cy + size / 2 - 6}`
                    : `M ${cx + ox} ${cy + oy} l 6 6`;
            return <path key={j} d={d} stroke={color} strokeWidth={size * 0.13} strokeLinecap="round" fill="none" />;
          })}
        </g>,
      );
    }
  }
  return <g>{out}</g>;
};

// ---------- museum display case ----------
export const MuseumCase: React.FC<{x: number; y: number; w: number; h: number; label?: string; children?: React.ReactNode}> = ({x, y, w, h, label, children}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2 - 20} y={h} width={w + 40} height={60} fill="#3A3A40" stroke={INK} strokeWidth={6} />
    <rect x={-w / 2} y={0} width={w} height={h} fill="#20262E" stroke={INK} strokeWidth={6} />
    {children}
    <rect x={-w / 2} y={0} width={w} height={h} fill="#BFE4F2" opacity={0.14} />
    <path d={`M ${-w / 2 + 30} ${h - 40} L ${-w / 2 + 120} 30`} stroke="#FFFFFF" strokeWidth={10} opacity={0.25} strokeLinecap="round" />
    <path d={`M ${-w / 2 + 70} ${h - 20} L ${-w / 2 + 150} 60`} stroke="#FFFFFF" strokeWidth={5} opacity={0.2} strokeLinecap="round" />
    <rect x={-w / 2} y={0} width={w} height={h} fill="none" stroke="#9AA3A8" strokeWidth={8} />
    {label && (
      <g>
        <rect x={-170} y={h + 12} width={340} height={36} rx={4} fill="#E9E2D0" stroke={INK} strokeWidth={3} />
        <text x={0} y={h + 38} textAnchor="middle" fontFamily="Cinzel" fontWeight={900} fontSize={22} fill={INK}>
          {label}
        </text>
      </g>
    )}
  </g>
);

// ---------- modern zoo bits ----------
export const ZooFence: React.FC<{y: number; w: number}> = ({y, w}) => (
  <g>
    <rect x={0} y={y} width={w} height={26} fill="#8A6A44" stroke={INK} strokeWidth={5} />
    <rect x={0} y={y + 80} width={w} height={26} fill="#8A6A44" stroke={INK} strokeWidth={5} />
    {new Array(Math.ceil(w / 160) + 1).fill(0).map((_, i) => (
      <rect key={i} x={i * 160 - 18} y={y - 30} width={36} height={200} rx={6} fill="#9A7A50" stroke={INK} strokeWidth={5} />
    ))}
  </g>
);

export const SignBoard: React.FC<{x: number; y: number; title: string; sub?: string; s?: number}> = ({x, y, title, sub, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-12} y={0} width={24} height={240} fill="#6A5A44" stroke={INK} strokeWidth={5} />
    <rect x={-170} y={-140} width={340} height={160} rx={16} fill="#2F6A4A" stroke={INK} strokeWidth={7} />
    <rect x={-156} y={-126} width={312} height={132} rx={10} fill="none" stroke="#E8D6AE" strokeWidth={4} />
    <text x={0} y={-50} textAnchor="middle" fontFamily="Cinzel" fontWeight={900} fontSize={72} fill="#FFFDF7" letterSpacing={6}>
      {title}
    </text>
    {sub && (
      <text x={0} y={-6} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={30} fill="#E8D6AE" letterSpacing={3}>
        {sub}
      </text>
    )}
  </g>
);

export const Acacia: React.FC<{x: number; y: number; s?: number; frame: number}> = ({x, y, s = 1, frame}) => {
  const sw = Math.sin(frame / 40) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -10 0 L -6 -200 L -60 -300 M -6 -200 L 50 -310" stroke={INK} strokeWidth={26} fill="none" strokeLinecap="round" />
      <path d="M -10 0 L -6 -200 L -60 -300 M -6 -200 L 50 -310" stroke="#6A4A2C" strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d={`M -220 ${-300 + sw} Q -200 -380 0 -390 Q 220 -380 230 ${-300 - sw} Q 120 -270 0 -280 Q -120 -270 -220 ${-300 + sw} Z`} fill="#5E8A3A" stroke={INK} strokeWidth={7} />
      <path d="M -160 -320 Q 0 -360 160 -324" stroke="#7FAA4E" strokeWidth={10} fill="none" strokeLinecap="round" />
    </g>
  );
};

// Sunny sky with soft clouds (modern ending).
export const SunnySky: React.FC<{w: number; h: number; frame: number; id: string}> = ({w, h, frame, id}) => (
  <g>
    <defs>
      <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#6FB4E0" />
        <stop offset="1" stopColor="#CDE8F2" />
      </linearGradient>
    </defs>
    <rect x={0} y={0} width={w} height={h} fill={`url(#${id}-sky)`} />
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${((frame * (0.4 + i * 0.2) + i * 400) % (w + 400)) - 200} ${200 + i * 140})`}>
        <ellipse cx={0} cy={0} rx={130} ry={40} fill="#FFFFFF" opacity={0.85} />
        <ellipse cx={-50} cy={-26} rx={60} ry={40} fill="#FFFFFF" opacity={0.85} />
        <ellipse cx={40} cy={-30} rx={70} ry={46} fill="#FFFFFF" opacity={0.85} />
      </g>
    ))}
  </g>
);

// ---------- Indian Ocean parchment map with tribute-giraffe routes ----------
type LL = [number, number];
export const PLACES_M: Record<string, LL> = {
  malindi: [40.12, -3.22],
  aden: [45.03, 12.8],
  mecca: [39.83, 21.42],
  bengal: [90.4, 23.7],
  china: [110, 31],
};
export const OCEAN_BOUNDS: [LL, LL] = [
  [30, -10],
  [122, 45],
];
export const useOceanProj = (w: number, h: number) =>
  React.useMemo(() => {
    const [[west, s], [e, n]] = OCEAN_BOUNDS;
    const proj = geoMercator().fitExtent(
      [
        [0, 0],
        [w, h],
      ],
      {type: "MultiPoint", coordinates: [[west, s], [e, s], [e, n], [west, n]]},
    );
    return (p: LL) => proj(p) as [number, number];
  }, [w, h]);

export const MapGiraffeIcon: React.FC<{x: number; y: number; t: number; frame: number; id: string}> = ({x, y, t, frame, id}) => {
  const k = Math.max(0, Math.min(1, t));
  if (k <= 0) return null;
  const pop = k < 1 ? 0.5 + 0.6 * Math.sin(k * Math.PI * 0.7) : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${pop})`} opacity={k}>
      <circle cx={0} cy={-40} r={62} fill={MC.silk} stroke={INK} strokeWidth={5} />
      <Giraffe x={-4} y={8} s={0.1} frame={frame} id={id} />
    </g>
  );
};

// The episode's map: parchment Indian Ocean, shifted up so the south stays clear of captions.
export const OceanMap: React.FC<{f: number; children?: React.ReactNode; arrows?: {from: [number, number]; to: [number, number]; progress: number; bend?: number}[]; pins?: {at: [number, number]; label?: string; appearAt?: number}[]; pinProgress?: number}> = ({
  f,
  arrows = [],
  pins = [],
  pinProgress = 1,
  children,
}) => (
  <div style={{position: "absolute", inset: 0, background: "#E3CFA0"}}>
    <div style={{position: "absolute", left: 0, top: -260, width: 1080, height: 1920}}>
      <ParchmentMap
        width={1080}
        height={1920}
        bounds={OCEAN_BOUNDS}
        frame={f}
        labels={[
          {text: "AFRICA", at: [42, 6], size: 44},
          {text: "ARABIA", at: [46, 24], size: 40},
          {text: "INDIA", at: [78, 19], size: 50},
          {text: "CHINA", at: [107, 35], size: 56},
          {text: "Indian Ocean", at: [74, 2], size: 36, italic: true},
        ]}
        arrows={arrows}
        pins={pins}
        pinProgress={pinProgress}
      />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: "absolute", inset: 0}}>
        {children}
      </svg>
    </div>
  </div>
);

