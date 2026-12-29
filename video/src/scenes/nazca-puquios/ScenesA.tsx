import React from "react";
import {AbsoluteFill, interpolate, random, useCurrentFrame} from "remotion";
import {Character, blinkAt, breathe} from "../../components/Character";
import {Peaks} from "../../components/Andes";
import {
  Cobble,
  Dust,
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
  Lizard,
  NAZCA_BUILDER,
  NAZCA_BUILDER2,
  NAZCA_BUILDER3,
  NAZCA_FARMER,
  NZ,
  NascaPot,
  NoonSky,
  Pampa,
  Strata,
} from "../../components/Nazca";
import {Glow, Vignette} from "../../components/Finish";
import {INK, fonts, palette} from "../../style/theme";
import {Cam, H, Svg, W, clamp, easeInOut, easeOut, lerp, type SceneProps} from "../armada/kit";

// A soaring bird's shadow crossing the ground.
const BirdShadow: React.FC<{x: number; y: number; s?: number; f: number}> = ({x, y, s = 1, f}) => {
  const flap = Math.sin(f / 5) * 14;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={0.32}>
      <path d={`M -90 ${flap} Q -40 -20 0 0 Q 40 -20 90 ${flap} Q 40 10 0 14 Q -40 10 -90 ${flap} Z`} fill="#1A0E08" />
    </g>
  );
};

// Shared valley backdrop: noon sky, bare hills, sand plain.
const Valley: React.FC<{f: number; dur: number; id: string; horizon?: number; sunX?: number; sunY?: number; field?: boolean; mood?: "noon" | "gold"}> = ({f, dur, id, horizon = 720, sunX = 820, sunY = 280, field = true, mood = "noon"}) => (
  <g>
    <NoonSky w={W} h={H} id={id} frame={f} sunX={sunX} sunY={sunY} mood={mood} />
    <Peaks y={horizon - 60} width={W} h={260} seed={`${id}pk`} n={4} color="#C7A68C" shade="#A98A72" snow={0} shift={lerp(f, 0, dur, 10, -10)} />
    <Hills y={horizon} w={W} amp={170} color={NZ.hillFar} shade={NZ.hill} seed={`${id}h1`} n={3} />
    <Hills y={horizon + 40} w={W} amp={110} color={NZ.hill} shade={NZ.hillShade} seed={`${id}h2`} n={4} shift={-120} />
    <Ground y={horizon + 30} w={W} h={H - horizon} seed={`${id}g`} />
    {field && <Field yTop={horizon + 34} yBot={horizon + 90} x0={620} x1={W + 40} frame={f} rows={3} seed={`${id}fd`} />}
  </g>
);

// ---------- 1. Hook: the hummingbird geoglyph from high above ----------
export const NazcaAerial: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [0, 22], [0.55, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: NZ.crust}}>
      <Cam dur={dur} from={1.0} to={1.14} origin="50% 45%" dx={-10} dy={-20}>
        <Svg>
          <Pampa w={W} h={H} seed="na" />
          <Geoglyph x={540} y={860} s={1.32} rot={-18} draw={draw} width={16} />
          <BirdShadow x={lerp(f, 0, dur, 1150, -100, (t) => t)} y={lerp(f, 0, dur, 1300, 600, (t) => t)} s={1.1} f={f} />
          <Heat frame={f} y0={300} y1={1700} w={W} opacity={0.08} />
        </Svg>
        <Glow x={820} y={260} r={700} color="#FFF4D0" intensity={0.35} />
      </Cam>
      <Vignette strength={0.42} />
    </AbsoluteFill>
  );
};

// ---------- 2. The spirals as visitors see them today, stepping toward the fields ----------
export const SpiralRow: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const b = beats.rise ?? 8;
  const rise = interpolate(f, [b - 6, b + 14], [0.35, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill>
      <Cam dur={dur} from={1.12} to={1.0} origin="50% 60%">
        <Svg>
          <Valley f={f} dur={dur} id="sr" />
          <FunnelAngle x={250} y={790} rx={60} seed="sr1" spiral={1} levels={4} />
          <FunnelAngle x={420} y={850} rx={96} seed="sr2" spiral={1} levels={5} />
          <FunnelAngle x={640} y={950} rx={160} seed="sr3" spiral={1} levels={5} />
          <FunnelAngle x={470} y={1130} rx={330} seed="sr4" spiral={1} levels={6} rise={rise} glint={1} frame={f} />
          <Huarango x={940} y={1040} s={0.8} frame={f} />
          <Heat frame={f} y0={640} y1={980} w={W} opacity={0.16} />
        </Svg>
        <Glow x={820} y={280} r={520} color="#FFF8DC" intensity={0.4} />
      </Cam>
      <Vignette strength={0.3} />
    </AbsoluteFill>
  );
};

