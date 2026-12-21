import React from "react";
import {AbsoluteFill, interpolate, random, useCurrentFrame} from "remotion";
import {Character, blinkAt, breathe} from "../../components/Character";
import {
  AND,
  AndesMap,
  CHASKI,
  CHASKI2,

  CHASKI4,
  Condor,

  Fish,
  GrassBridge3,
  HighSky,
  Hut,
  Ichu,
  IncaWall,
  Khipu,
  MapRunner,
  P,
  PLACES,

  Peaks,
  RoadStrip,
  SKIN_A,
  Slope,
  TEAM,
  Terraces,

  autoPendants,
  bridgeAt,
  routeAt,
  runPose,
  type Pendant,
} from "../../components/Andes";
import {Glow, Vignette} from "../../components/Finish";
import {INK, fonts, palette} from "../../style/theme";
import {Cam, H, Svg, W, WindLines, clamp, easeOut, lerp, type SceneProps} from "../armada/kit";

const [QX, QY] = P(PLACES.cusco);

// ---------- 14. Map: across the coastal desert ----------
export const DesertMap: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const t = lerp(f, 0, dur, 0.02, 0.2, (k) => k);
  const [x, y] = routeAt(t);
  return (
    <AbsoluteFill>
      <AndesMap width={W} height={H} frame={f} huts={1} hutCount={14} progress={t} cam={[x + 30, y - 60, 2.1]}>
        {/* dust devils and a hot sun over the sand */}
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M ${x + [-130, 170, 230][i] + Math.sin(f / 5 + i) * 10} ${y + [40, 60, -40][i]} q 16 -14 0 -26 q -20 -14 4 -28 q 26 -14 -4 -30`} stroke="#B07A3A" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
        ))}
        <MapRunner x={x} y={y - 4} frame={f} s={0.4} outfit={CHASKI} />
      </AndesMap>
      <Glow x={860} y={420} r={420} color="#FFE9A0" intensity={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 15. Painted height profile: from the beach to two miles up ----------
export const ClimbMap: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const t = lerp(f, 0, dur, 0.12, 0.92, (k) => k);
  // ground line of the profile
  const g = (u: number) => 1130 - 560 * Math.pow(Math.min(1, u / 0.78), 1.15) - Math.sin(u * 22) * 34 * Math.min(1, u * 2.4) - (u > 0.78 ? (u - 0.78) * 60 : 0);
  const X = (u: number) => 60 + u * 960;
  const line = new Array(61).fill(0).map((_, i) => `${X(i / 60)} ${g(i / 60)}`);
  const slope = (Math.atan2(g(t + 0.02) - g(t - 0.02), X(t + 0.02) - X(t - 0.02)) * 180) / Math.PI;
  return (
    <AbsoluteFill style={{background: "#EBD7A8"}}>
      <Cam dur={dur} from={1.0} to={1.08} origin="60% 45%">
        <Svg>
          <defs>
            <linearGradient id="cm-g" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#EFCF8C" />
              <stop offset="0.3" stopColor="#C99058" />
              <stop offset="1" stopColor="#8FA65C" />
            </linearGradient>
          </defs>
          <rect x={-60} y={-60} width={W + 120} height={H + 120} fill="#9FD0D8" />
          {new Array(9).fill(0).map((_, i) => (
            <path key={i} d={`M -60 ${300 + i * 110} L 1140 ${300 + i * 110}`} stroke="#3B6A74" strokeWidth={3} opacity={0.25} strokeDasharray="14 16" />
          ))}
          {[0, 1, 2].map((i) => (
            <ellipse key={i} cx={(i * 420 + f * 2) % 1400 - 150} cy={470 + i * 90} rx={130} ry={26} fill="#FFFFFF" opacity={0.8} />
          ))}
          {/* summits behind */}
          <Peaks y={900} width={W} h={420} seed="cm" n={5} color="#B58A6A" shade="#8A6248" base={400} />
          <path d={`M -60 ${H + 60} L -60 ${g(0)} L ${line.join(" L ")} L 1140 ${g(1)} L 1140 ${H + 60} Z`} fill="url(#cm-g)" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          {[60, 130, 210].map((d, i) => (
            <path key={d} d={`M -60 ${g(0) + d} L ${new Array(31).fill(0).map((_, k) => `${X(k / 30)} ${g(k / 30) + d + Math.sin(k + i) * 10}`).join(" L ")} L 1140 ${g(1) + d}`} stroke="#6E4A2C" strokeWidth={6} fill="none" opacity={0.35} />
          ))}
          <path d={`M -60 1170 L 100 1140 L 60 1250 L 20 ${H} L -60 ${H} Z`} fill={AND.sea} stroke={INK} strokeWidth={7} />
          {/* red trail up the slope */}
          <path d={`M ${X(0.03)} ${g(0.03)} L ${new Array(41).fill(0).map((_, i) => `${X(0.03 + ((t - 0.03) * i) / 40)} ${g(0.03 + ((t - 0.03) * i) / 40)}`).join(" L ")}`} stroke="#D62A1E" strokeWidth={16} fill="none" strokeLinecap="round" />
          {[0.22, 0.45, 0.66].map((u, i) => (
            <Hut key={u} x={X(u)} y={g(u) + 6} s={0.36} seed={`cmh${i}`} />
          ))}
          <g transform={`translate(${X(t)} ${g(t)}) rotate(${slope * 0.5})`}>
            <Character x={0} y={0} scale={0.68} outfit={CHASKI4} holding="basket" frame={f} expression="determined" pose={runPose(f, 0, 1.2, true)} />
          </g>
        </Svg>
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};

// ---------- 16. The grass bridge over a canyon ----------
export const GrassBridge: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const t = lerp(f, 0, dur, 0.1, 0.84, (k) => k);
  const wob = f / 7;
  const [x, y] = bridgeAt(150, 900, 930, 880, 170, t, wob);
  return (
    <AbsoluteFill style={{background: AND.sky0}}>
      <Cam dur={dur} from={1.12} to={1.02} origin="50% 48%">
        <Svg>
          <HighSky width={W} height={H} id="gb" frame={f} sunX={540} sunY={420} />
          <Peaks y={860} width={W} h={360} seed="gb1" n={5} color="#8C9CC0" shade="#6D7DA6" />
          <rect x={-60} y={850} width={W + 120} height={H} fill="#8E6A66" />
          <path d="M -60 1010 L 200 1040 L 420 1000 L 700 1050 L 1140 1000 L 1140 1180 L -60 1180 Z" fill="#7A5856" stroke={INK} strokeWidth={5} />
          <path d="M 200 1160 L 480 1190 L 860 1150 L 860 2000 L 200 2000 Z" fill="#A88468" />
          {/* far canyon walls */}
          <path d="M -60 820 L 210 880 L 290 1180 L 380 1400 L 420 2000 L -60 2000 Z" fill="#B07A58" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <path d="M 1140 800 L 880 870 L 800 1160 L 700 1420 L 660 2000 L 1140 2000 Z" fill="#A06A4C" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          {/* river far below */}
          <path d="M 380 2000 Q 520 1720 470 1500 Q 440 1340 540 1200 L 572 1200 Q 520 1340 590 1500 Q 650 1720 700 2000 Z" fill="#3FA0B0" stroke={INK} strokeWidth={6} />
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M ${480 + i * 14} ${1560 + ((f * 5 + i * 90) % 360)} q 26 -14 52 0`} stroke="#E8F6F8" strokeWidth={6} fill="none" strokeLinecap="round" />
          ))}
          <Condor x={lerp(f, 0, dur, 860, 560)} y={1190 + Math.sin(f / 12) * 14} s={0.62} frame={f} />
          <GrassBridge3 x1={150} y1={900} x2={930} y2={880} sag={170} frame={f} rail={150} />
          <Character x={x} y={y - 8} scale={0.82} outfit={CHASKI2} holding="basket" frame={f} expression="scared" pose={{...runPose(f, 0, 1.05, true), bodyLean: 8}} />
          <GrassBridge3 x1={150} y1={900} x2={930} y2={880} sag={170} frame={f} rail={150} front />
          {/* near cliffs with stone anchor towers */}
          <path d="M -60 880 L 190 890 L 170 1000 L 230 1150 L 150 1360 L 200 2000 L -60 2000 Z" fill="#C98E62" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          <path d="M 1140 860 L 890 870 L 920 990 L 860 1140 L 940 1370 L 880 2000 L 1140 2000 Z" fill="#BC8156" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          {[[-20, 1010, 190, 1040], [10, 1180, 200, 1200], [-20, 1400, 150, 1430], [900, 1010, 1100, 980], [880, 1200, 1100, 1180], [950, 1420, 1100, 1400]].map(([a, b, c, d], i) => (
            <path key={i} d={`M ${a} ${b} L ${c} ${d}`} stroke="#7E4E30" strokeWidth={7} opacity={0.6} strokeLinecap="round" />
          ))}
          <IncaWall x={40} y={720} w={120} h={176} size={58} seed="gba" />
          <IncaWall x={920} y={700} w={120} h={176} size={58} seed="gbb" />
          <WindLines frame={f} dir={1} count={6} opacity={0.45} y0={900} y1={1300} />
        </Svg>
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 17. Map: a day and a night of running, sun and moon wheeling overhead ----------
export const SpeedMap: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const t = lerp(f, 2, dur - 4, 0.02, 0.62);
  const [x, y] = routeAt(t);
  const ang = lerp(f, 0, dur, -60, 200, (k) => k);
  const night = interpolate(ang, [80, 120], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <AndesMap width={W} height={H} frame={f} progress={t} huts={1} hutCount={14} cam={[540, 800, 1.06]}>
        {[1, 2, 3, 4].map((i) => {
          const [gx, gy] = routeAt(Math.max(0.02, t - i * 0.03));
          return <circle key={i} cx={gx} cy={gy} r={20 - i * 3} fill="#FFE27A" opacity={0.7 - i * 0.14} />;
        })}
        <MapRunner x={x} y={y - 6} frame={f} s={0.5} outfit={TEAM[Math.floor(t * 14) % 4]} />
      </AndesMap>
      <AbsoluteFill style={{background: "#14205A", opacity: night * 0.42, mixBlendMode: "multiply"}} />
      <Svg>
        {/* day-and-night dial */}
        <g transform="translate(250 660) scale(1.05)">
          <circle r={128} fill="#F6E7C4" stroke={INK} strokeWidth={9} />
          <path d="M -112 0 A 112 112 0 0 1 112 0 Z" fill="#7CC4EA" stroke={INK} strokeWidth={5} />
          <path d="M -112 0 A 112 112 0 0 0 112 0 Z" fill="#22306A" stroke={INK} strokeWidth={5} />
          <g transform={`rotate(${ang})`}>
            <circle cx={0} cy={-68} r={27} fill="#FFD84A" stroke={INK} strokeWidth={6} />
            <path d="M 14 88 A 27 27 0 1 1 14 44 A 21 21 0 1 0 14 88 Z" fill="#FFF8E0" stroke={INK} strokeWidth={5} />
          </g>
          <circle r={13} fill={palette.crimson} stroke={INK} strokeWidth={5} />
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 18. A Jesuit writes it down in a sunlit room ----------
export const PriestWrites: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const ink = lerp(f, 4, dur, 0, 1, (k) => k);
  return (
    <AbsoluteFill style={{background: "#F1E3C6"}}>
      <Cam dur={dur} from={1.02} to={1.12} origin="50% 55%">
        <Svg>
          <rect x={-60} y={-60} width={W + 120} height={1400} fill="#F1E3C6" />
          <rect x={-60} y={1060} width={W + 120} height={300} fill="#D8B98A" />
          {/* arcade window onto the mountains */}
          <defs>
            <clipPath id="pw-arch">
              <path d="M 560 1000 L 560 640 Q 560 440 760 440 Q 960 440 960 640 L 960 1000 Z" />
            </clipPath>
          </defs>
          <g clipPath="url(#pw-arch)">
            <HighSky width={W} height={H} id="pw" frame={f} sunX={860} sunY={560} clouds={false} />
            <Peaks y={960} width={W} h={300} seed="pw1" n={5} />
            <ellipse cx={600 + f} cy={700} rx={90} ry={18} fill="#FFFFFF" />
          </g>
          <path d="M 560 1000 L 560 640 Q 560 440 760 440 Q 960 440 960 640 L 960 1000 Z" fill="none" stroke={INK} strokeWidth={9} />
          <path d="M 530 1010 L 530 640 Q 530 410 760 410 Q 990 410 990 640 L 990 1010" fill="none" stroke="#B4926A" strokeWidth={26} />
          <path d="M 640 1240 L 960 1000 L 560 1000 L 100 1330 Z" fill="#FFF6D8" opacity={0.6} />
          {/* bookshelf */}
          <rect x={60} y={560} width={300} height={24} fill="#7A4A2C" stroke={INK} strokeWidth={6} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={76 + i * 44} y={560 - 96 - (i % 3) * 18} width={38} height={96 + (i % 3) * 18} fill={["#8E2A22", "#2F6A5A", "#C98E4A", "#3A4A7A", "#7A4A2C", "#8E2A22"][i]} stroke={INK} strokeWidth={5} />
          ))}
          <Character x={400} y={1290} scale={1.45} outfit={{coat: "#1E1C20", coatTrim: "#3A3840", hair: "#6A5A4C", beard: "pointed", skin: "#F0CDA8"}} expression="thinking" look={0.5} blink={blinkAt(f, 14)} holding="quill" frame={f} pose={{armFrontUpper: 58 + Math.sin(f / 3) * 4, armFrontLower: 36 + Math.cos(f / 3) * 6, armBackUpper: 30, armBackLower: 50, bodyLean: 8, headTilt: 6, bob: breathe(f)}} />
          <path d="M 362 860 L 438 860 L 420 884 L 380 884 Z" fill={palette.white} stroke={INK} strokeWidth={5} />
          {/* desk */}
          <path d="M 180 1120 L 1120 1120 L 1120 1180 L 180 1180 Z" fill="#8A5A34" stroke={INK} strokeWidth={8} />
          <rect x={220} y={1180} width={900} height={800} fill="#6E4526" stroke={INK} strokeWidth={8} />
          {/* big open page with a fish sketch */}
          <g transform="translate(790 1040) rotate(-4)">
            <path d="M -200 90 L -170 -170 L 210 -170 L 240 90 Z" fill="#FBF1D8" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
            <Fish x={20} y={-96} s={0.72} color="#B8A98C" />
            {[-30, 0, 30, 60].map((yy, i) => (
              <path key={yy} d={`M ${-160 - i * 4} ${yy} q 20 -10 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0`} stroke="#4A3626" strokeWidth={6} fill="none" strokeDasharray="330" strokeDashoffset={330 * (1 - Math.max(0, Math.min(1, ink * 4 - i)))} />
            ))}
          </g>
          {/* writing hand and quill moving over the page */}
          <g transform={`translate(${650 + ((ink * 4) % 1) * 260} ${1022 + Math.min(3, Math.floor(ink * 4)) * 26})`}>
            <path d="M -90 60 L 0 14" stroke={INK} strokeWidth={26} strokeLinecap="round" />
            <circle cx={0} cy={10} r={19} fill="#F0CDA8" stroke={INK} strokeWidth={6} />
            <path d="M 0 14 L 30 -60 Q 78 -130 70 -200 Q 18 -150 14 -70 Z" fill={palette.white} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          </g>
          <path d="M 1000 1120 L 1008 1056 L 1062 1056 L 1070 1120 Z" fill="#2A2A30" stroke={INK} strokeWidth={6} />
        </Svg>
        <Glow x={780} y={700} r={460} color="#FFF2C0" intensity={0.35} />
      </Cam>
      <Vignette strength={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 19. Map: the last leg into Cusco ----------
export const ArrivalMap: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const arr = Math.round(dur * 0.55);
  const t = lerp(f, 0, arr, 0.62, 0.87, easeOut);
  const [x, y] = routeAt(t);
  const done = f >= arr;
  return (
    <AbsoluteFill>
      <AndesMap width={W} height={H} frame={f} progress={t} huts={1} hutCount={14} cam={[lerp(f, 0, arr, 700, QX - 90), lerp(f, 0, arr, 640, QY - 10), lerp(f, 0, arr, 1.4, 1.95)]}>
        {done &&
          new Array(16).fill(0).map((_, i) => {
            const k = Math.min(1, (f - arr) / 26);
            const a = (i / 16) * 6.283;
            return <rect key={i} x={QX + Math.cos(a) * (90 + k * 190) - 7} y={QY - 60 + Math.sin(a) * (50 + k * 170) + k * k * 80} width={14} height={14} fill={["#F6E05E", "#C2342B", "#FFFDF7", "#1F7F93"][i % 4]} stroke={INK} strokeWidth={3} transform={`rotate(${f * 9 + i * 30} ${QX + Math.cos(a) * (50 + k * 190)} ${QY + Math.sin(a) * (50 + k * 170)})`} opacity={1 - k * 0.7} />;
          })}
        <MapRunner x={x - 6} y={y} frame={f} s={0.5} outfit={CHASKI} still={done} />
        {done && <Fish x={QX + 56} y={QY - 130 - Math.abs(Math.sin((f - arr) / 7)) * 30} s={0.7} flop={Math.sin(f / 2.4) * 16} />}
      </AndesMap>
    </AbsoluteFill>
  );
};

