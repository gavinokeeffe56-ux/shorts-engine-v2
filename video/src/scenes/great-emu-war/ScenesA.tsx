import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {Character, blinkAt, breathe} from "../../components/Character";
import {Glow, Grain, Vignette} from "../../components/Finish";
import {
  AmmoCrate,
  Dam,
  DirtTrack,
  Dust,
  Emu,
  FARMER,
  FARMER2,
  Fence,
  GumTree,
  Homestead,
  LewisGun,
  MAJOR,
  OB,
  OutbackSky,
  Ridge,
  SOLDIER,
  SOLDIER2,
  Truck,
  Wheat,
  Windmill,
} from "../../components/Outback";
import {INK, palette} from "../../style/theme";
import {Cam, H, Svg, W, WindLines, clamp, easeOut, lerp, type SceneProps} from "../armada/kit";

const crouch = (f: number, k = 0) => ({bodyLean: 22, headTilt: -6, legBackUpper: -40, legBackLower: 80, legFrontUpper: 50, legFrontLower: -10, armFrontUpper: 70, armFrontLower: 30, armBackUpper: 60, armBackLower: 40, bob: 40 + breathe(f, k)});
const pop = (f: number, at: number) => interpolate(f, [at - 2, at + 8], [0, 1], {...clamp, easing: easeOut});

// ---------- 1. 1932: soldiers with a Lewis gun face a line of emus across the wheat ----------
export const EmuStandoff: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: OB.skyTop}}>
      <Cam dur={dur} from={1.0} to={1.1} origin="50% 52%">
        <Svg>
          <OutbackSky w={W} h={H} frame={f} id="es" sunX={860} sunY={330} />
          <Ridge y={820} w={W} h={H} color="#C48A52" edge="#E0A868" amp={30} seed="es1" />
          <GumTree x={120} y={860} s={0.5} frame={f} />
          <GumTree x={960} y={850} s={0.42} frame={f} />
          <Wheat y={880} w={W} h={H} frame={f} seed="es-w1" depth={140} count={110} size={0.45} />
          {[0, 1, 2, 3, 4].map((i) => (
            <Emu key={i} x={560 + i * 120} y={1000 + (i % 2) * 24} s={0.5} frame={f} facing={-1} neck={i === 2 ? -4 : 6} blink={blinkAt(f, i * 13)} seed={`es${i}`} look={-0.6} />
          ))}
          <Wheat y={1010} w={W} h={H} frame={f} seed="es-w2" depth={500} count={120} size={1.1} />
          <Character x={380} y={1180} scale={1.05} facing={1} pose={{bodyLean: 6, armFrontUpper: 120, armFrontLower: 40, bob: breathe(f, 5)}} outfit={MAJOR} expression="smug" blink={blinkAt(f, 31)} look={1} />
          <LewisGun x={170} y={1250} s={0.95} frame={f} aim={-4} />
          <Character x={110} y={1330} scale={1.1} facing={1} pose={crouch(f, 1)} outfit={SOLDIER} expression="determined" blink={blinkAt(f, 7)} look={0.8} />
          <Character x={520} y={1350} scale={1.15} facing={1} pose={crouch(f, 3)} outfit={SOLDIER2} expression="shocked" blink={blinkAt(f, 22)} look={0.8} />
        </Svg>
        <Glow x={860} y={330} r={420} color="#FFF1C0" intensity={0.4} />
      </Cam>
      <Vignette strength={0.45} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 2. Three tries: a field board with three boxes; an emu footprint stamps across them on "won" ----------