// ---------- 3. A spiral in a gallery frame... and the frame falls away ----------
export const NotArtFrame: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const b = beats.drop ?? Math.round(dur * 0.55);
  const t = Math.max(0, f - b);
  const fall = t * t * 1.6;
  const tip = interpolate(t, [0, 18], [0, 14], clamp);
  const gone = interpolate(t, [10, 22], [1, 0], clamp);
  return (
    <AbsoluteFill style={{background: NZ.sand}}>
      <Cam dur={dur} from={1.04} to={1.12} origin="50% 44%">
        <Svg>
          <Ground y={-300} w={W} h={H + 300} seed="nf" n={140} />
          <FunnelTop x={540} y={840} r={330} seed="nf1" spiral rot={f * 0.4} frame={f} />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <Cobble key={i} x={120 + random(`nfx${i}`) * 840} y={random(`nfy${i}`) > 0.5 ? 380 + random(`nfz${i}`) * 60 : 1290 + random(`nfz${i}`) * 80} r={12} seed={`nfc${i}`} />
          ))}
          <g opacity={gone} transform={`translate(0 ${fall}) rotate(${tip} 540 840)`}>
            <path d="M 110 410 L 970 410 L 970 1270 L 110 1270 Z M 170 470 L 170 1210 L 910 1210 L 910 470 Z" fill={palette.amber} fillRule="evenodd" stroke={INK} strokeWidth={8} />
            <path d="M 136 436 L 944 436 L 944 1244 L 136 1244 Z" fill="none" stroke={palette.gold} strokeWidth={10} />
            {[
              [110, 410],
              [970, 410],
              [110, 1270],
              [970, 1270],
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={30} fill={palette.gold} stroke={INK} strokeWidth={6} />
            ))}
            <rect x={400} y={290} width={280} height={84} rx={8} fill="#F3E6C8" stroke={INK} strokeWidth={6} />
            <path d="M 470 374 L 470 410 M 610 374 L 610 410" stroke={INK} strokeWidth={6} />
            <text x={540} y={350} textAnchor="middle" fontFamily={fonts.label} fontSize={50} fontWeight={700} fill={INK}>
              ART?
            </text>
          </g>
        </Svg>
        <Glow x={540} y={700} r={600} color="#FFF8DC" intensity={0.25} />
      </Cam>
      <Vignette strength={0.38} />
    </AbsoluteFill>
  );
};

// Cracked earth polygons.
const Cracks: React.FC<{y0: number; y1: number; seed: string}> = ({y0, y1, seed}) => (
  <g>
    {new Array(36).fill(0).map((_, i) => {
      const x = random(`${seed}x${i}`) * W;
      const y = y0 + random(`${seed}y${i}`) ** 1.3 * (y1 - y0);
      const s = 0.5 + (y - y0) / (y1 - y0);
      const a = random(`${seed}a${i}`) * 6.28;
      return (
        <path
          key={i}
          d={`M ${x} ${y} l ${Math.cos(a) * 70 * s} ${Math.sin(a) * 20 * s} l ${Math.cos(a + 1.2) * 50 * s} ${Math.sin(a + 1.2) * 16 * s} M ${x} ${y} l ${Math.cos(a + 2.6) * 60 * s} ${Math.sin(a + 2.6) * 18 * s}`}
          stroke="#7A4A2A"
          strokeWidth={4 * s + 1}
          fill="none"
          strokeLinecap="round"
        />
      );
    })}
  </g>
);

