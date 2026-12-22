import React from "react";
import {AbsoluteFill, interpolate, random, useCurrentFrame} from "remotion";
import {Character, blinkAt, breathe, panicPose, walkPose} from "../../components/Character";
import {Fall} from "../../components/Tokyo";
import {Glow, Vignette} from "../../components/Finish";
import {ParchmentMap} from "../../components/ParchmentMap";
import {
  BOY,
  CLERK,
  COLE,
  COLE_BARE,
  Candle,
  Desk,
  Envelope,
  GENT,
  GasLamp,
  HORSLEY,
  LADY,
  LADY2,
  LetterPile,
  NightSky,
  Room,
  SnowGround,
  SnowWindow,
  Townhouse,
  VC,
  XmasCard,
} from "../../components/Victorian";
import {INK, fonts, palette} from "../../style/theme";
import {Cam, H, Svg, W, clamp, easeOut, lerp, type SceneProps} from "../armada/kit";

// ---------- 1. Night, 1843: a clerk's study buried under a landslide of letters ----------
export const LetterAvalanche: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const fill = lerp(f, 0, dur, 0.35, 1);
  return (
    <AbsoluteFill style={{background: VC.wall}}>
      <Cam dur={dur} from={1.1} to={1.2} dy={-30} origin="45% 50%">
        <Svg>
          <Room w={W} h={H} floorY={1380} />
          <SnowWindow x={620} y={300} w={360} h={460} frame={f} id="la-w" />
          <Desk x={420} y={1060} w={640} />
          <Candle x={180} y={1060} frame={f} s={1.1} />
          <Character x={430} y={1180} scale={1.05} outfit={COLE_BARE} expression="shocked" blink={blinkAt(f, 5)} pose={{...panicPose(f), bob: breathe(f)}} />
          <LetterPile x={430} y={1200} fill={fill} width={700} seed="la" max={35} />
          {/* letters still raining in */}
          {new Array(14).fill(0).map((_, i) => {
            const t = ((f * 1.3 + i * 17) % 60) / 60;
            const ex = 120 + random(`lr${i}`) * 820;
            return <Envelope key={i} x={ex + Math.sin(f / 8 + i) * 30} y={-80 + t * 1100} rot={f * 4 + i * 40} s={0.8} seal={i % 2 === 0} />;
          })}
        </Svg>
        <Glow x={180} y={930} r={380} color="#FFC46A" intensity={0.6} />
        <Glow x={800} y={520} r={300} color="#8FA8FF" intensity={0.2} />
      </Cam>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};

