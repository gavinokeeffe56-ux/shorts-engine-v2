import React from "react";
import {AbsoluteFill, interpolate, random, useCurrentFrame} from "remotion";
import {Character, blinkAt, breathe} from "../../components/Character";
import {
  AND,
  AndesMap,
  CHASKI,
  CHASKI2,
  CHASKI3,
  Condor,
  EMPEROR,
  FISHER,
  Fish,
  HighSky,
  Horse,
  Hut,
  Ichu,
  IncaWall,
  Llama,
  MapRunner,
  P,
  PLACES,
  PathAway,
  Peaks,
  RoadStrip,
  Slope,
  Surf,
  TEAM,
  Terraces,
  Trapezoid,
  routeAt,
  runPose,
} from "../../components/Andes";
import {Glow, Vignette} from "../../components/Finish";
import {INK, palette} from "../../style/theme";
import {Cam, H, Svg, W, WindLines, clamp, easeInOut, easeOut, lerp, type SceneProps} from "../armada/kit";

const [QX, QY] = P(PLACES.cusco);
const [BX, BY] = P(PLACES.coast);

// Low cloud sea for high places.
const CloudSea: React.FC<{y: number; f: number; seed: string; color?: string; o?: number}> = ({y, f, seed, color = "#FFFFFF", o = 1}) => (
  <g opacity={o}>
    {new Array(12).fill(0).map((_, i) => {
      const x = ((random(`${seed}${i}`) * 1500 + f * (0.8 + (i % 3) * 0.4)) % 1500) - 210;
      const r = 90 + random(`${seed}r${i}`) * 80;
      return <ellipse key={i} cx={x} cy={y + (i % 4) * 26} rx={r * 1.5} ry={r * 0.62} fill={color} />;
    })}
    <rect x={-100} y={y + 60} width={W + 200} height={H} fill={color} />
  </g>
);

// ---------- 1. Hook: the emperor on his stone terrace, high above the clouds ----------
export const EmperorPeaks: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: AND.sky0}}>
      <Cam dur={dur} from={1.16} to={1.0} origin="56% 48%">
        <Svg>
          <HighSky width={W} height={H} id="ep" frame={f} sunX={210} sunY={560} />
          <Peaks y={1050} width={W} h={520} seed="ep1" n={4} color="#8FA2C6" shade="#7486B0" snow={0.45} shift={lerp(f, 0, dur, 14, -14)} />
          <CloudSea y={1010} f={f} seed="epc" o={0.9} />
          <Slope d="M -60 1190 Q 180 1130 480 1210 L 520 2000 L -60 2000 Z" color={AND.hill} />
          <Terraces x={170} y={1240} w={620} n={5} step={58} seed="ept" />
          <Terraces x={150} y={1700} w={900} n={7} step={70} seed="ept2" />
          <Condor x={lerp(f, 0, dur, 200, 430)} y={690 + Math.sin(f / 14) * 14} s={0.9} frame={f} />
          {/* palace terrace */}
          <IncaWall x={430} y={1130} w={760} h={900} size={118} seed="epw" />
          <rect x={404} y={1096} width={800} height={44} rx={8} fill={AND.stoneLight} stroke={INK} strokeWidth={7} />
          <IncaWall x={850} y={640} w={340} h={456} size={90} seed="epw2" />
          <Trapezoid x={1000} y={1096} w={170} h={300} />
          {/* gold throne stool, emperor, sunshade bearer */}
          <path d="M 560 1096 L 584 1010 L 736 1010 L 760 1096 Z" fill={palette.amber} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <path d="M 590 1030 L 730 1030 M 580 1064 L 740 1064" stroke={palette.gold} strokeWidth={9} />
          <Character x={660} y={1096} scale={1.12} facing={-1} outfit={EMPEROR} expression="smug" look={0.4} blink={blinkAt(f, 6)} holding="staff" frame={f} pose={{armFrontUpper: 66, armFrontLower: 40, armBackUpper: -30, armBackLower: 60, bob: breathe(f), headTilt: -3}} />
        </Svg>
        <Glow x={210} y={560} r={420} color="#FFF0B0" intensity={0.45} />
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};