// ---------- 4. One of the driest places on Earth ----------
export const DrySun: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const lx = interpolate(f, [8, Math.max(20, dur * 0.7)], [1180, 640], {...clamp, easing: easeInOut});
  const hide = interpolate(f, [dur * 0.7, dur * 0.85], [1, 0.0], clamp);
  return (
    <AbsoluteFill>
      <Cam dur={dur} from={1.0} to={1.08} origin="50% 30%">
        <Svg>
          <NoonSky w={W} h={H} id="ds" frame={f} sunX={540} sunY={430} sunR={140} />
          <Hills y={900} w={W} amp={120} color={NZ.hillFar2} shade={NZ.hillFar} seed="dsh" n={3} />
          <Ground y={900} w={W} h={1100} color="#E3B678" dot={NZ.sandDeep} seed="dsg" n={30} />
          <Cracks y0={930} y1={1900} seed="dsc" />
          <Huarango x={190} y={1140} s={1.1} frame={f} dry />
          <g opacity={hide}>
            <Lizard x={lx} y={1280} s={1.2} rot={0} frame={f} />
          </g>
          <ellipse cx={640} cy={1290} rx={40} ry={10} fill="#5A341C" />
          <Heat frame={f} y0={700} y1={1300} w={W} opacity={0.22} />
        </Svg>
        <Glow x={540} y={430} r={640} color="#FFFFFF" intensity={0.5} />
      </Cam>
      <Vignette strength={0.25} />
    </AbsoluteFill>
  );
};

// ---------- 5. A dry riverbed down the valley ----------
export const DryRiver: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Cam dur={dur} from={1.0} to={1.1} origin="50% 55%" dy={-20}>
        <Svg>
          <NoonSky w={W} h={H} id="dr" frame={f} sunX={860} sunY={330} />
          <Hills y={760} w={W} amp={200} color={NZ.hillFar} shade={NZ.hill} seed="drh" n={3} />
          <path d="M -100 760 Q 200 640 420 790 L 420 2000 L -100 2000 Z" fill={NZ.hill} stroke={INK} strokeWidth={6} />
          <path d="M 1180 760 Q 860 660 660 800 L 660 2000 L 1180 2000 Z" fill={NZ.hillShade} stroke={INK} strokeWidth={6} />
          <Ground y={790} w={W} h={1200} seed="drg" color={NZ.sand} />
          {/* the riverbed winding toward us */}
          <path d="M 500 790 Q 560 900 470 1040 Q 360 1220 520 1420 Q 680 1640 560 2000 L 1020 2000 Q 1060 1640 860 1420 Q 700 1240 640 1040 Q 610 900 560 790 Z" fill="#E9DCC0" stroke={INK} strokeWidth={6} />
          {new Array(60).fill(0).map((_, i) => {
            const t = random(`drt${i}`);
            const y = 800 + t * t * 1100;
            const cxx = 540 + Math.sin(t * 5) * 60 + (t > 0.5 ? (t - 0.5) * 500 : 0);
            const half = 30 + t * 260;
            return <Cobble key={i} x={cxx + (random(`drx${i}`) - 0.5) * half * 1.6} y={y} r={5 + t * 18} seed={`drc${i}`} sw={2 + t * 2} />;
          })}
          <path d="M 260 1560 L 420 1500 M 360 1530 L 380 1480" stroke="#DCD0B8" strokeWidth={14} strokeLinecap="round" />
          <path d="M 260 1560 L 420 1500 M 360 1530 L 380 1480" stroke={INK} strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.5} />
          <Dust frame={f} w={W} y0={900} y1={1500} count={30} seed="drd" />
          <Heat frame={f} y0={700} y1={1100} w={W} opacity={0.18} />
        </Svg>
        <Glow x={860} y={330} r={500} color="#FFF8DC" intensity={0.35} />
      </Cam>
      <Vignette strength={0.32} />
    </AbsoluteFill>
  );
};

