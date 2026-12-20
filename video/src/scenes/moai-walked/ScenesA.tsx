import React from "react";
import {AbsoluteFill, interpolate, random, useCurrentFrame} from "remotion";
import {Character, blinkAt, breathe, walkPose} from "../../components/Character";
import {
  Ahu,
  CREW,
  Dust,
  Grass,
  Hill,
  ISL,
  ISLANDER,
  ISLANDER2,
  ISLANDER3,
  IslandMap,
  IslandSky,
  Moai,
  MoaiSide,
  Ocean,
  RN,
  Rope,
  SCHOLAR,
  SCHOLAR2,
  Sled,
  TUFF,
  Volcano,
} from "../../components/Island";
import {Galleon} from "../../components/Sea";
import {Glow, Vignette} from "../../components/Finish";
import {INK, palette} from "../../style/theme";
import {Cam, H, Svg, W, clamp, easeOut, lerp, type SceneProps} from "../armada/kit";

// Shared island backdrop: sky, sea horizon, far cones, a near hill.
export const Backdrop: React.FC<{f: number; id: string; horizon?: number; warm?: number; sea?: boolean; cones?: boolean; sunX?: number; sunY?: number}> = ({
  f,
  id,
  horizon = 820,
  warm = 0,
  sea = true,
  cones = true,
  sunX,
  sunY,
}) => (
  <g>
    <IslandSky width={W} height={H} id={id} frame={f} warm={warm} sunX={sunX} sunY={sunY} />
    {sea && <Ocean y={horizon} width={W} height={H} frame={f} />}
    {cones && (
      <g>
        <Volcano x={200} y={horizon + 40} w={520} h={190} color="#93AE7C" />
        <Volcano x={900} y={horizon + 60} w={440} h={150} color="#A2BA88" />
      </g>
    )}
  </g>
);

// ---------- 1. Hook: a row of moai on their platform, backs to the sea, watching inland ----------
export const IslandGiants: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: ISL.sky0}}>
      <Cam dur={dur} from={1.08} to={1.0} dy={-20} origin="50% 55%">
        <Svg>
          <Backdrop f={f} id="ig" horizon={880} cones={false} sunX={180} sunY={360} />
          <Hill y={1180} width={W} height={H} color={ISL.grass} amp={20} seed="ig1" />
          <Ahu x={540} y={1200} w={1000} h={100} />
          {[100, 315, 540, 765, 980].map((x, i) => (
            <Moai key={x} x={x} y={1110} s={i === 2 ? 0.9 : 0.78 + (i % 2) * 0.04} eyes={i === 2 ? 1 : 0} sockets={i !== 2} pukao={i === 1 || i === 3} />
          ))}
          <Hill y={1460} width={W} height={H} color={ISL.grassDark} amp={40} seed="ig2" />
          <Grass y={1440} width={W} frame={f} count={40} color="#5C7E36" seed="ig" h={60} />
          {/* two tiny islanders for scale */}
          <Character x={420} y={1500} scale={0.42} outfit={ISLANDER} look={0.5} blink={blinkAt(f, 4)} pose={{bob: breathe(f)}} />
          <Character x={680} y={1520} scale={0.42} facing={-1} outfit={ISLANDER3} blink={blinkAt(f, 11)} pose={{armFrontUpper: 120, armFrontLower: -10, bob: breathe(f, 4)}} />
        </Svg>
        <Glow x={180} y={360} r={300} color="#FFF3C0" intensity={0.35} />
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};

