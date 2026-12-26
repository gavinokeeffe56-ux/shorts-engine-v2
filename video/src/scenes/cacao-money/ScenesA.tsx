import React from "react";
import {AbsoluteFill, interpolate, random, useCurrentFrame} from "remotion";
import {Character, blinkAt, breathe} from "../../components/Character";
import {Glow, Grain, PaperTexture, Vignette} from "../../components/Finish";
import {OutbackSky, Ridge} from "../../components/Outback";
import {
  BUYER,
  BUYER2,
  Basket,
  Bean,
  BeanPile,
  CHEAT,
  CacaoTree,
  Canal,
  Jar,
  MERCHANT,
  MX,
  OilLamp,
  Rabbit,
  ReedMat,
  ReedStall,
  StepTemple,
  Tamale,
  Tomato,
  Turkey,
  VENDOR,
  VENDOR2,
  Volcanoes,
} from "../../components/Mexica";
import {INK, palette} from "../../style/theme";
import {Cam, H, Svg, W, clamp, easeOut, lerp, type SceneProps} from "../armada/kit";

const pop = (f: number, at: number, len = 8) => interpolate(f, [at - 2, at + len], [0, 1], {...clamp, easing: easeOut});
const seated = (f: number, k = 0) => ({legBackUpper: 80, legBackLower: -80, legFrontUpper: 84, legFrontLower: -84, bob: 64 + breathe(f, k)});

// Night workshop backdrop: adobe wall, a reed mat, a lamp pool of warm light.
const NightRoom: React.FC<{f: number}> = ({f}) => (
  <g>
    <rect width={W} height={H} fill="#1A1420" />
    <rect x={0} y={0} width={W} height={980} fill="#3A2A26" />
    {new Array(9).fill(0).map((_, i) => (
      <rect key={i} x={((i * 241) % 1000) - 40} y={160 + ((i * 173) % 900)} width={150} height={60} rx={8} fill="#45322C" stroke="#2A1E1A" strokeWidth={4} />
    ))}
    <rect x={720} y={200} width={220} height={260} fill="#0E1430" stroke={INK} strokeWidth={8} />
    {new Array(12).fill(0).map((_, i) => (
      <circle key={i} cx={740 + random(`nw${i}`) * 180} cy={220 + random(`nh${i}`) * 220} r={2 + random(`nr${i}`) * 2} fill="#FFF6D0" opacity={0.4 + 0.5 * Math.sin(f / 8 + i)} />
    ))}
    <path d="M 830 200 L 830 460 M 720 330 L 940 330" stroke={INK} strokeWidth={8} />
    <rect x={0} y={960} width={W} height={H - 960} fill="#2A1E1A" />
    <ReedMat x={540} y={980} w={960} h={520} color="#B8955E" />
  </g>
);