// ---------- 6. So how did anyone farm here? ----------
export const FarmerPuzzle: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const look = interpolate(f, [0, dur * 0.35, dur * 0.55, dur], [-1, -1, 1, 1], {...clamp, easing: easeInOut});
  return (
    <AbsoluteFill>
      <Cam dur={dur} from={1.06} to={1.0} origin="50% 55%">
        <Svg>
          <NoonSky w={W} h={H} id="fp" frame={f} sunX={180} sunY={300} />
          <Hills y={760} w={W} amp={160} color={NZ.hillFar} shade={NZ.hill} seed="fph" n={3} />
          <Ground y={780} w={W} h={1200} seed="fpg" />
          {/* left: dry riverbed */}
          <path d="M -40 820 Q 200 900 160 1200 Q 120 1500 -40 1700 Z" fill="#E9DCC0" stroke={INK} strokeWidth={5} />
          {new Array(18).fill(0).map((_, i) => (
            <Cobble key={i} x={20 + random(`fpx${i}`) * 140} y={860 + random(`fpy${i}`) * 760} r={10 + random(`fpr${i}`) * 8} seed={`fpc${i}`} />
          ))}
          <Cracks y0={1000} y1={1700} seed="fpk" />
          {/* right: a green field */}
          <Field yTop={820} yBot={1240} x0={620} x1={W + 60} frame={f} rows={5} seed="fpf" />
          <Character x={430} y={1220} scale={1.35} outfit={NAZCA_FARMER} expression="thinking" look={look} blink={blinkAt(f, 12)} holding="stick" frame={f} pose={{armFrontUpper: 40, armFrontLower: 40, armBackUpper: -20, armBackLower: 120, headTilt: 6 * look, bob: breathe(f)}} facing={look > 0 ? 1 : -1} />
          <text x={500 + 40 * look} y={600} textAnchor="middle" fontFamily={fonts.label} fontSize={110} fontWeight={700} fill={palette.white} stroke={INK} strokeWidth={6} opacity={interpolate(f, [6, 16], [0, 1], clamp)}>
            ?
          </text>
        </Svg>
        <Glow x={180} y={300} r={480} color="#FFF8DC" intensity={0.35} />
      </Cam>
      <Vignette strength={0.3} />
    </AbsoluteFill>
  );
};

// ---------- 7. Look down: straight into a funnel ----------
export const LookDown: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: NZ.sand}}>
      <Cam dur={dur} from={1.0} to={1.75} origin="50% 46%">
        <Svg>
          <Ground y={-300} w={W} h={H + 300} seed="ld" n={160} />
          <FunnelTop x={540} y={880} r={480} seed="ld1" rot={f * 0.9} frame={f} rings={7} />
          <circle cx={540} cy={880} r={140 + Math.sin(f / 6) * 6} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.18} />
        </Svg>
        <Glow x={540} y={880} r={300} color="#6FD0F4" intensity={0.25} />
      </Cam>
      <Vignette strength={0.55} cy="46%" />
    </AbsoluteFill>
  );
};

// Crouched pose for working in a low tunnel.
const crouch = (f: number, scoop = 0) => ({
  legFrontUpper: 80,
  legFrontLower: -120,
  legBackUpper: 60,
  legBackLower: -110,
  bodyLean: 34,
  bob: 64,
  headTilt: -8,
  armFrontUpper: 70 + Math.sin(f / 5) * 18 * scoop,
  armFrontLower: 30,
  armBackUpper: 50 + Math.cos(f / 5) * 14 * scoop,
  armBackLower: 30,
});

// ---------- 8. Cutaway: a funnel of stones down to a tunnel too low to stand in ----------
export const FunnelCutaway: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const b = beats.tunnel ?? Math.round(dur * 0.6);
  const pulse = interpolate(f, [b - 2, b + 6, b + 24], [0, 1, 0.35], clamp);
  return (
    <AbsoluteFill>
      <Cam dur={dur} from={1.0} to={1.08} origin="50% 60%">
        <Svg>
          <NoonSky w={W} h={H} id="fc" frame={f} sunX={880} sunY={200} sunR={70} />
          <Hills y={400} w={W} amp={120} color={NZ.hillFar} shade={NZ.hill} seed="fch" n={3} />
          <Strata w={W} surfaceY={420} aquiferY={1080} aquiferH={240} frame={f} seed="fcs" />
          <FunnelSection cx={540} surfaceY={420} topW={440} botW={110} bottomY={860} steps={5} seed="fcf" />
          <Gallery x0={-60} x1={W + 60} y={880} h={170} frame={f} seed="fcg" water={0.8} />
          <rect x={-60} y={876} width={W + 120} height={178} fill="none" stroke={palette.gold} strokeWidth={10} opacity={pulse} />
          <Character x={330} y={1046} scale={0.74} outfit={NAZCA_BUILDER2} expression="determined" blink={blinkAt(f, 30)} pose={crouch(f)} />
          {/* "too low": a head-height bump line */}
          <path d={`M 250 880 l 0 ${-26 * pulse}`} stroke={palette.crimson} strokeWidth={6} />
        </Svg>
        <Glow x={540} y={620} r={420} color="#FFF4D0" intensity={0.25} />
      </Cam>
      <Vignette strength={0.38} />
    </AbsoluteFill>
  );
};