// ---------- 2. The card rises out of the envelope pile and turns to face us ----------
export const CardReveal: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const land = beats.card ?? Math.round(dur * 0.5);
  const t = interpolate(f, [0, land], [0, 1], {...clamp, easing: easeOut});
  const flip = Math.cos((1 - t) * Math.PI * 1.5);
  return (
    <AbsoluteFill style={{background: "#2A1420"}}>
      <Cam dur={dur} from={1.0} to={1.06}>
        <Svg>
          <rect x={0} y={0} width={W} height={H} fill="#3A1C24" />
          {new Array(10).fill(0).map((_, i) => (
            <circle key={i} cx={540} cy={820} r={160 + i * 90} fill="none" stroke="#F6E05E" strokeWidth={3} opacity={0.05 + (t * 0.08 * (10 - i)) / 10} />
          ))}
          <LetterPile x={540} y={1500} fill={1} width={1100} seed="cr" max={60} />
          <g transform={`translate(540 ${lerp(f, 0, land, 1300, 820)}) scale(${Math.max(0.05, Math.abs(flip)) * 0.95} 0.95) rotate(${(1 - t) * -12})`}>
            {flip > 0 ? (
              <XmasCard frame={f} x={-500} y={-350} />
            ) : (
              <g>
                <rect x={-500} y={-350} width={1000} height={700} rx={10} fill={VC.cardPaper} stroke={INK} strokeWidth={6} />
                <path d="M -500 -350 L 0 40 L 500 -350" fill="none" stroke={VC.envelopeShade} strokeWidth={6} />
              </g>
            )}
          </g>
          {new Array(16).fill(0).map((_, i) => {
            const a = (i / 16) * Math.PI * 2 + f / 40;
            const r = 560 + Math.sin(f / 6 + i) * 30;
            const tw = Math.max(0, Math.sin(f / 4 + i * 1.7));
            return <path key={i} d={`M ${540 + Math.cos(a) * r} ${820 + Math.sin(a) * r * 0.7 - 14} l 6 14 l 14 6 l -14 6 l -6 14 l -6 -14 l -14 -6 l 14 -6 Z`} fill="#FFF3B0" opacity={t * tw} />;
          })}
        </Svg>
        <Glow x={540} y={820} r={620} color="#FFD58A" intensity={0.15 + t * 0.4} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

const Street: React.FC<{f: number; id: string}> = ({f, id}) => (
  <g>
    <NightSky w={W} h={H} id={id} />
    <Townhouse x={-120} y={1260} w={330} h={760} frame={f} seed={`${id}a`} />
    <Townhouse x={210} y={1260} w={300} h={680} frame={f} seed={`${id}b`} color="#8A4A36" />
    <Townhouse x={510} y={1260} w={320} h={800} frame={f} seed={`${id}c`} color={VC.stoneDark} />
    <Townhouse x={830} y={1260} w={330} h={700} frame={f} seed={`${id}d`} />
    <SnowGround y={1260} w={W} h={H} />
  </g>
);

// ---------- 3. Henry Cole strides through a snowy street of offices ----------
export const ColeStreet: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const x = lerp(f, 0, dur, 260, 640);
  return (
    <AbsoluteFill style={{background: VC.skyTop}}>
      <Cam dur={dur} from={1.08} to={1.0} dx={-30}>
        <Svg>
          <Street f={f} id="cs" />
          <GasLamp x={140} y={1330} frame={f} />
          <GasLamp x={940} y={1330} frame={f} />
          <Character x={x - 360} y={1300} scale={0.55} outfit={LADY2} pose={walkPose(f, 0.8, 9)} blink={blinkAt(f, 3)} />
          <Character x={x} y={1480} scale={1.1} outfit={COLE} expression="determined" holding="briefcase" pose={walkPose(f, 1)} blink={blinkAt(f, 8)} />
          <Fall frame={f} kind="snow" width={W} height={H} count={60} seed="cs" />
        </Svg>
        <Glow x={140} y={760} r={260} color="#FFD27A" intensity={0.55} />
        <Glow x={940} y={760} r={260} color="#FFD27A" intensity={0.55} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 4. 1840: at the post office counter, a penny stamp slams onto a letter ----------
export const PennyPostCounter: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const slam = Math.round(dur * 0.35);
  const drop = interpolate(f, [slam - 8, slam], [-700, 0], {...clamp, easing: (t) => t * t});
  const squash = f >= slam ? 1 + Math.exp(-(f - slam) / 3) * 0.12 : 1;
  return (
    <AbsoluteFill style={{background: "#4A3A2A"}}>
      <Cam dur={dur} from={1.02} to={1.1} shake={f >= slam && f < slam + 8 ? 8 : 0}>
        <Svg>
          <Room w={W} h={H} floorY={1500} wall="#5A4A36" stripe="#4E4030" />
          {/* pigeonhole shelves behind the counter */}
          <rect x={80} y={240} width={920} height={560} fill="#4A2E1A" stroke={INK} strokeWidth={6} />
          {new Array(6).fill(0).map((_, r) =>
            new Array(8).fill(0).map((__, c) => (
              <g key={`${r}${c}`}>
                <rect x={100 + c * 112} y={260 + r * 90} width={100} height={78} fill="#2E1C10" stroke={INK} strokeWidth={3} />
                {random(`pp${r}${c}`) > 0.35 && <rect x={110 + c * 112} y={290 + r * 90} width={70} height={44} fill={VC.envelope} stroke={INK} strokeWidth={2} />}
              </g>
            )),
          )}
          <Character x={760} y={1060} scale={0.95} facing={-1} outfit={CLERK} expression="happy" blink={blinkAt(f, 6)} pose={{armFrontUpper: 60, bob: breathe(f)}} />
          <rect x={-40} y={960} width={1160} height={60} fill="#7A5232" stroke={INK} strokeWidth={6} />
          <rect x={-40} y={1020} width={1160} height={500} fill="#5A3A22" stroke={INK} strokeWidth={6} />
          <text x={540} y={1250} textAnchor="middle" fontFamily={fonts.label} fontSize={64} fontWeight={700} fill={palette.gold} stroke={INK} strokeWidth={2}>
            POST OFFICE
          </text>
          <Character x={230} y={1500} scale={1.0} outfit={GENT} expression={f >= slam ? "happy" : "neutral"} blink={blinkAt(f, 12)} pose={{armFrontUpper: 90, armFrontLower: -10, bob: breathe(f, 4)}} />
          <Envelope x={520} y={930} s={2.2} rot={-4} seal={false} />
          {/* the stamp */}
          <g transform={`translate(600 ${870 + drop}) scale(${squash} ${2 - squash})`}>
            <rect x={-62} y={-74} width={124} height={148} fill="#1A1A1A" stroke={palette.white} strokeWidth={4} strokeDasharray="6 5" />
            <ellipse cx={0} cy={-12} rx={36} ry={44} fill="#3A3A3A" />
            <path d="M -14 -50 Q 24 -48 20 -8 Q 30 4 18 10 Q 10 34 -24 30 Z" fill="#E8E2D4" />
            <text x={0} y={62} textAnchor="middle" fontFamily={fonts.label} fontSize={18} fontWeight={700} fill="#E8E2D4">
              ONE PENNY
            </text>
          </g>
          {f >= slam &&
            new Array(10).fill(0).map((_, i) => {
              const a = (i / 10) * Math.PI * 2;
              const r = 90 + (f - slam) * 14;
              return <path key={i} d={`M ${600 + Math.cos(a) * r} ${870 + Math.sin(a) * r} l ${Math.cos(a) * 40} ${Math.sin(a) * 40}`} stroke={palette.gold} strokeWidth={8} strokeLinecap="round" opacity={Math.max(0, 1 - (f - slam) / 12)} />;
            })}
        </Svg>
        <Glow x={540} y={700} r={520} color="#FFD58A" intensity={0.35} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 5. Parchment map of Britain: letters fly between towns ----------
const TOWNS: Record<string, [number, number]> = {
  London: [-0.12, 51.5],
  Bristol: [-2.59, 51.45],
  Birmingham: [-1.9, 52.48],
  Manchester: [-2.24, 53.48],
  York: [-1.08, 53.96],
  Newcastle: [-1.61, 54.97],
  Edinburgh: [-3.19, 55.95],
  Glasgow: [-4.25, 55.86],
};
export const LettersMap: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const t = lerp(f, 4, dur - 6, 0, 1);
  const routes: [string, string][] = [
    ["London", "Edinburgh"],
    ["London", "Bristol"],
    ["Manchester", "London"],
    ["York", "Birmingham"],
    ["Glasgow", "Manchester"],
    ["Newcastle", "London"],
  ];
  return (
    <AbsoluteFill style={{background: palette.parchment}}>
      <Cam dur={dur} from={1.0} to={1.08} origin="55% 60%">
        <AbsoluteFill style={{top: 180}}>
          <ParchmentMap
            width={W}
            height={1500}
            bounds={[
              [-7.5, 50.0],
              [2.0, 58.6],
            ]}
            frame={f}
            labels={[
              {text: "BRITAIN", at: [-1.2, 57.6], size: 60},
              {text: "London", at: [0.6, 51.2], size: 34, italic: true},
              {text: "Edinburgh", at: [-2.0, 56.25], size: 30, italic: true},
              {text: "Manchester", at: [-3.6, 53.8], size: 28, italic: true},
            ]}
            pins={Object.values(TOWNS).map((at) => ({at}))}
            arrows={routes.map(([a, b], i) => ({from: TOWNS[a], to: TOWNS[b], progress: Math.min(1, Math.max(0, t * 1.6 - i * 0.12)), bend: 0.2 * (i % 2 ? 1 : -1)}))}
          />
        </AbsoluteFill>
        <Svg>
          {new Array(8).fill(0).map((_, i) => {
            const k = ((f * 0.03 + i * 0.13) % 1);
            const x = 300 + Math.sin(i * 2.1) * 260 + k * 160;
            const y = 1500 - k * 900 - i * 40;
            return <Envelope key={i} x={x} y={y} rot={Math.sin(f / 10 + i) * 20} s={0.7} seal={i % 2 === 0} />;
          })}
        </Svg>
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};

// ---------- 6. Christmas rush: a queue in the snow outside the post office ----------
export const ChristmasRush: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const shift = lerp(f, 0, dur, 0, -60);
  const people = [LADY, GENT, BOY, LADY2, CLERK, LADY, GENT];
  return (
    <AbsoluteFill style={{background: VC.skyTop}}>
      <Cam dur={dur} from={1.06} to={1.12} dx={-40}>
        <Svg>
          <NightSky w={W} h={H} id="rush" />
          <rect x={560} y={500} width={560} height={820} fill={VC.stone} stroke={INK} strokeWidth={6} />
          <path d="M 540 500 L 840 360 L 1140 500 Z" fill={VC.stoneDark} stroke={INK} strokeWidth={6} />
          <rect x={600} y={560} width={480} height={90} fill="#1E2A44" stroke={INK} strokeWidth={5} />
          <text x={840} y={622} textAnchor="middle" fontFamily={fonts.label} fontSize={52} fontWeight={700} fill={palette.gold}>
            POST OFFICE
          </text>
          <rect x={660} y={980} width={170} height={340} fill="#2E1C10" stroke={INK} strokeWidth={5} />
          <rect x={880} y={760} width={170} height={200} fill={VC.window} opacity={0.85} stroke={INK} strokeWidth={5} />
          <circle cx={745} cy={1060} r={46} fill="none" stroke={VC.holly} strokeWidth={18} />
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={745 + Math.cos(i * 1.3) * 46} cy={1060 + Math.sin(i * 1.3) * 46} r={7} fill={palette.crimson} />
          ))}
          <rect x={880} y={1080} width={120} height={20} fill="#1A1A1A" stroke={INK} strokeWidth={3} />
          <SnowGround y={1320} w={W} h={H} />
          {people.map((o, i) => {
            const x = 580 - i * 125 + shift + (i === 0 ? lerp(f, 0, dur, 0, 30) : 0);
            return (
              <g key={i}>
                <Character x={x} y={1560 - (i % 2) * 30} scale={0.82} outfit={o} expression={i % 3 === 0 ? "happy" : i % 3 === 1 ? "neutral" : "smug"} blink={blinkAt(f, i * 7)} pose={{armFrontUpper: 70, armFrontLower: -30, bob: breathe(f, i * 5)}} />
                {i % 2 === 0 ? (
                  <Envelope x={x + 70} y={1560 - (i % 2) * 30 - 290} s={0.55} rot={-10} />
                ) : (
                  <rect x={x + 40} y={1560 - (i % 2) * 30 - 330} width={70} height={56} fill="#B88A5A" stroke={INK} strokeWidth={4} />
                )}
              </g>
            );
          })}
          {new Array(5).fill(0).map((_, i) => {
            const k = ((f * 0.04 + i * 0.2) % 1);
            return <Envelope key={i} x={lerp(k, 0, 1, 680, 940)} y={1000 - Math.sin(k * Math.PI) * 200 + 90 * k} s={0.5 * (1 - k * 0.5)} rot={k * 200} />;
          })}
          <Fall frame={f} kind="snow" width={W} height={H} count={55} seed="rush" />
        </Svg>
        <Glow x={960} y={860} r={300} color="#FFD27A" intensity={0.5} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 7. Letters drop through the door slot and the pile climbs; Cole sighs ----------
export const MailPile: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const fill = lerp(f, 0, dur, 0.35, 1);
  const pend = Math.sin(f / 9) * 18;
  return (
    <AbsoluteFill style={{background: VC.wall}}>
      <Cam dur={dur} from={1.0} to={1.08} dy={20}>
        <Svg>
          <Room w={W} h={H} floorY={1420} wall="#2F4A44" stripe="#284039" />
          {/* door with letter slot */}
          <rect x={90} y={520} width={330} height={900} fill="#5A2E1E" stroke={INK} strokeWidth={6} />
          <rect x={130} y={570} width={250} height={340} fill="#4A2416" stroke={INK} strokeWidth={4} />
          <rect x={130} y={960} width={250} height={400} fill="#4A2416" stroke={INK} strokeWidth={4} />
          <rect x={185} y={920} width={140} height={22} fill="#C9A24A" stroke={INK} strokeWidth={4} />
          {new Array(5).fill(0).map((_, i) => {
            const k = ((f * 0.05 + i * 0.2) % 1);
            return <Envelope key={i} x={255 + k * 120} y={935 + k * k * 420} rot={k * 120 + i * 20} s={0.7} />;
          })}
          {/* wall clock */}
          <circle cx={760} cy={420} r={110} fill="#F4EAD2" stroke={INK} strokeWidth={7} />
          <path d={`M 760 420 L 760 340 M 760 420 L ${760 + Math.cos(f / 6) * 70} ${420 + Math.sin(f / 6) * 70}`} stroke={INK} strokeWidth={7} strokeLinecap="round" />
          <rect x={735} y={530} width={50} height={260} fill="#5A3A22" stroke={INK} strokeWidth={5} />
          <g transform={`rotate(${pend} 760 540)`}>
            <path d="M 760 540 L 760 740" stroke={palette.gold} strokeWidth={5} />
            <circle cx={760} cy={750} r={22} fill={palette.gold} stroke={INK} strokeWidth={4} />
          </g>
          <Character x={760} y={1500} scale={1.05} facing={-1} outfit={COLE_BARE} expression="sad" blink={blinkAt(f, 10)} pose={{armFrontUpper: 30, headTilt: -6, bob: breathe(f) * 1.5}} />
          <LetterPile x={330} y={1460} fill={fill} width={560} seed="mp" max={60} />
        </Svg>
        <Glow x={540} y={500} r={480} color="#FFC46A" intensity={0.25} />
      </Cam>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};

// ---------- 8. A skylit studio: Horsley sketches, Cole points ----------
export const ArtistStudio: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const sketch = lerp(f, 0, dur * 0.9, 0.1, 1);
  return (
    <AbsoluteFill style={{background: "#5A4A3A"}}>
      <Cam dur={dur} from={1.04} to={1.12} dx={-20}>
        <Svg>
          <Room w={W} h={H} floorY={1440} wall="#6A5A48" stripe="#5E4F3E" />
          {/* skylight */}
          <path d="M 120 120 L 960 120 L 880 380 L 200 380 Z" fill="#9FB4E0" stroke={INK} strokeWidth={6} />
          <path d="M 400 120 L 380 380 M 680 120 L 700 380" stroke={INK} strokeWidth={5} />
          <path d="M 200 380 L 120 1440 L 960 1440 L 880 380 Z" fill="#FFF4D6" opacity={0.08} />
          {/* easel */}
          <path d="M 560 1440 L 640 560 L 720 1440 M 640 560 L 640 1440" stroke="#6A4428" strokeWidth={18} strokeLinecap="round" />
          <rect x={440} y={640} width={400} height={300} fill={VC.cardPaper} stroke={INK} strokeWidth={6} />
          <g opacity={0.9}>
            <XmasCard frame={0} x={460} y={660} s={0.36} bannerT={sketch} />
          </g>
          <rect x={440 + 400 * sketch} y={640} width={400 * (1 - sketch)} height={300} fill={VC.cardPaper} />
          <rect x={440} y={640} width={400} height={300} fill="none" stroke={INK} strokeWidth={6} />
          <Character x={860} y={1500} scale={1.0} facing={-1} outfit={HORSLEY} expression="thinking" holding="quill" blink={blinkAt(f, 4)} pose={{armFrontUpper: 100 + Math.sin(f / 3) * 8, armFrontLower: -20, bob: breathe(f)}} />
          <Character x={230} y={1520} scale={1.02} outfit={COLE} expression="happy" blink={blinkAt(f, 14)} pose={{armFrontUpper: 110, armFrontLower: -10, bob: breathe(f, 6)}} />
        </Svg>
        <Glow x={540} y={300} r={520} color="#DDE8FF" intensity={0.3} />
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 9-11. Close views of the card ----------
const CardView: React.FC<{dur: number; cx0: number; cy0: number; s0: number; cx1: number; cy1: number; s1: number; bannerT?: number; toast?: number}> = ({dur, cx0, cy0, s0, cx1, cy1, s1, bannerT = 1, toast = 0}) => {
  const f = useCurrentFrame();
  const cx = lerp(f, 0, dur, cx0, cx1);
  const cy = lerp(f, 0, dur, cy0, cy1);
  const s = lerp(f, 0, dur, s0, s1);
  return (
    <AbsoluteFill style={{background: "#2A1A12"}}>
      <Svg>
        <rect x={0} y={0} width={W} height={H} fill="#3A2418" />
        <XmasCard frame={f} x={540 - cx * s} y={820 - cy * s} s={s} bannerT={bannerT} toast={toast} />
      </Svg>
      <Glow x={540} y={760} r={700} color="#FFD58A" intensity={0.22} />
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

export const CardCentre: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return <CardView dur={dur} cx0={500} cy0={360} s0={2.2} cx1={500} cy1={380} s1={2.6} toast={Math.max(0, Math.sin(f / 6))} />;
};

export const CardSides: React.FC<SceneProps> = ({dur}) => <CardView dur={dur} cx0={170} cy0={400} s0={2.6} cx1={840} cy1={400} s1={2.6} />;

export const CardBanner: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return <CardView dur={dur} cx0={500} cy0={520} s0={1.4} cx1={500} cy1={560} s1={1.55} bannerT={interpolate(f, [3, Math.min(dur - 4, 30)], [0, 1], {...clamp, easing: easeOut})} />;
};