// ---------- 2. The legend: a moai rocks side to side and steps toward us ----------
export const LegendStep: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const hit = beats.walked ?? Math.round(dur * 0.55);
  const ph = f / 9;
  const rock = Math.sin(ph) * 6;
  const steps = Math.floor(f / (Math.PI * 9));
  const sc = 0.72 + Math.min(steps, 4) * 0.05 + interpolate(f, [hit - 2, hit + 6], [0, 0.06], clamp);
  const dustT = (f - hit) / 18;
  return (
    <AbsoluteFill style={{background: ISL.sky0}}>
      <Cam dur={dur} from={1.04} to={1.12} shake={f > hit && f < hit + 8 ? 6 : 0}>
        <Svg>
          <Backdrop f={f} id="ls" horizon={760} sunX={860} sunY={320} />
          <Hill y={980} width={W} height={H} color={ISL.hill} amp={30} seed="ls1" />
          {/* dirt road toward camera */}
          <path d="M 470 990 L 610 990 L 900 1920 L 180 1920 Z" fill={ISL.road} stroke={INK} strokeWidth={5} />
          <path d="M 540 1000 L 540 1920" stroke="#C99C6E" strokeWidth={10} strokeDasharray="40 50" opacity={0.6} />
          <Moai x={540} y={1180 + (sc - 0.72) * 600} s={sc} rot={rock} pivot={rock > 0 ? "right" : "left"} />
          <Dust x={540} y={1180 + (sc - 0.72) * 600} t={dustT} size={1.3} />
          <Grass y={1500} width={W} frame={f} count={30} seed="ls" h={60} />
          <Character x={130} y={1720} scale={0.9} outfit={ISLANDER2} expression={f > hit ? "happy" : "neutral"} look={0.7} blink={blinkAt(f, 3)} pose={{bob: breathe(f), armFrontUpper: f > hit ? 140 : 10, armFrontLower: -10}} />
          <Character x={960} y={1740} scale={0.85} facing={-1} outfit={ISLANDER} expression={f > hit ? "laugh" : "thinking"} look={0.7} blink={blinkAt(f, 14)} pose={{bob: breathe(f, 5)}} />
        </Svg>
      </Cam>
      <Vignette strength={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 3. Mana: night, torches, a golden force rising from the ground into the statue ----------
export const ManaNight: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const g = lerp(f, 0, dur, 0.2, 1);
  return (
    <AbsoluteFill style={{background: "#0E1830"}}>
      <Cam dur={dur} from={1.1} to={1.2} dy={40}>
        <Svg>
          <defs>
            <linearGradient id="mn-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0B1430" />
              <stop offset="1" stopColor="#2A3460" />
            </linearGradient>
          </defs>
          <rect width={W} height={H} fill="url(#mn-sky)" />
          {new Array(90).fill(0).map((_, i) => (
            <circle key={i} cx={random(`s${i}`) * W} cy={random(`t${i}`) * 900} r={1.5 + random(`r${i}`) * 3} fill="#FFF8E0" opacity={0.4 + 0.5 * Math.abs(Math.sin(f / 12 + i))} />
          ))}
          {/* Milky Way band */}
          <path d="M -100 700 Q 500 300 1200 120" stroke="#8C95C8" strokeWidth={120} opacity={0.12} fill="none" />
          <Hill y={1150} width={W} height={H} color="#1E2E2A" amp={30} seed="mn" crest={INK} />
          <Ahu x={540} y={1180} w={420} h={80} />
          <Moai x={540} y={1110} s={0.95} glow={g} />
          {/* mana: golden motes spiralling up into the statue */}
          {new Array(34).fill(0).map((_, i) => {
            const t = ((f * 0.012 + random(`m${i}`)) % 1 + 1) % 1;
            const ang = t * 8 + i;
            const r = (1 - t) * 280;
            const x = 540 + Math.cos(ang) * r;
            const y = 1300 - t * 760;
            return <circle key={i} cx={x} cy={y} r={6 + (1 - t) * 6} fill="#FFE27A" opacity={(0.3 + 0.7 * Math.sin(t * Math.PI)) * g} />;
          })}
          {[150, 330, 760, 940].map((x, i) => (
            <Character
              key={x}
              x={x}
              y={1430 + (i % 2) * 30}
              scale={0.72}
              facing={x > 540 ? -1 : 1}
              outfit={[ISLANDER, ISLANDER2, ISLANDER3, ISLANDER][i]}
              holding={i % 2 ? "torch" : "none"}
              frame={f}
              expression="happy"
              look={x > 540 ? 0.6 : 0.6}
              blink={blinkAt(f, i * 7)}
              pose={{armFrontUpper: i % 2 ? 100 : 150 + Math.sin(f / 8 + i) * 10, armFrontLower: -20, bob: breathe(f, i * 3)}}
            />
          ))}
        </Svg>
        <Glow x={540} y={760} r={420} color="#FFD873" intensity={0.25 + g * 0.4} />
        <Glow x={330} y={1170} r={160} color="#FF9A3A" intensity={0.45} />
        <Glow x={940} y={1200} r={160} color="#FF9A3A" intensity={0.45} />
      </Cam>
      <Vignette strength={0.6} />
    </AbsoluteFill>
  );
};

// ---------- 4. Scale: tilt up a giant moai with a red topknot; a person at its feet ----------
export const ScaleGiant: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const tilt = lerp(f, 0, dur, -380, 120);
  const bar = interpolate(f, [8, 40], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: ISL.sky0}}>
      <Cam dur={dur} from={1.0} to={1.05}>
        <AbsoluteFill style={{translate: `0px ${tilt}px`}}>
          <Svg>
            <rect x={0} y={-600} width={W} height={H + 1200} fill={ISL.sky1} />
            <Backdrop f={f} id="sg" horizon={1300} cones={false} sunX={900} sunY={300} />
            <Hill y={1500} width={W} height={H + 600} color={ISL.grass} amp={20} seed="sg" />
            <rect x={0} y={1700} width={W} height={800} fill={ISL.grass} />
            <Ahu x={560} y={1700} w={620} h={110} />
            <Moai x={560} y={1590} s={1.55} pukao eyes={1} />
            {/* height bar */}
            <g opacity={bar}>
              <path d={`M 140 1590 L 140 ${1590 - 1150 * bar}`} stroke={palette.crimson} strokeWidth={10} />
              {new Array(10).fill(0).map((_, i) => (
                <path key={i} d={`M 120 ${1590 - i * 115} L 160 ${1590 - i * 115}`} stroke={palette.crimson} strokeWidth={8} opacity={i * 115 < 1150 * bar ? 1 : 0} />
              ))}
            </g>
            <Character x={880} y={1720} scale={0.62} facing={-1} outfit={ISLANDER2} expression="shocked" look={-0.4} blink={blinkAt(f, 6)} pose={{armFrontUpper: 160, armFrontLower: -20, headTilt: -14, bob: breathe(f)}} />
            <Grass y={1760} width={W} frame={f} count={30} seed="sg" h={50} />
          </Svg>
        </AbsoluteFill>
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};