// ---------- 2. The reveal: a silver sea fish on a gold plate ----------
export const FishFeast: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const sea = beats.sea ?? Math.round(dur * 0.75);
  const pop = interpolate(f, [4, 14], [0, 1], {...clamp, easing: easeOut});
  const flop = Math.sin(f / 2.4) * 16 * interpolate(f, [sea, sea + 24], [1, 0.25], clamp);
  return (
    <AbsoluteFill style={{background: "#5A3A2A"}}>
      <Cam dur={dur} from={1.0} to={1.1} origin="50% 52%">
        <Svg>
          <IncaWall x={-40} y={-40} w={1160} h={1500} size={150} seed="ffw" />
          {[180, 900].map((x) => (
            <g key={x}>
              <Trapezoid x={x} y={640} w={150} h={210} fill="#3A2A20" />
              <circle cx={x} cy={570} r={44} fill={palette.gold} stroke={INK} strokeWidth={6} />
              {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
                <path key={k} d={`M ${x + Math.cos(k * 0.785) * 50} ${570 + Math.sin(k * 0.785) * 50} L ${x + Math.cos(k * 0.785) * 66} ${570 + Math.sin(k * 0.785) * 66}`} stroke={palette.gold} strokeWidth={8} strokeLinecap="round" />
              ))}
            </g>
          ))}
          <Character x={540} y={1230} scale={1.55} outfit={EMPEROR} expression={f > sea ? "laugh" : "happy"} blink={f > sea ? 0 : blinkAt(f, 60)} pose={{armFrontUpper: 60, armFrontLower: 80, armBackUpper: -60, armBackLower: -80, bob: breathe(f) * 1.4, headTilt: Math.sin(f / 10) * 3}} />
          {/* striped table cloth and gold plate */}
          <path d="M -40 1130 L 1120 1130 L 1120 1960 L -40 1960 Z" fill="#8E2A22" stroke={INK} strokeWidth={8} />
          {new Array(9).fill(0).map((_, i) => (
            <g key={i}>
              <path d={`M ${i * 140 - 20} 1190 l 50 -36 l 50 36 l -50 36 Z`} fill={i % 2 ? palette.gold : "#F3E6C8"} stroke={INK} strokeWidth={5} />
            </g>
          ))}
          <path d="M -40 1246 L 1120 1246" stroke={palette.gold} strokeWidth={12} />
          <g transform={`translate(540 ${1080 + (1 - pop) * 260}) scale(${0.6 + 0.4 * pop})`}>
            <ellipse cx={0} cy={40} rx={330} ry={64} fill={palette.amber} stroke={INK} strokeWidth={9} />
            <ellipse cx={0} cy={24} rx={286} ry={48} fill={palette.gold} stroke={INK} strokeWidth={6} />
            <Fish x={10} y={-26} s={1.5} flop={flop} rot={Math.sin(f / 2.4) * 2.5} />
            {[0, 1, 2, 3, 4].map((i) => {
              const t = ((f + i * 9) % 30) / 30;
              return <circle key={i} cx={-160 + i * 90 + Math.sin(i * 9) * 20} cy={-60 - t * 130} r={11 * (1 - t) + 3} fill="#CFEFF6" stroke={INK} strokeWidth={3} opacity={1 - t} />;
            })}
          </g>
        </Svg>
        <Glow x={540} y={1060} r={460} color="#FFE08A" intensity={0.35} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 3. Map: how far the sea is ----------
export const DistanceMap: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [6, Math.max(22, dur * 0.62)], [0, 1], {...clamp, easing: easeInOut});
  const ex = QX + (BX - QX) * t;
  const ey = QY + (BY - QY) * t;
  return (
    <AbsoluteFill>
      <Cam dur={dur} from={1.0} to={1.05}>
        <AndesMap width={W} height={H} frame={f} route={false} coastPin={t > 0.97 ? 1 + 0.4 * Math.exp(-(f - dur * 0.62) / 4) : 0} cam={[540, 800, lerp(f, 0, dur, 1.12, 1.0)]}>
          <path d={`M ${QX} ${QY} L ${ex} ${ey}`} stroke={INK} strokeWidth={22} strokeLinecap="round" />
          <path d={`M ${QX} ${QY} L ${ex} ${ey}`} stroke="#FFFDF7" strokeWidth={12} strokeLinecap="round" strokeDasharray="4 30" />
          <g transform={`translate(${ex} ${ey}) rotate(${134})`} opacity={t > 0.95 ? 0 : 1}>
            <path d="M 34 0 L -22 -30 L -8 0 L -22 30 Z" fill={palette.crimson} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          </g>
          <Fish x={BX - 90} y={BY + 130 + Math.sin(f / 9) * 14} s={0.62} flop={Math.sin(f / 3) * 12} rot={-14} />
        </AndesMap>
      </Cam>
    </AbsoluteFill>
  );
};

