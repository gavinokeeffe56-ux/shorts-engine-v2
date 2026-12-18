import React from "react";
import {AbsoluteFill, interpolate, random, useCurrentFrame} from "remotion";
import {Character, blinkAt, breathe, walkPose, type Outfit} from "../../components/Character";
import {Glow, Vignette} from "../../components/Finish";
import {Coin, SKIN_MID, SKIN_WARM, Sack} from "../../components/Desert";
import {Candle, Glyph, GLYPH_KINDS, RosettaStone, SANDSTONE, Sheet, TempleWall} from "../../components/Egypt";
import {DawnSky, NightSky} from "../../components/Sea";
import {INK, fonts, palette} from "../../style/theme";
import {Cam, H, Svg, W, clamp, easeOut, lerp, type SceneProps} from "../armada/kit";
import {Dust} from "./ScenesA";

// ---------- cast ----------
const YOUNG: Outfit = {coat: "#2E3A4A", coatTrim: "#F2EEE2", hair: "#7A5A3A", skin: "#F6DCC4"};
const CHAMPOLLION: Outfit = {coat: "#2F5A3E", coatTrim: "#F2EEE2", hair: "#2A1E16", skin: "#EED0B2"};
const BROTHER: Outfit = {coat: "#5A3A5A", coatTrim: "#F2EEE2", hair: "#6A6A6A", skin: "#F0D4B8"};
const PRIEST: Outfit = {coat: "#F6F2E6", coatTrim: "#D8CDB0", skin: SKIN_WARM};
const PRIEST2: Outfit = {coat: "#F2ECDC", coatTrim: palette.gold, skin: SKIN_MID};
const BOY_KING: Outfit = {coat: "#F6F0DE", coatTrim: palette.gold, hat: "crown", skin: SKIN_WARM};
const MASON: Outfit = {coat: "#D8C8A0", coatTrim: "#A8946A", hat: "kufi", hatColor: "#E8DCC0", skin: SKIN_MID};

// A study interior: dark panelled wall, window with a night sky, desk.
const Study: React.FC<{frame: number; id: string; window?: "london" | "paris"}> = ({frame, id, window = "paris"}) => (
  <g>
    <rect width={W} height={H} fill="#2A1E1A" />
    {new Array(7).fill(0).map((_, i) => (
      <rect key={i} x={i * 160 + 10} y={260} width={140} height={760} rx={8} fill="#34261F" stroke="#1A1210" strokeWidth={5} />
    ))}
    {/* window */}
    <g transform="translate(700 330)">
      <rect x={0} y={0} width={300} height={380} fill="#0E1A2B" stroke={INK} strokeWidth={10} />
      <svg x={0} y={0} width={300} height={380} viewBox="0 0 300 380">
        <NightSky frame={frame} width={300} height={380} moonX={220} moonY={80} id={`${id}ns`} />
        {window === "paris"
          ? [0, 1, 2, 3, 4].map((i) => <rect key={i} x={i * 64 - 10} y={260 - (i % 2) * 40} width={60} height={160} fill="#1A2230" stroke={INK} strokeWidth={3} />)
          : [0, 1, 2, 3].map((i) => <path key={i} d={`M ${i * 80} 380 L ${i * 80} 280 L ${i * 80 + 30} 240 L ${i * 80 + 60} 280 L ${i * 80 + 60} 380 Z`} fill="#1A2230" stroke={INK} strokeWidth={3} />)}
        {[0, 1, 2, 3].map((i) => (
          <rect key={`w${i}`} x={i * 64 + 6} y={300} width={12} height={16} fill="#FFD27A" opacity={0.6 + 0.4 * Math.sin(frame / 20 + i)} />
        ))}
      </svg>
      <path d="M 150 0 L 150 380 M 0 190 L 300 190" stroke={INK} strokeWidth={10} />
    </g>
    {/* desk */}
    <rect x={-20} y={1110} width={W + 40} height={60} fill="#6A4426" stroke={INK} strokeWidth={7} />
    <rect x={-20} y={1166} width={W + 40} height={H - 1166} fill="#3A2414" stroke={INK} strokeWidth={7} />
  </g>
);