// ---------- 5. Outsiders: visitors from a ship puzzle it out; a thought bubble shows a sled ----------
export const OutsidersGuess: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const bub = interpolate(f, [10, 26], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: ISL.sky0}}>
      <Cam dur={dur} from={1.02} to={1.1} dx={-20}>
        <Svg>
          <Backdrop f={f} id="og" horizon={900} cones={false} sunX={880} sunY={260} />
          <g transform="translate(860 930) scale(0.42)">
            <Galleon x={0} y={0} frame={f} flag="none" />
          </g>
          <path d="M 0 1080 Q 540 1040 1080 1090 L 1080 1920 L 0 1920 Z" fill="#E8D7A8" stroke={INK} strokeWidth={5} />
          <Moai x={170} y={1250} s={0.55} />
          <Character x={430} y={1430} scale={0.95} outfit={SCHOLAR} expression="thinking" look={0.6} blink={blinkAt(f, 5)} pose={{armFrontUpper: 120, armFrontLower: 80, bob: breathe(f), headTilt: 6}} />
          <Character x={720} y={1450} scale={0.92} facing={-1} outfit={SCHOLAR2} expression="smug" look={-0.4} blink={blinkAt(f, 17)} pose={{armFrontUpper: 60, armFrontLower: 40, bob: breathe(f, 4)}} />
          {/* thought bubble with a sled on logs */}
          <g opacity={bub} transform={`translate(560 560) scale(${0.7 + 0.3 * bub})`}>
            <circle cx={-160} cy={330} r={18} fill={palette.white} stroke={INK} strokeWidth={5} />
            <circle cx={-120} cy={260} r={30} fill={palette.white} stroke={INK} strokeWidth={5} />
            <ellipse cx={0} cy={60} rx={330} ry={170} fill={palette.white} stroke={INK} strokeWidth={6} />
            <g transform="translate(0 80) scale(0.62)">
              <Sled x={0} y={60} w={420} roll={f * 3} />
              <g transform="translate(0 20) rotate(-90)">
                <Moai x={0} y={0} s={0.55} />
              </g>
            </g>
          </g>
        </Svg>
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};