// ---------- 4. No horses, no wheels: both fade in as ghosts on an empty road and get struck out ----------
export const NoHorses: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const wh = beats.wheels ?? Math.round(dur * 0.6);
  const x1 = interpolate(f, [8, 14], [0, 1], clamp);
  const w0 = interpolate(f, [wh - 10, wh - 4], [0, 1], clamp);
  const x2 = interpolate(f, [wh, wh + 6], [0, 1], clamp);
  const g = {fill: "rgba(255,253,247,0.55)", stroke: "#FFFDF7", strokeWidth: 9, strokeLinejoin: "round" as const, strokeDasharray: "20 13"};
  const cross = (cx: number, cy: number, r: number, k: number) => (
    <g stroke={palette.crimson} strokeWidth={34} strokeLinecap="round">
      <path d={`M ${cx - r} ${cy - r} L ${cx - r + 2 * r * Math.min(1, k * 2)} ${cy - r + 2 * r * Math.min(1, k * 2)}`} opacity={k > 0 ? 1 : 0} />
      <path d={`M ${cx + r} ${cy - r} L ${cx + r - 2 * r * Math.max(0, k * 2 - 1)} ${cy - r + 2 * r * Math.max(0, k * 2 - 1)}`} opacity={k > 0.5 ? 1 : 0} />
    </g>
  );
  return (
    <AbsoluteFill style={{background: AND.sky0}}>
      <Cam dur={dur} from={1.02} to={1.1}>
        <Svg>
          <HighSky width={W} height={H} id="nh" frame={f} sunX={880} sunY={300} />
          <Peaks y={900} width={W} h={430} seed="nh1" n={4} />
          <Slope d="M -60 940 Q 260 820 560 920 Q 860 1000 1140 860 L 1140 2000 L -60 2000 Z" color={AND.hill} />
          <PathAway x0={540} y0={1990} w0={900} x1={620} y1={930} w1={36} bend={-150} />
          <Ichu y={1040} width={W} frame={f} n={14} seed="nh" s={0.7} spread={300} />
          {/* ghost horse */}
          <g opacity={0.72}>
            <Horse x={330} y={1040 + Math.sin(f / 9) * 5} s={1.15} frame={f} color="#D8B08A" />
          </g>
          {cross(340, 850, 150, x1)}
          {/* ghost cart wheel */}
          <g opacity={w0} transform={`translate(800 830) rotate(${f * 1.5})`}>
            <circle r={170} {...g} />
            <circle r={36} {...g} />
            {[0, 45, 90, 135].map((a) => (
              <path key={a} d="M -160 0 L 160 0" transform={`rotate(${a})`} stroke="#FFFDF7" strokeWidth={12} strokeDasharray="20 13" />
            ))}
          </g>
          {cross(800, 830, 130, x2)}
          <Llama x={250} y={1500} s={0.95} frame={f} pack />
        </Svg>
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};