// ---------- 20. The side job: basket set down, the real cargo picked up ----------
export const SideJob: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const sw = Math.round(dur * 0.45);
  const k = f >= sw;
  return (
    <AbsoluteFill style={{background: AND.sky0}}>
      <Cam dur={dur} from={1.0} to={1.08} origin="50% 55%">
        <Svg>
          <HighSky width={W} height={H} id="sj" frame={f} sunX={200} sunY={330} />
          <Peaks y={900} width={W} h={400} seed="sj1" n={4} />
          <Terraces x={860} y={1080} w={620} n={5} step={54} seed="sj" />
          <Slope d="M -60 1080 Q 400 1000 1140 1090 L 1140 2000 L -60 2000 Z" color={AND.hill} />
          <Character x={520} y={1310} scale={1.5} outfit={CHASKI4} expression={k ? "smug" : "neutral"} blink={blinkAt(f, 22)} look={k ? 0.6 : -0.4} holding={k ? "khipu" : "none"} frame={f} pose={{armFrontUpper: k ? 92 : 30, armFrontLower: k ? 28 : 20, armBackUpper: k ? -20 : -58, armBackLower: k ? 10 : -10, bob: breathe(f)}} />
          <g transform={`translate(250 ${k ? 1290 : lerp(f, 0, sw, 1080, 1290)}) scale(1.75)`}>
            <path d="M 6 -34 Q 20 -78 2 -100 L 30 -84 L 56 -104 Q 46 -70 34 -32 Z" fill="#9FC4D2" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
            <path d="M -42 -36 L 50 -36 L 40 42 Q 4 54 -32 42 Z" fill="#C98E4A" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            <path d="M -38 -14 L 46 -14 M -35 10 L 43 10 M -16 -34 L -10 44 M 8 -34 L 8 46 M 30 -34 L 24 44" stroke="#7E5028" strokeWidth={5} />
          </g>
          <Ichu y={1400} width={W} frame={f} n={14} seed="sj" s={1.2} spread={220} />
        </Svg>
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};