// ---------- 6. The guess shown: a statue on its back on a sled, hauled over logs ----------
export const SledDrag: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const roll = f * 4;
  const sx = lerp(f, 0, dur, 900, 800, (t) => t);
  return (
    <AbsoluteFill style={{background: ISL.sky0}}>
      <Cam dur={dur} from={1.08} to={1.14} dx={30}>
        <Svg>
          <Backdrop f={f} id="sd" horizon={760} sunX={200} sunY={280} />
          <Hill y={960} width={W} height={H} color={ISL.hill} amp={30} seed="sd1" />
          <rect x={0} y={1180} width={W} height={300} fill={ISL.road} stroke={INK} strokeWidth={5} />
          <g transform={`translate(${sx} 1160)`}>
            <Sled x={0} y={0} w={560} roll={roll} />
            <g transform="translate(0 -44) rotate(-90)">
              <Moai x={0} y={0} s={0.72} />
            </g>
          </g>
          {/* haulers on the rope, leaning into it */}
          <Rope x1={sx - 290} y1={1120} x2={20} y2={1080} taut={0.95} />
          {[80, 170, 260].map((x, i) => (
            <Character
              key={x}
              x={x + (sx - 900) * 0.3}
              y={1240 - i * 4}
              scale={0.6}
              facing={-1}
              outfit={[ISLANDER, ISLANDER2, ISLANDER3][i]}
              expression="determined"
              blink={blinkAt(f, i * 9)}
              pose={{...walkPose(f, 0.6, i * 5), bodyLean: 18, armFrontUpper: -70, armBackUpper: -60}}
            />
          ))}
          <Hill y={1520} width={W} height={H} color={ISL.grassDark} amp={30} seed="sd2" />
          <Grass y={1500} width={W} frame={f} count={30} seed="sd" h={60} />
        </Svg>
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};

// ---------- 7. Close on the rollers: a log comes out the back and is carried to the front ----------
export const LogRollers: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const simple = beats.simple ?? Math.round(dur * 0.7);
  const carry = lerp(f, 0, dur, 900, 180);
  const tick = interpolate(f, [simple, simple + 8], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: ISL.sky0}}>
      <Cam dur={dur} from={1.0} to={1.06}>
        <Svg>
          <Backdrop f={f} id="lr" horizon={640} sunX={880} sunY={240} cones={false} />
          <rect x={0} y={900} width={W} height={H} fill={ISL.road} stroke={INK} strokeWidth={5} />
          <g transform="translate(540 1180) scale(1.7)">
            <Sled x={0} y={0} w={520} roll={f * 5} />
            <g transform="translate(0 -44) rotate(-90)">
              <Moai x={0} y={0} s={0.5} />
            </g>
          </g>
          {/* a worker carrying a spare log */}
          <g>
            <Character x={carry} y={1440} scale={0.9} facing={-1} outfit={ISLANDER2} expression="determined" blink={blinkAt(f, 4)} pose={{...walkPose(f, 1), armFrontUpper: 150, armBackUpper: 150, armFrontLower: -30, armBackLower: -30}} />
            <rect x={carry - 160} y={1050} width={320} height={50} rx={25} fill="#8A5A34" stroke={INK} strokeWidth={6} />
            <circle cx={carry - 160} cy={1075} r={25} fill="#B07A48" stroke={INK} strokeWidth={5} />
          </g>
          {/* the neat little "simple" tick */}
          <g opacity={tick} transform={`translate(860 560) scale(${0.5 + tick * 0.5}) rotate(-8)`}>
            <circle r={110} fill={palette.white} stroke={INK} strokeWidth={8} />
            <path d="M -50 0 L -12 40 L 56 -44" stroke="#3A8A3A" strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <Grass y={1800} width={W} frame={f} count={20} seed="lr" h={50} />
        </Svg>
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};