// ---------- 5. The relay: four runners along a ridge road, a basket flying down the line ----------
export const RelayTeam: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: AND.sky0}}>
      <Cam dur={dur} from={1.12} to={1.05} dx={-16}>
        <Svg>
          <HighSky width={W} height={H} id="rt" frame={f} mood="dawn" sunX={780} sunY={640} />
          <Peaks y={960} width={W} h={420} seed="rt1" n={5} color="#8878A8" shade="#66588A" shift={-f * 0.6} />
          <Slope d="M -60 1000 Q 300 900 620 980 Q 900 1040 1140 960 L 1140 2000 L -60 2000 Z" color="#8A8A56" />
          <RoadStrip y={1150} width={W} h={150} scroll={f * 16} />
          {[90, 390, 690, 990].map((x, i) => {
            const active = Math.floor(f / 7) % 4 === i;
            return <Character key={x} x={x + Math.sin(f / 10 + i) * 8} y={1214 + (i % 2) * 22} scale={0.86} outfit={TEAM[i]} holding={active ? "basket" : "none"} frame={f} expression="determined" pose={runPose(f, i * 5, 1, active)} />;
          })}
          <Slope d="M -60 1330 Q 400 1290 1140 1340 L 1140 2000 L -60 2000 Z" color={AND.hillNear} />
          <Ichu y={1380} width={W} frame={f} n={16} seed="rt" s={1.2} spread={220} scroll={f * 22} />
          <WindLines frame={f} dir={-1} count={8} opacity={0.5} y0={760} y1={1240} />
        </Svg>
      </Cam>
      <Vignette strength={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 6. Map: huts pop up along the whole road ----------
export const HutsMap: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AndesMap width={W} height={H} frame={f} huts={interpolate(f, [3, Math.max(20, dur * 0.8)], [0, 1], clamp)} hutCount={13} cam={[lerp(f, 0, dur, 420, 600), lerp(f, 0, dur, 960, 700), lerp(f, 0, dur, 1.55, 1.25)]} />
    </AbsoluteFill>
  );
};

// ---------- 7. Night watch at a relay hut, and the sky turning through night ----------
export const NightWatch: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const night = beats.night ?? Math.round(dur * 0.8);
  const k = interpolate(f, [night - 26, night - 6], [0, 1], clamp);
  const world = (n: boolean) => (
    <Svg>
      <HighSky width={W} height={H} id={n ? "nwn" : "nwd"} frame={f} mood={n ? "night" : "day"} sunX={n ? 250 : 860} sunY={n ? 420 : 380} />
      <Peaks y={980} width={W} h={420} seed="nw1" n={4} color={n ? "#3A4676" : AND.peak} shade={n ? "#2A3360" : AND.peakShade} />
      <Slope d="M -60 1010 Q 300 930 700 1000 Q 950 1040 1140 990 L 1140 2000 L -60 2000 Z" color={n ? "#2C4046" : AND.hill} />
      <PathAway x0={250} y0={1990} w0={620} x1={150} y1={1010} w1={40} bend={-60} />
      <Hut x={700} y={1240} s={1.5} lit={n ? 0.8 + Math.sin(f / 3) * 0.15 : 0} seed="nwh" />
      <Character x={400} y={1290} scale={1.05} facing={-1} outfit={CHASKI} expression="determined" look={0.5} blink={blinkAt(f, 12)} holding={n ? "torch" : "none"} frame={f} pose={n ? {armFrontUpper: 80, armFrontLower: 30, bob: breathe(f)} : {armFrontUpper: 130, armFrontLower: 30, bob: breathe(f), headTilt: -4}} />
      <Character x={920} y={1330} scale={0.98} facing={-1} outfit={CHASKI2} expression={n ? "neutral" : "happy"} blink={n && f % 60 > 30 ? 0.8 : blinkAt(f, 40)} pose={{armFrontUpper: 20, armFrontLower: 60, bob: breathe(f, 9)}} />
      <Ichu y={1420} width={W} frame={f} n={16} seed="nw" s={1.1} spread={200} />
      {n && <rect width={W} height={H} fill="#0B1540" opacity={0.28} />}
    </Svg>
  );
  return (
    <AbsoluteFill style={{background: "#0B1230"}}>
      <Cam dur={dur} from={1.0} to={1.09} origin="50% 58%">
        {world(false)}
        <AbsoluteFill style={{opacity: k}}>{world(true)}</AbsoluteFill>
        {k > 0 && <Glow x={300} y={960} r={330} color="#FF9A3A" intensity={0.6 * k} />}
        {k > 0 && <Glow x={700} y={1180} r={300} color="#FFB347" intensity={0.55 * k} />}
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 8. Map: the craving at Cusco, then the camera drops to the beach and the clock starts ----------
export const OrderMap: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const c = beats.clock ?? Math.round(dur * 0.55);
  const k = lerp(f, c - 16, c + 4, 0, 1);
  const bub = interpolate(f, [4, 12], [0, 1], {...clamp, easing: easeOut}) * (1 - interpolate(f, [c - 14, c - 6], [0, 1], clamp));
  const clk = interpolate(f, [c, c + 8], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill>
      <AndesMap width={W} height={H} frame={f} huts={1} hutCount={13} coastPin={1 + clk * 0.2} cam={[QX - 160 + (BX + 60 - (QX - 160)) * k, QY - 95 + (BY - 40 - (QY - 95)) * k, 1.75]}>
        <Character x={QX - 210} y={QY + 60} scale={0.62} outfit={EMPEROR} expression="thinking" look={0.6} blink={blinkAt(f, 20)} pose={{armFrontUpper: 120, armFrontLower: 80, bob: breathe(f)}} />
        <g opacity={bub} transform={`translate(${QX - 30} ${QY - 196}) scale(${0.6 + 0.4 * bub})`}>
          <circle cx={-96} cy={66} r={11} fill={palette.white} stroke={INK} strokeWidth={5} />
          <ellipse cx={0} cy={0} rx={122} ry={66} fill={palette.white} stroke={INK} strokeWidth={6} />
          <Fish x={4} y={0} s={0.5} flop={Math.sin(f / 3) * 14} />
        </g>
        {/* a sun-dial clock by the beach */}
        <g opacity={clk} transform={`translate(${BX - 150} ${BY - 70}) scale(${0.5 + clk * 0.5})`}>
          <circle r={92} fill="#F6E7C4" stroke={INK} strokeWidth={9} />
          <path d={`M 0 0 L 0 -92 A 92 92 0 ${(f - c) * 3 > 180 ? 1 : 0} 1 ${Math.sin(((f - c) * 3 * Math.PI) / 180) * 92} ${-Math.cos(((f - c) * 3 * Math.PI) / 180) * 92} Z`} fill={palette.crimson} opacity={0.55} />
          {new Array(12).fill(0).map((_, i) => (
            <path key={i} d="M 0 -80 L 0 -66" transform={`rotate(${i * 30})`} stroke={INK} strokeWidth={7} strokeLinecap="round" />
          ))}
          <path d="M 0 8 L 0 -70" transform={`rotate(${(f - c) * 3})`} stroke={INK} strokeWidth={11} strokeLinecap="round" />
          <circle r={12} fill={palette.gold} stroke={INK} strokeWidth={5} />
        </g>
      </AndesMap>
    </AbsoluteFill>
  );
};