// ---------- 21. The message passes mouth to ear, repeated until it sticks ----------
export const LearnedByHeart: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const talkA = Math.abs(Math.sin(f / 2.4)) * (f % 44 < 24 ? 1 : 0);
  const talkB = Math.abs(Math.sin(f / 2.4)) * (f % 44 >= 24 ? 1 : 0);
  const glyphs = ["sun", "peak", "corn", "star"];
  const G: React.FC<{k: string}> = ({k}) =>
    k === "sun" ? (
      <g>
        <circle r={20} fill={palette.gold} stroke={INK} strokeWidth={5} />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <path key={a} d="M 0 -27 L 0 -37" transform={`rotate(${a})`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
        ))}
      </g>
    ) : k === "peak" ? (
      <path d="M -36 24 L -6 -30 L 10 -6 L 18 -16 L 38 24 Z" fill="#8FA2C6" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    ) : k === "corn" ? (
      <g>
        <ellipse rx={15} ry={32} fill={palette.gold} stroke={INK} strokeWidth={5} />
        <path d="M -14 8 Q -34 14 -24 34 L 0 32 Q 0 14 -14 8 M 14 8 Q 34 14 24 34 L 0 32" fill="#6F8A3C" stroke={INK} strokeWidth={5} />
      </g>
    ) : (
      <path d="M 0 -34 L 10 -10 L 34 0 L 10 10 L 0 34 L -10 10 L -34 0 L -10 -10 Z" fill={palette.crimson} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    );
  const bubble = (cx: number, flip: 1 | -1, on: boolean) => (
    <g transform={`translate(${cx} 540) scale(${on ? 1 : 0.88})`} opacity={on ? 1 : 0.5}>
      <path d={`M ${-30 * flip} 84 L ${-40 * flip} 190 L ${40 * flip} 88 Z`} fill={palette.white} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <rect x={-225} y={-96} width={450} height={186} rx={80} fill={palette.white} stroke={INK} strokeWidth={7} />
      <rect x={-60} y={70} width={100} height={16} fill={palette.white} />
      {glyphs.map((g, i) => (
        <g key={g} transform={`translate(${-150 + i * 100} ${-4 + Math.sin(f / 5 + i) * 5})`}>
          <G k={g} />
        </g>
      ))}
    </g>
  );
  return (
    <AbsoluteFill style={{background: AND.sky0}}>
      <Cam dur={dur} from={1.02} to={1.1} origin="50% 50%">
        <Svg>
          <HighSky width={W} height={H} id="lh" frame={f} mood="gold" sunX={540} sunY={860} />
          <Peaks y={1000} width={W} h={330} seed="lh1" n={5} color="#8A5A86" shade="#6A4070" />
          <Slope d="M -60 1040 Q 400 980 1140 1050 L 1140 2000 L -60 2000 Z" color="#8E7A42" />
          <RoadStrip y={1230} width={W} h={150} />
          {bubble(300, 1, f % 44 < 24)}
          {bubble(790, -1, f % 44 >= 24)}
          <Character x={340} y={1310} scale={1.32} outfit={CHASKI} expression="determined" talk={talkA} blink={blinkAt(f, 9)} look={0.7} pose={{armFrontUpper: 70, armFrontLower: 30, bodyLean: 5, bob: breathe(f)}} />
          <Character x={750} y={1310} scale={1.32} facing={-1} outfit={CHASKI2} expression="thinking" talk={talkB} blink={blinkAt(f, 31)} look={0.7} pose={{armFrontUpper: 150, armFrontLower: 60, bob: breathe(f, 6)}} />
          <Ichu y={1440} width={W} frame={f} n={14} seed="lh" s={1.2} spread={200} />
        </Svg>
      </Cam>
      <Vignette strength={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 22. Khipu unrolled, filling the frame ----------
export const KhipuHero: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const r = interpolate(f, [0, Math.max(14, dur * 0.5)], [0.15, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#5C2F24"}}>
      <Cam dur={dur} from={1.0} to={1.1} origin="50% 42%">
        <Svg>
          <rect x={-60} y={-60} width={W + 120} height={H + 120} fill="#7C3A2C" />
          {/* woven cloth backdrop */}
          {new Array(16).fill(0).map((_, r2) =>
            new Array(8).fill(0).map((__, c) => (
              <path key={`${r2}${c}`} d={`M ${c * 160 - 40 + (r2 % 2) * 80} ${r2 * 130 - 20} l 46 -46 l 46 46 l -46 46 Z`} fill={r2 % 2 ? "#8E4A34" : "#6A2E24"} stroke="#4A1E18" strokeWidth={5} />
            )),
          )}
          <Khipu x={540} y={520} w={900} h={760} pendants={autoPendants(17, "kh")} frame={f} thick={19} sway={18} reveal={r} />
          {/* hands holding the main cord */}
          {[60, 1020].map((x, i) => (
            <g key={x}>
              <path d={`M ${i ? 1160 : -80} 700 L ${x} 530`} stroke={INK} strokeWidth={74} strokeLinecap="round" />
              <path d={`M ${i ? 1160 : -80} 700 L ${x} 530`} stroke={SKIN_A} strokeWidth={58} strokeLinecap="round" />
              <circle cx={x} cy={524} r={44} fill={SKIN_A} stroke={INK} strokeWidth={8} />
            </g>
          ))}
        </Svg>
        <Glow x={540} y={760} r={620} color="#FFE2A0" intensity={0.28} />
      </Cam>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};

// ---------- 23. A museum wall of khipus ----------
export const MuseumCase: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const pan = lerp(f, 0, dur, 0, -150);
  return (
    <AbsoluteFill style={{background: "#26323E"}}>
      <Cam dur={dur} from={1.1} to={1.02}>
        <Svg>
          <rect x={-60} y={-60} width={W + 120} height={H + 120} fill="#2C3A48" />
          <g transform={`translate(${pan} 0)`}>
            {[0, 1, 2, 3].map((c) =>
              [0, 1].map((r) => {
                const x = 170 + c * 330;
                const y = 440 + r * 420;
                return (
                  <g key={`${c}${r}`}>
                    <path d={`M ${x - 90} ${y - 90} L ${x + 90} ${y - 90} L ${x + 150} ${y + 310} L ${x - 150} ${y + 310} Z`} fill="#FFF2C8" opacity={0.12} />
                    <rect x={x - 145} y={y - 60} width={290} height={370} rx={8} fill="#F1E8D6" stroke={INK} strokeWidth={8} />
                    <Khipu x={x} y={y - 6} w={210} h={270} pendants={autoPendants(9, `m${c}${r}`)} frame={f} thick={8} sway={4} />
                    <path d={`M ${x - 130} ${y + 290} L ${x - 20 + ((f * 3 + c * 40) % 120)} ${y - 50}`} stroke="#FFFFFF" strokeWidth={16} opacity={0.16} />
                  </g>
                );
              }),
            )}
          </g>
          <rect x={-60} y={1290} width={W + 120} height={700} fill="#8A7050" stroke={INK} strokeWidth={8} />
          <path d="M -60 1340 L 1140 1340 M -60 1450 L 1140 1450 M -60 1600 L 1140 1600" stroke="#6E5638" strokeWidth={6} />
          <Character x={300} y={1420} scale={0.98} outfit={{coat: "#2F7A8A", coatTrim: "#1C4E5A", hair: "#3A2418", skin: "#E9C29A"}} expression="shocked" blink={blinkAt(f, 5)} look={0.6} pose={{armFrontUpper: 120, armFrontLower: 10, bob: breathe(f), headTilt: -8}} />
          <Character x={790} y={1430} scale={0.8} facing={-1} outfit={{coat: "#D69E2E", coatTrim: "#8E3318", hair: "#1E1612", skin: "#9A6440"}} expression="happy" blink={blinkAt(f, 25)} pose={{armFrontUpper: 30, bob: breathe(f, 8), headTilt: -8}} />
        </Svg>
        <Glow x={540} y={500} r={620} color="#FFF0C8" intensity={0.22} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 24. One cord read as a number: 3 hundreds, 5 tens, 2 ones ----------
export const KnotNumbers: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const pend: Pendant[] = [{color: "#E8C98A", len: 1, knots: [[0.08, 3], [0.4, 5]], long: 2}];
  const rows: [string, number, number][] = [
    ["3", 557, 0.12],
    ["5", 866, 0.3],
    ["2", 1096, 0.48],
  ];
  return (
    <AbsoluteFill style={{background: "#143C46"}}>
      <Cam dur={dur} from={1.0} to={1.06} origin="50% 45%">
        <Svg>
          <rect x={-60} y={-60} width={W + 120} height={H + 120} fill="#1B4C58" />
          {new Array(10).fill(0).map((_, i) => (
            <path key={i} d={`M -60 ${200 + i * 150} L 1140 ${140 + i * 150}`} stroke="#235C6A" strokeWidth={30} />
          ))}
          <g opacity={0.35}>
            <Khipu x={540} y={440} w={1000} h={760} pendants={autoPendants(11, "kn").map((p, i) => (i > 1 && i < 5 ? {...p, len: 0.01, knots: [], long: 0} : p))} frame={f} thick={16} sway={12} />
          </g>
          <Khipu x={370} y={440} w={20} h={800} pendants={pend} frame={f} thick={34} sway={14} />
          <path d="M -60 440 L 1140 440" stroke={INK} strokeWidth={76} />
          <path d="M -60 440 L 1140 440" stroke="#D9B77E" strokeWidth={60} />
          <path d="M -60 440 L 1140 440" stroke="#8A6534" strokeWidth={16} strokeDasharray="20 26" />
          {rows.map(([d, y, at]) => {
            const k = interpolate(f, [dur * at, dur * at + 7], [0, 1], {...clamp, easing: easeOut});
            return (
              <g key={d} opacity={k}>
                <path d={`M 470 ${y} L ${470 + 130 * k} ${y}`} stroke={palette.gold} strokeWidth={12} strokeLinecap="round" />
                <text x={720} y={y + 66} textAnchor="middle" fontFamily={fonts.caption} fontWeight={900} fontSize={190 * (0.6 + 0.4 * k)} fill={palette.gold} stroke={INK} strokeWidth={22} paintOrder="stroke">
                  {d}
                </text>
              </g>
            );
          })}
        </Svg>
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 25. The cords nobody can read: a researcher, a glowing khipu, question marks ----------
export const UnreadCords: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const rd = beats.read ?? Math.round(dur * 0.7);
  const glow = interpolate(f, [6, 30], [0, 1], clamp) * (0.65 + 0.35 * Math.sin(f / 6));
  const pend = autoPendants(13, "uq").map((p, i) => ({...p, knots: [[0.18 + ((i * 7) % 5) * 0.09, 1 + (i % 3)], [0.56 + ((i * 3) % 4) * 0.06, 1 + ((i * 2) % 3)]] as [number, number][], long: 0, glow}));
  return (
    <AbsoluteFill style={{background: "#0E1630"}}>
      <Cam dur={dur} from={1.0} to={1.12} origin="50% 45%">
        <Svg>
          <rect x={-60} y={-60} width={W + 120} height={H + 120} fill="#141D3E" />
          {new Array(50).fill(0).map((_, i) => (
            <circle key={i} cx={random(`ux${i}`) * W} cy={((random(`uy${i}`) * 1700 - f * (0.6 + random(`uv${i}`))) % 1700 + 1700) % 1700} r={2 + random(`ur${i}`) * 4} fill="#FFE9B0" opacity={0.3 + 0.3 * Math.sin(f / 10 + i)} />
          ))}
          <Khipu x={540} y={470} w={860} h={520} pendants={pend} frame={f} thick={16} sway={22} />
          {/* story pictures try to form in the cords, then dissolve into question marks */}
          {[230, 540, 850].map((x, i) => {
            const k = interpolate(f, [rd - 14 + i * 5, rd - 4 + i * 5], [0, 1], {...clamp, easing: easeOut});
            return (
              <text key={x} x={x} y={860 - (i % 2) * 90 + Math.sin(f / 9 + i) * 12} textAnchor="middle" fontFamily={fonts.label} fontWeight={900} fontSize={250 * (0.5 + 0.5 * k)} fill={palette.gold} stroke={INK} strokeWidth={24} paintOrder="stroke" opacity={k} transform={`rotate(${(i - 1) * 9} ${x} 800)`}>
                ?
              </text>
            );
          })}
          <Character x={400} y={1420} scale={1.05} outfit={{coat: "#E7E2D6", coatTrim: "#8C8778", hair: "#5A3A28", skin: "#F1CFAA"}} expression={f > rd ? "sad" : "thinking"} look={0.2} blink={blinkAt(f, 18)} pose={{armFrontUpper: 130, armFrontLower: 70, headTilt: -10, bob: breathe(f)}} />
          <Character x={720} y={1430} scale={1.0} facing={-1} outfit={{coat: "#3E5A8A", coatTrim: "#26385A", hair: "#17110D", skin: "#A2673F"}} expression="thinking" look={0.3} blink={blinkAt(f, 50)} pose={{armFrontUpper: 150, armFrontLower: 40, headTilt: -10, bob: breathe(f, 7)}} />
        </Svg>
        <Glow x={540} y={760} r={620} color="#FFD98A" intensity={0.25 + glow * 0.2} />
      </Cam>
      <Vignette strength={0.6} />
    </AbsoluteFill>
  );
};

// ---------- 26. Map: the whole run in one sweep ----------
export const TwoDaysMap: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const t = lerp(f, 0, dur * 0.8, 0, 0.97);
  const [x, y] = routeAt(t);
  return (
    <AbsoluteFill>
      <AndesMap width={W} height={H} frame={f} progress={Math.max(0.001, t)} huts={1} hutCount={14} cam={[540, 800, lerp(f, 0, dur, 1.18, 1.0)]}>
        <circle cx={x} cy={y} r={42} fill="#FFE27A" opacity={0.5} />
        <Fish x={x} y={y - 34} s={0.66} rot={-46} flop={Math.sin(f / 2) * 16} />
      </AndesMap>
    </AbsoluteFill>
  );
};

// ---------- 27. Golden ridge: a runner with a khipu, still going ----------
export const StillRunning: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const w = beats.way ?? Math.round(dur * 0.6);
  const x = lerp(f, 0, dur, 200, 720, (k) => k);
  return (
    <AbsoluteFill style={{background: "#5A3A7A"}}>
      <Cam dur={dur} from={1.12} to={1.0} origin="50% 50%">
        <Svg>
          <HighSky width={W} height={H} id="sr" frame={f} mood="gold" sunX={560} sunY={760} />
          <Peaks y={1040} width={W} h={400} seed="sr1" n={5} color="#7A4A7E" shade="#5A3266" shift={-f * 0.35} />
          <Peaks y={1130} width={W} h={250} seed="sr2" n={6} color="#5E3A5E" shade="#44284A" snow={0} shift={-f * 0.7} />
          <Condor x={lerp(f, 0, dur, 940, 760)} y={560 + Math.sin(f / 14) * 12} s={0.8} frame={f} />
          <Slope d="M -60 1240 Q 300 1190 640 1200 Q 900 1210 1140 1160 L 1140 2000 L -60 2000 Z" color="#4A3A34" />
          <path d="M -60 1262 Q 300 1212 640 1222 Q 900 1232 1140 1182" stroke="#D9A860" strokeWidth={22} fill="none" />
          <Hut x={930} y={1214} s={0.55} lit={0.9} seed="srh" />
          <Character x={x} y={1240 - Math.sin((x / W) * 3) * 26} scale={1.12} outfit={CHASKI} holding="khipu" frame={f} expression={f > w ? "happy" : "determined"} pose={{...runPose(f, 0, 0.95), armFrontUpper: 96, armFrontLower: 26}} />
          <Ichu y={1330} width={W} frame={f} n={20} seed="sr" s={1.3} spread={200} />
        </Svg>
        <Glow x={560} y={760} r={560} color="#FFD27A" intensity={0.5} />
        <Glow x={930} y={1180} r={170} color="#FFB347" intensity={0.5} />
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};