// ---------- 1. A cheat shapes fake beans out of wax by lamplight ----------
export const NightForger: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const roll = Math.sin(f / 4) * 10;
  return (
    <AbsoluteFill style={{background: "#1A1420"}}>
      <Cam dur={dur} from={1.04} to={1.14} origin="50% 52%">
        <Svg>
          <NightRoom f={f} />
          <Character x={360} y={1150} scale={1.75} facing={1} pose={{...seated(f, 3), bodyLean: 18, headTilt: 10, armFrontUpper: 70 + roll * 0.3, armFrontLower: 40, armBackUpper: 60, armBackLower: 50}} outfit={CHEAT} expression="smug" blink={blinkAt(f, 11)} look={0.6} />
          <ellipse cx={680} cy={1080} rx={90} ry={50} fill="#D9C79A" stroke={INK} strokeWidth={6} />
          <ellipse cx={668} cy={1068} rx={46} ry={24} fill="#EDE0B8" />
          {[0, 1, 2, 3, 4].map((i) => (
            <Bean key={i} x={500 + i * 80} y={1170} s={1.1} rot={-20 + i * 9} fake />
          ))}
          <Bean x={600 + roll} y={1000} s={1.0} rot={roll * 3} fake />
          <OilLamp x={880} y={1060} s={1.4} frame={f} />
        </Svg>
        <Glow x={1000} y={960} r={620} color="#FFB45A" intensity={0.75} />
      </Cam>
      <Vignette strength={0.7} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 2. Not gold, not jewels: they slide away and one cacao bean drops into the light ----------
export const NotGold: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const g = beats.gold ?? 8;
  const j = beats.jewels ?? 30;
  const b = beats.bean ?? 52;
  const goldX = lerp(f, g + 4, g + 14, 330, -300, easeOut);
  const jadeX = lerp(f, j + 4, j + 14, 760, 1400, easeOut);
  const drop = interpolate(f, [b - 6, b + 4], [-500, 0], {...clamp, easing: easeOut});
  const bounce = f > b + 4 ? Math.abs(Math.sin((f - b) / 3)) * Math.max(0, 20 - (f - b)) : 0;
  return (
    <AbsoluteFill style={{background: "#2A1E1A"}}>
      <Cam dur={dur} from={1.04} to={1.12}>
        <Svg>
          <rect width={W} height={H} fill="#2A1E1A" />
          <ReedMat x={540} y={560} w={1000} h={1100} color="#C9A86A" />
          <g transform={`translate(${goldX} 900)`}>
            <circle r={150} fill={palette.amber} stroke={INK} strokeWidth={10} />
            <circle r={110} fill={palette.gold} stroke={palette.amber} strokeWidth={8} />
            <path d="M -60 -20 L 0 -80 L 60 -20 L 30 60 L -30 60 Z" fill="none" stroke={palette.amber} strokeWidth={8} />
          </g>
          <g transform={`translate(${jadeX} 1000)`}>
            <path d="M -200 -120 Q 0 120 200 -120" stroke="#8A6A3A" strokeWidth={6} fill="none" />
            {new Array(9).fill(0).map((_, i) => {
              const t = i / 8;
              const x = -200 + t * 400;
              const y = -120 + Math.sin(t * Math.PI) * 220;
              return <circle key={i} cx={x} cy={y} r={i === 4 ? 46 : 30} fill="#3AA070" stroke={INK} strokeWidth={6} />;
            })}
          </g>
          <ellipse cx={540} cy={1040} rx={200} ry={46} fill="#000" opacity={f > b ? 0.3 : 0} />
          <g opacity={f >= b - 6 ? 1 : 0}>
          <Bean x={540} y={980 + drop - bounce} s={3.6} rot={-12} glint={f > b + 6 ? 0.5 + 0.5 * Math.sin(f / 4) : 0} />
          </g>
        </Svg>
        <Glow x={540} y={940} r={520} color="#FFE2A0" intensity={f > b ? 0.6 : 0.2} />
      </Cam>
      <Vignette strength={0.65} />
      <Grain />
    </AbsoluteFill>
  );
};

// Hot lowland grove backdrop.
const Grove: React.FC<{f: number; id: string}> = ({f, id}) => (
  <g>
    <rect width={W} height={H} fill="#1F4A2A" />
    <rect width={W} height={900} fill="#5E9A5A" />
    {new Array(14).fill(0).map((_, i) => (
      <ellipse key={i} cx={((i * 157) % 1200) - 60} cy={200 + ((i * 97) % 600)} rx={170} ry={120} fill={i % 2 ? "#3E7A44" : "#4E8A4E"} stroke={INK} strokeWidth={4} opacity={0.9} />
    ))}
    {new Array(6).fill(0).map((_, i) => (
      <path key={`r${i}`} d={`M ${100 + i * 180 + Math.sin(f / 30 + i) * 10} 0 L ${40 + i * 180} 1300`} stroke="#FFF4C0" strokeWidth={40} opacity={0.08} />
    ))}
    <Ridge y={1250} w={W} h={H} color="#3E2E1E" edge="#5A4228" amp={20} seed={`gr${id}`} />
    {new Array(16).fill(0).map((_, i) => (
      <ellipse key={`l${i}`} cx={random(`${id}lx${i}`) * W} cy={1300 + random(`${id}ly${i}`) * 500} rx={40} ry={14} fill={i % 2 ? "#8A6A3A" : "#6A5230"} transform={`rotate(${random(`${id}lr${i}`) * 180} ${random(`${id}lx${i}`) * W} ${1300 + random(`${id}ly${i}`) * 500})`} />
    ))}
  </g>
);

