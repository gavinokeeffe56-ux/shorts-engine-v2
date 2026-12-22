import React from "react";
import {AbsoluteFill, interpolate, random, useCurrentFrame} from "remotion";
import {Character, blinkAt, breathe, walkPose} from "../../components/Character";
import {Fall} from "../../components/Tokyo";
import {Glow, Vignette} from "../../components/Finish";
import {
  CLERK,
  COLE,
  COLE_BARE,
  Candle,
  Desk,
  Envelope,
  Fireplace,
  GENT,
  LADY,
  LADY2,
  NightSky,
  POSTMAN,
  Room,
  SnowGround,
  SnowWindow,
  VC,
  XmasCard,
} from "../../components/Victorian";
import {INK, fonts, palette} from "../../style/theme";
import {Cam, H, Svg, W, clamp, easeOut, lerp, type SceneProps} from "../armada/kit";

// Small card thumbnail (simplified, for stacks and displays).
const MiniCard: React.FC<{x: number; y: number; s?: number; rot?: number; plain?: boolean}> = ({x, y, s = 1, rot = 0, plain}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-60} y={-42} width={120} height={84} rx={3} fill={VC.cardPaper} stroke={INK} strokeWidth={4} />
    {!plain && (
      <g>
        <path d="M -20 26 L -20 -10 Q 0 -30 20 -10 L 20 26 Z" fill="#E9C27A" stroke={INK} strokeWidth={2.5} />
        <rect x={-52} y={-22} width={26} height={44} fill="#DDD6C6" stroke={INK} strokeWidth={2} />
        <rect x={26} y={-22} width={26} height={44} fill="#DDD6C6" stroke={INK} strokeWidth={2} />
        <rect x={-30} y={28} width={60} height={9} fill={palette.crimson} />
      </g>
    )}
  </g>
);

