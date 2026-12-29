import React from "react";
import {AbsoluteFill, interpolate, random, useCurrentFrame} from "remotion";
import {Character, blinkAt, breathe, walkPose} from "../../components/Character";
import {Peaks} from "../../components/Andes";
import {
  ARCHAEOLOGIST,
  Basket,
  CanalGate,
  Cobble,
  Dust,
  FARMER_TODAY,
  Field,
  FieldPage,
  FunnelAngle,
  FunnelSection,
  FunnelTop,
  Gallery,
  Geoglyph,
  Ground,
  Heat,
  Hills,
  Huarango,
  NAZCA_BUILDER,
  NAZCA_BUILDER3,
  NZ,
  NoonSky,
  Pampa,
  Satellite,
  SmallPlane,
  Strata,
  TOURIST,
  WORKER_87,
  WORKER_87B,
} from "../../components/Nazca";
import {Glow, Vignette} from "../../components/Finish";
import {INK, fonts, palette} from "../../style/theme";
import {Cam, H, Svg, W, WindLines, clamp, easeInOut, easeOut, lerp, type SceneProps} from "../armada/kit";

const Backdrop: React.FC<{f: number; dur: number; id: string; horizon?: number; mood?: "noon" | "gold"; sunX?: number; sunY?: number}> = ({f, dur, id, horizon = 620, mood = "noon", sunX = 820, sunY = 260}) => (
  <g>
    <NoonSky w={W} h={H} id={id} frame={f} sunX={sunX} sunY={sunY} mood={mood} />
    <Peaks y={horizon - 50} width={W} h={240} seed={`${id}pk`} n={4} color={mood === "gold" ? "#B78A8A" : "#C7A68C"} shade={mood === "gold" ? "#946C78" : "#A98A72"} snow={0} shift={lerp(f, 0, dur, 10, -10)} />
    <Hills y={horizon} w={W} amp={150} color={mood === "gold" ? "#C98A62" : NZ.hillFar} shade={NZ.hill} seed={`${id}h1`} n={3} />
    <Ground y={horizon + 20} w={W} h={H - horizon} seed={`${id}g`} color={mood === "gold" ? "#E8B47A" : NZ.sand} />
  </g>
);

// Point on the modern spiral wall of a FunnelAngle (same geometry), t 0..1 from the rim down.
const spiralPoint = (x: number, y: number, rx: number, t: number, tilt = 0.34): [number, number] => {
  const depth = rx * (tilt - 0.08);
  const a = -Math.PI / 2 + t * Math.PI * 2 * 2.2;
  const r = rx * (0.98 - 0.78 * t);
  return [x + Math.cos(a) * r, y + depth * t + Math.sin(a) * r * tilt];
};

