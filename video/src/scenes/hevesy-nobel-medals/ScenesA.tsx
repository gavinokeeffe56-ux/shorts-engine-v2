import React from "react";
import {AbsoluteFill, interpolate, interpolateColors, random, useCurrentFrame} from "remotion";
import {geoMercator} from "d3-geo";
import {Character, blinkAt, breathe} from "../../components/Character";
import {Glow, Vignette} from "../../components/Finish";
import {ParchmentMap} from "../../components/ParchmentMap";
import {VerdictStamp} from "../../components/Dutch";
import {
  Bench,
  CP,
  Cobbles,
  FRANCK,
  Flask,
  Gable,
  GreySky,
  HEVESY,
  LAUE,
  LabRoom,
  MarchColumn,
  Medal,
  MedalCase,
  Parcel,
  RingStand,
  Shelf,
  Spire,
  WallClock,
  WindowView,
  handAt,
  CaptionShade,
} from "../../components/Copenhagen";
import {INK, fonts, palette} from "../../style/theme";
import {Cam, H, Svg, W, clamp, easeOut, lerp, type SceneProps} from "../armada/kit";

// ---------- 1. Pre-dawn: two gold Nobel medals in an open case... then they vanish in an orange haze ----------
export const TwoMedalsVanish: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const v0 = Math.round(dur * 0.5);
  const gone = interpolate(f, [v0, v0 + 18], [0, 1], {...clamp, easing: easeOut});
  const puff = interpolate(f, [v0, v0 + 30], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: "#1A2230"}}>
      <Cam dur={dur} from={1.04} to={1.16} dy={-10} origin="50% 42%">
        <Svg>
          <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#2A3446" />
          {/* window with the first grey light */}
          <rect x={650} y={120} width={300} height={440} fill="#5E6E86" stroke={INK} strokeWidth={10} />
          <path d="M 800 120 L 800 560 M 650 340 L 950 340" stroke={INK} strokeWidth={8} />
          {/* bench top in perspective */}
          <path d="M -100 980 L 1180 980 L 1180 1920 L -100 1920 Z" fill="#2E2A26" />
          <path d="M -100 980 L 1180 980" stroke={INK} strokeWidth={8} />
          <MedalCase x={540} y={800} w={820} h={440} />
          {[
            [330, 800],
            [750, 800],
          ].map(([mx, my], i) => (
            <g key={i}>
              <Medal x={mx} y={my} r={150} rot={-8 + i * 12} glint={(Math.sin(f / 9 + i) + 1) / 2} opacity={1 - gone} />
              {puff > 0 &&
                puff < 1 &&
                new Array(7).fill(0).map((_, k) => {
                  const a = (k / 7) * Math.PI * 2 + i;
                  const d = 40 + puff * 180;
                  return <circle key={k} cx={mx + Math.cos(a) * d} cy={my + Math.sin(a) * d * 0.7 - puff * 60} r={40 + puff * 50} fill={CP.orange} opacity={0.55 * (1 - puff)} />;
                })}
            </g>
          ))}
          {/* little brass plate on the case */}
          <rect x={470} y={1050} width={140} height={44} rx={6} fill="#C9A04A" stroke={INK} strokeWidth={4} />
        </Svg>
        <Glow x={540} y={800} r={520} color="#FFD27A" intensity={0.55 * (1 - gone) + 0.15} />
        <Glow x={540} y={760} r={420} color="#FF8A1C" intensity={puff > 0 && puff < 1 ? 0.5 * (1 - puff) : 0} />
      </Cam>
      <Vignette strength={0.65} />
    </AbsoluteFill>
  );
};

// ---------- 2. Push in on a lab shelf: one round flask glows clear orange among the bottles ----------
export const FlaskReveal: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const glow = 0.55 + Math.sin(f / 8) * 0.08;
  return (
    <AbsoluteFill style={{background: CP.wall}}>
      <Cam dur={dur} from={1.0} to={1.3} origin="50% 48%">
        <Svg>
          <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#C9C2AE" />
          <Shelf x={-60} y={560} w={1200} seed="fr1" />
          <Shelf x={-60} y={1000} w={1200} seed="fr2" skip={[400, 700]} />
          <Shelf x={-60} y={1440} w={1200} seed="fr3" />
          <Flask x={540} y={1000} s={1.05} level={0.66} seed="fr" />
          <CaptionShade id="FlaskReveal" />
        </Svg>
        <Glow x={540} y={880} r={380} color="#FF7A10" intensity={glow + 0.25} />
        <Glow x={200} y={200} r={600} color="#FFE7B0" intensity={0.3} />
      </Cam>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};