export const ThreeTries: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const w = beats.won ?? Math.round(dur * 0.75);
  const boxes = [0, 1, 2].map((i) => pop(f, 6 + i * 9));
  const stamp = interpolate(f, [w - 3, w + 3], [1.8, 1], {...clamp, easing: easeOut});
  const stampOn = f >= w - 3 ? 1 : 0;
  return (
    <AbsoluteFill style={{background: OB.skyMid}}>
      <Cam dur={dur} from={1.02} to={1.1} shake={f > w && f < w + 8 ? 6 : 0}>
        <Svg>
          <OutbackSky w={W} h={H} frame={f} id="tt" sunX={200} sunY={300} />
          <Ridge y={1000} w={W} h={H} color={OB.wheatDark} amp={20} seed="tt1" />
          <Wheat y={1040} w={W} h={H} frame={f} seed="tt-w" depth={500} count={100} size={1.1} />
          <Fence y={1180} x0={-40} x1={W + 40} s={1.2} />
          {/* the board on a post */}
          <rect x={520} y={860} width={40} height={360} fill="#7A5634" stroke={INK} strokeWidth={6} />
          <rect x={110} y={380} width={860} height={500} rx={10} fill="#3E4A36" stroke={INK} strokeWidth={10} />
          <rect x={130} y={400} width={820} height={460} rx={6} fill="#4C5A42" stroke="#2A3324" strokeWidth={4} />
          <text x={540} y={480} textAnchor="middle" fontFamily="Cinzel" fontWeight={900} fontSize={58} fill="#EDE6D0">
            OPERATION: EMUS
          </text>
          {boxes.map((k, i) => (
            <g key={i} transform={`translate(${250 + i * 290} 660) scale(${k})`} opacity={k}>
              <rect x={-110} y={-110} width={220} height={220} rx={10} fill="none" stroke="#EDE6D0" strokeWidth={10} />
              <text x={0} y={40} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={130} fill="#EDE6D0" opacity={0.9}>
                {i + 1}
              </text>
            </g>
          ))}
          {/* the emu footprint */}
          {stampOn ? (
            <g transform={`translate(540 720) scale(${stamp * 0.8}) rotate(-8)`} opacity={0.95}>
              <path d="M 0 110 L 0 -10 M 0 -10 Q -60 -80 -170 -150 M 0 -10 L 0 -220 M 0 -10 Q 60 -80 170 -150" stroke={INK} strokeWidth={92} strokeLinecap="round" fill="none" />
              <path d="M 0 110 L 0 -10 M 0 -10 Q -60 -80 -170 -150 M 0 -10 L 0 -220 M 0 -10 Q 60 -80 170 -150" stroke={palette.crimson} strokeWidth={76} strokeLinecap="round" fill="none" />
              <ellipse cx={0} cy={40} rx={70} ry={80} fill={palette.crimson} stroke={INK} strokeWidth={8} />
            </g>
          ) : null}
          <Emu x={lerp(f, 0, dur, 1000, 880)} y={1330} s={1.0} frame={f} facing={-1} walk={0.6} neck={-6} blink={blinkAt(f, 12)} look={-0.8} seed="tt" />
        </Svg>
      </Cam>
      <Vignette strength={0.45} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 3. Wheat farmers, many of them ex-soldiers, look out over their paddock ----------
export const WheatFarmers: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: OB.skyTop}}>
      <Cam dur={dur} from={1.0} to={1.08} dx={-30}>
        <Svg>
          <OutbackSky w={W} h={H} frame={f} id="wf" sunX={200} sunY={340} />
          <Ridge y={760} w={W} h={H} color="#C79A5C" amp={26} seed="wf1" />
          <Windmill x={840} y={860} s={0.85} frame={f} />
          <Homestead x={380} y={880} s={0.8} />
          <GumTree x={1010} y={880} s={0.5} frame={f} />
          <Wheat y={890} w={W} h={H} frame={f} seed="wf-w" depth={520} count={150} size={1.0} />
          <Fence y={1080} x0={-40} x1={W + 40} s={0.9} />
          <Character x={300} y={1300} scale={1.35} facing={1} pose={{armFrontUpper: 160, armFrontLower: 30, headTilt: 4, bob: breathe(f, 2)}} outfit={FARMER} expression="sad" blink={blinkAt(f, 4)} look={0.6} />
          <Character x={730} y={1320} scale={1.4} facing={-1} pose={{armFrontUpper: 40, armFrontLower: 80, armBackUpper: 40, armBackLower: 80, bob: breathe(f, 9)}} outfit={FARMER2} expression="thinking" blink={blinkAt(f, 25)} look={-0.4} />
        </Svg>
        <Glow x={200} y={340} r={380} color="#FFF1C0" intensity={0.35} />
      </Cam>
      <Vignette strength={0.4} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 4. Around 20,000 emus pour over a red ridge into the wheat ----------