// ---------- 9. Dawn on the beach: a fisherman hands up the catch and the first runner bolts ----------
export const BeachGrab: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const go = beats.went ?? Math.round(dur * 0.72);
  const run = f >= go - 4;
  const rx = run ? 640 + Math.pow(Math.max(0, f - go + 4), 1.5) * 7 : 640;
  return (
    <AbsoluteFill style={{background: "#E88A8A"}}>
      <Cam dur={dur} from={1.04} to={1.12} shake={run ? 3 : 0}>
        <Svg>
          <HighSky width={W} height={H} id="bg" frame={f} mood="dawn" sunX={230} sunY={740} />
          <Surf y={830} width={W} height={H} frame={f} shore={1120} />
          {/* fishing raft of two sealed skins riding the swell */}
          <g transform={`translate(800 ${900 + Math.sin(f / 12) * 12}) rotate(${Math.sin(f / 14) * 4})`}>
            <path d="M -170 0 Q -190 -44 -120 -40 L 120 -40 Q 190 -44 170 0 Q 100 26 0 24 Q -100 26 -170 0 Z" fill="#B9804E" stroke={INK} strokeWidth={7} />
            <path d="M -70 -42 L -60 24 M 70 -42 L 60 24" stroke={INK} strokeWidth={6} />
          </g>
          {/* net and fish on the sand */}
          <path d="M 60 1330 Q 200 1230 350 1320 Q 380 1400 220 1410 Q 60 1410 60 1330 Z" fill="#B99A62" stroke={INK} strokeWidth={6} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path key={i} d={`M ${80 + i * 48} ${1290 + (i % 2) * 16} L ${110 + i * 44} 1404 M ${330 - i * 44} ${1286 + (i % 2) * 14} L ${280 - i * 34} 1406`} stroke="#6E5630" strokeWidth={4} />
          ))}
          <Fish x={170} y={1300} s={0.62} rot={-20} flop={Math.sin(f / 2.2) * 16} />
          <Fish x={270} y={1318} s={0.55} rot={14} flop={Math.cos(f / 2.4) * 16} color="#A8C4B0" />
          <Character x={250} y={1310} scale={1.05} outfit={FISHER} expression={run ? "shocked" : "happy"} blink={blinkAt(f, 8)} pose={{armFrontUpper: run ? 80 : 84, armFrontLower: run ? -10 : 6, bodyLean: run ? 0 : 6, bob: breathe(f)}} />
          <Character x={rx} y={1320} scale={1.08} facing={run ? 1 : -1} outfit={CHASKI} holding="basket" frame={f} expression={run ? "determined" : "happy"} blink={blinkAt(f, 30)} pose={run ? runPose(f, 0, 1.2, true) : {armFrontUpper: 66, armFrontLower: 26, bodyLean: 5, bob: breathe(f, 5)}} />
          {run &&
            [0, 1, 2, 3].map((i) => {
              const t = Math.min(1, Math.max(0, (f - go + 4 - i * 2) / 16));
              return <circle key={i} cx={520 + i * 70} cy={1320 - t * 50} r={20 + t * 44} fill="#F6E0B0" stroke={INK} strokeWidth={4} opacity={t > 0 ? 1 - t : 0} />;
            })}
        </Svg>
        <Glow x={230} y={740} r={420} color="#FFD9A0" intensity={0.5} />
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};