// ---------- 11. Thomas Young in England: one ring of signs spells PTOLEMY ----------
export const YoungCartouche: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const name = beats.name ?? Math.round(dur * 0.7);
  const glow = interpolate(f, [name - 20, name], [0, 1], clamp);
  const letters = "PTOLEMY";
  return (
    <AbsoluteFill style={{background: "#2A1E1A"}}>
      <Cam dur={dur} from={1.0} to={1.08} dy={-20}>
        <Svg>
          <Study frame={f} id="yc" window="london" />
          <Character x={240} y={1180} scale={1.15} outfit={YOUNG} holding="quill" frame={f} expression={glow > 0.8 ? "happy" : "thinking"} look={0.7} blink={blinkAt(f, 5)} pose={{armFrontUpper: 60, armFrontLower: 40, bob: breathe(f)}} />
          <Candle x={130} y={1110} s={1.1} frame={f} />
          {/* big cartouche drawing on a sheet */}
          <g transform="translate(620 900) rotate(-3)">
            <rect x={-260} y={-150} width={520} height={300} fill="#F4ECD6" stroke={INK} strokeWidth={7} />
            <rect x={-220} y={-60} width={440} height={120} rx={60} fill={glow > 0.2 ? "#FFF2B8" : "none"} fillOpacity={glow * 0.6} stroke={glow > 0.5 ? palette.amber : palette.inkBrown} strokeWidth={9} />
            {[5, 4, 6, 0, 8, 3].map((k, i) => (
              <Glyph key={i} kind={k} x={-170 + i * 68} y={0} s={1.5} color={palette.inkBrown} width={5} />
            ))}
            {letters.split("").map((ch, i) => {
              const t = interpolate(f, [name - 22 + i * 3, name - 16 + i * 3], [0, 1], {...clamp, easing: easeOut});
              return (
                <text key={i} x={-186 + i * 62} y={118} textAnchor="middle" fontFamily={fonts.label} fontWeight={900} fontSize={50} fill={palette.crimson} opacity={t} transform={`translate(0 ${(1 - t) * 20})`}>
                  {ch}
                </text>
              );
            })}
          </g>
        </Svg>
        <Glow x={130} y={1000} r={300} color="#FFC46A" intensity={0.5} />
        <Glow x={620} y={900} r={360} color="#FFE58A" intensity={glow * 0.45} />
      </Cam>
      <Vignette strength={0.6} />
    </AbsoluteFill>
  );
};

// ---------- 12. Champollion in Paris by candlelight, papers everywhere ----------
export const ChampollionStudy: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: "#2A1E1A"}}>
      <Cam dur={dur} from={1.12} to={1.02} dx={-20}>
        <Svg>
          <Study frame={f} id="cs" window="paris" />
          {/* papers pinned on the wall */}
          {new Array(7).fill(0).map((_, i) => (
            <Sheet key={i} x={110 + (i % 4) * 150} y={420 + Math.floor(i / 4) * 220} rot={(random(`csr${i}`) - 0.5) * 16} s={0.9} glyphs={i % 2 === 0} seed={`cs${i}`} />
          ))}
          <Character x={560} y={1180} scale={1.25} outfit={CHAMPOLLION} holding="quill" frame={f} expression="determined" look={-0.3} blink={blinkAt(f, 7)} pose={{armFrontUpper: 70 + Math.sin(f / 3) * 12, armFrontLower: 40, bodyLean: 8, bob: breathe(f)}} />
          {/* desk clutter */}
          <Sheet x={380} y={1100} rot={80} s={0.8} glyphs seed="csd1" />
          <Sheet x={760} y={1105} rot={-84} s={0.8} seed="csd2" />
          <Candle x={900} y={1110} s={1.2} frame={f} />
          <Candle x={200} y={1110} s={0.9} frame={f + 13} />
          {/* stack of books */}
          {[0, 1, 2].map((i) => (
            <rect key={i} x={40} y={1050 - i * 40} width={120 - i * 10} height={38} fill={["#8A3A2E", "#2E4A6A", "#5A6A2E"][i]} stroke={INK} strokeWidth={5} />
          ))}
        </Svg>
        <Glow x={900} y={980} r={320} color="#FFC46A" intensity={0.55} />
        <Glow x={200} y={1000} r={240} color="#FFC46A" intensity={0.4} />
      </Cam>
      <Vignette strength={0.7} />
    </AbsoluteFill>
  );
};