// ---------- 9. Cutaway: water about 10 m down, carried out to the fields ----------
export const AquiferCutaway: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const b = beats.drop ?? 10;
  const drop = interpolate(f, [b - 8, b + 12], [0, 1], {...clamp, easing: easeOut});
  const flow = interpolate(f, [dur * 0.4, dur * 0.9], [0, 1], clamp);
  const ground = "M -100 440 L 420 440 Q 560 520 640 800 Q 690 1000 740 1060 L 1180 1060 L 1180 2100 L -100 2100 Z";
  return (
    <AbsoluteFill>
      <Cam dur={dur} from={1.04} to={1.0} origin="50% 50%">
        <Svg>
          <NoonSky w={W} h={H} id="aq" frame={f} sunX={900} sunY={560} sunR={70} />
          <Hills y={440} w={W} amp={110} color={NZ.hillFar} shade={NZ.hill} seed="aqh" n={3} />
          <Hills y={1060} w={W} amp={160} color={NZ.hillFar2} shade={NZ.hillFar} seed="aqh2" n={3} shift={300} />
          <defs>
            <clipPath id="aq-clip">
              <path d={ground} />
            </clipPath>
          </defs>
          <g clipPath="url(#aq-clip)">
            <Strata w={W} surfaceY={440} aquiferY={980} aquiferH={300} frame={f} seed="aqs" />
          </g>
          <path d={ground} fill="none" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <FunnelSection cx={300} surfaceY={440} topW={130} botW={34} bottomY={990} steps={4} seed="aqf" />
          {/* the gallery: level in the water layer, then out to where the valley floor drops */}
          <Gallery x0={-60} x1={740} y={1000} h={56} frame={f} seed="aqg" water={0.8 + 0.2 * flow} />
          <rect x={740} y={1040} width={140} height={24} fill={NZ.water} opacity={flow} />
          <ellipse cx={860} cy={1060} rx={80} ry={18} fill={NZ.water} stroke={INK} strokeWidth={5} opacity={0.4 + 0.6 * flow} />
          <Field yTop={980} yBot={1040} x0={930} x1={W + 80} frame={f} rows={2} seed="aqfd" />
          {/* measuring line */}
          <g opacity={drop}>
            <path d={`M 120 450 L 120 ${450 + 540 * drop}`} stroke="#FFFDF7" strokeWidth={8} strokeDasharray="20 14" />
            <path d="M 96 470 L 120 440 L 144 470" stroke="#FFFDF7" strokeWidth={8} fill="none" strokeLinecap="round" />
            {drop > 0.95 && <path d="M 96 970 L 120 1000 L 144 970" stroke="#FFFDF7" strokeWidth={8} fill="none" strokeLinecap="round" />}
          </g>
          <Character x={170} y={436} scale={0.42} outfit={NAZCA_FARMER} expression="happy" blink={blinkAt(f, 5)} pose={{bob: breathe(f)}} facing={1} />
          {[0, 1, 2].map((i) => {
            const x = 360 + (((f * 5 + i * 140) % 400) as number);
            return <path key={i} d={`M ${x} 1028 l 36 0 m -14 -12 l 14 12 l -14 12`} stroke="#FFFDF7" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />;
          })}
        </Svg>
        <Glow x={400} y={1060} r={520} color="#7FD8FA" intensity={0.3} />
      </Cam>
      <Vignette strength={0.32} />
    </AbsoluteFill>
  );
};