// ---------- 10. Close: the runner lifts the shell and blows; the hut stirs ----------
export const ShellTrumpet: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const b = beats.blow ?? Math.round(dur * 0.4);
  const on = f >= b;
  return (
    <AbsoluteFill style={{background: AND.sky0}}>
      <Cam dur={dur} from={1.0} to={1.1} shake={on ? 4 : 0} origin="40% 45%">
        <Svg>
          <HighSky width={W} height={H} id="st" frame={f} sunX={180} sunY={300} />
          <Peaks y={900} width={W} h={430} seed="st1" n={4} shift={-f * 1.4} />
          <Slope d="M -60 940 Q 400 860 760 960 Q 960 1000 1140 940 L 1140 2000 L -60 2000 Z" color={AND.hill} />
          <Hut x={890} y={1040} s={0.62} seed="sth" />
          <Character x={960} y={1064} scale={0.42} facing={-1} outfit={CHASKI2} expression={on ? "shocked" : "neutral"} pose={on ? {armFrontUpper: 150, armFrontLower: 0, bob: -Math.abs(Math.sin(f / 4)) * 14} : {bob: breathe(f)}} />
          <RoadStrip y={1330} width={W} h={150} scroll={f * 13} />
          <Character x={350} y={1500} scale={1.95} outfit={CHASKI} holding={on || f > b - 8 ? "shell" : "none"} frame={f} expression="determined" blink={on ? 1 : 0} pose={{...runPose(f, 0, 0.95), armFrontUpper: lerp(f, b - 10, b - 2, 30, 103), armFrontLower: lerp(f, b - 10, b - 2, 40, 99), headTilt: on ? -8 : -2}} />
          {/* rings of sound */}
          {on &&
            [0, 1, 2, 3].map((i) => {
              const t = ((f - b + i * 8) % 32) / 32;
              if (f - b < i * 8 - 24) return null;
              return <path key={i} d={`M ${720 + t * 260} ${870 - 60 - t * 150} Q ${800 + t * 320} ${870} ${720 + t * 260} ${870 + 60 + t * 150}`} stroke={palette.gold} strokeWidth={18 * (1 - t) + 5} fill="none" strokeLinecap="round" opacity={1 - t} />;
            })}
          <Ichu y={1560} width={W} frame={f} n={14} seed="st" s={1.3} spread={180} scroll={f * 17} />
        </Svg>
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};

