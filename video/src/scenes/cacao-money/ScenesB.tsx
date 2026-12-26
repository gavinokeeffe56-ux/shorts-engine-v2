import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {Character, blinkAt, breathe} from "../../components/Character";
import {Coin} from "../../components/Desert";
import {Glow, Grain, Vignette} from "../../components/Finish";
import {OutbackSky, Ridge} from "../../components/Outback";
import {
  Arcade,
  BUYER,
  BUYER2,
  Basket,
  Bean,
  BeanPile,
  CITY_BUYER,
  CITY_VENDOR,
  CacaoTree,
  ChocolateBar,
  HeadBand,
  HeadFeathers,
  CloakStack,
  Jar,
  MERCHANT,
  MX,
  Metate,
  NOBLE,
  OilLamp,
  ReedMat,
  ReedStall,
  StepTemple,
  Tomato,
  VENDOR,
  VENDOR2,
  Volcanoes,
  WARRIOR,
} from "../../components/Mexica";
import {INK} from "../../style/theme";
import {Cam, H, Svg, W, clamp, easeOut, lerp, type SceneProps} from "../armada/kit";

const seated = (f: number, k = 0) => ({legBackUpper: 80, legBackLower: -80, legFrontUpper: 84, legFrontLower: -84, bob: 64 + breathe(f, k)});
const kneel = (f: number, k = 0) => ({legBackUpper: 70, legBackLower: -110, legFrontUpper: 90, legFrontLower: -100, bodyLean: 18, bob: 70 + breathe(f, k)});

