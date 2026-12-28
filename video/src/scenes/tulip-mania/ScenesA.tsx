import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {Character, blinkAt, breathe, panicPose, walkPose} from "../../components/Character";
import {Glow, Vignette} from "../../components/Finish";
import {Galleon} from "../../components/Sea";
import {
  BURGHER_W,
  Bulb,
  DT,
  DelftJar,
  FrozenCanal,
  GableHouse,
  GiltFrame,
  GreenLamp,
  Herring,
  MERCHANT_D,
  MERCHANT_D2,
  MERCHANT_D3,
  RecordBook,
  RopeCoil,
  SAILOR_D,
  SWEEP,
  HISTORIAN,
  SnowFall,
  Tulip,
  Varnish,
  VerdictStamp,
  WinterSky,
} from "../../components/Dutch";
import {INK, palette} from "../../style/theme";
import {Cam, H, Svg, W, clamp, easeOut, lerp, type SceneProps} from "../armada/kit";

// The legend is told inside a gilt frame, like an old painting; the frame stays still while the camera moves inside.
const Legend: React.FC<{children: React.ReactNode; id: string}> = ({children, id}) => (
  <>
    {children}
    <AbsoluteFill>
      <Svg>
        <Varnish w={W} h={H} />
        <GiltFrame w={W} h={H} id={id} />
      </Svg>
    </AbsoluteFill>
  </>
);

// Shared winter street: stepped gables over a frozen canal.
const Street: React.FC<{f: number; id: string; lit?: number; canalY?: number}> = ({f, id, lit = 0.2, canalY = 1080}) => (
  <g>
    <WinterSky w={W} h={H} id={id} />
    {[0, 1, 2, 3, 4].map((i) => (
      <GableHouse key={`b${i}`} x={-80 + i * 250} y={canalY - 160} w={230} h={480 + (i % 2) * 80} color={i % 2 ? DT.brickDark : "#7A4A3A"} seed={`${id}b${i}`} lit={lit} steps={2 + (i % 2)} />
    ))}
    {[0, 1, 2, 3].map((i) => (
      <GableHouse key={`f${i}`} x={-40 + i * 290} y={canalY} w={270} h={620 + (i % 2) * 110} color={i % 2 ? DT.brick : DT.brickLight} seed={`${id}f${i}`} lit={lit} steps={3} />
    ))}
    <rect x={0} y={canalY} width={W} height={60} fill={DT.stone} stroke={INK} strokeWidth={6} />
    <FrozenCanal y={canalY + 60} w={W} h={H - canalY} frame={f} />
  </g>
);

// ---------- 1. A single striped tulip in a Delft jar; it droops on "crash" ----------
export const TulipOpen: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const dr = beats.droop ?? Math.round(dur * 0.6);
  const droop = interpolate(f, [dr - 4, dr + 14], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#1E1A16"}}>
      <Cam dur={dur} from={1.02} to={1.16} dy={-30} origin="50% 40%">
        <Svg>
          <rect x={0} y={0} width={W} height={H} fill="#2A2420" />
          {/* window light */}
          <path d="M 80 0 L 420 0 L 760 1100 L 260 1100 Z" fill="#F3E3B8" opacity={0.12} />
          <rect x={60} y={120} width={340} height={480} fill="#5A6A7A" stroke={INK} strokeWidth={8} />
          <path d="M 230 120 L 230 600 M 60 360 L 400 360" stroke={DT.woodDark} strokeWidth={14} />
          <rect x={0} y={1220} width={W} height={800} fill={DT.woodDark} stroke={INK} strokeWidth={6} />
          <path d="M 0 1220 L 1080 1220" stroke="#6A4428" strokeWidth={10} />
          <DelftJar x={540} y={1250} s={1.25} />
          <Tulip x={540} y={960} s={1.3} sway={Math.sin(f / 30) * 0.3} droop={droop} />
          {droop > 0.3 && <path d={`M ${620 + droop * 40} ${1100 + droop * 90} q 20 30 0 60`} fill={DT.tulipRed} stroke={INK} strokeWidth={4} opacity={droop} />}
        </Svg>
        <Glow x={540} y={500} r={520} color="#FFE6B0" intensity={0.45} />
      </Cam>
      <Vignette strength={0.7} />
    </AbsoluteFill>
  );
};