// ---------- 13. He runs through the hallway with his papers ----------
export const BurstIn: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const x = lerp(f, 0, dur, 160, 820);
  return (
    <AbsoluteFill style={{background: "#3A2A20"}}>
      <Cam dur={dur} from={1.04} to={1.04} dx={-60} shake={3}>
        <Svg>
          <rect width={W} height={H} fill="#4A3426" />
          {/* corridor doors rushing by */}
          {new Array(6).fill(0).map((_, i) => {
            const dx = ((i * 300 - f * 18) % 1800) + 1300;
            const xx = dx > 1500 ? dx - 1800 : dx;
            return (
              <g key={i} transform={`translate(${xx - 300} 420)`}>
                <rect x={0} y={0} width={190} height={640} fill="#5A3A22" stroke={INK} strokeWidth={8} />
                <rect x={20} y={30} width={150} height={260} fill="#6A4628" stroke={INK} strokeWidth={5} />
                <rect x={20} y={330} width={150} height={280} fill="#6A4628" stroke={INK} strokeWidth={5} />
                <circle cx={160} cy={330} r={10} fill={palette.gold} stroke={INK} strokeWidth={3} />
              </g>
            );
          })}
          <rect x={0} y={1060} width={W} height={H - 1060} fill="#6A4A30" stroke={INK} strokeWidth={6} />
          <path d="M 0 1180 L 1080 1180" stroke="#8A6040" strokeWidth={30} />
          {/* speed lines */}
          {new Array(10).fill(0).map((_, i) => {
            const yy = 520 + i * 60;
            const xx = ((i * 233 - f * 40) % 1400) + 1200;
            return <path key={i} d={`M ${xx} ${yy} l 220 0`} stroke="#F6E6C8" strokeWidth={6} strokeLinecap="round" opacity={0.35} />;
          })}
          {/* flying papers behind him */}
          {new Array(6).fill(0).map((_, i) => {
            const t = (f + i * 7) % 30;
            return <Sheet key={i} x={x - 120 - t * 10} y={760 + Math.sin((f + i * 9) / 5) * 80 + t * 4} rot={t * 12 + i * 40} s={0.5} glyphs={i % 2 === 0} seed={`bi${i}`} />;
          })}
          <Character x={x} y={1170} scale={1.3} outfit={CHAMPOLLION} frame={f} expression="laugh" blink={0} pose={{...walkPose(f, 2.2), bodyLean: 14, armFrontUpper: 150, armFrontLower: -20}} />
        </Svg>
      </Cam>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};

// ---------- 14. "I've got it!" ... and he collapses; brother jumps up ----------
export const Collapse: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const fall = beats.fall ?? Math.round(dur * 0.7);
  const k = interpolate(f, [fall - 4, fall + 8], [0, 1], {...clamp, easing: easeOut});
  const shout = f < fall - 6;
  const bubble = interpolate(f, [2, 8, fall - 8, fall - 2], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{background: "#2A1E1A"}}>
      <Cam dur={dur} from={1.0} to={1.1} dy={k * 40}>
        <Svg>
          <Study frame={f} id="cl" window="paris" />
          <Candle x={1010} y={1110} s={1.0} frame={f} />
          {/* brother at the desk, jumps up */}
          <Character x={900} y={1190} scale={1.15} facing={-1} outfit={BROTHER} frame={f} expression={k > 0.2 ? "shocked" : "happy"} blink={blinkAt(f, 3)} look={0.4} pose={{armFrontUpper: k > 0.2 ? 150 : 40, armBackUpper: k > 0.2 ? -150 : -20, bob: breathe(f) - k * 20}} />
          {/* Champollion: shouting with arms up, then falls backwards */}
          <g transform={`translate(560 1190) rotate(${-k * 78}) translate(-560 -1190)`}>
            <Character x={560} y={1190} scale={1.3} outfit={CHAMPOLLION} frame={f} expression={shout ? "laugh" : "shocked"} talk={shout ? 0.6 + Math.sin(f / 2) * 0.3 : 0} blink={k > 0.8 ? 1 : 0} pose={{armFrontUpper: 160 - k * 120, armBackUpper: -160 + k * 120, armFrontLower: 10, headTilt: -10, bob: breathe(f)}} />
          </g>
          {/* speech bubble */}
          <g transform={`translate(520 560) scale(${0.8 + bubble * 0.2})`} opacity={bubble}>
            <path d="M -260 -110 Q -260 -170 -200 -170 L 200 -170 Q 260 -170 260 -110 L 260 40 Q 260 100 200 100 L -40 100 L -100 170 L -100 100 L -200 100 Q -260 100 -260 40 Z" fill={palette.white} stroke={INK} strokeWidth={9} />
            <text x={0} y={-50} textAnchor="middle" fontFamily={fonts.label} fontWeight={900} fontSize={56} fill={INK}>
              JE TIENS
            </text>
            <text x={0} y={30} textAnchor="middle" fontFamily={fonts.label} fontWeight={900} fontSize={56} fill={palette.crimson}>
              L'AFFAIRE!
            </text>
          </g>
          {/* papers flying up on the fall */}
          {k > 0 &&
            new Array(8).fill(0).map((_, i) => {
              const t = interpolate(f, [fall, fall + 24], [0, 1], clamp);
              return <Sheet key={i} x={420 + i * 50 + t * (i - 4) * 30} y={1000 - t * (300 + (i % 3) * 90) + t * t * 200} rot={t * 200 * (i % 2 ? 1 : -1)} s={0.55} glyphs={i % 2 === 0} seed={`cl${i}`} />;
            })}
          {/* dizzy stars */}
          {k > 0.9 &&
            [0, 1, 2].map((i) => {
              const a = f / 5 + (i * Math.PI * 2) / 3;
              return (
                <text key={i} x={300 + Math.cos(a) * 70} y={1100 + Math.sin(a) * 22} fontSize={40} textAnchor="middle" fill={palette.gold} stroke={INK} strokeWidth={4} paintOrder="stroke">
                  ★
                </text>
              );
            })}
        </Svg>
        <Glow x={880} y={980} r={300} color="#FFC46A" intensity={0.5} />
      </Cam>
      <Vignette strength={0.65} />
    </AbsoluteFill>
  );
};