export const EmuInvasion: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const emus = new Array(30).fill(0).map((_, i) => {
    const row = i % 4;
    const startX = 200 + ((i * 197) % 1300);
    const x = startX - (f * (4.2 + row * 1.1)) - row * 40;
    const y = 780 + row * 130 + ((i * 37) % 40);
    return {x, y, s: 0.24 + row * 0.13, i};
  });
  return (
    <AbsoluteFill style={{background: OB.skyTop}}>
      <Cam dur={dur} from={1.12} to={1.0} dy={-10}>
        <Svg>
          <OutbackSky w={W} h={H} frame={f} id="ei" sunX={760} sunY={300} />
          <Ridge y={700} w={W} h={H} color={OB.dirt} edge={OB.dirtLight} amp={50} seed="ei1" />
          <Dust x={900} y={760} frame={f} seed="ei-d1" s={1.4} n={8} drift={1} opacity={0.6} />
          <Wheat y={820} w={W} h={H} frame={f} seed="ei-w" depth={560} count={130} size={0.9} />
          {[...emus].sort((a, b) => a.y - b.y).map((e) => (
            <Emu key={e.i} x={e.x} y={e.y} s={e.s} frame={f} facing={-1} run={0.5} seed={`ei${e.i}`} blink={blinkAt(f, e.i * 7)} />
          ))}
          <Dust x={600} y={1240} frame={f} seed="ei-d2" s={1.2} n={6} drift={1} opacity={0.5} />
        </Svg>
      </Cam>
      <Vignette strength={0.45} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 5. Trampling crops and breaking fences: big legs stomp; the fence bursts on "fences" ----------
export const FenceTrample: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const b = beats.fence ?? Math.round(dur * 0.7);
  const burst = interpolate(f, [b - 4, b + 8], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: OB.skyMid}}>
      <Cam dur={dur} from={1.04} to={1.12} shake={f > b - 2 && f < b + 10 ? 8 : 0} origin="50% 60%">
        <Svg>
          <OutbackSky w={W} h={H} frame={f} id="ft" sunX={900} sunY={260} />
          <Ridge y={760} w={W} h={H} color="#C79A5C" amp={20} seed="ft1" />
          <Wheat y={800} w={W} h={H} frame={f} seed="ft-w0" depth={200} count={80} size={0.6} bent={-20} />
          <Fence y={1080} x0={-40} x1={W + 40} s={1.6} gap={190} burst={burst} bx0={330} bx1={760} />
          <Emu x={lerp(f, 0, dur, 1150, 420)} y={1140} s={0.95} frame={f} facing={-1} walk={1} neck={30} seed="ft1" blink={blinkAt(f, 3)} />
          <Emu x={lerp(f, 0, dur, 1450, 800)} y={1170} s={1.0} frame={f} facing={-1} walk={1} neck={10} seed="ft2" blink={blinkAt(f, 21)} />
          {/* trampled stalks in the foreground */}
          <Wheat y={1160} w={W} h={H} frame={f} seed="ft-w1" depth={300} count={70} size={1.6} bent={-40 - burst * 30} />
          <Dust x={560} y={1120} frame={f} seed="ft-d" s={1.3 * burst} n={7} drift={1} opacity={burst} />
        </Svg>
      </Cam>
      <Vignette strength={0.45} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 6. The request: a typed letter "RE: EMUS"; on "guns" an APPROVED stamp slams down ----------