// ---------- 2. An old leather book slams open: MYTH? stamped on the page ----------
export const LegendBook: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const open = interpolate(f, [0, 12], [0, 1], {...clamp, easing: easeOut});
  const st = beats.stamp ?? Math.round(dur * 0.55);
  const stamp = interpolate(f, [st, st + 6], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: "#1A1410"}}>
      <Cam dur={dur} from={1.0} to={1.1} shake={stamp > 0 && stamp < 1 ? 8 : 0}>
        <Svg>
          <rect x={0} y={0} width={W} height={H} fill="#2E2218" />
          <rect x={0} y={1250} width={W} height={700} fill={DT.woodDark} />
          {/* book */}
          <g transform="translate(540 820)">
            <path d="M -470 -380 L -20 -360 L -20 400 L -470 380 Z" fill="#6A2E22" stroke={INK} strokeWidth={8} />
            <g transform={`skewY(${(1 - open) * -30}) scale(${0.3 + open * 0.7} 1)`}>
              <path d="M -440 -350 Q -230 -380 -10 -340 L -10 380 Q -230 340 -440 370 Z" fill="#F1E3C2" stroke={INK} strokeWidth={6} />
            </g>
            <path d="M 10 -340 Q 230 -380 440 -350 L 440 370 Q 230 340 10 380 Z" fill="#F1E3C2" stroke={INK} strokeWidth={6} />
            <path d="M 0 -344 L 0 384" stroke={INK} strokeWidth={8} />
            {/* woodcut tulip on the right page */}
            <g opacity={open}>
              <Tulip x={230} y={160} s={1.1} color="#F1E3C2" stripe="#7A4A2A" />
              {new Array(6).fill(0).map((_, i) => (
                <path key={i} d={`M 60 ${210 + i * 26} L ${400 - (i % 3) * 40} ${210 + i * 26}`} stroke="#7A5A3A" strokeWidth={6} opacity={0.6} />
              ))}
              {new Array(14).fill(0).map((_, i) => (
                <path key={`l${i}`} d={`M -400 ${-280 + i * 44} L ${-60 - (i % 4) * 30} ${-280 + i * 44}`} stroke="#7A5A3A" strokeWidth={6} opacity={0.6} />
              ))}
            </g>
          </g>
          <VerdictStamp x={560} y={760} t={stamp} text="MYTH?" />
        </Svg>
        <Glow x={540} y={760} r={600} color="#FFE2A0" intensity={0.35} />
      </Cam>
      <Vignette strength={0.65} />
    </AbsoluteFill>
  );
};