// ---------- 3. Two German physicists in a wood-panelled study, each holding up a gold medal ----------
export const TwoPhysicists: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const raise = interpolate(f, [4, 20], [60, 150], {...clamp, easing: easeOut});
  const people: {x: number; outfit: typeof LAUE; name: string; off: number; facing: 1 | -1}[] = [
    {x: 330, outfit: LAUE, name: "VON LAUE", off: 0, facing: 1},
    {x: 750, outfit: FRANCK, name: "FRANCK", off: 20, facing: -1},
  ];
  return (
    <AbsoluteFill style={{background: CP.woodDark}}>
      <Cam dur={dur} from={1.02} to={1.1} dy={-10}>
        <Svg>
          <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#5A3E2A" />
          {new Array(7).fill(0).map((_, i) => (
            <g key={i}>
              <rect x={-60 + i * 180} y={120} width={150} height={360} fill="#6A4A32" stroke={INK} strokeWidth={5} />
              <rect x={-60 + i * 180} y={520} width={150} height={420} fill="#6A4A32" stroke={INK} strokeWidth={5} />
            </g>
          ))}
          {/* bookcase strip behind */}
          <rect x={-100} y={940} width={W + 200} height={30} fill={CP.woodDark} stroke={INK} strokeWidth={6} />
          <rect x={-100} y={970} width={W + 200} height={1000} fill="#3E2A1C" />
          {people.map((p, i) => {
            const bob = breathe(f, p.off);
            const hand = handAt(p.x, 1200, 1.3, raise, 20, p.facing, bob);
            return (
              <g key={i}>
                <rect x={p.x - 120} y={500} width={240} height={70} rx={8} fill="#C9A04A" stroke={INK} strokeWidth={5} />
                <text x={p.x} y={550} textAnchor="middle" fontFamily={fonts.label} fontSize={38} fontWeight={900} fill={palette.inkBrown}>
                  {p.name}
                </text>
                <Character
                  x={p.x}
                  y={1200}
                  scale={1.3}
                  facing={p.facing}
                  outfit={p.outfit}
                  expression="happy"
                  blink={blinkAt(f, p.off)}
                  pose={{armFrontUpper: raise, armFrontLower: 20, bob, headTilt: p.facing * 4}}
                />
                <Medal x={hand.x} y={hand.y - 50} r={62} glint={(Math.sin(f / 7 + i * 2) + 1) / 2} />
              </g>
            );
          })}
        </Svg>
        <Glow x={330} y={700} r={420} color="#FFD98A" intensity={0.35} />
        <Glow x={750} y={700} r={420} color="#FFD98A" intensity={0.35} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 4. Parchment map: a parcel travels from Germany to Bohr's institute in Copenhagen ----------
const MAP1: [[number, number], [number, number]] = [
  [5.5, 49.8],
  [16.5, 57.6],
];
export const MapToCopenhagen: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const p = lerp(f, 6, dur * 0.8, 0, 1);
  const from: [number, number] = [10.2, 51.2];
  const to: [number, number] = [12.57, 55.68];
  const route: [number, number][] = [from, [11.3, 53.2], [11.9, 54.6], to];
  const proj = geoMercator().fitExtent(
    [
      [0, 0],
      [1000, 1150],
    ],
    {type: "MultiPoint", coordinates: [MAP1[0], [MAP1[1][0], MAP1[0][1]], MAP1[1], [MAP1[0][0], MAP1[1][1]]]},
  );
  // parcel follows the same polyline the map draws
  const pts = route.map((q) => proj(q) as [number, number]);
  const segs = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
  const total = segs.reduce((a, b) => a + b, 0);
  let remain = total * p;
  let head = pts[0];
  for (let i = 0; i < segs.length && remain > 0; i++) {
    const k = Math.min(1, remain / segs[i]);
    head = [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k];
    remain -= segs[i];
  }
  const inst = interpolate(f, [dur * 0.78, dur * 0.9], [0, 1], {...clamp, easing: easeOut});
  const cph = proj(to) as [number, number];
  return (
    <AbsoluteFill style={{background: palette.parchment}}>
      <Cam dur={dur} from={1.02} to={1.14} dx={-20} dy={50} origin="60% 35%">
        <div style={{position: "absolute", left: 40, top: 200, width: 1000, height: 1150}}>
          <ParchmentMap
            width={1000}
            height={1150}
            bounds={MAP1}
            frame={f}
            route={route}
            progress={p}
            labels={[
              {text: "GERMANY", at: [10.2, 51.9], size: 50},
              {text: "DENMARK", at: [9.2, 56.3], size: 42},
              {text: "Baltic Sea", at: [14.6, 54.9], size: 30, italic: true},
            ]}
            pins={[{at: to, label: "Copenhagen", appearAt: 0}]}
          />
        </div>
        <Svg>
          <g transform="translate(40 200)">
            <Parcel x={head[0]} y={head[1] - 40} s={0.38} rot={Math.sin(f / 6) * 5} />
            {inst > 0 && (
              <g transform={`translate(${cph[0] + 60} ${cph[1] + 230}) scale(${inst})`}>
                <rect x={-110} y={-90} width={220} height={110} fill="#F2E8CC" stroke={INK} strokeWidth={6} />
                <path d="M -126 -90 L 0 -160 L 126 -90 Z" fill={CP.brick} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
                {[-70, -25, 20, 65].map((wx) => (
                  <rect key={wx} x={wx} y={-66} width={28} height={50} fill="#3A4656" stroke={INK} strokeWidth={3} />
                ))}
                <text x={0} y={60} textAnchor="middle" fontFamily={fonts.label} fontSize={26} fontWeight={900} fill={palette.inkBrown}>
                  BOHR INSTITUTE
                </text>
              </g>
            )}
          </g>
        </Svg>
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};

// ---------- 5. A generic 1930s notice on an office wall (a gold bar drawn on it); FORBIDDEN stamps onto it ----------
export const BorderForbidden: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const st = beats.stamp ?? Math.round(dur * 0.55);
  const t = interpolate(f, [st - 2, st + 6], [0, 1], {...clamp, easing: easeOut});
  const swing = Math.sin(f / 18) * 6;
  const shake = f > st && f < st + 8 ? (random(`bf${f}`) - 0.5) * 14 : 0;
  return (
    <AbsoluteFill style={{background: "#4A5448"}}>
      <Cam dur={dur} from={1.02} to={1.12} dy={-20}>
        <Svg>
          <g transform={`translate(${shake} 0)`}>
            <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#5A6656" />
            <rect x={-100} y={1150} width={W + 200} height={900} fill="#3A4236" />
            <rect x={-100} y={1130} width={W + 200} height={24} fill={CP.wood} stroke={INK} strokeWidth={5} />
            {/* hanging lamp */}
            <g transform={`rotate(${swing} 540 -20)`}>
              <path d="M 540 -20 L 540 200" stroke={INK} strokeWidth={6} />
              <path d="M 440 280 L 640 280 L 590 200 L 490 200 Z" fill="#2E4A3A" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
              <ellipse cx={540} cy={284} rx={50} ry={14} fill="#FFF2C0" />
            </g>
            {/* the notice */}
            <g transform="translate(540 760) rotate(-2)">
              <rect x={-290} y={-360} width={580} height={720} fill="#EFE6CC" stroke={INK} strokeWidth={8} />
              <circle cx={0} cy={-340} r={12} fill={palette.crimson} stroke={INK} strokeWidth={4} />
              <rect x={-200} y={-290} width={400} height={30} fill="#3A3026" />
              <rect x={-150} y={-240} width={300} height={16} fill="#6A5A46" />
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <rect key={i} x={-230} y={-170 + i * 34} width={460 - (i % 3) * 60} height={12} fill="#9A8A72" />
              ))}
              {/* gold bar with an arrow pointing out of a border line */}
              <g transform="translate(-40 190)">
                <path d="M -120 40 L -80 -30 L 120 -30 L 160 40 Z" fill={CP.gold} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
                <path d="M -80 -30 L -60 -60 L 140 -60 L 120 -30" fill="#FFE27A" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
                <path d="M 190 -100 L 190 90" stroke={INK} strokeWidth={6} strokeDasharray="14 10" />
                <path d="M 150 0 L 240 0 M 220 -18 L 244 0 L 220 18" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
              </g>
            </g>
            <VerdictStamp x={540} y={760} t={t} text="FORBIDDEN" s={0.9} />
          </g>
        </Svg>
        <Glow x={540} y={420} r={600} color="#FFF0B8" intensity={0.45} />
      </Cam>
      <Vignette strength={0.6} />
    </AbsoluteFill>
  );
};