// ---------- 13. Big deals in cotton cloaks: a stack of cloaks handed over for a big jar ----------
export const CloakDeal: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const slide = lerp(f, 6, Math.round(dur * 0.6), 0, 1, easeOut);
  return (
    <AbsoluteFill style={{background: "#7FB6E0"}}>
      <Cam dur={dur} from={1.0} to={1.08} dx={20}>
        <Svg>
          <OutbackSky w={W} h={H} frame={f} id="cd" sunX={900} sunY={260} />
          <Volcanoes y={760} w={W} frame={f} />
          <rect x={-20} y={740} width={W + 40} height={H - 740} fill={MX.adobe} stroke={INK} strokeWidth={5} />
          <ReedStall x={540} y={1020} w={820} s={1} frame={f} cloth="#2FA39A" />
          <ReedMat x={540} y={1150} w={900} h={420} />
          <Character x={230} y={1400} scale={1.3} facing={1} pose={{armFrontUpper: 80, armFrontLower: 20, bob: breathe(f, 1)}} outfit={MERCHANT} expression="smug" blink={blinkAt(f, 2)} look={0.7} />
          <Character x={860} y={1410} scale={1.3} facing={-1} pose={{armFrontUpper: 60, armFrontLower: 40, bob: breathe(f, 7)}} outfit={BUYER2} expression="happy" blink={blinkAt(f, 19)} look={-0.7} />
          <CloakStack x={lerp(slide, 0, 1, 360, 600)} y={1360} n={6} s={1.0} />
          <Jar x={lerp(slide, 0, 1, 760, 520)} y={1360 - 20} s={1.1} color={MX.clayDark} rot={0} />
        </Svg>
        <Glow x={900} y={260} r={420} color="#FFF4C0" intensity={0.35} />
      </Cam>
      <Vignette strength={0.4} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 14. Everyday shopping: a seated market woman counts beans into little piles ----------
export const BeanCounting: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const tap = Math.floor(f / 5);
  const reach = Math.sin((f % 5) / 5 * Math.PI);
  const pile = Math.min(3, Math.floor(tap / 4));
  return (
    <AbsoluteFill style={{background: "#7FB6E0"}}>
      <Cam dur={dur} from={1.06} to={1.14} origin="50% 55%">
        <Svg>
          <OutbackSky w={W} h={H} frame={f} id="bc" sunX={900} sunY={220} />
          <Volcanoes y={640} w={W} frame={f} />
          <rect x={-20} y={620} width={W + 40} height={H - 620} fill={MX.adobe} stroke={INK} strokeWidth={5} />
          <ReedStall x={540} y={900} w={760} s={1} frame={f} cloth="#D69E2E" />
          <ReedMat x={540} y={900} w={900} h={300} />
          <Character x={260} y={1060} scale={1.45} facing={1} pose={{...seated(f, 2), bodyLean: 14, armFrontUpper: 60 + reach * 20 + pile * 4, armFrontLower: 20, armBackUpper: 30, armBackLower: 50}} outfit={VENDOR} expression="thinking" blink={blinkAt(f, 6)} look={0.8} />
          {[0, 1, 2, 3].map((p) => (
            <BeanPile key={p} x={470 + p * 150} y={1080} n={Math.min(10, Math.max(0, tap - p * 4) * 2)} w={110} s={0.95} seed={`bc${p}`} />
          ))}
          <Basket x={930} y={1120} w={200} h={90}>
            {[0, 1, 2].map((i) => (
              <Tomato key={i} x={-50 + i * 50} y={-96} s={0.5} />
            ))}
          </Basket>
          <Character x={840} y={1580} scale={1.25} facing={-1} pose={{armFrontUpper: 50, armFrontLower: 50, bob: breathe(f, 8)}} outfit={BUYER} expression="happy" blink={blinkAt(f, 14)} look={-0.8} />
        </Svg>
        <Glow x={900} y={220} r={420} color="#FFF4C0" intensity={0.35} />
      </Cam>
      <Vignette strength={0.4} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 15. Money that grows on trees: pods glint like coins ----------
export const MoneyTree: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const gl = 0.5 + 0.5 * Math.sin(f / 5);
  return (
    <AbsoluteFill style={{background: "#1F4A2A"}}>
      <Cam dur={dur} from={1.08} to={1.0} origin="50% 40%">
        <Svg>
          <rect width={W} height={H} fill="#5E9A5A" />
          {new Array(12).fill(0).map((_, i) => (
            <ellipse key={i} cx={((i * 191) % 1200) - 60} cy={160 + ((i * 113) % 700)} rx={180} ry={120} fill={i % 2 ? "#3E7A44" : "#4E8A4E"} stroke={INK} strokeWidth={4} />
          ))}
          <Ridge y={1380} w={W} h={H} color="#3E2E1E" edge="#5A4228" amp={16} seed="mt" />
          <CacaoTree x={540} y={1560} s={1.9} frame={f} seed="mt1" glint={gl} />
          {new Array(5).fill(0).map((_, i) => {
            const t = ((f / 40 + i * 0.2) % 1);
            return <Coin key={i} x={300 + i * 120 + Math.sin(f / 9 + i) * 20} y={300 + t * 900} r={26} spin={f / 6 + i} glint={0.6} />;
          })}
        </Svg>
        <Glow x={540} y={700} r={520} color="#FFE08A" intensity={0.3 + gl * 0.2} />
      </Cam>
      <Vignette strength={0.5} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 16. Anyone can try to copy it: a buyer snaps a bean, wax inside; the seller sweats ----------
export const FakeCaught: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const sn = beats.snap ?? Math.round(dur * 0.55);
  const crack = interpolate(f, [sn - 2, sn + 8], [0, 1], {...clamp, easing: easeOut});
  const caught = f > sn;
  return (
    <AbsoluteFill style={{background: "#7FB6E0"}}>
      <Cam dur={dur} from={1.04} to={1.12} shake={f > sn && f < sn + 8 ? 6 : 0}>
        <Svg>
          <OutbackSky w={W} h={H} frame={f} id="fc" sunX={200} sunY={240} />
          <rect x={-20} y={760} width={W + 40} height={H - 760} fill={MX.adobe} stroke={INK} strokeWidth={5} />
          <ReedStall x={760} y={1030} w={520} s={1} frame={f} cloth="#C2342B" />
          <ReedMat x={760} y={1080} w={560} h={200} />
          <BeanPile x={760} y={1200} n={30} w={260} s={1} seed="fc" />
          <Character x={820} y={1380} scale={1.25} facing={-1} pose={{...seated(f, 2), armFrontUpper: caught ? 150 : 40, armFrontLower: caught ? 20 : 40}} outfit={VENDOR2} expression={caught ? "scared" : "smug"} blink={blinkAt(f, 9)} look={-0.8} />
          {caught && (
            <g opacity={interpolate(f, [sn, sn + 6], [0, 1], clamp)}>
              <path d={`M 900 ${860 + (f - sn) * 2} q 14 24 0 36 q -14 -12 0 -36 Z`} fill="#9AD0F0" stroke={INK} strokeWidth={4} />
            </g>
          )}
          <Character x={270} y={1520} scale={1.4} facing={1} pose={{armFrontUpper: 110, armFrontLower: 30, armBackUpper: 100, armBackLower: 40, bob: breathe(f, 4)}} outfit={BUYER} expression={caught ? "angry" : "thinking"} blink={blinkAt(f, 1)} look={0.4} />
          <g transform="translate(470 920)">
            <Bean x={0} y={0} s={3.4} rot={0} crack={crack} filler="#B8AE98" />
          </g>
        </Svg>
        <Glow x={470} y={920} r={260} color="#FFF4C0" intensity={caught ? 0.4 : 0.1} />
      </Cam>
      <Vignette strength={0.4} />
      <Grain />
    </AbsoluteFill>
  );
};

// Dusk terrace backdrop: flat roof, low wall, lamps, volcano silhouette, a temple far off.
const Terrace: React.FC<{f: number; id: string}> = ({f, id}) => (
  <g>
    <OutbackSky w={W} h={H} frame={f} id={id} mode="dusk" sunX={760} sunY={760} />
    <Volcanoes y={860} w={W} frame={f} />
    <StepTemple x={220} y={880} s={0.45} color="#C8B8A0" />
    <rect x={-20} y={860} width={W + 40} height={70} fill={MX.lakeDeep} stroke={INK} strokeWidth={5} />
    <rect x={-20} y={930} width={W + 40} height={H - 930} fill="#C79A70" stroke={INK} strokeWidth={5} />
    <rect x={-20} y={930} width={W + 40} height={120} fill="#B6835A" stroke={INK} strokeWidth={5} />
    {new Array(8).fill(0).map((_, i) => (
      <path key={i} d={`M ${i * 150 + 40} 950 l 30 30 l 30 -30`} stroke="#E0B888" strokeWidth={6} fill="none" />
    ))}
    <ReedMat x={540} y={1180} w={980} h={560} color="#C9A066" />
  </g>
);

// ---------- 17. Then the strangest part: a noble and a warrior on a dusk terrace ----------
export const DuskTerrace: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: "#2A2458"}}>
      <Cam dur={dur} from={1.0} to={1.1} dy={-20}>
        <Svg>
          <Terrace f={f} id="dt" />
          <HeadFeathers x={360} y={1420 + 64 + breathe(f, 3) - 350 * 1.45} s={1.45} frame={f} />
          <HeadFeathers x={780} y={1450 + breathe(f, 9) - 350 * 1.4} s={1.3} color="#B83A2E" tip="#F0C030" frame={f + 7} />
          <Character x={360} y={1420} scale={1.45} facing={1} pose={{...seated(f, 3), armFrontUpper: 50, armFrontLower: 50}} outfit={NOBLE} expression="smug" blink={blinkAt(f, 12)} look={0.6} />
          <Character x={780} y={1450} scale={1.4} facing={-1} pose={{armFrontUpper: 20, armFrontLower: 20, bob: breathe(f, 9)}} outfit={WARRIOR} expression="determined" blink={blinkAt(f, 27)} look={-0.5} holding="staff" frame={f} />
          <HeadBand x={360} y={1420 + 64 + breathe(f, 3) - 350 * 1.45} s={1.45} />
          <HeadBand x={780} y={1450 + breathe(f, 9) - 350 * 1.4} s={1.4} />
          <OilLamp x={140} y={1240} s={1.0} frame={f} />
          <OilLamp x={960} y={1260} s={1.0} frame={f + 9} />
        </Svg>
        <Glow x={220} y={1180} r={320} color="#FFB45A" intensity={0.6} />
        <Glow x={1040} y={1200} r={320} color="#FFB45A" intensity={0.6} />
      </Cam>
      <Vignette strength={0.55} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 18. They ground their money up: a woman grinds beans on a metate ----------