// ---------- 3. The gilt frame flies in; a painted stage curtain parts on a Dutch street ----------
export const LegendFrame: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, 16], [0, 1], {...clamp, easing: easeOut});
  const part = interpolate(f, [10, dur * 0.75], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#141010"}}>
      <Cam dur={dur} from={1.06} to={1.0}>
        <Svg>
          <Street f={f} id="lf" />
          <SnowFall frame={f} w={W} h={H} seed="lf" />
          <Character x={300} y={1300} scale={1.0} outfit={MERCHANT_D} expression="happy" blink={blinkAt(f, 2)} pose={{bob: breathe(f), armFrontUpper: 120}} />
          <Tulip x={380} y={950} s={0.6} />
          <Character x={760} y={1320} scale={1.0} facing={-1} outfit={BURGHER_W} expression="laugh" blink={blinkAt(f, 9)} pose={{bob: breathe(f, 5)}} />
          {/* curtains */}
          <path d={`M 0 0 L ${560 - part * 520} 0 Q ${500 - part * 480} 900 ${560 - part * 520} ${H} L 0 ${H} Z`} fill="#8A1E26" stroke={INK} strokeWidth={8} />
          <path d={`M ${W} 0 L ${520 + part * 520} 0 Q ${580 + part * 480} 900 ${520 + part * 520} ${H} L ${W} ${H} Z`} fill="#8A1E26" stroke={INK} strokeWidth={8} />
          {new Array(4).fill(0).map((_, i) => (
            <path key={i} d={`M ${(560 - part * 520) * (i / 4)} 0 L ${(560 - part * 520) * (i / 4) - 10} ${H}`} stroke="#5A1018" strokeWidth={8} />
          ))}
          <rect x={0} y={0} width={W} height={130} fill="#6A141C" stroke={INK} strokeWidth={6} />
          <Varnish w={W} h={H} />
          <GiltFrame w={W} h={H} t={t} id="lf" />
        </Svg>
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 4. (legend) 1637 fever: townsfolk rush along the canal waving tulips, a price board flips higher ----------
export const HaarlemFever: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const flips = Math.floor(f / 10);
  const people = [MERCHANT_D2, BURGHER_W, MERCHANT_D3, MERCHANT_D];
  return (
    <AbsoluteFill style={{background: DT.skyTop}}>
      <Legend id="hf">
        <Cam dur={dur} from={1.08} to={1.18} dx={-40} origin="50% 55%">
          <Svg>
            <Street f={f} id="hf" lit={0.3} />
            {/* shop price board: tally of rising bars */}
            <g transform="translate(640 560)">
              <rect x={-140} y={-110} width={280} height={220} fill={DT.paper} stroke={INK} strokeWidth={6} />
              <path d="M -140 -150 L -140 -110 M 140 -150 L 140 -110" stroke={INK} strokeWidth={6} />
              {[0, 1, 2, 3, 4].map((i) => {
                const h = Math.min(170, (i + 1) * 22 + Math.max(0, flips - i) * 26);
                return <rect key={i} x={-110 + i * 46} y={90 - h} width={34} height={h} fill={i === 4 ? palette.crimson : DT.tulipRed} stroke={INK} strokeWidth={4} opacity={0.9} />;
              })}
              <path d="M -120 60 L 120 -80" stroke={INK} strokeWidth={6} strokeDasharray="12 8" />
              <path d="M 120 -80 l -30 6 l 14 24 Z" fill={INK} />
            </g>
            {people.map((o, i) => {
              const x = ((f * (6 + i) + i * 300) % 1500) - 200;
              return (
                <g key={i}>
                  <Character x={x} y={1240 + (i % 2) * 40} scale={0.95} outfit={o} expression={i % 2 ? "laugh" : "happy"} pose={{...walkPose(f, 1.4, i * 9), armFrontUpper: 150, armFrontLower: 0}} />
                  <Tulip x={x + 40} y={1240 + (i % 2) * 40 - 360} s={0.5} sway={Math.sin(f / 5 + i) * 0.5} />
                </g>
              );
            })}
            <SnowFall frame={f} w={W} h={H} seed="hf" count={40} />
          </Svg>
          <Glow x={640} y={560} r={360} color="#FFE9B0" intensity={0.3} />
        </Cam>
      </Legend>
      <Vignette strength={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 5. (legend) A soot-black chimney sweep on a snowy roof proudly holds up a bulb ----------
export const SweepBulb: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const lift = interpolate(f, [4, 20], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: DT.skyTop}}>
      <Legend id="sb">
        <Cam dur={dur} from={1.04} to={1.14} dy={20} origin="50% 40%">
          <Svg>
            <WinterSky w={W} h={H} id="sb" />
            {/* distant roofs */}
            {[0, 1, 2, 3].map((i) => (
              <GableHouse key={i} x={-60 + i * 300} y={1500} w={260} h={560} color="#8A5A4A" seed={`sb${i}`} lit={0} />
            ))}
            {/* near roof */}
            <path d="M -40 1180 L 1120 980 L 1120 1960 L -40 1960 Z" fill="#6A3A2E" stroke={INK} strokeWidth={8} />
            {new Array(9).fill(0).map((_, i) => (
              <path key={i} d={`M -40 ${1240 + i * 80} L 1120 ${1040 + i * 80}`} stroke={INK} strokeWidth={3} opacity={0.3} />
            ))}
            <path d="M -40 1180 L 1120 980 L 1120 1010 L -40 1214 Z" fill={DT.snow} stroke={INK} strokeWidth={4} />
            {/* chimney with smoke */}
            <rect x={760} y={780} width={130} height={260} fill={DT.brickDark} stroke={INK} strokeWidth={6} />
            <rect x={740} y={760} width={170} height={36} fill={DT.stone} stroke={INK} strokeWidth={6} />
            {[0, 1, 2, 3].map((i) => {
              const k = ((f + i * 22) % 88) / 88;
              return <circle key={i} cx={825 + Math.sin(k * 6 + i) * 30 + k * 60} cy={740 - k * 520} r={30 + k * 60} fill="#5A5A5E" opacity={0.6 * (1 - k)} stroke={INK} strokeWidth={3} />;
            })}
            <Character x={420} y={1170} scale={1.25} outfit={SWEEP} expression="laugh" blink={blinkAt(f, 3)} holding="brush" pose={{bob: breathe(f), armFrontUpper: 70 + lift * 100, armFrontLower: -10, armBackUpper: -30}} frame={f} />
            <Bulb x={420 + 120 * lift} y={1170 - 1.25 * 330 - lift * 120} s={0.9} glint={lift} />
            {/* soot smudges */}
            <circle cx={400} cy={1170 - 1.25 * 340} r={14} fill="#3A3A3A" opacity={0.5} />
            <SnowFall frame={f} w={W} h={H} seed="sb" count={50} />
          </Svg>
          <Glow x={520} y={640} r={300} color="#FFF4D0" intensity={lift * 0.5} />
        </Cam>
      </Legend>
      <Vignette strength={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 6. (legend) On a winter quay a sailor on a rope coil bites the bulb with his herring; the merchant runs up ----------
export const SailorOnion: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const bt = beats.bite ?? Math.round(dur * 0.45);
  const bite = interpolate(f, [bt - 4, bt + 2], [0, 1], clamp);
  const chew = f > bt ? Math.abs(Math.sin((f - bt) / 3)) : 0;
  const run = lerp(f, 0, dur, 1260, 860);
  return (
    <AbsoluteFill style={{background: DT.skyTop}}>
      <Legend id="so">
        <Cam dur={dur} from={1.06} to={1.16} dx={30} origin="40% 55%">
          <Svg>
            <WinterSky w={W} h={H} id="so" />
            <rect x={0} y={900} width={W} height={300} fill="#6A8AA0" />
            {new Array(6).fill(0).map((_, i) => (
              <path key={i} d={`M ${i * 200 - 40} ${960 + (i % 3) * 50} q 50 -14 100 0`} stroke="#DDE8F0" strokeWidth={6} fill="none" opacity={0.6} />
            ))}
            <Galleon x={760} y={960} scale={0.75} frame={f} spanish={false} flag="none" plain dim={0} billow={0} />
            {/* quay */}
            <rect x={0} y={1150} width={W} height={800} fill="#8A7A6A" stroke={INK} strokeWidth={6} />
            {new Array(7).fill(0).map((_, i) => (
              <path key={i} d={`M 0 ${1190 + i * 70} L ${W} ${1190 + i * 70}`} stroke={INK} strokeWidth={3} opacity={0.25} />
            ))}
            <path d="M 0 1150 L 1080 1150 L 1080 1166 L 0 1166 Z" fill={DT.snow} />
            <RopeCoil x={330} y={1300} s={1.3} />
            <Character x={330} y={1230} scale={1.15} outfit={SAILOR_D} expression={bite > 0.5 ? "happy" : "neutral"} talk={chew * 0.6} blink={blinkAt(f, 5)} pose={{armFrontUpper: 120, armFrontLower: 50, armBackUpper: 40, armBackLower: 60, legFrontUpper: 80, legFrontLower: -80, legBackUpper: 70, legBackLower: -70, bob: breathe(f)}} />
            <Bulb x={330 + 74} y={1230 - 1.15 * 300} s={0.55} bite={bite} rot={-20} />
            {/* plate with herring on his knee */}
            <ellipse cx={240} cy={1100} rx={90} ry={22} fill="#E8E2D2" stroke={INK} strokeWidth={5} />
            <Herring x={240} y={1088} s={0.9} />
            {/* merchant running up */}
            <Character x={run} y={1330} scale={1.1} facing={-1} outfit={MERCHANT_D} expression="shocked" pose={panicPose(f)} />
          </Svg>
        </Cam>
      </Legend>
      <Vignette strength={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 7. (legend) The sailor behind bars; tally marks fill the wall, snow then rain in the window ----------
export const SailorJail: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const b = beats.bars ?? 6;
  const drop = interpolate(f, [b - 6, b + 4], [-900, 0], {...clamp, easing: easeOut});
  const tallies = Math.floor(lerp(f, b, dur, 0, 22));
  return (
    <AbsoluteFill style={{background: "#2A2826"}}>
      <Legend id="sj">
        <Cam dur={dur} from={1.04} to={1.12} origin="50% 45%">
          <Svg>
            <rect x={0} y={0} width={W} height={H} fill="#4A4642" />
            {new Array(14).fill(0).map((_, r) =>
              new Array(6).fill(0).map((__, c) => (
                <rect key={`${r}-${c}`} x={c * 190 - (r % 2) * 95} y={r * 110} width={186} height={106} fill="#56514C" stroke={INK} strokeWidth={3} opacity={0.6} />
              )),
            )}
            {/* barred window */}
            <rect x={640} y={260} width={240} height={220} fill={f % 60 < 30 ? "#9FB3C8" : "#7A8A9A"} stroke={INK} strokeWidth={8} />
            {[700, 760, 820].map((bx) => (
              <path key={bx} d={`M ${bx} 260 L ${bx} 480`} stroke={INK} strokeWidth={10} />
            ))}
            {new Array(6).fill(0).map((_, i) => (
              <path key={i} d={`M ${650 + i * 40} ${280 + ((f * 6 + i * 40) % 180)} l ${f > dur / 2 ? -6 : 0} ${f > dur / 2 ? 24 : 6}`} stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" />
            ))}
            {/* tally marks */}
            {new Array(tallies).fill(0).map((_, i) => {
              const g = Math.floor(i / 5);
              const k = i % 5;
              const gx = 120 + (g % 3) * 150;
              const gy = 300 + Math.floor(g / 3) * 120;
              return k < 4 ? (
                <path key={i} d={`M ${gx + k * 22} ${gy} l 0 80`} stroke="#E8E2D2" strokeWidth={6} strokeLinecap="round" />
              ) : (
                <path key={i} d={`M ${gx - 10} ${gy + 70} L ${gx + 80} ${gy + 10}`} stroke="#E8E2D2" strokeWidth={6} strokeLinecap="round" />
              );
            })}
            <rect x={0} y={1260} width={W} height={700} fill="#3A3632" />
            <Character x={540} y={1300} scale={1.3} outfit={SAILOR_D} expression="sad" blink={blinkAt(f, 2)} pose={{armFrontUpper: 150, armFrontLower: 150, armBackUpper: 20, bob: breathe(f), headTilt: 6, legFrontUpper: 60, legFrontLower: -60, legBackUpper: 50, legBackLower: -50}} />
            {/* bars */}
            <g transform={`translate(0 ${drop})`}>
              {new Array(7).fill(0).map((_, i) => (
                <rect key={i} x={110 + i * 140} y={80} width={30} height={1380} fill="#4A4A50" stroke={INK} strokeWidth={6} />
              ))}
              <rect x={60} y={80} width={960} height={40} fill="#3A3A40" stroke={INK} strokeWidth={6} />
              <rect x={60} y={1080} width={960} height={36} fill="#3A3A40" stroke={INK} strokeWidth={6} />
            </g>
          </Svg>
          <Glow x={760} y={370} r={360} color="#DDE8FF" intensity={0.35} />
        </Cam>
      </Legend>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};

// ---------- 8. (legend) A red price line climbs on parchment, then plunges; the tulip on top falls ----------
export const PriceCrash: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const pl = beats.plunge ?? Math.round(dur * 0.4);
  const climb = interpolate(f, [0, pl], [0.35, 1], clamp);
  const fall = interpolate(f, [pl, pl + 16], [0, 1], {...clamp, easing: easeOut});
  const pts: [number, number][] = [
    [140, 1060],
    [260, 1010],
    [380, 930],
    [480, 800],
    [580, 640],
    [680, 470],
    [760, 360],
  ];
  const n = Math.max(2, Math.round(climb * pts.length));
  const shown = pts.slice(0, n);
  const peak = shown[shown.length - 1];
  const crashY = peak[1] + fall * 860;
  const d = shown.map((p, i) => `${i ? "L" : "M"} ${p[0]} ${p[1]}`).join(" ") + (fall > 0 ? ` L ${peak[0] + 120 * fall} ${crashY}` : "");
  return (
    <AbsoluteFill style={{background: "#2A2018"}}>
      <Legend id="pc">
        <Cam dur={dur} from={1.02} to={1.1} shake={fall > 0 && fall < 1 ? 7 : 0}>
          <Svg>
            <rect x={0} y={0} width={W} height={H} fill="#E8D6AE" />
            {new Array(12).fill(0).map((_, i) => (
              <path key={i} d={`M 100 ${300 + i * 90} L 980 ${300 + i * 90}`} stroke="#C9AE7C" strokeWidth={3} />
            ))}
            <path d="M 120 260 L 120 1240 L 980 1240" stroke={palette.inkBrown} strokeWidth={8} fill="none" />
            <path d={d} stroke={palette.crimson} strokeWidth={14} fill="none" strokeLinejoin="round" strokeLinecap="round" strokeDasharray={fall > 0 ? "0" : "0"} />
            <Tulip x={peak[0] + 140 * fall} y={peak[1] - 6 + fall * 760} s={0.7} droop={fall} />
            {fall > 0.6 && <text x={720} y={1380} fontSize={90} fontWeight={900} fill={palette.crimson} fontFamily="Cinzel" opacity={fall}>!</text>}
          </Svg>
        </Cam>
      </Legend>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 9. (legend) A ruined merchant in a torn coat sits in the snow with a begging bowl ----------
export const MerchantBeggar: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: DT.skyTop}}>
      <Legend id="mb">
        <Cam dur={dur} from={1.1} to={1.2} dy={-20} origin="50% 60%">
          <Svg>
            <Street f={f} id="mb" lit={0} canalY={1160} />
            <rect x={0} y={1160} width={W} height={70} fill={DT.snow} stroke={INK} strokeWidth={4} />
            {/* boarded door */}
            <path d="M 450 1160 L 450 1040 L 630 1040 L 630 1160 Z" fill="#3A2A1E" stroke={INK} strokeWidth={5} />
            <path d="M 440 1060 L 640 1140 M 440 1140 L 640 1060" stroke={DT.wood} strokeWidth={18} />
            <Character x={540} y={1300} scale={1.25} outfit={{...MERCHANT_D3, coat: "#3A3634", ruff: false}} expression="sad" blink={blinkAt(f, 3)} pose={{armFrontUpper: 60, armFrontLower: 40, legFrontUpper: 80, legFrontLower: -80, legBackUpper: 70, legBackLower: -70, bob: breathe(f), headTilt: 8}} />
            {/* torn patches */}
            <path d="M 500 1060 l 20 30 l -26 10 z M 576 1100 l 16 -22 l 10 26 z" fill="#1A1818" stroke={INK} strokeWidth={3} />
            <path d={`M 470 1280 Q 540 1320 610 1280 L 600 1250 L 480 1250 Z`} fill="#7A6A5A" stroke={INK} strokeWidth={5} />
            <SnowFall frame={f} w={W} h={H} seed="mb" count={80} />
          </Svg>
        </Cam>
      </Legend>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};

// ---------- 10. The frame swings away: a modern archive, a historian at a desk under a green lamp ----------
export const FrameShatter: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const away = interpolate(f, [0, 14], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#2A2420"}}>
      <Cam dur={dur} from={1.12} to={1.02} origin="50% 50%">
        <Svg>
          <rect x={0} y={0} width={W} height={H} fill="#3A3028" />
          {/* shelves of records */}
          {[0, 1, 2, 3].map((r) => (
            <g key={r}>
              <rect x={0} y={250 + r * 230} width={W} height={20} fill={DT.woodDark} stroke={INK} strokeWidth={4} />
              {new Array(14).fill(0).map((_, i) => (
                <RecordBook key={i} x={20 + i * 76} y={250 + r * 230} w={66} h={170 + ((i * 7 + r * 3) % 4) * 14} color={["#6A3A2A", "#4A3A2A", "#7A5A3A", "#3A4A3A"][(i + r) % 4]} />
              ))}
            </g>
          ))}
          <rect x={0} y={1150} width={W} height={800} fill="#2A201A" />
          {/* desk */}
          <rect x={60} y={1120} width={960} height={40} fill="#6A4428" stroke={INK} strokeWidth={6} />
          <Character x={600} y={1350} scale={1.2} outfit={HISTORIAN} expression="thinking" blink={blinkAt(f, 4)} pose={{armFrontUpper: 70, armFrontLower: 40, bob: breathe(f)}} />
          <rect x={60} y={1140} width={960} height={200} fill="#5A3A22" stroke={INK} strokeWidth={6} />
          <GreenLamp x={250} y={1120} s={1.2} />
          <g transform="translate(700 1100)">
            <path d="M -170 0 L -10 -16 L -10 10 L -170 20 Z M 10 -16 L 170 0 L 170 20 L 10 10 Z" fill={DT.paper} stroke={INK} strokeWidth={5} />
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M -150 ${-2 + i * 6} L -30 ${-10 + i * 6} M 30 ${-10 + i * 6} L 150 ${-2 + i * 6}`} stroke={palette.inkBrown} strokeWidth={2} />
            ))}
          </g>
        </Svg>
        <Glow x={250} y={1000} r={420} color="#FFE9A8" intensity={0.55} />
      </Cam>
      {/* the frame swinging away */}
      <AbsoluteFill style={{transform: `translateX(${away * 1300}px) rotate(${away * 25}deg)`, opacity: 1 - away * 0.2}}>
        <Svg>
          <GiltFrame w={W} h={H} id="fs" />
        </Svg>
      </AbsoluteFill>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};

// ---------- 11. Three records land on the desk, one per word: notary's deed, court roll, will ----------
export const RecordStack: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const at = [beats.one ?? 4, beats.two ?? 20, beats.three ?? 36];
  const docs = [
    {x: 280, rot: -8, color: DT.paper, seal: palette.crimson, kind: "deed"},
    {x: 540, rot: 3, color: "#E8DCC0", seal: "#2F5A9A", kind: "roll"},
    {x: 800, rot: 9, color: "#F2E8CE", seal: "#2E6A4A", kind: "will"},
  ];
  return (
    <AbsoluteFill style={{background: "#2A201A"}}>
      <Cam dur={dur} from={1.0} to={1.08} dy={-20}>
        <Svg>
          <rect x={0} y={0} width={W} height={H} fill="#5A3A22" />
          {new Array(10).fill(0).map((_, i) => (
            <path key={i} d={`M 0 ${140 + i * 190} Q 540 ${120 + i * 190} 1080 ${150 + i * 190}`} stroke="#4A2E1A" strokeWidth={6} fill="none" />
          ))}
          {docs.map((d, i) => {
            const t = interpolate(f, [at[i] - 6, at[i] + 4], [0, 1], {...clamp, easing: easeOut});
            const y = 760 - (1 - t) * 1200;
            return (
              <g key={i} transform={`translate(${d.x} ${y}) rotate(${d.rot * t + (1 - t) * 30})`} opacity={t > 0 ? 1 : 0}>
                <rect x={-150} y={-260} width={300} height={520} fill={d.color} stroke={INK} strokeWidth={6} />
                {d.kind === "roll" && <ellipse cx={0} cy={-260} rx={160} ry={26} fill="#D9C9A2" stroke={INK} strokeWidth={6} />}
                {new Array(12).fill(0).map((_, k) => (
                  <path key={k} d={`M -120 ${-200 + k * 32} q 30 -8 60 0 q 30 8 60 0 q 30 -8 ${k % 3 ? 120 : 60} 0`} stroke={palette.inkBrown} strokeWidth={4} fill="none" opacity={0.7} />
                ))}
                <circle cx={80} cy={190} r={36} fill={d.seal} stroke={INK} strokeWidth={5} />
                <path d="M 64 222 l -10 50 l 20 -14 l 14 20 l 2 -50" fill={d.seal} stroke={INK} strokeWidth={4} />
              </g>
            );
          })}
        </Svg>
        <Glow x={540} y={760} r={620} color="#FFE9A8" intensity={0.35} />
      </Cam>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};

// ---------- 12. REAL: a balance with one bulb on one pan and a gabled house on the other settles level ----------
export const BulbHouse: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const lv = beats.level ?? Math.round(dur * 0.7);
  const tilt = interpolate(f, [0, lv], [-18, 0], {...clamp, easing: easeOut}) + Math.sin(f / 4) * Math.max(0, 1 - f / lv) * 3;
  const rad = (tilt * Math.PI) / 180;
  const arm = 330;
  const L: [number, number] = [540 - Math.cos(rad) * arm, 700 - Math.sin(rad) * arm];
  const R: [number, number] = [540 + Math.cos(rad) * arm, 700 + Math.sin(rad) * arm];
  const pan = ([px, py]: [number, number], child: React.ReactNode, key: string) => (
    <g key={key} transform={`translate(${px} ${py})`}>
      <path d="M 0 0 L -120 300 M 0 0 L 120 300" stroke={INK} strokeWidth={5} />
      <g transform="translate(0 300)">{child}</g>
      <path d="M -160 300 Q 0 370 160 300 Z" fill={palette.amber} stroke={INK} strokeWidth={7} />
      <circle r={14} fill={palette.gold} stroke={INK} strokeWidth={5} />
    </g>
  );
  return (
    <AbsoluteFill style={{background: "#2A201A"}}>
      <Cam dur={dur} from={1.02} to={1.1} origin="50% 45%">
        <Svg>
          <rect x={0} y={0} width={W} height={H} fill="#3A2E24" />
          <rect x={0} y={1250} width={W} height={700} fill="#5A3A22" stroke={INK} strokeWidth={6} />
          <rect x={514} y={680} width={52} height={600} fill={palette.wood} stroke={INK} strokeWidth={7} />
          <path d="M 360 1290 L 720 1290 L 680 1240 L 400 1240 Z" fill={palette.woodDark} stroke={INK} strokeWidth={7} />
          <path d={`M ${L[0]} ${L[1]} L ${R[0]} ${R[1]}`} stroke={INK} strokeWidth={28} strokeLinecap="round" />
          <path d={`M ${L[0]} ${L[1]} L ${R[0]} ${R[1]}`} stroke={palette.amber} strokeWidth={15} strokeLinecap="round" />
          <circle cx={540} cy={700} r={32} fill={palette.gold} stroke={INK} strokeWidth={6} />
          {pan(L, <Bulb x={0} y={-36} s={0.8} glint={0.8} />, "l")}
          {pan(R, <GableHouse x={-80} y={0} w={160} h={260} seed="bh" lit={0.5} snow={false} />, "r")}
        </Svg>
        <Glow x={540} y={760} r={600} color="#FFE2A0" intensity={0.4} />
      </Cam>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};