// ---------- 8. Clues: a magnifying glass sweeps over a fallen statue beside the road ----------
const FallenScene: React.FC<{f: number}> = ({f}) => (
  <g>
    <rect width={W} height={H} fill={ISL.grass} />
    <path d="M 0 760 Q 540 720 1080 780 L 1080 980 Q 540 940 0 990 Z" fill={ISL.road} stroke={INK} strokeWidth={5} />
    <Grass y={600} width={W} frame={f} count={30} seed="fs1" h={50} />
    {/* face-down moai, lying across the frame */}
    <g transform="translate(120 1170) rotate(90)">
      <MoaiSide x={0} y={0} s={1.25} />
    </g>
    <Grass y={1420} width={W} frame={f} count={30} seed="fs2" h={60} />
    {new Array(14).fill(0).map((_, i) => (
      <ellipse key={i} cx={random(`p${i}`) * W} cy={1500 + random(`q${i}`) * 400} rx={20 + random(`w${i}`) * 30} ry={12} fill="#7D7A6A" stroke={INK} strokeWidth={3} />
    ))}
  </g>
);
export const CluesMagnify: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const lx = lerp(f, 0, dur, 260, 800);
  const ly = 1180 + Math.sin(f / 14) * 30;
  const R = 220;
  return (
    <AbsoluteFill style={{background: ISL.grass}}>
      <Cam dur={dur} from={1.0} to={1.06}>
        <Svg>
          <defs>
            <clipPath id="cm-lens">
              <circle cx={lx} cy={ly} r={R} />
            </clipPath>
          </defs>
          <FallenScene f={f} />
          <g clipPath="url(#cm-lens)">
            <g transform={`translate(${lx} ${ly}) scale(1.8) translate(${-lx} ${-ly})`}>
              <FallenScene f={f} />
            </g>
          </g>
          <circle cx={lx} cy={ly} r={R} fill="#BFE3F0" opacity={0.12} />
          <circle cx={lx} cy={ly} r={R} fill="none" stroke="#3A2A1A" strokeWidth={26} />
          <circle cx={lx} cy={ly} r={R} fill="none" stroke={INK} strokeWidth={6} />
          <path d={`M ${lx + R * 0.72} ${ly + R * 0.72} L ${lx + R * 1.5} ${ly + R * 1.5}`} stroke={INK} strokeWidth={56} strokeLinecap="round" />
          <path d={`M ${lx + R * 0.72} ${ly + R * 0.72} L ${lx + R * 1.5} ${ly + R * 1.5}`} stroke="#6A3E22" strokeWidth={42} strokeLinecap="round" />
          <path d={`M ${lx - R * 0.5} ${ly - R * 0.6} Q ${lx - R * 0.2} ${ly - R * 0.85} ${lx + R * 0.2} ${ly - R * 0.8}`} stroke={palette.white} strokeWidth={10} fill="none" opacity={0.6} strokeLinecap="round" />
        </Svg>
      </Cam>
      <Vignette strength={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 9. Map: roads radiate from the Rano Raraku quarry; fallen statues mark them ----------
const ROADS: [number, number][][] = [
  [RN.quarry, [-109.31, -27.135], [-109.35, -27.152], [-109.385, -27.165], RN.vinapu],
  [RN.quarry, [-109.315, -27.115], [-109.36, -27.115], [-109.4, -27.13], RN.hangaRoa],
  [RN.quarry, [-109.3, -27.1], [-109.31, -27.085], RN.anakena],
];
export const RoadMap: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const pr = lerp(f, 0, dur * 0.8, 0, 1);
  const marks: {at: [number, number]; t: number}[] = [];
  ROADS.forEach((r, ri) =>
    r.slice(1).forEach((p, i) => {
      const a = r[i];
      [0.3, 0.7].forEach((k, j) => marks.push({at: [a[0] + (p[0] - a[0]) * k, a[1] + (p[1] - a[1]) * k], t: (pr - 0.2 - ri * 0.08 - i * 0.12 - j * 0.05) * 4}));
    }),
  );
  return (
    <AbsoluteFill style={{background: "#E3CFA0"}}>
      <Cam dur={dur} from={1.25} to={1.4} origin="58% 32%">
        <AbsoluteFill style={{top: 260, height: 1100}}>
          <IslandMap
            width={W}
            height={1100}
            roads={ROADS}
            roadProgress={pr}
            marks={marks}
            quarryPin={interpolate(f, [0, 10], [0, 1], clamp)}
            labels={[
              {text: "RANO RARAKU", at: RN.quarry, size: 38, dy: -46},
              {text: "QUARRY", at: RN.quarry, size: 30, dy: 62},
            ]}
          />
        </AbsoluteFill>
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 10. Down an old road: statues lie where they fell ----------
export const FallenRoad: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: ISL.sky0}}>
      <Cam dur={dur} from={1.0} to={1.12} dy={30} origin="50% 40%">
        <Svg>
          <Backdrop f={f} id="fr" horizon={700} sea={false} cones={false} sunX={860} sunY={250} />
          {/* the quarry mountain on the horizon */}
          <path d="M 260 760 Q 380 520 560 500 Q 760 500 860 760 Z" fill="#8FA070" stroke={INK} strokeWidth={6} />
          {[[420, 640], [520, 600], [640, 610], [740, 660]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(0.12)`}>
              <Moai x={0} y={0} s={1} />
            </g>
          ))}
          <Hill y={760} width={W} height={H} color={ISL.hill} amp={20} seed="fr1" />
          <path d="M 520 770 L 580 770 L 940 1920 L 140 1920 Z" fill={ISL.road} stroke={INK} strokeWidth={5} />
          {/* fallen statues along the road, growing nearer */}
          <g transform="translate(700 900) rotate(-84) scale(0.22)">
            <MoaiSide x={0} y={0} />
          </g>
          <g transform="translate(330 1020) rotate(96) scale(0.34)">
            <MoaiSide x={0} y={0} />
          </g>
          <g transform="translate(860 1250) rotate(-92) scale(0.55)">
            <MoaiSide x={0} y={0} />
          </g>
          <g transform="translate(150 1540) rotate(90) scale(0.85)">
            <MoaiSide x={0} y={0} />
          </g>
          <Grass y={1700} width={W} frame={f} count={30} seed="fr" h={70} />
        </Svg>
      </Cam>
      <Vignette strength={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 11. The base: D-shaped from above, with a rounded front edge it rocks on ----------
export const RockingBase: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const rk = beats.rock ?? Math.round(dur * 0.55);
  const rock = f > rk - 10 ? Math.sin((f - rk + 10) / 6) * 7 * Math.min(1, (f - rk + 10) / 10) : 0;
  const plan = interpolate(f, [4, 20], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#EFE3C4"}}>
      <Cam dur={dur} from={1.04} to={1.1}>
        <Svg>
          <rect width={W} height={H} fill="#EFE3C4" />
          {new Array(20).fill(0).map((_, i) => (
            <path key={i} d={`M 0 ${i * 100} L ${W} ${i * 100} M ${i * 100} 0 L ${i * 100} ${H}`} stroke="#D9C9A0" strokeWidth={3} />
          ))}
          {/* plan view: the D */}
          <g transform={`translate(540 560) scale(${plan})`}>
            <path d="M -160 -110 L 60 -110 Q 190 -110 190 0 Q 190 110 60 110 L -160 110 Z" fill={TUFF.light} stroke={INK} strokeWidth={8} />
            <path d="M 60 -110 Q 190 -110 190 0 Q 190 110 60 110" fill="none" stroke={palette.crimson} strokeWidth={14} />
            <path d="M -220 0 L 260 0" stroke={INK} strokeWidth={4} strokeDasharray="14 12" />
            <path d="M 230 -30 L 280 0 L 230 30" fill={INK} />
          </g>
          {/* side view: the statue rocking on its rounded front edge */}
          <path d="M 0 1420 L 1080 1420" stroke={INK} strokeWidth={8} />
          <rect x={0} y={1420} width={W} height={500} fill="#CDB98C" />
          <MoaiSide x={520} y={1420} s={1.05} rot={rock} pivot="front" />
          <path d={`M ${520 + 70} 1416 Q ${520 + 120} 1430 ${520 + 116} 1380`} stroke={palette.crimson} strokeWidth={12} fill="none" opacity={f > rk - 4 ? 1 : 0.4} />
          <circle cx={520 + 112} cy={1414} r={16} fill={palette.crimson} stroke={INK} strokeWidth={4} opacity={f > rk - 4 ? 1 : 0} />
        </Svg>
        <Glow x={632} y={1410} r={120} color="#FF8A6A" intensity={f > rk - 4 ? 0.5 : 0} />
      </Cam>
      <Vignette strength={0.3} />
    </AbsoluteFill>
  );
};

// ---------- 12. Stood up, it leans forward: a plumb line and an angle, a wobble on "tip" ----------
export const LeanForward: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const tip = beats.tip ?? Math.round(dur * 0.7);
  const raise = interpolate(f, [0, 22], [-60, 0], {...clamp, easing: easeOut});
  const lean = interpolate(f, [18, tip], [0, 11], clamp) + (f > tip ? Math.sin((f - tip) / 3) * 2 * Math.max(0, 1 - (f - tip) / 20) : 0);
  const arcR = 520;
  const a = ((lean - 90) * Math.PI) / 180;
  return (
    <AbsoluteFill style={{background: ISL.sky0}}>
      <Cam dur={dur} from={1.02} to={1.1}>
        <Svg>
          <Backdrop f={f} id="lf" horizon={1120} cones={false} sunX={180} sunY={300} />
          <rect x={0} y={1420} width={W} height={500} fill={ISL.road} stroke={INK} strokeWidth={5} />
          <MoaiSide x={480} y={1420} s={1.15} rot={raise + lean} pivot="back" />
          {/* plumb line and the angle */}
          <path d={`M ${480 - 126} 1420 L ${480 - 126} ${1420 - arcR - 120}`} stroke={palette.white} strokeWidth={8} strokeDasharray="20 16" />
          <path d={`M ${480 - 126} ${1420 - arcR} A ${arcR} ${arcR} 0 0 1 ${480 - 126 + Math.cos(a) * arcR} ${1420 + Math.sin(a) * arcR}`} stroke={palette.gold} strokeWidth={12} fill="none" opacity={lean > 1 ? 1 : 0} />
          <path d={`M ${480 - 126} 1420 L ${480 - 126 + Math.cos(a) * (arcR + 120)} ${1420 + Math.sin(a) * (arcR + 120)}`} stroke={palette.gold} strokeWidth={8} opacity={lean > 1 ? 1 : 0} />
          <Character x={900} y={1560} scale={0.7} facing={-1} outfit={CREW} expression={f > tip ? "scared" : "thinking"} look={-0.6} blink={blinkAt(f, 8)} pose={{armFrontUpper: f > tip ? 150 : 40, armFrontLower: -20, bob: breathe(f)}} />
        </Svg>
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};