export const GrindMoney: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const g = beats.grind ?? Math.round(dur * 0.5);
  const paste = interpolate(f, [0, dur], [0.2, 1], clamp);
  return (
    <AbsoluteFill style={{background: "#2A2458"}}>
      <Cam dur={dur} from={1.06} to={1.14} origin="50% 62%" shake={f > g && f < g + 6 ? 3 : 0}>
        <Svg>
          <Terrace f={f} id="gm2" />
          <HeadFeathers x={890} y={1260 + 64 + breathe(f, 3) - 350 * 1.05} s={1.05} frame={f} />
          <Character x={890} y={1260} scale={1.05} facing={-1} pose={{...seated(f, 3), armFrontUpper: 60, armFrontLower: 60}} outfit={NOBLE} expression="happy" blink={blinkAt(f, 4)} look={-0.8} />
          <HeadBand x={890} y={1260 + 64 + breathe(f, 3) - 350 * 1.05} s={1.05} />
          <Character x={380} y={1520} scale={1.35} facing={1} pose={{...kneel(f, 2), armFrontUpper: 70 + Math.sin(f / 5) * 18, armFrontLower: 10, armBackUpper: 60 + Math.sin(f / 5) * 18, armBackLower: 10}} outfit={VENDOR} expression="determined" blink={blinkAt(f, 22)} look={0.5} />
          <Metate x={620} y={1560} s={1.25} t={f / 5} paste={paste} />
          <BeanPile x={820} y={1650} n={22} w={180} s={0.9} seed="gr" />
        </Svg>
        <Glow x={620} y={1300} r={420} color="#FFB45A" intensity={0.4} />
      </Cam>
      <Vignette strength={0.55} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 19. And drank it: chocolate poured from a raised jar, foam rising; the noble sips ----------
export const FrothPour: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const sip = beats.sip ?? Math.round(dur * 0.7);
  const foam = lerp(f, 4, Math.round(dur * 0.6), 0, 1, easeOut);
  const sipping = f > sip - 4;
  return (
    <AbsoluteFill style={{background: "#2A2458"}}>
      <Cam dur={dur} from={1.02} to={1.1}>
        <Svg>
          <Terrace f={f} id="fp" />
          <Character x={300} y={1480} scale={1.3} facing={1} pose={{armFrontUpper: 160, armFrontLower: 10, armBackUpper: 150, armBackLower: 20, bob: breathe(f, 3)}} outfit={VENDOR2} expression="determined" blink={blinkAt(f, 6)} look={0.6} />
          <g transform="translate(440 700) rotate(110)">
            <Jar x={0} y={0} s={0.8} color={MX.clay} />
          </g>
          <path d={`M 520 760 Q ${530 + Math.sin(f / 2) * 6} 1000 540 1240`} stroke={INK} strokeWidth={30} fill="none" strokeLinecap="round" />
          <path d={`M 520 760 Q ${530 + Math.sin(f / 2) * 6} 1000 540 1240`} stroke={MX.chocolate} strokeWidth={20} fill="none" strokeLinecap="round" />
          <Jar x={540} y={1420} s={1.1} color={MX.clayDark} />
          {new Array(9).fill(0).map((_, i) => (
            <circle key={i} cx={500 + (i % 5) * 20 + Math.sin(f / 4 + i) * 4} cy={1250 - foam * 60 - Math.floor(i / 5) * 24} r={16 + (i % 3) * 5} fill={MX.froth} stroke={INK} strokeWidth={3} />
          ))}
          <HeadFeathers x={850} y={1500 + 64 + breathe(f, 5) - 350 * 1.35} s={1.35} frame={f} />
          <Character x={850} y={1500} scale={1.35} facing={-1} pose={{...seated(f, 5), armFrontUpper: sipping ? 150 : 70, armFrontLower: sipping ? 40 : 50, headTilt: sipping ? -10 : 0}} outfit={NOBLE} expression={sipping ? "happy" : "smug"} blink={sipping ? 1 : blinkAt(f, 15)} look={-0.6} />
          <HeadBand x={850} y={1500 + 64 + breathe(f, 5) - 350 * 1.35} s={1.35} tilt={sipping ? 10 : 0} />
          <g transform={`translate(${sipping ? 790 : 780} ${sipping ? 1080 : 1260})`}>
            <path d="M -50 -40 L 50 -40 Q 46 30 0 36 Q -46 30 -50 -40 Z" fill="#8A3A22" stroke={INK} strokeWidth={6} />
            <ellipse cx={0} cy={-40} rx={50} ry={12} fill={MX.froth} stroke={INK} strokeWidth={5} />
          </g>
        </Svg>
        <Glow x={540} y={1240} r={300} color="#FFB45A" intensity={0.4} />
      </Cam>
      <Vignette strength={0.55} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 20. The beans outlasted the empire: the market under new stone arches, sails far off ----------
export const EmpireAfter: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const rise = lerp(f, 0, Math.round(dur * 0.6), 0, 1, easeOut);
  return (
    <AbsoluteFill style={{background: "#7FB6E0"}}>
      <Cam dur={dur} from={1.0} to={1.08} dx={-20}>
        <Svg>
          <OutbackSky w={W} h={H} frame={f} id="ea" mode="golden" sunX={200} sunY={420} />
          <Volcanoes y={700} w={W} frame={f} />
          <rect x={-20} y={690} width={W + 40} height={80} fill={MX.lake} stroke={INK} strokeWidth={5} />
          <g transform={`translate(${820 + Math.sin(f / 30) * 10} 700)`}>
            <path d="M -70 0 L 70 0 L 50 22 L -50 22 Z" fill="#5A3A22" stroke={INK} strokeWidth={4} />
            <path d="M 0 0 L 0 -110 M -30 -10 L -30 -80" stroke={INK} strokeWidth={5} />
            <path d="M 4 -104 L 54 -60 L 4 -30 Z M -26 -76 L 10 -44 L -26 -24 Z" fill="#F4ECD8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          </g>
          <g transform={`translate(0 ${(1 - rise) * 500})`}>
            <Arcade y={1100} w={W} h={420} n={4} />
          </g>
          <rect x={-20} y={1100} width={W + 40} height={H - 1100} fill={MX.adobe} stroke={INK} strokeWidth={5} />
          {[0, 1, 2].map((i) => (
            <ReedMat key={i} x={200 + i * 340} y={1180} w={260} h={80} />
          ))}
          {[0, 1, 2].map((i) => (
            <BeanPile key={`b${i}`} x={200 + i * 340} y={1240} n={18} w={160} s={0.8} seed={`ea${i}`} />
          ))}
          {new Array(6).fill(0).map((_, i) => (
            <Character key={i} x={110 + i * 175} y={1520 + (i % 2) * 30} scale={0.85} facing={i % 2 ? -1 : 1} pose={{bob: breathe(f, i * 7), armFrontUpper: 30 + Math.sin(f / 8 + i) * 20}} outfit={[BUYER, VENDOR, CITY_BUYER, BUYER2, VENDOR2, CITY_VENDOR][i]} blink={blinkAt(f, i * 11)} />
          ))}
        </Svg>
        <Glow x={200} y={420} r={500} color="#FFD27A" intensity={0.45} />
      </Cam>
      <Vignette strength={0.4} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 21. Spanish silver clinks down next to the beans; a buyer still pays in beans ----------
export const SilverCounter: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const c = beats.clink ?? 12;
  const coins = [0, 1, 2, 3].map((i) => interpolate(f, [c - 6 + i * 3, c + i * 3], [-600, 0], {...clamp, easing: easeOut}));
  const beansIn = lerp(f, Math.round(dur * 0.45), Math.round(dur * 0.8), 0, 1, easeOut);
  return (
    <AbsoluteFill style={{background: "#4A3424"}}>
      <Cam dur={dur} from={1.06} to={1.14}>
        <Svg>
          <rect width={W} height={H} fill="#7A5A3A" />
          <Arcade y={900} w={W} h={500} n={3} />
          <Character x={560} y={1060} scale={1.3} facing={1} pose={{bob: breathe(f, 4), armFrontUpper: 40, armFrontLower: 40}} outfit={CITY_VENDOR} expression={f > c ? "happy" : "neutral"} blink={blinkAt(f, 7)} look={0.3} />
          <rect x={-20} y={900} width={W + 40} height={H - 900} fill="#8A5A2E" stroke={INK} strokeWidth={6} />
          <rect x={-20} y={900} width={W + 40} height={40} fill="#A8743E" stroke={INK} strokeWidth={6} />
          {coins.map((dy, i) => (
            <Coin key={i} x={260 + i * 110} y={1080 + dy - (i % 2) * 24} r={70} silver glint={dy === 0 ? 0.7 : 0} />
          ))}
          <BeanPile x={800} y={1120} n={40} w={300} s={1.3} seed="sc" />
          <g transform={`translate(${lerp(beansIn, 0, 1, 1200, 760)} 1000)`}>
            <rect x={0} y={-50} width={420} height={100} rx={50} fill="#B77A4E" stroke={INK} strokeWidth={8} />
            <Bean x={40} y={-46} s={1.3} rot={-30} />
            <Bean x={86} y={-40} s={1.3} rot={20} />
          </g>
        </Svg>
        <Glow x={400} y={1180} r={360} color="#F0F4FF" intensity={0.35} />
      </Cam>
      <Vignette strength={0.5} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 22. Mexico City, early 1800s: a buyer counts a few beans for herbs at a stall under arches ----------
export const CityBeans: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const n = Math.min(4, Math.floor(f / 10));
  return (
    <AbsoluteFill style={{background: "#7FB6E0"}}>
      <Cam dur={dur} from={1.0} to={1.1} origin="50% 60%">
        <Svg>
          <OutbackSky w={W} h={H} frame={f} id="cb" sunX={900} sunY={240} />
          <Arcade y={1150} w={W} h={700} n={3} color="#E8D6BC" />
          {new Array(5).fill(0).map((_, i) => (
            <rect key={i} x={40 + i * 220} y={500} width={80} height={110} fill="#4A6A8A" stroke={INK} strokeWidth={5} />
          ))}
          <rect x={-20} y={1150} width={W + 40} height={H - 1150} fill="#9A8A74" stroke={INK} strokeWidth={5} />
          {new Array(12).fill(0).map((_, i) => (
            <path key={i} d={`M ${i * 100} 1150 L ${i * 100 - 60} ${H}`} stroke="#857660" strokeWidth={4} />
          ))}
          <Character x={760} y={1360} scale={1.2} facing={-1} pose={{bob: breathe(f, 4), armFrontUpper: 40, armFrontLower: 40}} outfit={CITY_VENDOR} expression="happy" blink={blinkAt(f, 3)} look={-0.6} />
          <rect x={440} y={1260} width={600} height={200} fill="#8A5A2E" stroke={INK} strokeWidth={6} />
          <rect x={430} y={1250} width={620} height={30} rx={8} fill="#A8743E" stroke={INK} strokeWidth={6} />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${860 + i * 50} 1240) rotate(${-10 + i * 10})`}>
              <path d="M 0 0 L 0 -90" stroke="#4A7A3A" strokeWidth={8} />
              {[0, 1, 2, 3].map((k) => (
                <ellipse key={k} cx={(k % 2 ? 16 : -16)} cy={-30 - k * 18} rx={18} ry={9} fill="#5CA04A" stroke={INK} strokeWidth={3} />
              ))}
            </g>
          ))}
          {new Array(n).fill(0).map((_, i) => (
            <Bean key={i} x={560 + i * 50} y={1240} s={0.9} rot={i * 30} />
          ))}
          <Coin x={720} y={1236} r={20} silver glint={0.5 + 0.5 * Math.sin(f / 6)} />
          <Character x={300} y={1600} scale={1.35} facing={1} pose={{armFrontUpper: 95, armFrontLower: 20, bob: breathe(f, 9)}} outfit={CITY_BUYER} expression="neutral" blink={blinkAt(f, 17)} look={0.6} />
        </Svg>
        <Glow x={900} y={240} r={420} color="#FFF4C0" intensity={0.35} />
      </Cam>
      <Vignette strength={0.4} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 23. Today: a chocolate bar is unwrapped; on "forged" the wax fake from the first shot appears beside it ----------
export const ChocolateEnd: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const fg = beats.forged ?? Math.round(dur * 0.75);
  const unwrap = lerp(f, 4, Math.round(dur * 0.5), 0, 0.75, easeOut);
  const fake = interpolate(f, [fg - 4, fg + 6], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#2A1E1A"}}>
      <Cam dur={dur} from={1.02} to={1.12} origin="50% 50%">
        <Svg>
          <rect width={W} height={H} fill="#3A2A22" />
          <rect x={0} y={0} width={W} height={H} fill="#6A4A36" />
          {new Array(10).fill(0).map((_, i) => (
            <path key={i} d={`M 0 ${200 + i * 170} Q 540 ${180 + i * 170 + Math.sin(i) * 20} ${W} ${200 + i * 170}`} stroke="#5A3E2C" strokeWidth={6} fill="none" />
          ))}
          <ChocolateBar x={430} y={900} s={1.25} unwrap={unwrap} rot={-8} />
          <g opacity={fake} transform={`translate(830 ${1300 - (1 - fake) * 60})`}>
            <ellipse cx={0} cy={70} rx={110} ry={22} fill="#000" opacity={0.3} />
            <Bean x={0} y={0} s={3.2} rot={18} fake glint={0.5 + 0.5 * Math.sin(f / 4)} />
          </g>
          <OilLamp x={900} y={1640} s={1.1} frame={f} />
        </Svg>
        <Glow x={980} y={1560} r={520} color="#FFB45A" intensity={0.3 + fake * 0.45} />
        <Glow x={430} y={700} r={500} color="#FFF0D0" intensity={0.25} />
      </Cam>
      <Vignette strength={0.6} />
      <Grain />
    </AbsoluteFill>
  );
};