// ---------- 11. The handoff at the hut door ----------
export const Handoff: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const gone = beats.gone ?? Math.round(dur * 0.75);
  const pass = Math.round(gone * 0.45);
  const has = f >= pass;
  const x1 = f < pass ? lerp(f, 0, pass, 60, 430, easeOut) : 430;
  const x2 = has ? 640 + Math.pow(f - pass, 1.55) * 3.2 : 640;
  return (
    <AbsoluteFill style={{background: AND.sky0}}>
      <Cam dur={dur} from={1.09} to={1.05} dx={-16}>
        <Svg>
          <HighSky width={W} height={H} id="ho" frame={f} sunX={860} sunY={320} />
          <Peaks y={940} width={W} h={440} seed="ho1" n={5} />
          <Slope d="M -60 980 Q 260 900 640 980 Q 940 1040 1140 960 L 1140 2000 L -60 2000 Z" color={AND.hill} />
          <Hut x={300} y={1160} s={1.25} seed="hoh" />
          <RoadStrip y={1240} width={W} h={150} />
          <Character x={x1} y={1320} scale={1.12} outfit={CHASKI} holding={has ? "none" : "basket"} frame={f} expression={has ? "happy" : "determined"} pose={f < pass ? runPose(f, 0, 1.1, true) : {armFrontUpper: lerp(f, pass, pass + 14, 84, 20), armFrontLower: 20, bodyLean: lerp(f, pass, pass + 14, 14, 24), armBackUpper: 20, bob: Math.sin(f / 4) * 6}} />
          <Character x={x2} y={1320} scale={1.12} outfit={CHASKI3} holding={has ? "basket" : "none"} frame={f} expression="determined" look={has ? 0 : -0.8} pose={has ? runPose(f, 0, 1.25, true) : {...runPose(f, 0, 0.8), armBackUpper: -70, armBackLower: -10, armFrontUpper: 30}} />
          {has &&
            [0, 1, 2, 3].map((i) => {
              const t = Math.min(1, Math.max(0, (f - pass - i * 3) / 16));
              return <circle key={i} cx={640 + i * 70} cy={1318 - t * 44} r={18 + t * 40} fill="#E8D8B4" stroke={INK} strokeWidth={4} opacity={t > 0 ? 1 - t : 0} />;
            })}
          <Slope d="M -60 1430 Q 400 1390 1140 1430 L 1140 2000 L -60 2000 Z" color={AND.hillNear} />
          <Ichu y={1470} width={W} frame={f} n={16} seed="ho" s={1.2} spread={200} />
        </Svg>
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};

// ---------- 12. Map: the road breaks into short coloured legs ----------
export const LegsMap: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, dur - 3], [0.02, 0.62], clamp);
  const [x, y] = routeAt(t);
  return (
    <AbsoluteFill>
      <AndesMap width={W} height={H} frame={f} huts={1} hutCount={14} legs={t} cam={[x + 40, y - 30, 1.5]}>
        <MapRunner x={x} y={y - 6} frame={f} s={0.4} outfit={TEAM[Math.floor(t * 14) % 4]} />
      </AndesMap>
    </AbsoluteFill>
  );
};

// ---------- 13. Everybody runs fast: a full-speed tracking shot ----------
export const RunFast: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: AND.sky0}}>
      <Cam dur={dur} from={1.06} to={1.16} shake={7} origin="50% 52%">
        <Svg>
          <HighSky width={W} height={H} id="rf" frame={f * 6} sunX={840} sunY={320} />
          <Peaks y={900} width={W} h={430} seed="rf1" n={4} shift={-f * 5} />
          <g transform={`translate(${-((f * 26) % 1500) + 1200} 0)`}>
            <Hut x={0} y={1130} s={0.95} seed="rfh" />
          </g>
          <Slope d="M -60 1080 Q 400 1040 1140 1080 L 1140 2000 L -60 2000 Z" color={AND.hill} />
          <RoadStrip y={1190} width={W} h={170} scroll={f * 42} />
          <Character x={500 + Math.sin(f / 7) * 26} y={1300} scale={1.55} outfit={CHASKI3} holding="basket" frame={f} expression="determined" pose={runPose(f, 0, 1.5, true)} />
          <WindLines frame={f} dir={-1} count={18} opacity={0.85} y0={560} y1={1350} />
          <Ichu y={1440} width={W} frame={f} n={16} seed="rf" s={1.5} spread={160} scroll={f * 60} />
        </Svg>
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};