// ---------- 10. "Puquio": a field-note page with the Quechua word ----------
export const PuquioName: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const write = interpolate(f, [4, 30], [0, 1], {...clamp, easing: easeInOut});
  return (
    <AbsoluteFill>
      <Cam dur={dur} from={1.08} to={1.0} origin="50% 50%">
        <Svg>
          <rect x={0} y={0} width={W} height={H} fill="#C79062" />
          {new Array(40).fill(0).map((_, i) => (
            <Cobble key={i} x={random(`pnx${i}`) * W} y={random(`pny${i}`) * H} r={20 + random(`pnr${i}`) * 30} seed={`pnc${i}`} shade={0.6} />
          ))}
          <path d="M 80 1500 Q 540 1340 1000 1520 L 1000 2000 L 80 2000 Z" fill="#A06A44" stroke={INK} strokeWidth={6} />
          <FieldPage x={150} y={400} w={700} h={800} rot={-3} />
          <g transform="rotate(-3 540 850)">
            <text x={540} y={640} textAnchor="middle" fontFamily={fonts.label} fontWeight={700} fontSize={118} fill={palette.inkBrown} style={{clipPath: `inset(0 ${(1 - write) * 100}% 0 0)`}}>
              pukyu
            </text>
            <path d="M 300 690 L 780 690" stroke={palette.crimson} strokeWidth={5} opacity={write} />
            {/* sketch: a spring welling up */}
            <g opacity={interpolate(f, [18, 34], [0, 1], clamp)}>
              <path d="M 330 1000 Q 540 940 750 1000" stroke={palette.inkBrown} strokeWidth={6} fill="none" />
              {[0, 1, 2].map((i) => (
                <path key={i} d={`M ${470 + i * 70} 990 q -16 -${50 + (i % 2) * 20 + Math.sin(f / 5 + i) * 8} 0 -${90 + (i % 2) * 30} q 16 -24 0 -48`} stroke={NZ.water} strokeWidth={8} fill="none" strokeLinecap="round" />
              ))}
              <path d="M 330 1080 Q 540 1140 750 1080" stroke={palette.inkBrown} strokeWidth={5} fill="none" strokeDasharray="14 10" />
            </g>
          </g>
          <NascaPot x={940} y={1140} s={0.8} rot={4} />
        </Svg>
        <Glow x={540} y={760} r={600} color="#FFF4D0" intensity={0.35} />
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 11. Nazca builders line a funnel pit with river cobbles ----------
export const NazcaBuilders: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const rise = interpolate(f, [0, dur], [0.5, 0.95], clamp);
  const pass = (Math.sin(f / 8) + 1) / 2;
  return (
    <AbsoluteFill>
      <Cam dur={dur} from={1.0} to={1.08} origin="50% 55%">
        <Svg>
          <Valley f={f} dur={dur} id="nb" horizon={640} sunX={200} sunY={260} field={false} />
          <FunnelAngle x={560} y={1010} rx={420} seed="nb1" levels={6} rise={rise} />
          {/* heap of river cobbles */}
          {new Array(16).fill(0).map((_, i) => (
            <Cobble key={i} x={120 + random(`nbx${i}`) * 150} y={830 + random(`nby${i}`) * 50 - (i % 4) * 14} r={18} seed={`nbh${i}`} />
          ))}
          <Character x={240} y={900} scale={0.95} outfit={NAZCA_BUILDER} expression="determined" blink={blinkAt(f, 9)} facing={1} pose={{bodyLean: 18, armFrontUpper: 80 + pass * 30, armFrontLower: 20, armBackUpper: 60 + pass * 20, armBackLower: 30, bob: breathe(f)}} />
          <Cobble x={330 + pass * 30} y={700 + (1 - pass) * 30} r={22} seed="nbp" />
          <Character x={500} y={1110} scale={0.8} outfit={NAZCA_BUILDER2} expression="happy" blink={blinkAt(f, 40)} facing={-1} pose={{armFrontUpper: 150 - pass * 30, armFrontLower: -20, armBackUpper: 130, armBackLower: -10, bob: breathe(f, 9)}} />
          <Character x={780} y={1080} scale={0.78} outfit={NAZCA_BUILDER3} expression="neutral" blink={blinkAt(f, 70)} facing={-1} pose={{bodyLean: 30, armFrontUpper: 60, armFrontLower: 40, armBackUpper: 40, armBackLower: 50, bob: breathe(f, 20)}} />
          <NascaPot x={930} y={890} s={0.7} />
        </Svg>
        <Glow x={200} y={260} r={480} color="#FFF8DC" intensity={0.35} />
      </Cam>
      <Vignette strength={0.32} />
    </AbsoluteFill>
  );
};