export const RequestLetter: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const s = beats.stamp ?? Math.round(dur * 0.7);
  const slide = lerp(f, 0, 12, 1, 0, easeOut);
  const hand = interpolate(f, [s - 10, s, s + 10], [-1100, 0, -1000], clamp);
  const stamped = f >= s;
  const lines = [
    "TO THE MINISTER FOR DEFENCE",
    "RE: EMUS",
    "",
    "The wheat is being eaten.",
    "The fences are down.",
    "We ask for machine guns.",
  ];
  return (
    <AbsoluteFill style={{background: "#3A2414"}}>
      <Cam dur={dur} from={1.04} to={1.12} shake={f >= s && f < s + 6 ? 7 : 0}>
        <Svg>
          {new Array(10).fill(0).map((_, i) => (
            <rect key={i} x={0} y={i * 200} width={W} height={200} fill={i % 2 ? "#4A2E1A" : "#55361F"} stroke={INK} strokeWidth={3} />
          ))}
          <g transform={`translate(${slide * 900} ${slide * 60}) rotate(${-3 + slide * 10} 540 760)`}>
            <rect x={150} y={330} width={780} height={860} fill="#F4ECD8" stroke={INK} strokeWidth={8} />
            <rect x={150} y={330} width={780} height={60} fill="#E6DAB8" />
            {lines.map((t, i) => (
              <text key={i} x={210} y={460 + i * 80} fontFamily="Courier New, monospace" fontWeight={700} fontSize={i === 1 ? 54 : 38} fill="#2A2420">
                {t}
              </text>
            ))}
            <path d="M 210 1040 Q 300 1000 360 1050 T 520 1030" stroke="#2A3A6A" strokeWidth={5} fill="none" />
          </g>
          {stamped ? (
            <g transform={`translate(560 1000) rotate(-10) scale(${interpolate(f, [s, s + 5], [1.4, 1], {...clamp, easing: easeOut})})`}>
              <rect x={-260} y={-80} width={520} height={160} rx={14} fill="none" stroke={palette.crimson} strokeWidth={14} />
              <text x={0} y={36} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={104} fill={palette.crimson} letterSpacing={6}>
                APPROVED
              </text>
            </g>
          ) : null}
          {/* stamp in hand */}
          <g transform={`translate(560 ${1000 + hand})`}>
            <rect x={-70} y={-200} width={140} height={60} rx={10} fill="#7A4A2C" stroke={INK} strokeWidth={6} />
            <rect x={-26} y={-330} width={52} height={140} rx={20} fill="#5A3A22" stroke={INK} strokeWidth={6} />
            <path d="M -60 -330 Q 0 -420 60 -330" fill={OB.khaki} stroke={INK} strokeWidth={6} />
          </g>
        </Svg>
        <Glow x={540} y={600} r={500} color="#FFE7A8" intensity={0.3} />
      </Cam>
      <Vignette strength={0.6} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 7. The army sent: a major, two soldiers, two Lewis guns, ten thousand rounds ----------
export const ArmyKit: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const m = pop(f, beats.major ?? 6);
  const so = pop(f, beats.soldiers ?? 20);
  const g = pop(f, beats.guns ?? 34);
  const r = pop(f, beats.rounds ?? 48);
  const drop = (k: number) => (1 - k) * -500;
  return (
    <AbsoluteFill style={{background: OB.skyTop}}>
      <Cam dur={dur} from={1.0} to={1.06}>
        <Svg>
          <OutbackSky w={W} h={H} frame={f} id="ak" sunX={880} sunY={300} />
          <Ridge y={900} w={W} h={H} color={OB.dirt} edge={OB.dirtLight} amp={14} seed="ak1" />
          <rect x={-20} y={1000} width={W + 40} height={H} fill={OB.dirtLight} />
          <GumTree x={90} y={940} s={0.55} frame={f} />
          <g opacity={m} transform={`translate(0 ${drop(m) * 0.2})`}>
            <Character x={540} y={1020} scale={1.3} facing={1} pose={{armFrontUpper: 150, armFrontLower: 70, bob: breathe(f, 1)}} outfit={MAJOR} expression="determined" blink={blinkAt(f, 9)} look={0.2} />
          </g>
          <g opacity={so} transform={`translate(0 ${drop(so) * 0.2})`}>
            <Character x={250} y={1040} scale={1.18} facing={1} pose={{armBackUpper: 0, armFrontUpper: 0, bob: breathe(f, 4)}} outfit={SOLDIER} expression="neutral" blink={blinkAt(f, 17)} look={0.5} />
            <Character x={830} y={1040} scale={1.18} facing={-1} pose={{armBackUpper: 0, armFrontUpper: 0, bob: breathe(f, 6)}} outfit={SOLDIER2} expression="neutral" blink={blinkAt(f, 27)} look={0.5} />
          </g>
          <g opacity={g} transform={`translate(0 ${drop(g)})`}>
            <LewisGun x={170} y={1130} s={0.66} frame={f} aim={-2} />
            <LewisGun x={660} y={1130} s={0.66} frame={f} aim={-2} />
          </g>
          <g opacity={r} transform={`translate(0 ${drop(r)})`}>
            <AmmoCrate x={300} y={1210} s={0.7} open={r} />
            <AmmoCrate x={540} y={1215} s={0.75} open={r} />
            <AmmoCrate x={780} y={1210} s={0.7} open={r} />
          </g>
        </Svg>
        <Glow x={880} y={300} r={380} color="#FFF1C0" intensity={0.35} />
      </Cam>
      <Vignette strength={0.45} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 8. Try one, the ambush: soldiers crouch behind an earth bank at the dam, at dusk ----------
export const DamAmbush: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const peek = Math.sin(f / 10) * 8;
  return (
    <AbsoluteFill style={{background: "#2A2458"}}>
      <Cam dur={dur} from={1.0} to={1.1} dx={20}>
        <Svg>
          <OutbackSky w={W} h={H} frame={f} id="da" mode="dusk" sunX={760} sunY={640} />
          <Ridge y={760} w={W} h={H} color="#6A4A5A" amp={24} seed="da1" />
          <GumTree x={180} y={800} s={0.7} frame={f} dark />
          <GumTree x={900} y={790} s={0.6} frame={f} dark />
          <Dam x={640} y={900} w={760} h={150} frame={f} dusk />
          <Ridge y={1000} w={W} h={H} color="#5A3E3A" amp={10} seed="da2" />
          {/* the earth bank, soldiers behind it */}
          <Character x={300} y={1240 + peek} scale={1.3} facing={1} pose={crouch(f, 2)} outfit={SOLDIER} expression="determined" blink={blinkAt(f, 14)} look={0.9} />
          <Character x={720} y={1250 - peek} scale={1.3} facing={1} pose={crouch(f, 6)} outfit={SOLDIER2} expression="smug" blink={blinkAt(f, 30)} look={0.9} />
          <LewisGun x={430} y={1100} s={1.0} frame={f} aim={-6} />
          <path d="M -40 1110 Q 300 1050 560 1080 Q 820 1110 1120 1060 L 1120 1920 L -40 1920 Z" fill="#7E4A32" stroke={INK} strokeWidth={6} />
          {new Array(14).fill(0).map((_, i) => (
            <path key={i} d={`M ${i * 80 + 10} ${1090 + (i % 3) * 8} l 10 -36 l 8 34 l 12 -28 l 4 30`} stroke={OB.scrubDark} strokeWidth={6} fill="none" strokeLinecap="round" />
          ))}
        </Svg>
        <Glow x={760} y={640} r={460} color="#FFB37A" intensity={0.4} />
      </Cam>
      <Vignette strength={0.55} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 9. About a thousand emus walk down to the water ----------
export const DamFlock: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const flock = new Array(22).fill(0).map((_, i) => {
    const row = i % 3;
    const x = ((i * 131 + f * (1.4 + row * 0.6)) % 1500) - 200;
    const y = 840 + row * 110 + (i % 5) * 10;
    return {x, y, s: 0.22 + row * 0.1, i, drink: (i * 7) % 3 === 0};
  });
  return (
    <AbsoluteFill style={{background: "#2A2458"}}>
      <Cam dur={dur} from={1.1} to={1.0}>
        <Svg>
          <OutbackSky w={W} h={H} frame={f} id="df" mode="dusk" sunX={240} sunY={600} />
          <Ridge y={720} w={W} h={H} color="#6A4A5A" amp={20} seed="df1" />
          <GumTree x={980} y={760} s={0.55} frame={f} dark />
          <Dam x={540} y={1120} w={1000} h={260} frame={f} dusk />
          {flock.map((e) => (
            <Emu key={e.i} x={e.x} y={e.y} s={e.s} frame={f} facing={1} walk={e.drink ? 0 : 0.7} neck={e.drink ? 60 : 4} seed={`df${e.i}`} blink={blinkAt(f, e.i * 5)} />
          ))}
          <Emu x={260} y={1330} s={0.9} frame={f} facing={1} neck={58} seed="dfa" />
          <Emu x={800} y={1350} s={0.95} frame={f} facing={-1} neck={-2} seed="dfb" blink={blinkAt(f, 18)} look={-0.5} />
        </Svg>
        <Glow x={240} y={600} r={420} color="#FFB37A" intensity={0.4} />
      </Cam>
      <Vignette strength={0.55} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 10. Open fire... and the gun jams: clunk, smoke, a popped spring; birds scatter ----------
export const GunJam: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const j = beats.jam ?? Math.round(dur * 0.6);
  const firing = f < j - 2 && f > 4 ? 1 : 0;
  const jam = interpolate(f, [j - 2, j + 14], [0, 1], {...clamp, easing: easeOut});
  const scatter = interpolate(f, [j, dur], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: "#2A2458"}}>
      <Cam dur={dur} from={1.12} to={1.04} shake={firing ? 5 : f > j && f < j + 8 ? 9 : 0}>
        <Svg>
          <OutbackSky w={W} h={H} frame={f} id="gj" mode="dusk" sunX={900} sunY={560} />
          <Ridge y={700} w={W} h={H} color="#6A4A5A" amp={20} seed="gj1" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Emu
              key={i}
              x={600 + i * 90 + scatter * (i % 2 ? 500 : 300)}
              y={760 + (i % 3) * 30}
              s={0.2}
              frame={f}
              facing={1}
              run={scatter > 0 ? 1 : 0}
              neck={scatter > 0 ? 0 : 50}
              seed={`gj${i}`}
            />
          ))}
          <Ridge y={830} w={W} h={H} color="#7E4A32" amp={10} seed="gj2" />
          <LewisGun x={500} y={1160} s={1.35} frame={f} firing={firing} jam={jam} aim={-14} />
          <Character
            x={170}
            y={1400}
            scale={1.5}
            facing={1}
            pose={{bodyLean: 18, armFrontUpper: 80, armFrontLower: 20, armBackUpper: 60, armBackLower: 40, headTilt: f > j ? -12 : 0, bob: firing ? Math.sin(f * 2.6) * 4 : 0}}
            outfit={SOLDIER}
            expression={f > j ? "shocked" : "determined"}
            blink={blinkAt(f, 11)}
            look={0.9}
          />
        </Svg>
        {firing ? <Glow x={920} y={860} r={260} color="#FFE27A" intensity={0.5} /> : null}
      </Cam>
      <Vignette strength={0.55} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 11. Try two: a gun on a truck bounces across the paddock; the emus pull away ----------