// ---------- 6. Close-up: a medal turns in lamplight to show its back, with the owner's name on a plate ----------
export const EngravedMedal: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const turn = interpolate(f, [4, dur * 0.35], [0, Math.PI], {...clamp, easing: easeOut});
  const sq = Math.cos(turn);
  const lensX = lerp(f, dur * 0.35, dur, 260, 640);
  return (
    <AbsoluteFill style={{background: "#120E0A"}}>
      <Cam dur={dur} from={1.0} to={1.1} origin="50% 40%">
        <Svg>
          <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#1E1812" />
          <Medal x={540} y={760} r={340} squash={Math.max(0.04, Math.abs(sq))} back={sq < 0} name="M. VON LAUE" glint={(Math.sin(f / 6) + 1) / 2} />
          {sq < 0 && (
            <g transform={`translate(${lensX} 760)`} opacity={interpolate(f, [dur * 0.35, dur * 0.45], [0, 1], clamp)}>
              <circle r={140} fill="#FFFFFF" fillOpacity={0.12} stroke={INK} strokeWidth={16} />
              <circle r={140} fill="none" stroke="#C9A04A" strokeWidth={8} />
              <path d="M 100 100 L 220 220" stroke={INK} strokeWidth={40} strokeLinecap="round" />
              <path d="M 100 100 L 220 220" stroke="#5A3A22" strokeWidth={26} strokeLinecap="round" />
            </g>
          )}
        </Svg>
        <Glow x={420} y={600} r={520} color="#FFD98A" intensity={0.55} />
      </Cam>
      <Vignette strength={0.7} />
    </AbsoluteFill>
  );
};