const Parrot: React.FC<{x: number; y: number; f: number}> = ({x, y, f}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M -20 0 Q -60 ${-30 + Math.sin(f / 3) * 30} -90 -10`} stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d={`M -20 0 Q -60 ${-30 + Math.sin(f / 3) * 30} -90 -10`} stroke="#2E8AD8" strokeWidth={12} fill="none" strokeLinecap="round" />
    <ellipse cx={0} cy={0} rx={40} ry={24} fill="#D83A2E" stroke={INK} strokeWidth={5} />
    <circle cx={34} cy={-14} r={18} fill="#D83A2E" stroke={INK} strokeWidth={5} />
    <path d="M 48 -18 Q 62 -8 50 0" fill="#F4E2B0" stroke={INK} strokeWidth={4} />
    <path d="M -36 6 L -80 30" stroke="#F0C030" strokeWidth={10} strokeLinecap="round" />
  </g>
);

// ---------- 3. The seeds chocolate comes from: a cacao tree, one pod cracks open ----------
export const CacaoGrove: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const c = beats.crack ?? Math.round(dur * 0.45);
  const open = interpolate(f, [c - 2, c + 10], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#1F4A2A"}}>
      <Cam dur={dur} from={1.0} to={1.1} origin="50% 55%" dy={-20}>
        <Svg>
          <Grove f={f} id="cg" />
          <CacaoTree x={220} y={1300} s={0.7} frame={f} seed="cg2" />
          <CacaoTree x={560} y={1500} s={1.6} frame={f} seed="cg1" openIdx={2} open={open} />
          <Parrot x={lerp(f, 0, dur, 1200, 760)} y={lerp(f, 0, dur, 300, 380)} f={f} />
        </Svg>
        <Glow x={560} y={900} r={480} color="#FFF0B0" intensity={0.35} />
      </Cam>
      <Vignette strength={0.5} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 4. The fake kit: wax, amaranth dough, avocado pit, each pressed into a bean ----------
export const FakeKit: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const a = beats.wax ?? 10;
  const b = beats.dough ?? 28;
  const c = beats.pit ?? 46;
  const item = (at: number, x: number, lump: React.ReactNode, fill: string, label: string) => {
    const k = pop(f, at);
    const morph = interpolate(f, [at + 8, at + 20], [0, 1], {...clamp, easing: easeOut});
    return (
      <g transform={`translate(${x} 800)`} opacity={k}>
        <g transform={`scale(${k})`}>
          <g opacity={1 - morph} transform={`scale(${1 - morph * 0.4})`}>{lump}</g>
          <g opacity={morph} transform={`scale(${0.6 + morph * 0.4})`}>
            <Bean x={0} y={0} s={2.8} rot={-10} fake filler={fill} />
          </g>
          <text x={0} y={-170} textAnchor="middle" fontFamily="Cinzel" fontWeight={900} fontSize={label.length > 6 ? 34 : 52} fill={palette.white} stroke={INK} strokeWidth={10} paintOrder="stroke">
            {label}
          </text>
        </g>
      </g>
    );
  };
  return (
    <AbsoluteFill style={{background: "#2A1E1A"}}>
      <Cam dur={dur} from={1.02} to={1.1}>
        <Svg>
          <rect width={W} height={H} fill="#2A1E1A" />
          <ReedMat x={540} y={500} w={1000} h={1200} color="#B8955E" />
          {item(a, 200, <path d="M -90 40 Q -100 -50 -10 -60 Q 90 -66 96 20 Q 96 80 0 80 Q -84 80 -90 40 Z" fill="#E8D8A8" stroke={INK} strokeWidth={7} />, "#D8C898", "WAX")}
          {item(b, 540, <circle r={84} fill="#C89A6A" stroke={INK} strokeWidth={7} />, "#B88A5A", "DOUGH")}
          {item(
            c,
            870,
            <g>
              <ellipse rx={74} ry={86} fill="#8A5A34" stroke={INK} strokeWidth={7} />
              <path d="M -30 -50 Q -50 0 -30 50" stroke="#B07A4A" strokeWidth={10} fill="none" strokeLinecap="round" />
            </g>,
            "#A07040",
            "AVOCADO PIT",
          )}

        </Svg>
        <Glow x={900} y={500} r={700} color="#FFB45A" intensity={0.45} />
      </Cam>
      <Vignette strength={0.6} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 5. A fake slides into an empty cacao skin, which closes over it ----------
export const SkinHide: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const slide = lerp(f, 4, Math.round(dur * 0.45), 0, 1, easeOut);
  const close = lerp(f, Math.round(dur * 0.45), Math.round(dur * 0.62), 0, 1, easeOut);
  const open = 1 - close;
  return (
    <AbsoluteFill style={{background: "#24180F"}}>
      <Cam dur={dur} from={1.08} to={1.16}>
        <Svg>
          <rect width={W} height={H} fill="#24180F" />
          <ReedMat x={540} y={300} w={1100} h={1500} color="#AE8A56" />
          <g transform="translate(540 900) scale(6)">
            {/* the fake, grey inside */}
            <g transform={`translate(${-90 + slide * 90} 0)`}>
              <ellipse cx={0} cy={0} rx={18} ry={25} fill="#B8AE98" stroke={INK} strokeWidth={1.6} />
            </g>
            {/* the hull halves */}
            <g transform={`translate(${-open * 34} 0) rotate(${-open * 40} 0 30)`}>
              <path d="M 0 -30 Q -24 -26 -24 0 Q -24 26 0 30 Z" fill={MX.bean} stroke={INK} strokeWidth={1.6} />
              <path d="M -12 -16 Q -16 -2 -11 10" stroke={MX.beanLight} strokeWidth={2} fill="none" strokeLinecap="round" />
            </g>
            <g transform={`translate(${open * 34} 0) rotate(${open * 40} 0 30)`}>
              <path d="M 0 -30 Q 24 -26 24 0 Q 24 26 0 30 Z" fill={MX.bean} stroke={INK} strokeWidth={1.6} />
            </g>
            {close > 0.95 && <path d="M 0 -26 Q 6 0 0 26" stroke={MX.beanDark} strokeWidth={1.6} fill="none" />}
          </g>
          {/* fingers pinching the hull shut */}
          <g transform={`translate(${780 - close * 90} 920)`}>
            <rect x={0} y={-60} width={340} height={120} rx={60} fill="#B77A4E" stroke={INK} strokeWidth={8} />
          </g>
          <g transform={`translate(${300 + close * 90} 920)`}>
            <rect x={-340} y={-60} width={340} height={120} rx={60} fill="#B77A4E" stroke={INK} strokeWidth={8} />
          </g>
        </Svg>
        <Glow x={820} y={700} r={600} color="#FFB45A" intensity={0.5} />
      </Cam>
      <Vignette strength={0.65} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 6. Why forge a bean? The cheat squints at one by the lamp ----------
export const WhyForge: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const q = pop(f, 6, 12);
  return (
    <AbsoluteFill style={{background: "#1A1420"}}>
      <Cam dur={dur} from={1.1} to={1.2} origin="50% 45%">
        <Svg>
          <NightRoom f={f} />
          <g opacity={q * 0.85} transform={`translate(700 520) scale(${0.6 + q * 0.4})`}>
            <text x={0} y={120} textAnchor="middle" fontFamily="Cinzel" fontWeight={900} fontSize={420} fill="#FFD27A" opacity={0.35}>
              ?
            </text>
          </g>
          <Character x={420} y={1170} scale={1.8} facing={1} pose={{...seated(f, 1), bodyLean: 4, headTilt: -8, armFrontUpper: 150, armFrontLower: 10, armBackUpper: 20, armBackLower: 30}} outfit={CHEAT} expression="thinking" blink={blinkAt(f, 4)} look={0.8} />
          <Bean x={650} y={420} s={1.4} rot={20} fake glint={0.5 + 0.5 * Math.sin(f / 5)} />
          <OilLamp x={860} y={1080} s={1.4} frame={f} />
        </Svg>
        <Glow x={980} y={980} r={620} color="#FFB45A" intensity={0.75} />
      </Cam>
      <Vignette strength={0.7} />
      <Grain />
    </AbsoluteFill>
  );
};

// Market crowd figure, small, for depth rows.
const crowdOutfits = [BUYER, BUYER2, VENDOR, MERCHANT, VENDOR2];

// ---------- 7. The great market: stalls, crowds, canoes, two volcanoes; a bean glints in a palm on "money" ----------
export const GreatMarket: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const g = beats.glint ?? Math.round(dur * 0.8);
  const gl = interpolate(f, [g - 2, g + 6, g + 30], [0, 1, 0.6], clamp);
  return (
    <AbsoluteFill style={{background: "#7FB6E0"}}>
      <Cam dur={dur} from={1.0} to={1.08} dx={-24}>
        <Svg>
          <OutbackSky w={W} h={H} frame={f} id="gm" sunX={880} sunY={250} />
          <Volcanoes y={640} w={W} frame={f} />
          <Ridge y={620} w={W} h={H} color="#7E9A6A" edge="#6A8A5A" amp={14} seed="gm1" />
          <StepTemple x={860} y={700} s={0.5} />
          <Canal y={690} w={W} h={90} frame={f} canoeX={((f * 2.2) % 1400) - 200} />
          <rect x={-20} y={780} width={W + 40} height={H - 780} fill={MX.adobe} stroke={INK} strokeWidth={5} />
          {[150, 430, 710, 990].map((x, i) => (
            <ReedStall key={i} x={x} y={940} w={220} s={0.7} frame={f + i * 7} cloth={["#C2342B", "#2FA39A", "#D69E2E", "#6A4A8A"][i]} />
          ))}
          {new Array(9).fill(0).map((_, i) => (
            <Character key={i} x={60 + i * 125} y={1010 + (i % 2) * 20} scale={0.42} facing={i % 2 ? 1 : -1} pose={{bob: breathe(f, i * 5), armFrontUpper: 20 + Math.sin(f / 9 + i) * 15}} outfit={crowdOutfits[i % 5]} blink={blinkAt(f, i * 9)} />
          ))}
          {[0, 1, 2].map((i) => (
            <ReedMat key={i} x={200 + i * 340} y={1080} w={240} h={60} />
          ))}
          <Jar x={110} y={1150} s={0.7} />
          <BeanPile x={540} y={1130} n={24} w={150} s={0.9} seed="gm" />
          <Basket x={880} y={1150} w={160} h={70}>
            {[0, 1, 2].map((i) => (
              <Tomato key={i} x={-40 + i * 40} y={-74} s={0.45} />
            ))}
          </Basket>
          <Character x={260} y={1560} scale={1.15} facing={1} pose={{armFrontUpper: 70, armFrontLower: 30, bob: breathe(f, 2)}} outfit={BUYER} expression="happy" blink={blinkAt(f, 3)} look={0.6} />
          <Character x={820} y={1570} scale={1.15} facing={-1} pose={{...seated(f, 6)}} outfit={VENDOR} expression="neutral" blink={blinkAt(f, 17)} look={-0.6} />
          <Bean x={402} y={1240} s={1.1} rot={-20} glint={gl} />
        </Svg>
        <Glow x={880} y={250} r={420} color="#FFF4C0" intensity={0.4} />
        <Glow x={402} y={1240} r={200} color="#FFE08A" intensity={gl * 0.8} />
      </Cam>
      <Vignette strength={0.35} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 8. The 1545 price list: a painted sheet unrolls on a judge's mat ----------
export const PriceSheet: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const un = lerp(f, 2, Math.round(dur * 0.6), 0, 1, easeOut);
  const rows: [React.ReactNode, number][] = [
    [<Tamale key="t" x={0} y={0} s={0.7} />, 1],
    [<Tomato key="o" x={0} y={0} s={0.7} />, 1],
    [<Rabbit key="r" x={0} y={40} s={0.32} frame={0} />, 30],
    [<Turkey key="k" x={0} y={50} s={0.3} frame={0} />, 100],
  ];
  const sheetH = 980 * un;
  return (
    <AbsoluteFill style={{background: "#5A3E26"}}>
      <Cam dur={dur} from={1.0} to={1.08}>
        <Svg>
          <rect width={W} height={H} fill="#5A3E26" />
          <ReedMat x={540} y={300} w={1100} h={1500} color="#C9A86A" />
          <defs>
            <clipPath id="ps-clip">
              <rect x={150} y={420} width={780} height={sheetH} />
            </clipPath>
          </defs>
          <rect x={150} y={420} width={780} height={sheetH} fill="#EFE0BC" stroke={INK} strokeWidth={8} />
          <g clipPath="url(#ps-clip)">
            {rows.map(([icon, n], i) => (
              <g key={i} transform={`translate(0 ${560 + i * 220})`}>
                <g transform="translate(300 0)">{icon}</g>
                <text x={470} y={26} fontFamily="Cinzel" fontWeight={900} fontSize={70} fill={palette.inkBrown}>
                  =
                </text>
                <g transform="translate(600 0)">
                  {new Array(1).fill(0).map((_, k) => (
                    <Bean key={k} x={k * 54} y={0} s={0.7} rot={k * 17} />
                  ))}
                </g>
                {n > 1 && (
                  <text x={880} y={24} textAnchor="end" fontFamily="Cinzel" fontWeight={900} fontSize={58} fill={palette.crimson}>
                    {`×${n}`}
                  </text>
                )}
                <path d="M 190 110 L 890 110" stroke={palette.parchmentDark} strokeWidth={4} />
              </g>
            ))}
          </g>
          <rect x={130} y={400 + sheetH - 10} width={820} height={50} rx={25} fill="#D9C08E" stroke={INK} strokeWidth={8} />
          <Character x={900} y={1720} scale={1.2} facing={-1} pose={{...seated(f, 4), armFrontUpper: 80, armFrontLower: 30}} outfit={MERCHANT} expression="thinking" blink={blinkAt(f, 8)} look={-0.8} />
        </Svg>
        <PaperTexture opacity={0.12} />
      </Cam>
      <Vignette strength={0.5} />
      <Grain />
    </AbsoluteFill>
  );
};

// Shared bright stall close-up: awning top edge, a counter mat, a seller behind.
const StallClose: React.FC<{f: number; cloth: string; id: string; children: React.ReactNode; seller?: typeof VENDOR}> = ({f, cloth, id, children, seller = VENDOR}) => (
  <g>
    <OutbackSky w={W} h={H} frame={f} id={id} sunX={160} sunY={200} />
    <rect x={-20} y={700} width={W + 40} height={H - 700} fill={MX.adobe} stroke={INK} strokeWidth={5} />
    <Character x={540} y={1100} scale={1.2} facing={1} pose={{bob: breathe(f, 3), armFrontUpper: 40, armFrontLower: 40}} outfit={seller} expression="happy" blink={blinkAt(f, 5)} look={0.2} />
    <path d={`M -40 200 L ${W + 40} 200 L ${W + 40} 330 L -40 330 Z`} fill={MX.reed} stroke={INK} strokeWidth={6} />
    {new Array(16).fill(0).map((_, i) => (
      <path key={i} d={`M ${i * 72} 204 L ${i * 72 - 20} 326`} stroke={MX.reedDark} strokeWidth={4} />
    ))}
    <path d={`M -40 330 L ${W + 40} 330 L ${W + 40} ${372 + Math.sin(f / 10) * 4} L -40 ${372 + Math.sin(f / 10) * 4} Z`} fill={cloth} stroke={INK} strokeWidth={6} />
    <ReedMat x={540} y={1000} w={1000} h={600} />
    {children}
  </g>
);

// ---------- 9. One tamale, one bean: a bean goes across, a steaming tamale comes back ----------
export const TamaleStall: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const sw = beats.swap ?? Math.round(dur * 0.6);
  const t = interpolate(f, [sw - 10, sw + 4], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#7FB6E0"}}>
      <Cam dur={dur} from={1.04} to={1.12}>
        <Svg>
          <StallClose f={f} cloth="#C2342B" id="ts">
            <Jar x={250} y={1180} s={1.3} />
            {new Array(5).fill(0).map((_, i) => (
              <path key={i} d={`M ${230 + i * 12} 960 q ${-20 + Math.sin(f / 6 + i) * 16} -60 0 -120`} stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={0.4 + 0.2 * Math.sin(f / 7 + i)} strokeLinecap="round" />
            ))}
            {[0, 1, 2].map((i) => (
              <Tamale key={i} x={700 + i * 60} y={1160 - i * 30} s={1.0} rot={-8 + i * 8} />
            ))}
            <g transform={`translate(${lerp(t, 0, 1, 1100, 760)} ${1450})`}>
              <rect x={0} y={-50} width={420} height={100} rx={50} fill="#B77A4E" stroke={INK} strokeWidth={8} />
              <Bean x={60} y={-40} s={1.5} rot={-30} />
            </g>
            <Tamale x={lerp(t, 0, 1, 760, 980)} y={lerp(t, 0, 1, 1120, 1370)} s={1.3} rot={t * 20} />
          </StallClose>
        </Svg>
        <Glow x={160} y={200} r={420} color="#FFF4C0" intensity={0.35} />
      </Cam>
      <Vignette strength={0.4} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 10. A large tomato, one bean ----------
export const TomatoStall: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const b = beats.bean ?? Math.round(dur * 0.65);
  const roll = lerp(f, 2, Math.round(dur * 0.45), 0, 1, easeOut);
  const drop = interpolate(f, [b - 6, b + 2], [-400, 0], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#7FB6E0"}}>
      <Cam dur={dur} from={1.06} to={1.14}>
        <Svg>
          <StallClose f={f} cloth="#2FA39A" id="tm" seller={VENDOR2}>
            {new Array(14).fill(0).map((_, i) => (
              <Tomato key={i} x={160 + (i % 5) * 70 + (Math.floor(i / 5) % 2) * 35} y={1200 - Math.floor(i / 5) * 50} s={0.6} />
            ))}
            <Tomato x={lerp(roll, 0, 1, 420, 640)} y={1330} s={1.6} />
            <ellipse cx={840} cy={1390} rx={70} ry={16} fill="#000" opacity={0.25} />
            <Bean x={840} y={1360 + drop} s={1.6} rot={12} />
          </StallClose>
        </Svg>
      </Cam>
      <Vignette strength={0.4} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 11. A small rabbit in a basket; thirty beans count up beside it ----------
export const RabbitStall: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const shown = lerp(f, 6, Math.round(dur * 0.85), 0, 1, easeOut);
  return (
    <AbsoluteFill style={{background: "#7FB6E0"}}>
      <Cam dur={dur} from={1.04} to={1.12}>
        <Svg>
          <StallClose f={f} cloth="#D69E2E" id="rb" seller={MERCHANT}>
            <Basket x={330} y={1380} w={380} h={150}>
              <Rabbit x={10} y={-110} s={1.0} frame={f} blink={blinkAt(f, 14)} />
            </Basket>
            <BeanPile x={790} y={1390} n={30} w={330} s={1.2} rows shown={shown} seed="rb" />
          </StallClose>
        </Svg>
      </Cam>
      <Vignette strength={0.4} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 12. A good turkey hen struts; a heap of a hundred beans pours down ----------
export const TurkeyStall: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const p = beats.pour ?? Math.round(dur * 0.6);
  const shown = interpolate(f, [p - 8, p + 14], [0.05, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#7FB6E0"}}>
      <Cam dur={dur} from={1.02} to={1.1} shake={f > p && f < p + 10 ? 5 : 0}>
        <Svg>
          <StallClose f={f} cloth="#6A4A8A" id="tk" seller={VENDOR}>
            <Turkey x={lerp(f, 0, dur, 200, 330)} y={1440} s={1.25} frame={f} strut={1} blink={blinkAt(f, 21)} />
            <BeanPile x={790} y={1460} n={100} w={420} s={1.15} shown={shown} seed="tk" />
            {f > p - 8 && f < p + 16
              ? new Array(8).fill(0).map((_, i) => (
                  <Bean key={i} x={720 + random(`tkf${i}`) * 140} y={((f - p + 8) * 40 + i * 70) % 700 + 600} s={0.7} rot={i * 40 + f * 10} />
                ))
              : null}
          </StallClose>
        </Svg>
      </Cam>
      <Vignette strength={0.4} />
      <Grain />
    </AbsoluteFill>
  );
};