// ---------- 15. Dawn on a temple wall: hieroglyphs wake up, column by column ----------
export const GlyphsWake: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const wake = lerp(f, 4, dur - 8, 0, 1);
  return (
    <AbsoluteFill style={{background: "#E8A070"}}>
      <Cam dur={dur} from={1.0} to={1.1} dy={-30}>
        <Svg>
          <DawnSky frame={f} width={W} height={H} sunY={330} />
          <TempleWall y0={360} y1={1220} width={W} wake={wake} frame={f} seed="gw" />
          {/* lintel */}
          <rect x={-10} y={300} width={W + 20} height={80} fill={SANDSTONE.light} stroke={INK} strokeWidth={7} />
          <rect x={-10} y={1210} width={W + 20} height={H - 1210} fill="#C49A62" stroke={INK} strokeWidth={6} />
          {new Array(5).fill(0).map((_, i) => (
            <path key={i} d={`M ${-100 + wake * 1100} 200 L ${-260 + wake * 1100 + i * 90} 1300 L ${-200 + wake * 1100 + i * 90} 1300 Z`} fill="#FFF0C0" opacity={0.12} />
          ))}
          <Dust frame={f} y0={400} y1={1200} count={30} color="#FFF2C8" />
          <Character x={190} y={1560} scale={1.45} outfit={CHAMPOLLION} holding="quill" frame={f} expression="happy" look={0.8} blink={blinkAt(f, 6)} pose={{armFrontUpper: 150, armFrontLower: -10, headTilt: -12, bob: breathe(f)}} />
        </Svg>
        <Glow x={540 + (wake - 0.5) * 900} y={760} r={420} color="#FFE7A0" intensity={0.5} />
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 16. Back to the stone: so what does it say? ----------
export const StoneQuestion: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const q = interpolate(f, [4, 14], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#1A140E"}}>
      <Cam dur={dur} from={1.0} to={1.2} dy={60}>
        <Svg>
          <RosettaStone x={540} y={860} s={0.95} frame={f} lit={{hiero: 0.3, demotic: 0.3, greek: 0.3}} id="sq" />
          <g transform={`translate(540 ${360 + Math.sin(f / 8) * 10}) scale(${q})`}>
            <circle r={110} fill={palette.gold} stroke={INK} strokeWidth={10} />
            <text y={50} textAnchor="middle" fontFamily={fonts.label} fontWeight={900} fontSize={150} fill={INK}>
              ?
            </text>
          </g>
          <Dust frame={f} count={30} />
        </Svg>
        <Glow x={540} y={360} r={280} color="#FFD46A" intensity={0.45 * q} />
      </Cam>
      <Vignette strength={0.7} />
    </AbsoluteFill>
  );
};