// ---------- 7. A cobbled Copenhagen street, cold grey morning: troops march past; a curtain twitches ----------
export const TroopsStreet: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const curtain = interpolate(f, [dur * 0.45, dur * 0.6], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: CP.skyTop}}>
      <Cam dur={dur} from={1.05} to={1.13} dx={-30} origin="50% 50%">
        <Svg>
          <GreySky w={W} h={H} id="ts" />
          <Spire x={760} y={880} s={0.9} />
          {[
            [-80, CP.brick, 460],
            [190, CP.plaster, 540],
            [470, CP.brickLight, 420],
            [930, CP.plaster, 500],
          ].map(([x, c, h], i) => (
            <Gable key={i} x={x as number} y={1130} w={270} h={h as number} color={c as string} seed={`ts${i}`} curtain={i === 1 ? curtain : 0} />
          ))}
          <Cobbles y={1120} w={W} h={H} seed="tsc" />
          <MarchColumn y={1230} frame={f} w={W} s={0.7} count={9} speed={4} seed="tsm" />
          {/* cold mist */}
          <rect x={-100} y={900} width={W + 200} height={260} fill="#C8D0D8" opacity={0.22} />
        </Svg>
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 8. The institute garden: a spade and a fresh hole for a tin box... a big red X ----------
export const BuryNo: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const xb = beats.x ?? Math.round(dur * 0.55);
  const x1 = interpolate(f, [xb - 4, xb + 4], [0, 1], clamp);
  const x2 = interpolate(f, [xb + 2, xb + 10], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: CP.skyTop}}>
      <Cam dur={dur} from={1.04} to={1.14} dy={-30} shake={x2 > 0 && x2 < 1 ? 5 : 0}>
        <Svg>
          <GreySky w={W} h={H} id="bn" />
          <rect x={-100} y={560} width={W + 200} height={300} fill="#8E4A36" stroke={INK} strokeWidth={6} />
          {new Array(12).fill(0).map((_, i) => (
            <path key={i} d={`M ${-100 + i * 110} 560 L ${-100 + i * 110} 860`} stroke="#6E3A2A" strokeWidth={4} />
          ))}
          {new Array(9).fill(0).map((_, i) => (
            <circle key={i} cx={-40 + i * 150} cy={860} r={110} fill={i % 2 ? "#3E5A3A" : "#4A6A44"} stroke={INK} strokeWidth={6} />
          ))}
          <rect x={-100} y={880} width={W + 200} height={1100} fill="#4E3A2A" />
          <ellipse cx={540} cy={1010} rx={230} ry={70} fill="#2A1E14" stroke={INK} strokeWidth={7} />
          <path d="M 250 1040 Q 300 900 420 960 L 360 1060 Z" fill="#6A4E36" stroke={INK} strokeWidth={6} />
          {/* tin box */}
          <g transform="translate(760 1000) rotate(-6)">
            <rect x={-80} y={-60} width={160} height={90} rx={8} fill="#8A9AA6" stroke={INK} strokeWidth={6} />
            <rect x={-86} y={-74} width={172} height={24} rx={6} fill="#A8B6C0" stroke={INK} strokeWidth={6} />
          </g>
          {/* spade */}
          <g transform={`translate(330 960) rotate(${-14 + Math.sin(f / 10) * 2})`}>
            <path d="M 0 0 L 0 -380" stroke={INK} strokeWidth={22} strokeLinecap="round" />
            <path d="M 0 0 L 0 -380" stroke="#8A6A44" strokeWidth={12} strokeLinecap="round" />
            <path d="M -46 -400 L 46 -400" stroke={INK} strokeWidth={18} strokeLinecap="round" />
            <path d="M -50 0 L 50 0 L 40 110 Q 0 140 -40 110 Z" fill="#9AA2A8" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          </g>
          {/* the X */}
          <path d={`M 300 620 L ${300 + 480 * x1} ${620 + 520 * x1}`} stroke={palette.crimson} strokeWidth={46} strokeLinecap="round" />
          <path d={`M 780 620 L ${780 - 480 * x2} ${620 + 520 * x2}`} stroke={palette.crimson} strokeWidth={46} strokeLinecap="round" />
        </Svg>
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 9. The institute lab: the chemist in a white coat raises a finger, an idea ----------
export const HevesyLab: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const up = interpolate(f, [dur * 0.35, dur * 0.5], [10, 165], {...clamp, easing: easeOut});
  const spark = interpolate(f, [dur * 0.5, dur * 0.62], [0, 1], clamp);
  const bob = breathe(f);
  const tip = handAt(400, 1260, 1.35, up, -10, 1, bob);
  return (
    <AbsoluteFill style={{background: CP.wall}}>
      <Cam dur={dur} from={1.06} to={1.14} dx={20} origin="45% 45%">
        <Svg>
          <LabRoom w={W} h={H} floorY={1260} frame={f} windowX={640}>
            <WindowView x={640} frame={f} seed="hl" />
          </LabRoom>
          <Shelf x={40} y={420} w={520} seed="hls" />
          <Bench x={560} y={1020} w={560} h={300} />
          <Flask x={700} y={990} s={0.55} liquid="#DDEBF2" level={0.3} seed="hl1" />
          <Flask x={880} y={990} s={0.7} liquid={CP.aqua} level={0.5} seed="hl2" />
          <RingStand x={1000} y={990} s={0.5} />
          <Character x={400} y={1260} scale={1.35} outfit={HEVESY} expression={up > 120 ? "smug" : "thinking"} blink={blinkAt(f, 9)} look={0.4} pose={{armFrontUpper: up, armFrontLower: -10, bob, headTilt: 6}} />
          {spark > 0 && (
            <g transform={`translate(${tip.x + 10} ${tip.y - 40})`} opacity={1 - Math.max(0, spark - 0.7) * 2}>
              {new Array(6).fill(0).map((_, i) => (
                <path key={i} d={`M 0 0 L 0 ${-30 - spark * 40}`} stroke={palette.gold} strokeWidth={9} strokeLinecap="round" transform={`rotate(${i * 60 - 150})`} />
              ))}
            </g>
          )}
          <CaptionShade id="HevesyLab" />
        </Svg>
        <Glow x={800} y={450} r={520} color="#E8F0FF" intensity={0.4} />
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 10. Close-up: tongs lower a medal, edge-on, into a flask of pale yellow aqua regia; fizz ----------
export const MedalDrop: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const drop = beats.drop ?? Math.round(dur * 0.35);
  const y = interpolate(f, [0, drop], [180, 560], {...clamp, easing: easeOut});
  const fall = interpolate(f, [drop, drop + 14], [0, 1], clamp);
  const fizz = interpolate(f, [drop + 8, drop + 30], [0, 1.6], clamp);
  const S = 2.1;
  return (
    <AbsoluteFill style={{background: "#2A2A30"}}>
      <Cam dur={dur} from={1.0} to={1.1} origin="50% 45%">
        <Svg>
          <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#34343C" />
          <rect x={-100} y={1250} width={W + 200} height={800} fill={CP.benchTop} />
          <Flask x={540} y={1260} s={S} liquid={CP.aqua} level={0.55} bubbles={fizz} frame={f} seed="md">
            {fall > 0 && <Medal x={0} y={-110 + 20 + fall * 60} r={36} squash={0.35 + fall * 0.5} rot={fall * 40} />}
          </Flask>
          {/* medal in the tongs, above the neck */}
          {fall === 0 && (
            <g>
              <Medal x={540} y={y} r={46} squash={0.22} />
              <path d={`M 520 ${y - 30} L 470 ${y - 520} M 560 ${y - 30} L 610 ${y - 520}`} stroke={INK} strokeWidth={18} strokeLinecap="round" />
              <path d={`M 520 ${y - 30} L 470 ${y - 520} M 560 ${y - 30} L 610 ${y - 520}`} stroke="#9AA2A8" strokeWidth={9} strokeLinecap="round" />
            </g>
          )}
          {fall > 0 && fall < 1 && [0, 1, 2, 3, 4].map((i) => <circle key={i} cx={540 + (i - 2) * 26} cy={1260 - 110 * S - 60 - fall * 40 * (i % 2 ? 1 : 0.5)} r={8} fill="#FFF6C8" />)}
        </Svg>
        <Glow x={540} y={1030} r={420} color="#FFEFA0" intensity={0.35 + fizz * 0.1} />
      </Cam>
      <Vignette strength={0.6} />
    </AbsoluteFill>
  );
};

