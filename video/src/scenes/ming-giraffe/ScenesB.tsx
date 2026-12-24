import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {Character, blinkAt, breathe} from "../../components/Character";
import {Glow, Grain, Vignette} from "../../components/Finish";
import {
  ATTENDANT,
  Acacia,
  EMPEROR_M,
  Giraffe,
  HangingScroll,
  Incense,
  Junk,
  Lantern,
  MC,
  MapGiraffeIcon,
  MuseumCase,
  OFFICIAL_BLUE,
  OFFICIAL_GREEN,
  OFFICIAL_RED,
  OceanMap,
  PAINTER,
  PLACES_M,
  PalaceHall,
  Qilin,
  RuyiCloud,
  SignBoard,
  SunnySky,
  TealSea,
  VISITOR,
  VISITOR2,
  ZooFence,
  useOceanProj,
} from "../../components/Ming";
import {INK, palette} from "../../style/theme";
import {Cam, H, Svg, W, clamp, easeOut, lerp, type SceneProps} from "../armada/kit";

// ---------- 12. The court artist paints it as a qilin: spots become scales ----------
export const ShenDuPaints: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const b = beats.scales ?? Math.round(dur * 0.75);
  const sc = interpolate(f, [b - 10, b + 6], [0, 1], {...clamp, easing: easeOut});
  const stroke = Math.sin(f / 4) * 14;
  return (
    <AbsoluteFill style={{background: "#4A2E1A"}}>
      <Cam dur={dur} from={1.0} to={1.08} origin="60% 45%">
        <Svg>
          <rect x={0} y={0} width={W} height={H} fill="#5A3A22" />
          {new Array(7).fill(0).map((_, i) => (
            <rect key={i} x={i * 170 - 20} y={0} width={150} height={1300} fill="#6A4628" stroke={INK} strokeWidth={4} opacity={0.6} />
          ))}
          <rect x={0} y={1260} width={W} height={660} fill="#3A2414" stroke={INK} strokeWidth={6} />
          <HangingScroll x={640} y={300} w={560} h={880} id="sd-s">
            <Giraffe x={20} y={840} s={0.82} frame={f} id="sd-g" scales={sc} neck={-4} tint="#C8A060" tintAmt={0.12} />
            <Character x={-170} y={860} scale={0.55} facing={1} outfit={ATTENDANT} pose={{armFrontUpper: 70, armFrontLower: 10}} />
            {/* an inscription column */}
            {new Array(6).fill(0).map((_, i) => (
              <path key={i} d={`M ${-230 + (i % 2) * 4} ${60 + i * 56} l 26 0 M -217 ${50 + i * 56} l 0 30`} stroke="#1B1B1F" strokeWidth={6} strokeLinecap="round" />
            ))}
            <rect x={-246} y={420} width={44} height={44} fill={palette.crimson} opacity={0.85} />
          </HangingScroll>
                    <Character x={250} y={1420} scale={1.05} facing={1} outfit={PAINTER} holding="brush" expression="thinking" blink={blinkAt(f, 8)} pose={{armFrontUpper: 100 + stroke * 0.3, armFrontLower: -20 + stroke, bob: breathe(f), bodyLean: 6}} frame={f} />
          <Incense x={930} y={1300} frame={f} seed="sd" />
        </Svg>
        <Glow x={640} y={700} r={420} color="#FFE7A8" intensity={0.35 + 0.3 * sc} />
      </Cam>
      <Vignette strength={0.55} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 13. Yet the emperor did something unexpected: a raised hand, ministers freeze ----------
export const EmperorPauses: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const raise = lerp(f, 4, 18, 0, 1, easeOut);
  return (
    <AbsoluteFill style={{background: MC.redDeep}}>
      <Cam dur={dur} from={1.0} to={1.12} origin="50% 40%">
        <Svg>
          <PalaceHall w={W} h={H} frame={f} id="ep" throne floorY={1240} />
          <Character x={540} y={1010} scale={0.9} outfit={EMPEROR_M} expression="thinking" blink={blinkAt(f, 22)} pose={{armFrontUpper: 30 + raise * 120, armFrontLower: 20 - raise * 10, bob: breathe(f)}} />
          <Lantern x={170} y={420} frame={f} seed="e1" s={0.85} />
          <Lantern x={910} y={420} frame={f} seed="e2" s={0.85} />
          {[OFFICIAL_RED, OFFICIAL_BLUE].map((o, i) => (
            <Character key={i} x={i ? 860 : 220} y={1460} scale={1.0} facing={i ? -1 : 1} outfit={o} expression="shocked" look={0.3} blink={blinkAt(f, i * 19)} pose={{bodyLean: 24 - raise * 10, headTilt: -6, armFrontUpper: 60, armFrontLower: 50}} holding="tablet" />
          ))}
        </Svg>
        <Glow x={540} y={700} r={360} color="#FFE7A8" intensity={0.35} />
      </Cam>
      <Vignette strength={0.55} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 14. He played it down and refused the congratulations ----------
export const NoCongrats: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const b = beats.wave ?? Math.round(dur * 0.55);
  const wave = f > b - 4 ? Math.sin((f - b) / 3) * 20 : 0;
  const lower = interpolate(f, [b, b + 14], [0, 1], {...clamp, easing: easeOut});
  const ministers = [OFFICIAL_RED, OFFICIAL_GREEN, OFFICIAL_BLUE];
  return (
    <AbsoluteFill style={{background: MC.redDeep}}>
      <Cam dur={dur} from={1.08} to={1.0} dy={-10}>
        <Svg>
          <PalaceHall w={W} h={H} frame={f} id="nc" throne floorY={1180} />
          <Character x={540} y={950} scale={0.82} outfit={EMPEROR_M} expression={f > b ? "smug" : "neutral"} blink={blinkAt(f, 4)} pose={{armFrontUpper: 120 + wave, armFrontLower: 30, bob: breathe(f)}} />
          {ministers.map((o, i) => (
            <Character
              key={i}
              x={230 + i * 310}
              y={1330 + (i === 1 ? 40 : 0)}
              scale={0.92}
              facing={i === 2 ? -1 : 1}
              outfit={o}
              holding="scroll"
              expression={f > b + 6 ? "shocked" : "happy"}
              blink={blinkAt(f, i * 13)}
              pose={{bodyLean: 22 - lower * 12, headTilt: -10, armFrontUpper: 90 - lower * 60, armFrontLower: 0, armBackUpper: 40, armBackLower: 50, bob: 40 + breathe(f, i)}}
            />
          ))}
        </Svg>
      </Cam>
      <Vignette strength={0.55} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 15. But the giraffes kept coming: ships sail in, each with a neck above the deck ----------
export const MoreShips: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const ship = (x: number, y: number, s: number, seed: string, k: number) => (
    <Junk x={x} y={y} s={s} frame={f + k * 20} seed={seed} masts={4}>
      <Giraffe x={40} y={-90} s={0.55} frame={f + k * 13} id={`ms-${seed}`} neck={-4 + Math.sin(f / 20 + k) * 3} />
      <rect x={-70} y={-250} width={240} height={170} fill="#8A5A34" stroke={INK} strokeWidth={8} />
    </Junk>
  );
  return (
    <AbsoluteFill>
      <Cam dur={dur} from={1.0} to={1.06}>
        <Svg>
          <defs>
            <linearGradient id="ms-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#6FA8D0" />
              <stop offset="1" stopColor="#E8E0C8" />
            </linearGradient>
          </defs>
          <rect x={0} y={0} width={W} height={H} fill="url(#ms-sky)" />
          <RuyiCloud x={760} y={330} s={0.55} frame={f} seed="m1" />
          <path d="M 0 860 Q 200 760 420 840 Q 600 780 760 850 L 760 900 L 0 900 Z" fill="#6A8A6A" stroke={INK} strokeWidth={5} />
          <TealSea w={W} y={880} h={1040} frame={f} id="ms" />
          {ship(lerp(f, 0, dur * 0.8, 1000, 780), 960, 0.32, "a", 0)}
          {ship(lerp(f, 0, dur * 0.8, 1050, 600), 1050, 0.48, "b", 1)}
          {ship(lerp(f, 0, dur * 0.8, 1200, 560), 1190, 0.72, "c", 2)}
          {/* stone quay with a waiting official */}
          <path d="M -20 1180 L 300 1180 L 300 1920 L -20 1920 Z" fill="#B8AE98" stroke={INK} strokeWidth={6} />
          {new Array(6).fill(0).map((_, i) => (
            <path key={i} d={`M 0 ${1240 + i * 90} L 300 ${1240 + i * 90}`} stroke={INK} strokeWidth={3} opacity={0.3} />
          ))}
          <Character x={150} y={1190} scale={0.62} facing={1} outfit={OFFICIAL_GREEN} expression="shocked" look={0.7} blink={blinkAt(f, 6)} pose={{bob: breathe(f), armFrontUpper: 130, armFrontLower: 10}} />
        </Svg>
      </Cam>
      <Vignette strength={0.45} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 16. One from Malindi, 1415 ----------
export const MapMalindi: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const P = useOceanProj(W, H);
  const [mx, my] = P(PLACES_M.malindi);
  const a = lerp(f, 10, dur * 0.95, 0, 1);
  return (
    <AbsoluteFill>
      <Cam dur={dur} from={1.0} to={1.08} origin="25% 50%">
        <OceanMap f={f} arrows={[{from: PLACES_M.malindi, to: PLACES_M.china, progress: a, bend: -0.22}]} pins={[{at: PLACES_M.malindi, label: "Malindi"}, {at: PLACES_M.china}]}>
          <MapGiraffeIcon x={mx - 10} y={my - 60} t={lerp(f, 2, 14, 0, 1)} frame={f} id="mm-i" />
        </OceanMap>
      </Cam>
      <Vignette strength={0.4} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 17. Another from Aden. Later, one from Mecca ----------
export const MapAdenMecca: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const P = useOceanProj(W, H);
  const ba = beats.aden ?? 4;
  const bm = beats.mecca ?? Math.round(dur * 0.6);
  const [ax, ay] = P(PLACES_M.aden);
  const [kx, ky] = P(PLACES_M.mecca);
  const [mx, my] = P(PLACES_M.malindi);
  return (
    <AbsoluteFill>
      <Cam dur={dur} from={1.08} to={1.14} origin="25% 45%">
        <OceanMap
          f={f}
          arrows={[
            {from: PLACES_M.malindi, to: PLACES_M.china, progress: 1, bend: -0.22},
            {from: PLACES_M.aden, to: PLACES_M.china, progress: lerp(f, ba, ba + 30, 0, 1), bend: -0.18},
            {from: PLACES_M.mecca, to: PLACES_M.china, progress: lerp(f, bm, bm + 26, 0, 1), bend: -0.14},
          ]}
          pins={[
            {at: PLACES_M.malindi},
            {at: PLACES_M.aden, label: "Aden", appearAt: ba},
            {at: PLACES_M.mecca, label: "Mecca", appearAt: bm},
            {at: PLACES_M.china},
          ]}
          pinProgress={f}
        >
          <MapGiraffeIcon x={mx - 10} y={my - 60} t={1} frame={f} id="am-0" />
          <MapGiraffeIcon x={ax + 70} y={ay + 40} t={lerp(f, ba, ba + 10, 0, 1)} frame={f} id="am-1" />
          <MapGiraffeIcon x={kx + 110} y={ky - 40} t={lerp(f, bm, bm + 10, 0, 1)} frame={f} id="am-2" />
        </OceanMap>
      </Cam>
      <Vignette strength={0.4} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 18. The voyages end: moored ships at dusk, lanterns going out ----------
export const FleetMoored: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const lamps = [180, 330, 470, 610, 750, 900];
  return (
    <AbsoluteFill>
      <Cam dur={dur} from={1.06} to={1.0}>
        <Svg>
          <defs>
            <linearGradient id="fm-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2A2A5A" />
              <stop offset="0.6" stopColor="#B85A5A" />
              <stop offset="1" stopColor="#F0A060" />
            </linearGradient>
          </defs>
          <rect x={0} y={0} width={W} height={H} fill="url(#fm-sky)" />
          <circle cx={300} cy={960} r={90} fill="#FFC680" opacity={0.85} />
          <TealSea w={W} y={1000} h={920} frame={f * 0.4} id="fm" dark />
          <Junk x={760} y={1000} s={0.5} frame={f * 0.4} seed="f1" sails={0} masts={4} />
          <Junk x={300} y={1070} s={0.62} frame={f * 0.4} seed="f2" sails={0} />
          <Junk x={640} y={1190} s={0.8} frame={f * 0.4} seed="f3" sails={0} />
          {/* pier with lanterns going out one by one */}
          <rect x={0} y={1300} width={W} height={50} fill="#4A3424" stroke={INK} strokeWidth={6} />
          {lamps.map((x, i) => {
            const out = interpolate(f, [dur * 0.15 + i * (dur * 0.12), dur * 0.15 + i * (dur * 0.12) + 6], [1, 0], clamp);
            return (
              <g key={i}>
                <path d={`M ${x} 1300 L ${x} 1180`} stroke={INK} strokeWidth={8} />
                <ellipse cx={x} cy={1160} rx={26} ry={32} fill={out > 0.5 ? "#F0B040" : "#5A3A2A"} stroke={INK} strokeWidth={5} />
                <circle cx={x} cy={1160} r={70} fill="#FFD27A" opacity={0.3 * out} />
              </g>
            );
          })}
        </Svg>
      </Cam>
      <Vignette strength={0.6} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 19. The original is lost; copies survive in museum cases ----------
export const LostPainting: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const b = beats.copies ?? Math.round(dur * 0.55);
  const fade = interpolate(f, [4, b - 6], [0.75, 0], clamp);
  const slide = interpolate(f, [b - 10, b + 8], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#1E2228"}}>
      <Cam dur={dur} from={1.0} to={1.06}>
        <Svg>
          <rect x={0} y={0} width={W} height={1300} fill="#2A3038" />
          <rect x={0} y={1300} width={W} height={620} fill="#3A3228" stroke={INK} strokeWidth={6} />
          {/* the empty frame of the lost original */}
          <g opacity={1 - slide * 0.9}>
            <HangingScroll x={540} y={340} w={420} h={760} id="lp-o">
              <g opacity={fade}>
                <Giraffe x={30} y={700} s={0.6} frame={f} id="lp-g0" scales={1} tint="#E8D6AE" tintAmt={0.4} />
              </g>
              <text x={0} y={400} textAnchor="middle" fontFamily="Cinzel" fontWeight={900} fontSize={64} fill={palette.crimson} opacity={1 - fade}>
                LOST
              </text>
            </HangingScroll>
          </g>
          {/* two copies slide in */}
          <g transform={`translate(${(1 - slide) * -600} 0)`} opacity={slide}>
            <MuseumCase x={290} y={420} w={420} h={760} label="COPY: TAIPEI">
              <HangingScroll x={0} y={70} w={260} h={600} id="lp-c1">
                <Giraffe x={0} y={560} s={0.4} frame={f} id="lp-g1" scales={1} />
                <Character x={-70} y={570} scale={0.36} facing={1} outfit={ATTENDANT} pose={{armFrontUpper: 70}} />
              </HangingScroll>
            </MuseumCase>
          </g>
          <g transform={`translate(${(1 - slide) * 600} 0)`} opacity={slide}>
            <MuseumCase x={790} y={420} w={420} h={760} label="COPY: PHILADELPHIA">
              <HangingScroll x={0} y={70} w={260} h={600} id="lp-c2">
                <Giraffe x={10} y={560} s={0.4} frame={f} id="lp-g2" scales={1} facing={-1} />
                <Character x={80} y={570} scale={0.36} facing={-1} outfit={ATTENDANT} pose={{armFrontUpper: 70}} />
              </HangingScroll>
            </MuseumCase>
          </g>
        </Svg>
        <Glow x={540} y={300} r={500} color="#FFF4D2" intensity={0.25} />
      </Cam>
      <Vignette strength={0.6} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 20. The name traveled: qilin and giraffe merge in a gold glow ----------
export const NameStuck: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const t = lerp(f, 0, dur, 0, 1);
  return (
    <AbsoluteFill>
      <Cam dur={dur} from={1.0} to={1.1}>
        <Svg>
          <defs>
            <radialGradient id="ns-bg" cx="50%" cy="40%" r="70%">
              <stop offset="0" stopColor="#F6D9A8" />
              <stop offset="1" stopColor="#B8642A" />
            </radialGradient>
          </defs>
          <rect x={0} y={0} width={W} height={H} fill="url(#ns-bg)" />
          <RuyiCloud x={200} y={400} s={0.8} frame={f} seed="n1" />
          <RuyiCloud x={880} y={1180} s={0.9} frame={f} seed="n2" />
          <g opacity={1 - t}>
            <Qilin x={lerp(f, 0, dur, 380, 540)} y={1080} s={1.2} frame={f} id="ns-q" glow={1} />
          </g>
          <g opacity={t}>
            <Giraffe x={lerp(f, 0, dur, 700, 540)} y={1160} s={0.95} frame={f} id="ns-g" blink={blinkAt(f, 20)} />
          </g>
        </Svg>
        <Glow x={540} y={760} r={460} color="#FFF0C0" intensity={0.5} />
      </Cam>
      <Vignette strength={0.45} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 21. Kirin: a giraffe at a modern zoo, leaning in to the camera ----------
export const KirinZoo: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Cam dur={dur} from={1.0} to={1.22} origin="68% 30%">
        <Svg>
          <SunnySky w={W} h={H} frame={f} id="kz" />
          <path d="M 0 980 Q 300 920 600 960 Q 860 990 1080 940 L 1080 1920 L 0 1920 Z" fill="#8AB85A" stroke={INK} strokeWidth={5} />
          <Acacia x={150} y={1060} s={1.1} frame={f} />
          <Giraffe x={500} y={1170} s={1.0} frame={f} id="kz-g" neck={lerp(f, 0, dur, 0, 8)} headTilt={Math.sin(f / 25) * 4} blink={blinkAt(f, 35)} />
          <ZooFence y={1120} w={W} />
          <SignBoard x={250} y={1010} title="KIRIN" sub="GIRAFFE" s={0.9} />
          <path d="M 0 1250 L 1080 1250 L 1080 1920 L 0 1920 Z" fill="#C9B48A" stroke={INK} strokeWidth={5} />
          <Character x={760} y={1500} scale={0.8} facing={-1} outfit={VISITOR} expression="happy" blink={blinkAt(f, 3)} pose={{armFrontUpper: 150, armFrontLower: 0, bob: breathe(f)}} />
          <Character x={930} y={1540} scale={0.62} facing={-1} outfit={VISITOR2} expression="laugh" blink={blinkAt(f, 17)} pose={{bob: breathe(f, 6)}} />
        </Svg>
      </Cam>
      <Vignette strength={0.35} />
      <Grain />
    </AbsoluteFill>
  );
};