// ---------- 17. Memphis, 196 BC: priests honour the boy king; tax cuts and temple gifts ----------
export const PriestsDecree: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const tax = beats.tax ?? Math.round(dur * 0.55);
  const gifts = beats.gifts ?? Math.round(dur * 0.75);
  const cut = interpolate(f, [tax - 4, tax + 6], [0, 1], {...clamp, easing: easeOut});
  const give = interpolate(f, [gifts - 4, gifts + 12], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#D9A868"}}>
      <Cam dur={dur} from={1.08} to={1.0}>
        <Svg>
          <rect width={W} height={H} fill="#C98E58" />
          {/* columns with lotus capitals */}
          {[60, 300, 780, 1020].map((cx, i) => (
            <g key={i}>
              <rect x={cx - 60} y={260} width={120} height={980} fill={SANDSTONE.base} stroke={INK} strokeWidth={7} />
              <path d={`M ${cx - 90} 260 Q ${cx} 150 ${cx + 90} 260 Z`} fill="#5A9A6A" stroke={INK} strokeWidth={6} />
              {[0, 1, 2, 3, 4].map((r) => (
                <Glyph key={r} kind={(i * 3 + r) % GLYPH_KINDS} x={cx} y={380 + r * 150} s={1.3} color={SANDSTONE.carve} width={5} />
              ))}
            </g>
          ))}
          <rect x={0} y={1180} width={W} height={H - 1180} fill="#B8834E" stroke={INK} strokeWidth={6} />
          {/* throne dais */}
          <rect x={400} y={1050} width={280} height={140} fill="#E8C878" stroke={INK} strokeWidth={7} />
          <rect x={430} y={860} width={220} height={200} rx={20} fill="#3A6AA0" stroke={INK} strokeWidth={7} />
          <Character x={540} y={1060} scale={0.95} outfit={BOY_KING} expression="smug" blink={blinkAt(f, 8)} pose={{armFrontUpper: 30, bob: breathe(f)}} />
          {/* gifts flowing to the temple: grain sacks and coins */}
          <g opacity={give}>
            <Sack x={720} y={1185} scale={0.75 + give * 0.1} full={1} />
            <Sack x={360} y={1185} scale={0.7} full={1} gold />
            {[0, 1, 2, 3, 4].map((i) => (
              <Coin key={i} x={620 + i * 46} y={960 - Math.abs(Math.sin(f / 6 + i)) * 50 - give * 40} r={24} spin={f / 3 + i} />
            ))}
          </g>
          {/* priests bowing either side */}
          <Character x={230} y={1330} scale={1.1} outfit={PRIEST} expression="happy" blink={blinkAt(f, 2)} look={0.6} pose={{bodyLean: 18 + Math.sin(f / 10) * 4, armFrontUpper: 70, bob: breathe(f)}} />
          <Character x={850} y={1330} scale={1.1} facing={-1} outfit={PRIEST2} expression="happy" blink={blinkAt(f, 11)} look={0.6} pose={{bodyLean: 18 + Math.sin(f / 10 + 1) * 4, armFrontUpper: 70, bob: breathe(f, 4)}} />
          {/* tax scroll with a red slash */}
          <g transform={`translate(250 640) rotate(-6) scale(${0.6 + cut * 0.4})`} opacity={cut}>
            <rect x={-120} y={-70} width={240} height={140} fill={palette.parchment} stroke={INK} strokeWidth={6} />
            <text x={0} y={16} textAnchor="middle" fontFamily={fonts.label} fontWeight={900} fontSize={50} fill={palette.inkBrown}>
              TAX
            </text>
            <path d="M -120 50 L 120 -50" stroke={palette.crimson} strokeWidth={18} strokeLinecap="round" />
          </g>
        </Svg>
        <Glow x={540} y={900} r={380} color="#FFE7A8" intensity={0.4} />
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 18. Masons carve three copies side by side ----------
export const MasonsCopies: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const copies = beats.copies ?? Math.round(dur * 0.4);
  const pop = (i: number) => interpolate(f, [copies - 10 + i * 5, copies - 2 + i * 5], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#E2B67A"}}>
      <Cam dur={dur} from={1.1} to={1.0}>
        <Svg>
          <rect width={W} height={H} fill="#E8C08A" />
          <rect x={0} y={1120} width={W} height={H - 1120} fill="#C9965A" stroke={INK} strokeWidth={6} />
          {[0, 1, 2].map((i) => {
            const t = pop(i);
            const cx = 200 + i * 340;
            return (
              <g key={i} transform={`translate(${cx} 1110) scale(${t}) translate(${-cx} -1110)`}>
                <RosettaStone x={cx} y={830} s={0.42} frame={f} id={`mc${i}`} lit={{hiero: i === 0 ? 0.6 : 0, demotic: i === 1 ? 0.6 : 0, greek: i === 2 ? 0.6 : 0}} />
              </g>
            );
          })}
          <Character x={120} y={1400} scale={1.0} outfit={MASON} frame={f} expression="determined" holding="axe" blink={blinkAt(f, 4)} pose={{armFrontUpper: 110 + Math.abs(Math.sin(f / 3)) * 40, armFrontLower: -40, bob: breathe(f)}} />
          <Character x={560} y={1420} scale={1.0} outfit={MASON} frame={f} expression="happy" holding="axe" blink={blinkAt(f, 9)} pose={{armFrontUpper: 110 + Math.abs(Math.sin(f / 3 + 1)) * 40, armFrontLower: -40, bob: breathe(f, 3)}} />
          <Character x={960} y={1400} scale={1.0} facing={-1} outfit={MASON} frame={f} expression="determined" holding="axe" blink={blinkAt(f, 15)} pose={{armFrontUpper: 110 + Math.abs(Math.sin(f / 3 + 2)) * 40, armFrontLower: -40, bob: breathe(f, 6)}} />
          {/* chips flying */}
          {new Array(12).fill(0).map((_, i) => {
            const t = ((f + i * 5) % 20) / 20;
            const bx = [200, 540, 880][i % 3];
            return <rect key={i} x={bx + (i % 2 ? 1 : -1) * t * 80} y={1000 - t * 120 + t * t * 160} width={10} height={10} fill="#8A8A90" opacity={1 - t} />;
          })}
        </Svg>
        <Glow x={540} y={500} r={500} color="#FFF0C0" intensity={0.35} />
      </Cam>
      <Vignette strength={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 19. Today: the stone behind glass, glowing; visitors read it ----------
export const FinalStone: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const could = beats.could ?? Math.round(dur * 0.7);
  const all = interpolate(f, [could - 6, could + 8], [0.2, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#12100E"}}>
      <Cam dur={dur} from={1.15} to={1.0} dy={20}>
        <Svg>
          <defs>
            <linearGradient id="fs-beam" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FFE2A0" stopOpacity={0.5} />
              <stop offset="1" stopColor="#FFE2A0" stopOpacity={0} />
            </linearGradient>
          </defs>
          <path d="M 420 0 L 660 0 L 920 1400 L 160 1400 Z" fill="url(#fs-beam)" opacity={0.6} />
          {/* plinth */}
          <rect x={250} y={1110} width={580} height={200} fill="#2A2622" stroke={INK} strokeWidth={8} />
          <RosettaStone x={540} y={740} s={0.82} frame={f} lit={{hiero: all, demotic: all, greek: all}} cartouche={all} id="fs" />
          {/* glass case */}
          <rect x={250} y={330} width={580} height={790} fill="#BFE0F0" fillOpacity={0.08} stroke="#CFE8F4" strokeWidth={6} strokeOpacity={0.6} />
          <path d="M 300 380 L 420 380 M 300 420 L 360 420" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.4} />
          {/* silhouettes of visitors */}
          {[120, 960, 820].map((x, i) => (
            <g key={i} transform={`translate(${x} ${1500 + i * 10}) scale(${1.4 - i * 0.15})`} opacity={0.9}>
              <circle cx={0} cy={-260} r={52} fill="#0A0806" />
              <rect x={-60} y={-210} width={120} height={230} rx={50} fill="#0A0806" />
            </g>
          ))}
          <Dust frame={f} x0={200} x1={880} y0={200} y1={1300} count={36} />
        </Svg>
        <Glow x={540} y={740} r={460} color="#FFD58A" intensity={0.2 + all * 0.35} />
      </Cam>
      <Vignette strength={0.7} />
    </AbsoluteFill>
  );
};