// ---------- 11. The flask on a stand: the medals shrink away while the liquid deepens to clear orange ----------
export const DissolveOrange: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const t = lerp(f, 0, dur, 0, 1);
  const col = interpolateColors(t, [0, 1], [CP.aqua, CP.orange]);
  const r = interpolate(t, [0, 0.9], [34, 0], clamp);
  return (
    <AbsoluteFill style={{background: "#2E2C30"}}>
      <Cam dur={dur} from={1.08} to={1.2} dy={-10} origin="50% 50%">
        <Svg>
          <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#3A3844" />
          <rect x={-100} y={1200} width={W + 200} height={800} fill={CP.benchTop} />
          <WallClock x={860} y={330} r={90} t={f / 6} />
          <RingStand x={560} y={1200} s={1.3} />
          <Flask x={540} y={1120} s={1.9} liquid={col} level={0.56} bubbles={0.6} frame={f} seed="do">
            {r > 0.5 && (
              <g>
                <Medal x={-40} y={-50} r={r} rot={20} opacity={0.9} />
                <Medal x={36} y={-40} r={r * 0.9} rot={-30} opacity={0.9} />
              </g>
            )}
          </Flask>
        </Svg>
        <Glow x={540} y={910} r={420} color="#FF7A10" intensity={0.15 + t * 0.55} />
      </Cam>
      <Vignette strength={0.6} />
    </AbsoluteFill>
  );
};