// ---------- 12. Why such giant funnels? Three from the air, a question in the dust ----------
export const WhyFunnels: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const q = interpolate(f, [4, 26], [0, 1], {...clamp, easing: easeInOut});
  return (
    <AbsoluteFill style={{background: NZ.sand}}>
      <Cam dur={dur} from={1.12} to={1.0} origin="50% 50%">
        <Svg>
          <g transform={`rotate(${lerp(f, 0, dur, -6, 4)} 540 900)`}>
            <Ground y={-400} w={W} h={H + 600} seed="wf" n={180} />
            <path d="M 160 1500 L 900 360" stroke="#C99A62" strokeWidth={40} strokeDasharray="2 50" strokeLinecap="round" opacity={0.7} />
            <FunnelTop x={260} y={1340} r={200} seed="wf1" frame={f} rings={5} />
            <FunnelTop x={540} y={900} r={240} seed="wf2" frame={f} rings={6} />
            <FunnelTop x={810} y={480} r={170} seed="wf3" frame={f} rings={5} />
          </g>
          <path d="M 760 1180 Q 760 1060 880 1060 Q 1000 1060 1000 1170 Q 1000 1250 900 1280 L 900 1360" stroke="#9A6A3A" strokeWidth={30} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${q} 1`} />
          <circle cx={900} cy={1440} r={22 * q} fill="#9A6A3A" />
        </Svg>
        <Glow x={540} y={900} r={600} color="#FFF8DC" intensity={0.2} />
      </Cam>
      <Vignette strength={0.42} />
    </AbsoluteFill>
  );
};

// ---------- 13. First, they're doors: a worker climbs down the side of a funnel ----------
export const FunnelDoor: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, dur], [0.05, 0.85], clamp);
  // path down the far wall: from rim (upper left) toward the hole
  const cx = 540;
  const cy = 860;
  const rx = 520;
  const px = cx - rx * 0.62 * (1 - t) - 20;
  const py = cy - rx * 0.24 * (1 - t) + rx * 0.2 * t;
  const sc = 0.95 - 0.5 * t;
  return (
    <AbsoluteFill>
      <Cam dur={dur} from={1.0} to={1.12} origin="44% 50%">
        <Svg>
          <Backdrop f={f} dur={dur} id="fd" horizon={520} sunX={900} sunY={200} />
          <FunnelAngle x={cx} y={cy} rx={rx} seed="fd1" levels={7} tilt={0.4} glint={1} frame={f} />
          <Character x={px} y={py} scale={sc} outfit={NAZCA_BUILDER} expression="determined" blink={blinkAt(f, 22)} facing={1} pose={{...walkPose(f, 0.7), bodyLean: -6}} />
          <g transform={`translate(${px - 50 * sc} ${py - 250 * sc}) scale(${sc * 0.9})`}>
            <Basket x={0} y={0} s={1} />
          </g>
          <Huarango x={980} y={640} s={0.6} frame={f} />
        </Svg>
        <Glow x={900} y={200} r={460} color="#FFF8DC" intensity={0.35} />
      </Cam>
      <Vignette strength={0.36} />
    </AbsoluteFill>
  );
};

const crouch = (f: number, k: number, scoop: number) => ({
  legFrontUpper: 80,
  legFrontLower: -120,
  legBackUpper: 60,
  legBackLower: -110,
  bodyLean: 34,
  bob: 64,
  headTilt: -8,
  armFrontUpper: 80 + Math.sin(f / 5 + k) * 26 * scoop,
  armFrontLower: 30,
  armBackUpper: 60 + Math.cos(f / 5 + k) * 20 * scoop,
  armBackLower: 30,
});

// ---------- 14. The yearly cleaning, inside the low tunnel ----------
export const TunnelClean: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const b = beats.scoop ?? 10;
  const full = interpolate(f, [b, b + 30], [0.1, 1], clamp);
  return (
    <AbsoluteFill style={{background: "#1E140E"}}>
      <Cam dur={dur} from={1.06} to={1.0} origin="50% 55%">
        <Svg>
          <rect x={0} y={0} width={W} height={H} fill="#3A2A1E" />
          {new Array(50).fill(0).map((_, i) => (
            <Cobble key={i} x={random(`tcx${i}`) * W} y={random(`tcy${i}`) * 440} r={30} seed={`tcc${i}`} shade={1} />
          ))}
          {/* light shaft from the funnel above */}
          <path d="M 440 0 L 640 0 L 760 620 L 320 620 Z" fill="#FFF1C8" opacity={0.18} />
          <Gallery x0={-60} x1={W + 60} y={480} h={560} frame={f} seed="tcg" water={1.4} />
          <rect x={430} y={458} width={220} height={30} fill="#FFF1C8" opacity={0.5} />
          {/* silt heaps */}
          <ellipse cx={330} cy={1020} rx={170} ry={40} fill={NZ.sandMid} stroke={INK} strokeWidth={4} />
          <ellipse cx={800} cy={1026} rx={130} ry={34} fill={NZ.sandMid} stroke={INK} strokeWidth={4} />
          <Character x={360} y={1030} scale={1.2} outfit={NAZCA_BUILDER3} expression="determined" blink={blinkAt(f, 14)} facing={1} pose={crouch(f, 0, 1)} />
          <Basket x={600} y={1040} s={1.2} full={full} />
          <Character x={860} y={1036} scale={1.15} outfit={NAZCA_BUILDER} expression="happy" blink={blinkAt(f, 55)} facing={-1} pose={crouch(f, 2, 1)} />
          {[0, 1, 2, 3].map((i) => {
            const tt = ((f + i * 11) % 30) / 30;
            return <circle key={i} cx={520 + i * 40} cy={950 - tt * 120} r={8 * (1 - tt) + 2} fill={NZ.sandMid} opacity={1 - tt} />;
          })}
        </Svg>
        <Glow x={540} y={500} r={420} color="#FFE8B0" intensity={0.45} />
      </Cam>
      <Vignette strength={0.6} />
    </AbsoluteFill>
  );
};

// ---------- 15. One team, using satellite images ----------
export const SatelliteView: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const sx = lerp(f, 0, dur, 200, 860, (t) => t);
  const scan = interpolate(f, [10, 22], [0, 1], clamp);
  const inset = interpolate(f, [dur * 0.35, dur * 0.55], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#060A18"}}>
      <Cam dur={dur} from={1.0} to={1.06} origin="50% 40%">
        <Svg>
          {new Array(120).fill(0).map((_, i) => (
            <circle key={i} cx={random(`svx${i}`) * W} cy={random(`svy${i}`) * 1200} r={1.5 + random(`svr${i}`) * 2.5} fill="#FFF8E0" opacity={0.3 + 0.6 * Math.abs(Math.sin(f / 13 + i))} />
          ))}
          {/* Earth limb */}
          <circle cx={540} cy={3080} r={2050} fill="#1E5FA8" stroke={INK} strokeWidth={8} />
          <path d="M 300 1110 Q 470 1060 700 1080 Q 790 1150 760 1300 Q 640 1380 430 1330 Q 330 1220 300 1110 Z" fill="#C99A62" stroke={INK} strokeWidth={6} />
          <path d="M 330 1120 Q 380 1240 460 1320" stroke="#6E8C3E" strokeWidth={14} fill="none" opacity={0.6} />
          <circle cx={540} cy={3100} r={2070} fill="none" stroke="#7FD0FF" strokeWidth={20} opacity={0.35} />
          {/* scan beam */}
          <path d={`M ${sx} 420 L ${sx - 140} 1400 L ${sx + 140} 1400 Z`} fill="#9FE8FF" opacity={0.16 * scan} />
          <path d={`M ${sx - 140} 1400 L ${sx + 140} 1400`} stroke="#9FE8FF" strokeWidth={6} opacity={0.6 * scan} />
          <Satellite x={sx} y={420} s={0.95} rot={-6} />
          {/* inset: the funnels as dots in a line */}
          <g opacity={inset} transform={`translate(640 ${760 - 30 * (1 - inset)})`}>
            <rect x={-20} y={0} width={380} height={300} rx={14} fill="#D8B888" stroke={INK} strokeWidth={6} />
            {new Array(24).fill(0).map((_, i) => (
              <circle key={i} cx={10 + random(`svi${i}`) * 320} cy={20 + random(`svj${i}`) * 260} r={3 + random(`svk${i}`) * 4} fill="#B08858" />
            ))}
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <circle key={i} cx={40 + i * 54} cy={240 - i * 36} r={14} fill="#4A2E1E" stroke="#F6E6C6" strokeWidth={4} />
            ))}
            <circle cx={202} cy={132} r={40 + Math.sin(f / 4) * 4} fill="none" stroke={palette.crimson} strokeWidth={6} />
          </g>
        </Svg>
      </Cam>
      <Vignette strength={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 16. The wind idea: air swirls into the funnel and pushes along the tunnel ----------
export const WindFunnel: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const b = beats.wind ?? 12;
  const gust = interpolate(f, [b - 10, b + 6], [0.3, 1], clamp);
  return (
    <AbsoluteFill>
      <Cam dur={dur} from={1.0} to={1.08} origin="50% 55%">
        <Svg>
          <NoonSky w={W} h={H} id="wn" frame={f} sunX={900} sunY={200} sunR={70} />
          <Hills y={600} w={W} amp={120} color={NZ.hillFar} shade={NZ.hill} seed="wnh" n={3} />
          <Strata w={W} surfaceY={620} aquiferY={1280} aquiferH={260} frame={f} seed="wns" />
          <FunnelSection cx={420} surfaceY={620} topW={340} botW={90} bottomY={1060} steps={5} seed="wnf" />
          <Gallery x0={-60} x1={W + 60} y={1080} h={150} frame={f} flow={1 + gust} seed="wng" />
          <WindLines frame={f} count={10} y0={300} y1={560} opacity={0.75 * gust} />
          {/* swirl into the funnel */}
          {[0, 1, 2].map((i) => {
            const off = -((f * 3 + i * 40) % 160);
            return (
              <path
                key={i}
                d={`M ${-40 + i * 30} ${380 + i * 50} Q 260 ${420 + i * 30} ${380 + i * 30} ${640 + i * 40} Q ${440 + i * 10} ${820 + i * 20} ${420} ${1020}`}
                stroke="#FFFDF7"
                strokeWidth={10}
                fill="none"
                strokeLinecap="round"
                strokeDasharray="70 90"
                strokeDashoffset={off}
                opacity={0.8 * gust}
              />
            );
          })}
          {/* arrows pushing along the tunnel */}
          {[0, 1, 2, 3].map((i) => {
            const x = 520 + (((f * 6 + i * 150) % 600) as number);
            return <path key={i} d={`M ${x} 1130 l 60 0 m -20 -20 l 20 20 l -20 20`} stroke="#FFFDF7" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.8 * gust} />;
          })}
          <Dust frame={f} w={W} y0={560} y1={640} count={18} seed="wnd" />
        </Svg>
        <Glow x={420} y={700} r={420} color="#FFF4D0" intensity={0.25} />
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};

// ---------- 17. And the spirals? ----------
export const SpiralsQuestion: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const pop = interpolate(f, [10, 20], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill>
      <Cam dur={dur} from={1.0} to={1.16} origin="50% 52%">
        <Svg>
          <Backdrop f={f} dur={dur} id="sq" horizon={460} sunX={160} sunY={180} />
          <FunnelAngle x={540} y={960} rx={520} seed="sq1" spiral={1} levels={7} tilt={0.42} glint={1} frame={f} />
          <g transform={`translate(860 560) scale(${pop}) rotate(${Math.sin(f / 8) * 6})`}>
            <circle cx={0} cy={0} r={90} fill={palette.parchment} stroke={INK} strokeWidth={7} />
            <text x={0} y={42} textAnchor="middle" fontFamily={fonts.label} fontWeight={700} fontSize={130} fill={palette.crimson}>
              ?
            </text>
          </g>
        </Svg>
        <Glow x={160} y={180} r={420} color="#FFF8DC" intensity={0.35} />
      </Cam>
      <Vignette strength={0.36} />
    </AbsoluteFill>
  );
};

// ---------- 18. 1987: spiral walls built so tourists can walk down more easily ----------
export const Tourists1987: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const b = beats.walk ?? Math.round(dur * 0.55);
  const build = interpolate(f, [0, b], [0.25, 1], {...clamp, easing: easeInOut});
  const walk = interpolate(f, [b - 6, dur], [0, 0.45], clamp);
  const cx = 540;
  const cy = 900;
  const rx = 470;
  const [tx, ty] = spiralPoint(cx, cy, rx, walk, 0.4);
  const ts = 0.62 - walk * 0.5;
  const lay = (Math.sin(f / 6) + 1) / 2;
  return (
    <AbsoluteFill>
      <Cam dur={dur} from={1.0} to={1.08} origin="50% 50%">
        <Svg>
          <Backdrop f={f} dur={dur} id="t8" horizon={500} sunX={880} sunY={210} />
          {/* 1980s pickup and a cement sack */}
          <g transform="translate(150 560)">
            <rect x={-110} y={-70} width={220} height={60} rx={10} fill="#E2E2DA" stroke={INK} strokeWidth={6} />
            <path d="M -10 -70 L 10 -120 L 90 -120 L 110 -70 Z" fill="#E2E2DA" stroke={INK} strokeWidth={6} />
            <rect x={26} y={-110} width={60} height={34} fill="#7FC4E8" stroke={INK} strokeWidth={4} />
            <circle cx={-60} cy={-6} r={24} fill={INK} />
            <circle cx={70} cy={-6} r={24} fill={INK} />
          </g>
          <FunnelAngle x={cx} y={cy} rx={rx} seed="t81" spiral={build} levels={7} tilt={0.4} glint={1} frame={f} />
          {/* workers on the rim placing cobbles */}
          <Character x={240} y={980} scale={0.82} outfit={WORKER_87} expression="determined" blink={blinkAt(f, 4)} facing={1} pose={{bodyLean: 28, armFrontUpper: 70 + lay * 30, armFrontLower: 30, armBackUpper: 50, armBackLower: 40, bob: breathe(f)}} />
          <Cobble x={340 + lay * 20} y={880 + lay * 20} r={18} seed="t8c" />
          <Character x={880} y={1010} scale={0.8} outfit={WORKER_87B} expression="happy" blink={blinkAt(f, 44)} facing={-1} pose={{armFrontUpper: 40, armFrontLower: 60, armBackUpper: -10, armBackLower: 20, bob: breathe(f, 7)}} />
          {/* a tourist walking down the finished spiral */}
          {f > b - 8 && (
            <Character x={tx} y={ty} scale={ts} outfit={TOURIST} expression="happy" blink={blinkAt(f, 17)} facing={tx < cx ? 1 : -1} holding="camera" frame={f} pose={walkPose(f, 0.8)} />
          )}
        </Svg>
        <Glow x={880} y={210} r={440} color="#FFF8DC" intensity={0.35} />
      </Cam>
      <Vignette strength={0.34} />
    </AbsoluteFill>
  );
};

// ---------- 19. The tunnels are the real wonder ----------
export const TunnelWonder: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const glow = 0.5 + 0.2 * Math.sin(f / 6);
  return (
    <AbsoluteFill>
      <Cam dur={dur} from={1.0} to={1.1} origin="50% 62%" dx={-30}>
        <Svg>
          <NoonSky w={W} h={H} id="tw" frame={f} sunX={180} sunY={220} sunR={70} />
          <Hills y={600} w={W} amp={120} color={NZ.hillFar} shade={NZ.hill} seed="twh" n={3} />
          <Strata w={W} surfaceY={700} aquiferY={1290} aquiferH={240} frame={f} seed="tws" />
          <Field yTop={600} yBot={690} x0={-60} x1={W + 60} frame={f} rows={3} seed="twf" />
          <Gallery x0={-60} x1={W + 60} y={1100} h={130} frame={f} flow={1.2} seed="twg" />
          <rect x={-60} y={1096} width={W + 120} height={138} fill="none" stroke="#9FE8FF" strokeWidth={12} opacity={glow} />
          {/* roots reaching down toward the water */}
          {[140, 360, 620, 880].map((x, i) => (
            <path key={i} d={`M ${x} 700 q ${(i % 2 ? 1 : -1) * 30} 120 0 ${200 + (i % 3) * 40} q ${(i % 2 ? -1 : 1) * 20} 60 0 100`} stroke="#6A4A2A" strokeWidth={5} fill="none" opacity={0.7} />
          ))}
        </Svg>
        <Glow x={540} y={1160} r={560} color="#7FD8FA" intensity={0.45} />
      </Cam>
      <Vignette strength={0.36} />
    </AbsoluteFill>
  );
};

// ---------- 20. A 1995 study: 36 still working ----------
export const Survey1995: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const b = beats.tally ?? Math.round(dur * 0.5);
  const marks = Math.round(interpolate(f, [4, b + 6], [0, 36], clamp));
  return (
    <AbsoluteFill>
      <Cam dur={dur} from={1.06} to={1.0} origin="50% 55%">
        <Svg>
          <Backdrop f={f} dur={dur} id="sv" horizon={640} sunX={860} sunY={230} />
          {/* 1990s field truck */}
          <g transform="translate(170 760) scale(0.9)">
            <rect x={-130} y={-80} width={260} height={70} rx={12} fill="#C9C2A6" stroke={INK} strokeWidth={6} />
            <path d="M -20 -80 L 0 -140 L 100 -140 L 128 -80 Z" fill="#C9C2A6" stroke={INK} strokeWidth={6} />
            <rect x={14} y={-130} width={74} height={40} fill="#7FC4E8" stroke={INK} strokeWidth={4} />
            <circle cx={-70} cy={-4} r={28} fill={INK} />
            <circle cx={84} cy={-4} r={28} fill={INK} />
          </g>
          <FunnelAngle x={430} y={1030} rx={330} seed="sv1" levels={6} tilt={0.38} glint={1} frame={f} />
          <path d="M 120 1000 L 760 1000" stroke="#F2C230" strokeWidth={8} strokeDasharray="30 12" />
          <Character x={850} y={1130} scale={1.0} outfit={ARCHAEOLOGIST} expression="happy" blink={blinkAt(f, 21)} facing={-1} holding="clipboard" frame={f} pose={{armFrontUpper: 70, armFrontLower: 70, armBackUpper: -10, armBackLower: 30, bob: breathe(f), headTilt: 6}} />
          {/* tally sheet */}
          <g transform="translate(560 300)">
            <FieldPage x={0} y={0} w={440} h={330} rot={3} />
            {new Array(marks).fill(0).map((_, i) => {
              const g = Math.floor(i / 5);
              const k = i % 5;
              const gx = 40 + (g % 4) * 96;
              const gy = 60 + Math.floor(g / 4) * 110;
              return k < 4 ? (
                <path key={i} d={`M ${gx + k * 18} ${gy} L ${gx + k * 18 + 4} ${gy + 70}`} stroke={palette.inkBrown} strokeWidth={7} strokeLinecap="round" />
              ) : (
                <path key={i} d={`M ${gx - 10} ${gy + 54} L ${gx + 72} ${gy + 14}`} stroke={palette.crimson} strokeWidth={7} strokeLinecap="round" />
              );
            })}
          </g>
        </Svg>
        <Glow x={860} y={230} r={420} color="#FFF8DC" intensity={0.35} />
      </Cam>
      <Vignette strength={0.32} />
    </AbsoluteFill>
  );
};

// ---------- 21. Farmers still use them today ----------
export const ModernFarmer: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const b = beats.gate ?? 8;
  const lift = interpolate(f, [b - 4, b + 14], [0, 1], {...clamp, easing: easeOut});
  const rush = interpolate(f, [b + 4, b + 40], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Cam dur={dur} from={1.08} to={1.0} origin="40% 60%">
        <Svg>
          <Backdrop f={f} dur={dur} id="mf" horizon={640} mood="gold" sunX={860} sunY={430} />
          <Field yTop={690} yBot={1000} x0={520} x1={W + 80} frame={f} kind="cotton" rows={4} seed="mff" />
          {/* stone-lined canal from the left */}
          <path d="M -60 1150 L 420 1150 L 420 1260 L -60 1260 Z" fill="#7A5A3A" stroke={INK} strokeWidth={6} />
          <rect x={-60} y={1170} width={480} height={70} fill={NZ.water} />
          {new Array(8).fill(0).map((_, i) => (
            <path key={i} d={`M ${((i * 70 + f * 4) % 480) - 60} 1200 q 14 -6 28 0`} stroke={NZ.waterLight} strokeWidth={4} fill="none" />
          ))}
          {new Array(10).fill(0).map((_, i) => (
            <Cobble key={i} x={-40 + i * 50} y={1146} r={16} seed={`mfc${i}`} />
          ))}
          {/* furrow beyond the gate */}
          <path d="M 470 1170 L 1140 1100 L 1140 1170 L 470 1240 Z" fill="#6A4A2A" stroke={INK} strokeWidth={5} />
          <path d={`M 470 1205 L ${470 + 670 * rush} ${1205 - 70 * rush}`} stroke={NZ.water} strokeWidth={34} strokeLinecap="round" opacity={rush > 0.02 ? 1 : 0} />
          <path d={`M 470 1205 L ${470 + 670 * rush} ${1205 - 70 * rush}`} stroke={NZ.waterLight} strokeWidth={6} strokeDasharray="20 30" strokeDashoffset={-f * 4} opacity={rush > 0.02 ? 0.8 : 0} />
          <CanalGate x={445} y={1250} lift={lift} s={0.9} />
          <Character x={300} y={1120} scale={1.15} outfit={FARMER_TODAY} expression={lift > 0.5 ? "happy" : "determined"} blink={blinkAt(f, 8)} facing={1} pose={{armFrontUpper: 120 + lift * 30, armFrontLower: -10, armBackUpper: 110 + lift * 20, armBackLower: 0, bodyLean: 8, bob: breathe(f)}} />
          <Huarango x={960} y={700} s={0.7} frame={f} />
        </Svg>
        <Glow x={860} y={430} r={600} color="#FFC878" intensity={0.45} />
      </Cam>
      <Vignette strength={0.36} />
    </AbsoluteFill>
  );
};

// ---------- 22. They were never art: from the famous geoglyph down to the working funnels ----------
export const NeverArt: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const mid = dur * 0.45;
  const x = interpolate(f, [mid - 6, mid + 10], [0, 1], {...clamp, easing: easeInOut});
  const ang = f / 22;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - x}}>
        <Cam dur={dur} from={1.0} to={1.3} origin="50% 46%">
          <Svg>
            <Pampa w={W} h={H} seed="nva" />
            <Geoglyph x={540} y={880} s={1.25} rot={-18} />
            <SmallPlane x={540 + Math.cos(ang) * 330} y={820 + Math.sin(ang) * 260} s={0.75} rot={Math.cos(ang) * 8} frame={f} flash={1} />
          </Svg>
        </Cam>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: x}}>
        <Cam dur={dur} from={1.12} to={1.0} origin="50% 60%">
          <Svg>
            <Backdrop f={f} dur={dur} id="nv" horizon={700} mood="gold" sunX={220} sunY={520} />
            <Field yTop={730} yBot={800} x0={580} x1={W + 40} frame={f} rows={3} seed="nvf" />
            <FunnelAngle x={260} y={800} rx={64} seed="nv1" spiral={1} levels={4} />
            <FunnelAngle x={430} y={870} rx={104} seed="nv2" spiral={1} levels={5} />
            <FunnelAngle x={650} y={980} rx={170} seed="nv3" spiral={1} levels={5} />
            <FunnelAngle x={470} y={1150} rx={320} seed="nv4" spiral={1} levels={6} glint={1} frame={f} />
            <Dust frame={f} w={W} y0={720} y1={900} count={12} seed="nvd" color="#FFE0B0" />
          </Svg>
          <Glow x={220} y={520} r={560} color="#FFC878" intensity={0.45} />
        </Cam>
      </AbsoluteFill>
      <Vignette strength={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 23. They're plumbing... and many still run ----------
export const PlumbingEnd: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const b = beats.glint ?? Math.round(dur * 0.6);
  const glint = interpolate(f, [b - 6, b + 8], [0.6, 2.2], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill>
      <Cam dur={dur} from={1.5} to={1.0} origin="50% 62%">
        <Svg>
          <Backdrop f={f} dur={dur} id="pe" horizon={520} mood="gold" sunX={780} sunY={360} />
          <FunnelAngle x={540} y={1000} rx={500} seed="pe1" levels={7} tilt={0.42} glint={glint} frame={f} />
          <Character x={900} y={1100} scale={0.72} outfit={FARMER_TODAY} expression="happy" blink={blinkAt(f, 31)} facing={-1} pose={{bob: breathe(f)}} />
          <Heat frame={f} y0={420} y1={700} w={W} opacity={0.12} />
        </Svg>
        <Glow x={540} y={1120} r={300} color="#9FE8FF" intensity={0.25 + 0.2 * Math.min(1, glint - 0.6)} />
        <Glow x={780} y={360} r={560} color="#FFC878" intensity={0.45} />
      </Cam>
      <Vignette strength={0.38} />
    </AbsoluteFill>
  );
};