export const TruckChase: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const bgShift = f * 9;
  return (
    <AbsoluteFill style={{background: OB.skyTop}}>
      <Cam dur={dur} from={1.0} to={1.06}>
        <Svg>
          <OutbackSky w={W} h={H} frame={f} id="tc" sunX={180} sunY={300} />
          <Ridge y={760} w={W} h={H} color="#C79A5C" amp={30} seed="tc1" shift={bgShift * 0.3} />
          <g transform={`translate(${-((bgShift * 0.6) % 600)} 0)`}>
            {[0, 1, 2, 3].map((i) => (
              <GumTree key={i} x={200 + i * 600} y={800} s={0.4} frame={f} />
            ))}
          </g>
          <Wheat y={820} w={W} h={H} frame={f} seed="tc-w" depth={180} count={70} size={0.5} bent={-14} />
          <rect x={-20} y={1000} width={W + 40} height={H} fill={OB.dirtLight} />
          <DirtTrack y0={1000} y1={1300} x0={540} x1={540} topW={1200} botW={1300} />
          {[0, 1, 2].map((i) => (
            <Emu key={i} x={820 + i * 110 + f * 2.2} y={1050 + i * 34} s={0.5} frame={f} facing={1} run={1} seed={`tc${i}`} />
          ))}
          <Dust x={200} y={1200} frame={f} seed="tc-d" s={1.6} n={9} drift={-1} />
          <Truck x={lerp(f, 0, dur, 380, 440)} y={1290} s={1.05} frame={f} bounce={1}>
            <LewisGun x={-150} y={-200} s={0.62} frame={f} aim={-20} />
            <Character x={-250} y={-200} scale={0.8} facing={1} pose={{bodyLean: 10, armFrontUpper: 90, armFrontLower: 10, bob: Math.sin(f / 2) * 10}} outfit={SOLDIER2} expression="scared" blink={0} look={0.9} />
          </Truck>
          <WindLines frame={f} dir={-1} count={10} opacity={0.5} y0={900} y1={1200} />
        </Svg>
      </Cam>
      <Vignette strength={0.4} />
      <Grain />
    </AbsoluteFill>
  );
};