// ---------- 12. Lithographic press: cards stack up, a colourist brushes colour ----------
export const PrintShop: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const cyc = (f % 24) / 24;
  const press = cyc < 0.3 ? Math.sin((cyc / 0.3) * Math.PI) : 0;
  const stack = Math.floor(lerp(f, 0, dur, 4, 22));
  return (
    <AbsoluteFill style={{background: "#3A3028"}}>
      <Cam dur={dur} from={1.02} to={1.1} dy={-20}>
        <Svg>
          <Room w={W} h={H} floorY={1450} wall="#4A4038" stripe="#40372F" />
          <SnowWindow x={720} y={260} w={260} h={340} frame={f} id="ps-w" />
          {/* the press */}
          <rect x={150} y={760} width={420} height={60} fill="#2E2E34" stroke={INK} strokeWidth={6} />
          <rect x={170} y={820} width={60} height={630} fill="#3A3A42" stroke={INK} strokeWidth={6} />
          <rect x={490} y={820} width={60} height={630} fill="#3A3A42" stroke={INK} strokeWidth={6} />
          <rect x={210} y={860 + press * 140} width={300} height={70} fill="#55555E" stroke={INK} strokeWidth={6} />
          <rect x={190} y={1060} width={340} height={40} fill="#6A4428" stroke={INK} strokeWidth={5} />
          <rect x={240} y={1030} width={240} height={30} fill={VC.cardPaper} stroke={INK} strokeWidth={3} />
          <g transform={`rotate(${f * 6} 360 700)`}>
            <circle cx={360} cy={700} r={90} fill="none" stroke="#2E2E34" strokeWidth={14} />
            {[0, 1, 2, 3].map((i) => (
              <path key={i} d={`M 360 700 L ${360 + Math.cos((i * Math.PI) / 2) * 90} ${700 + Math.sin((i * Math.PI) / 2) * 90}`} stroke="#2E2E34" strokeWidth={10} />
            ))}
          </g>
          <Character x={120} y={1500} scale={0.95} outfit={CLERK} expression="determined" blink={blinkAt(f, 3)} pose={{armFrontUpper: 120, armFrontLower: -20, bob: breathe(f)}} />
          {/* colourist's table with the growing stack */}
          <rect x={600} y={1150} width={440} height={30} fill="#6A4428" stroke={INK} strokeWidth={5} />
          <rect x={620} y={1180} width={30} height={270} fill="#4E321C" stroke={INK} strokeWidth={4} />
          <rect x={990} y={1180} width={30} height={270} fill="#4E321C" stroke={INK} strokeWidth={4} />
          {new Array(stack).fill(0).map((_, i) => (
            <MiniCard key={i} x={720 + (random(`st${i}`) - 0.5) * 10} y={1130 - i * 9} s={0.9} rot={(random(`sr${i}`) - 0.5) * 6} />
          ))}
          <MiniCard x={900} y={1120} s={1.2} rot={-6} />
          <Character x={960} y={1460} scale={0.9} facing={-1} outfit={LADY2} expression="thinking" holding="quill" blink={blinkAt(f, 11)} pose={{armFrontUpper: 70 + Math.sin(f / 2.5) * 10, armFrontLower: -10, bob: breathe(f, 4)}} />
        </Svg>
        <Glow x={360} y={900} r={420} color="#FFC46A" intensity={0.35} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

const ShopFront: React.FC<{f: number; tag?: boolean}> = ({f, tag = true}) => (
  <g>
    <rect x={40} y={360} width={1000} height={980} fill="#1E3A2E" stroke={INK} strokeWidth={6} />
    <rect x={80} y={400} width={920} height={110} fill="#14281F" stroke={palette.gold} strokeWidth={4} />
    <text x={540} y={478} textAnchor="middle" fontFamily={fonts.label} fontSize={54} fontWeight={700} fill={palette.gold}>
      PRINTS &amp; CARDS
    </text>
    <rect x={100} y={560} width={880} height={560} fill="#FFE6A8" stroke={INK} strokeWidth={6} />
    <rect x={100} y={560} width={880} height={560} fill="#FFB347" opacity={0.15 + Math.sin(f / 9) * 0.03} />
    <path d="M 540 560 L 540 1120 M 100 840 L 980 840" stroke="#1E3A2E" strokeWidth={14} />
    {[0, 1, 2, 3].map((i) => (
      <MiniCard key={i} x={210 + (i % 2) * 220 + (i > 1 ? 440 : 0)} y={i % 2 ? 990 : 710} s={1.35} rot={(i % 2 ? 4 : -4) + Math.sin(f / 20 + i) * 0.6} />
    ))}
    {tag && (
      <g transform={`rotate(${Math.sin(f / 10) * 4} 760 990)`}>
        <path d="M 760 920 L 760 960" stroke={INK} strokeWidth={3} />
        <rect x={680} y={960} width={200} height={90} rx={8} fill={palette.white} stroke={INK} strokeWidth={4} />
        <text x={780} y={1022} textAnchor="middle" fontFamily={fonts.label} fontSize={46} fontWeight={700} fill={palette.crimson}>
          1 s.
        </text>
      </g>
    )}
    <rect x={20} y={1120} width={1040} height={40} fill="#14281F" stroke={INK} strokeWidth={5} />
  </g>
);

// ---------- 13. The shop window full of cards; Cole posts a bundle of his own ----------
export const ShopWindow: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const x = lerp(f, 0, dur, 380, 620);
  return (
    <AbsoluteFill style={{background: VC.skyTop}}>
      <Cam dur={dur} from={1.1} to={1.02} dy={30}>
        <Svg>
          <NightSky w={W} h={H} id="sw" />
          <ShopFront f={f} />
          <SnowGround y={1340} w={W} h={H} />
          <Character x={x} y={1640} scale={1.05} outfit={COLE} expression="happy" blink={blinkAt(f, 6)} pose={{...walkPose(f, 0.8), armFrontUpper: 70, armFrontLower: -40}} />
          {[0, 1, 2].map((i) => (
            <Envelope key={i} x={x + 92} y={1340 - i * 22} s={0.55} rot={-8 + i * 6} seal={i === 2} />
          ))}
          <path d={`M ${x + 60} 1350 L ${x + 124} 1290`} stroke={palette.crimson} strokeWidth={6} />
          <Fall frame={f} kind="snow" width={W} height={H} count={50} seed="swf" />
        </Svg>
        <Glow x={540} y={840} r={560} color="#FFD27A" intensity={0.45} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 14. Shoppers read the price tag, raise eyebrows and walk on ----------
export const PassersBy: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const flop = beats.flop ?? Math.round(dur * 0.6);
  const gone = interpolate(f, [flop - 6, dur], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: VC.skyTop}}>
      <Cam dur={dur} from={1.25} to={1.3} origin="65% 55%">
        <Svg>
          <NightSky w={W} h={H} id="pb" />
          <ShopFront f={f} />
          <SnowGround y={1340} w={W} h={H} />
          <Character x={560 - gone * 520} y={1620} scale={1.0} outfit={GENT} expression={f < flop - 6 ? "shocked" : "smug"} look={0.8} blink={blinkAt(f, 2)} pose={f < flop - 6 ? {headTilt: 6, bob: breathe(f)} : walkPose(f, 1.2)} facing={f < flop - 6 ? 1 : -1} />
          <Character x={840 + gone * 360} y={1660} scale={0.98} facing={-1} outfit={LADY} expression={f < flop - 6 ? "shocked" : "sad"} look={-0.6} blink={blinkAt(f, 9)} pose={f < flop - 6 ? {armFrontUpper: 60, armFrontLower: 40, bob: breathe(f, 5)} : walkPose(f, 1.1, 4)} />
        </Svg>
        <Glow x={540} y={840} r={560} color="#FFD27A" intensity={0.4} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 15. A magnifying glass slides over the card's centre ----------
export const MagnifyCard: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const gx = interpolate(f, [0, dur * 0.7], [880, 600], {...clamp, easing: easeOut});
  const gy = interpolate(f, [0, dur * 0.7], [1300, 860], {...clamp, easing: easeOut});
  const cs = 0.98;
  const ox = 540 - 500 * cs;
  const oy = 820 - 350 * cs;
  const z = 2.4;
  return (
    <AbsoluteFill style={{background: "#3A2418"}}>
      <Cam dur={dur} from={1.0} to={1.05}>
        <Svg>
          <defs>
            <clipPath id="lens">
              <circle cx={gx} cy={gy} r={200} />
            </clipPath>
          </defs>
          <rect x={0} y={0} width={W} height={H} fill="#4A2E1E" />
          {new Array(9).fill(0).map((_, i) => (
            <path key={i} d={`M 0 ${200 + i * 200} L ${W} ${230 + i * 200}`} stroke="#3A2214" strokeWidth={6} />
          ))}
          <XmasCard frame={f} x={ox} y={oy} s={cs} />
          <g clipPath="url(#lens)">
            <rect x={0} y={0} width={W} height={H} fill="#3A2418" />
            <XmasCard frame={f} x={gx - ((gx - ox) / cs) * cs * z} y={gy - ((gy - oy) / cs) * cs * z} s={cs * z} />
          </g>
          <circle cx={gx} cy={gy} r={200} fill="#DDEBFF" opacity={0.12} stroke="#8A6A3A" strokeWidth={26} />
          <circle cx={gx} cy={gy} r={200} fill="none" stroke={INK} strokeWidth={6} />
          <path d={`M ${gx + 140} ${gy + 140} L ${gx + 330} ${gy + 330}`} stroke="#4A2E1A" strokeWidth={46} strokeLinecap="round" />
          <path d={`M ${gx - 120} ${gy - 90} Q ${gx - 60} ${gy - 150} ${gx + 10} ${gy - 160}`} stroke="#FFF" strokeWidth={10} opacity={0.5} fill="none" strokeLinecap="round" />
        </Svg>
        <Glow x={gx} y={gy} r={300} color="#FFE6A8" intensity={0.25} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 16. Close on the small child being given a big glass of wine ----------
export const WineChild: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const hit = beats.wine ?? Math.round(dur * 0.6);
  const k = interpolate(f, [hit - 2, hit + 6], [0, 1], {...clamp, easing: easeOut});
  const s = lerp(f, 0, dur, 4.2, 4.8) + k * 0.4;
  const cx = 606;
  const cy = 372;
  return (
    <AbsoluteFill style={{background: "#2A1A12"}}>
      <Svg>
        <rect x={0} y={0} width={W} height={H} fill="#3A2418" />
        <XmasCard frame={f} x={540 - cx * s} y={860 - cy * s} s={s} />
        {f >= hit &&
          new Array(8).fill(0).map((_, i) => {
            const a = (i / 8) * Math.PI * 2;
            const r = 160 + (f - hit) * 16;
            return <path key={i} d={`M ${540 + Math.cos(a) * r} ${860 + Math.sin(a) * r} l ${Math.cos(a) * 50} ${Math.sin(a) * 50}`} stroke={palette.gold} strokeWidth={10} strokeLinecap="round" opacity={Math.max(0, 1 - (f - hit) / 12)} />;
          })}
      </Svg>
      <Glow x={540} y={860} r={520} color="#FFD58A" intensity={0.25} />
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};

// ---------- 17. Stern temperance campaigners fold their arms ----------
export const TemperanceFrown: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const shake = (o: number) => Math.sin((f + o) / 3) * 6;
  return (
    <AbsoluteFill style={{background: "#3A3A4A"}}>
      <Cam dur={dur} from={1.12} to={1.04}>
        <Svg>
          <Room w={W} h={H} floorY={1460} wall="#4A4A5E" stripe="#40405A" />
          <path d="M 80 300 Q 540 380 1000 300 L 1000 470 Q 540 550 80 470 Z" fill={palette.white} stroke={INK} strokeWidth={6} />
          <text x={540} y={440} textAnchor="middle" fontFamily={fonts.label} fontSize={84} fontWeight={700} fill="#1E3A6A">
            TEMPERANCE
          </text>
          <rect x={360} y={600} width={360} height={260} fill="#D8D0C0" stroke={INK} strokeWidth={5} />
          <text x={540} y={660} textAnchor="middle" fontFamily={fonts.label} fontSize={34} fontWeight={700} fill={INK}>
            THE NEWS
          </text>
          <MiniCard x={540} y={760} s={1.5} />
          <path d="M 430 690 L 650 830 M 650 690 L 430 830" stroke={palette.crimson} strokeWidth={14} strokeLinecap="round" />
          <Character x={200} y={1560} scale={1.02} outfit={LADY} expression="angry" blink={blinkAt(f, 4)} pose={{armFrontUpper: 70, armFrontLower: 110, armBackUpper: 50, armBackLower: 110, headTilt: shake(0), bob: breathe(f)}} />
          <Character x={540} y={1600} scale={1.08} outfit={GENT} expression="angry" holding="newspaper" blink={blinkAt(f, 12)} pose={{armFrontUpper: 80, armFrontLower: -20, headTilt: shake(5), bob: breathe(f, 3)}} />
          <Character x={880} y={1560} scale={1.0} facing={-1} outfit={LADY2} expression="angry" blink={blinkAt(f, 20)} pose={{armFrontUpper: 70, armFrontLower: 110, armBackUpper: 50, armBackLower: 110, headTilt: shake(9), bob: breathe(f, 6)}} />
        </Svg>
        <Glow x={540} y={700} r={500} color="#DDE4FF" intensity={0.18} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 18. One card multiplies into dozens fanning across the frame ----------
export const IdeaSpreads: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [2, dur * 0.8], [0, 1], {...clamp, easing: easeOut});
  const n = 28;
  return (
    <AbsoluteFill style={{background: "#4A1E26"}}>
      <Cam dur={dur} from={1.0} to={1.08}>
        <Svg>
          <rect x={0} y={0} width={W} height={H} fill="#5A2430" />
          {new Array(12).fill(0).map((_, i) => (
            <path key={i} d={`M 540 860 L ${540 + Math.cos((i / 12) * Math.PI * 2 + f / 60) * 1400} ${860 + Math.sin((i / 12) * Math.PI * 2 + f / 60) * 1400}`} stroke="#F6E05E" strokeWidth={50} opacity={0.05} />
          ))}
          {new Array(n).fill(0).map((_, i) => {
            const a = random(`is-a${i}`) * Math.PI * 2;
            const r = (180 + random(`is-r${i}`) * 620) * t;
            const tint = ["#F4EAD2", "#E9D6E8", "#D6E8DA", "#F2D7C2", "#DCE2F2"][i % 5];
            return (
              <g key={i} transform={`translate(${540 + Math.cos(a) * r} ${860 + Math.sin(a) * r * 1.3}) rotate(${(random(`is-o${i}`) - 0.5) * 60 * t + Math.sin(f / 10 + i) * 3})`}>
                <rect x={-66} y={-46} width={132} height={92} rx={3} fill={tint} stroke={INK} strokeWidth={4} />
                <circle cx={0} cy={-6} r={18} fill={i % 2 ? palette.crimson : VC.holly} stroke={INK} strokeWidth={3} />
                <rect x={-36} y={22} width={72} height={8} fill={INK} opacity={0.5} />
              </g>
            );
          })}
          <MiniCard x={540} y={860} s={2.2} />
        </Svg>
        <Glow x={540} y={860} r={520} color="#FFD58A" intensity={0.35 + t * 0.2} />
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 19. An 1880s parlour: the mantel crowded with cards, a postman with a full sack ----------
export const Parlour1880s: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: VC.wall}}>
      <Cam dur={dur} from={1.02} to={1.1} dx={-20}>
        <Svg>
          <Room w={W} h={H} floorY={1420} />
          {/* strings of cards across the wall */}
          {[300, 440].map((yy, r) => (
            <g key={yy}>
              <path d={`M -20 ${yy} Q 540 ${yy + 80} 1100 ${yy}`} stroke={palette.crimson} strokeWidth={4} fill="none" />
              {new Array(10).fill(0).map((_, i) => {
                const x = 40 + i * 110;
                const t = x / 1100;
                const y = yy + 4 * 80 * t * (1 - t) + 10;
                const tint = ["#F4EAD2", "#E9D6E8", "#D6E8DA", "#F2D7C2", "#DCE2F2"][(i + r) % 5];
                return (
                  <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(f / 14 + i + r) * 4})`}>
                    <rect x={-34} y={0} width={68} height={50} fill={tint} stroke={INK} strokeWidth={3} />
                    <circle cx={0} cy={24} r={10} fill={(i + r) % 2 ? VC.holly : palette.crimson} />
                  </g>
                );
              })}
            </g>
          ))}
          <Fireplace x={420} y={1420} frame={f} s={1.0} cards={11} />
          <Character x={890} y={1600} scale={1.05} facing={-1} outfit={POSTMAN} expression="happy" blink={blinkAt(f, 7)} pose={{armFrontUpper: 40, armFrontLower: 20, bob: breathe(f)}} />
          <path d="M 940 1300 Q 1040 1260 1030 1140 Q 1000 1060 930 1080 Q 860 1120 880 1240 Z" fill="#B88A5A" stroke={INK} strokeWidth={6} />
          {new Array(9).fill(0).map((_, i) => (
            <Envelope key={i} x={900 + (i % 3) * 50} y={1080 - Math.floor(i / 3) * 40 + Math.sin(f / 8 + i) * 4} s={0.45} rot={(i % 3 - 1) * 25} />
          ))}
          {new Array(6).fill(0).map((_, i) => {
            const k = ((f * 0.03 + i / 6) % 1);
            return <Envelope key={`d${i}`} x={950 - k * 200 + i * 10} y={1100 + k * 480} s={0.4} rot={k * 300} />;
          })}
        </Svg>
        <Glow x={420} y={1220} r={460} color="#FFB347" intensity={0.5} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 20. The original card in a dark museum case under a spotlight ----------
export const MuseumCase: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: "#0E0E14"}}>
      <Cam dur={dur} from={1.12} to={1.0}>
        <Svg>
          <rect x={0} y={0} width={W} height={H} fill="#121218" />
          <path d="M 440 0 L 640 0 L 960 1100 L 120 1100 Z" fill="#FFF4D6" opacity={0.07} />
          <rect x={200} y={1100} width={680} height={620} fill="#2A2A32" stroke={INK} strokeWidth={6} />
          <rect x={240} y={1460} width={600} height={60} fill="#C9A24A" stroke={INK} strokeWidth={4} />
          <text x={540} y={1502} textAnchor="middle" fontFamily={fonts.label} fontSize={34} fontWeight={700} fill={INK}>
            CHRISTMAS CARD, 1843
          </text>
          <rect x={160} y={560} width={760} height={560} fill="#9FC0E0" opacity={0.08} stroke="#C8D8EA" strokeWidth={6} />
          <XmasCard frame={f} x={210} y={640} s={0.66} />
          <path d={`M ${200 + ((f * 6) % 900)} 570 L ${120 + ((f * 6) % 900)} 1110`} stroke="#FFF" strokeWidth={26} opacity={0.08} />
          {[0, 1].map((i) => (
            <Character key={i} x={i ? 980 : 90} y={1900} scale={1.0} facing={i ? -1 : 1} outfit={{coat: "#1A1A22", coatTrim: "#121218", hair: "#0E0E12", skin: "#2A2A32"}} expression="neutral" blink={blinkAt(f, i * 30)} pose={{bob: breathe(f, i * 9)}} />
          ))}
        </Svg>
        <Glow x={540} y={840} r={480} color="#FFF0C8" intensity={0.35} />
      </Cam>
      <Vignette strength={0.7} />
    </AbsoluteFill>
  );
};

// ---------- 21. An auction: paddles up, the gavel comes down ----------
export const AuctionRoom: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const hit = beats.pounds ?? Math.round(dur * 0.75);
  const g = f < hit - 6 ? -40 + Math.sin(f / 5) * 10 : interpolate(f, [hit - 6, hit], [-60, 30], clamp);
  return (
    <AbsoluteFill style={{background: "#3A1E22"}}>
      <Cam dur={dur} from={1.04} to={1.1} shake={f >= hit && f < hit + 6 ? 7 : 0}>
        <Svg>
          <Room w={W} h={H} floorY={1360} wall="#5A2430" stripe="#4E1E28" />
          <rect x={120} y={360} width={460} height={340} fill="#C9A24A" stroke={INK} strokeWidth={8} />
          <XmasCard frame={f} x={140} y={380} s={0.42} />
          <path d="M 250 700 L 220 1000 M 450 700 L 480 1000" stroke="#4A2E1A" strokeWidth={14} />
          {/* rostrum and auctioneer */}
          <Character x={920} y={1060} scale={1.0} facing={-1} outfit={GENT} expression={f >= hit ? "happy" : "determined"} blink={blinkAt(f, 4)} pose={{armFrontUpper: 120, armFrontLower: -40, bob: breathe(f)}} />
          <g transform={`rotate(${g} 760 640)`}>
            <rect x={690} y={590} width={110} height={56} rx={10} fill="#6A4428" stroke={INK} strokeWidth={5} />
            <path d="M 745 640 L 745 760" stroke="#6A4428" strokeWidth={16} strokeLinecap="round" />
          </g>
          <rect x={660} y={820} width={380} height={300} fill="#4A2E1A" stroke={INK} strokeWidth={6} />
          <rect x={690} y={850} width={320} height={60} fill="#C9A24A" />
          {/* bidders with paddles */}
          {[0, 1, 2, 3].map((i) => {
            const up = Math.sin(f / 4 + i * 1.7) > 0.2 && f < hit;
            const x = 130 + i * 250;
            return (
              <g key={i}>
                <Character x={x} y={1700 + (i % 2) * 60} scale={0.95} outfit={[GENT, LADY, CLERK, LADY2][i]} expression={f >= hit ? (i === 2 ? "laugh" : "shocked") : "determined"} blink={blinkAt(f, i * 9)} pose={{armFrontUpper: up ? 170 : 40, armFrontLower: up ? -10 : 20, bob: breathe(f, i * 4)}} />
                {up && (
                  <g>
                    <ellipse cx={x + 20} cy={1180 + (i % 2) * 60} rx={42} ry={50} fill={palette.white} stroke={INK} strokeWidth={4} />
                    <text x={x + 20} y={1196 + (i % 2) * 60} textAnchor="middle" fontFamily={fonts.label} fontSize={40} fontWeight={700} fill={INK}>
                      {12 + i * 7}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
          {f >= hit &&
            new Array(10).fill(0).map((_, i) => {
              const a = (i / 10) * Math.PI * 2;
              const r = 70 + (f - hit) * 12;
              return <path key={i} d={`M ${745 + Math.cos(a) * r} ${800 + Math.sin(a) * r} l ${Math.cos(a) * 36} ${Math.sin(a) * 36}`} stroke={palette.gold} strokeWidth={8} strokeLinecap="round" opacity={Math.max(0, 1 - (f - hit) / 12)} />;
            })}
        </Svg>
        <Glow x={350} y={520} r={360} color="#FFE6A8" intensity={0.35} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 22. Cole, feet up by the fire, one card on the mantel; the desk behind is empty ----------
export const FeetUp: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: VC.wall}}>
      <Cam dur={dur} from={1.12} to={1.02} dx={20}>
        <Svg>
          <Room w={W} h={H} floorY={1400} />
          <SnowWindow x={620} y={300} w={360} h={460} frame={f} id="fu-w" />
          <Desk x={830} y={1080} w={420} />
          <Candle x={720} y={1080} frame={f} s={0.9} />
          <Fireplace x={230} y={1400} frame={f} s={0.85} cards={0} />
          <MiniCard x={230} y={985} s={0.9} rot={-4} />
          {/* armchair */}
          <path d="M 380 1560 L 380 1120 Q 380 1040 470 1040 L 640 1040 Q 720 1040 720 1120 L 720 1560 Z" fill="#7A2E2E" stroke={INK} strokeWidth={6} />
          <rect x={350} y={1330} width={400} height={120} rx={30} fill="#8E3838" stroke={INK} strokeWidth={6} />
          <Character x={560} y={1480} scale={1.0} facing={-1} outfit={COLE_BARE} expression="happy" blink={f % 70 < 30 ? 1 : blinkAt(f, 3)} pose={{legFrontUpper: 80, legFrontLower: 0, legBackUpper: 75, legBackLower: 0, armFrontUpper: 20, headTilt: -8, bob: breathe(f) * 1.5 - 60}} />
          <rect x={170} y={1500} width={150} height={60} rx={14} fill="#5A3A22" stroke={INK} strokeWidth={5} />
          {f % 60 < 40 && (
            <text x={430} y={980 - ((f % 60) / 40) * 60} fontFamily={fonts.label} fontSize={46} fontWeight={700} fill={palette.white} opacity={1 - (f % 60) / 40}>
              z
            </text>
          )}
        </Svg>
        <Glow x={230} y={1250} r={420} color="#FFB347" intensity={0.5} />
      </Cam>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};
