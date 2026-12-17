import React from "react";
import {AbsoluteFill, interpolate, random, useCurrentFrame} from "remotion";
import {Character, blinkAt, breathe, walkPose} from "../../components/Character";
import {Glow, PaperTexture, Vignette} from "../../components/Finish";
import {Camel, Coin, DaySky, Dune, GoldPile, Sack, SandDrift, Skyline, Sparkles, Stall} from "../../components/Desert";
import {INK, fonts, palette} from "../../style/theme";
import {Cam, H, Svg, W, clamp, easeOut, lerp, type SceneProps} from "../armada/kit";
import {Courtyard, FOLLOWER, FOLLOWER2, MERCHANT, MUSA, OFFICIAL, ScaleScene, ScribeRoom} from "./ScenesA";

// ---------- 12. No court official left without a load of gold ----------
export const Officials: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const load = beats.load ?? Math.round(dur * 0.5);
  const coats = ["#3E7A5A", "#7A5A2A", "#2F6A8A", "#8A3A3A", "#5A4A8A"];
  const turbans = ["#F4EEDC", "#E8C25A", "#F4EEDC", "#D8A23A", "#F4EEDC"];
  return (
    <AbsoluteFill style={{background: "#E8D2A8"}}>
      <Cam dur={dur} from={1.12} to={1.0} dy={-10}>
        <Svg>
          <Courtyard frame={f} id="of" />
          {coats.map((c, i) => {
            const x = 130 + i * 205;
            const drop = interpolate(f, [load - 12 + i * 3, load + i * 3], [0, 1], {...clamp, easing: easeOut});
            const got = drop >= 1;
            return (
              <g key={i}>
                <Character
                  x={x}
                  y={1170 - (i % 2) * 20}
                  scale={0.92}
                  facing={i < 2 ? 1 : -1}
                  expression={got ? (i % 2 ? "laugh" : "happy") : "neutral"}
                  blink={blinkAt(f, i * 17)}
                  pose={{armFrontUpper: 70, armFrontLower: 60, armBackUpper: 60, armBackLower: 60, bob: breathe(f, i * 7) - (got ? Math.abs(Math.sin((f - load) / 4)) * 8 : 0)}}
                  outfit={{...OFFICIAL, coat: c, hatColor: turbans[i], beard: i % 2 ? "pointed" : "mustache"}}
                />
                <Sack x={x + (i < 2 ? 30 : -30)} y={-200 + drop * 1180} scale={0.62} rot={(1 - drop) * 30} />
                {got && <Sparkles x={x} y={840} t={interpolate(f, [load + i * 3, load + i * 3 + 14], [0, 1], clamp)} seed={`of${i}`} spread={110} count={6} />}
              </g>
            );
          })}
        </Svg>
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 13. His followers go shopping and pay in gold ----------
export const Shopping: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const pay = beats.pay ?? Math.round(dur * 0.6);
  const flip = interpolate(f, [pay - 6, pay + 10], [0, 1], clamp);
  const cx = 470 + flip * 170;
  const cy = 900 - Math.sin(flip * Math.PI) * 200;
  return (
    <AbsoluteFill style={{background: "#8CC8EA"}}>
      <Cam dur={dur} from={1} to={1.1} dx={-30}>
        <Svg>
          <DaySky frame={f} width={W} height={H} sunX={180} sunY={300} id="sh" />
          <Skyline y={960} width={W} color="#D8B48A" seed="sh1" scale={0.8} windows="#7A4A2C" />
          <rect x={0} y={960} width={W} height={H - 960} fill="#D9B07A" stroke={INK} strokeWidth={5} />
          <Stall x={790} y={1220} w={480} color="#B83A2E" frame={f} />
          {/* goods: rolls of cloth, jars */}
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={600 + i * 120} y={1030} width={90} height={60} rx={20} fill={["#2F7A8A", "#E8C25A", "#8A3A6A"][i]} stroke={INK} strokeWidth={5} />
            </g>
          ))}
          <Character x={790} y={1150} scale={1.15} facing={-1} expression={flip > 0.8 ? "laugh" : "happy"} blink={blinkAt(f, 6)} pose={{armFrontUpper: 70 + flip * 40, armFrontLower: 30, bob: breathe(f)}} outfit={MERCHANT} />
          <Character x={330} y={1220} scale={1.25} expression="happy" blink={blinkAt(f, 33)} pose={{armFrontUpper: 70 + (1 - flip) * 20, armFrontLower: 20, bob: breathe(f, 5)}} outfit={FOLLOWER} holding={flip > 0 ? "none" : "coin"} />
          <Character x={120} y={1250} scale={1.05} expression="happy" blink={blinkAt(f, 61)} pose={{...walkPose(f, 0.5), armFrontUpper: 40}} outfit={FOLLOWER2} />
          <Sack x={160} y={1250} scale={0.6} rot={-8} />
          {flip > 0 && flip < 1 && <Coin x={cx} y={cy} r={34} spin={flip * 14} />}
          {flip >= 1 && <Coin x={640} y={1030} r={30} glint={0.8} />}
          <Sparkles x={640} y={1000} t={interpolate(f, [pay + 8, pay + 24], [0, 1], clamp)} seed="sh" spread={120} />
        </Svg>
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 14. Gold is only valuable when it's rare ----------
export const RareCoin: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const rare = beats.rare ?? Math.round(dur * 0.75);
  const flood = interpolate(f, [rare + 2, dur], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: "#1A0E1E"}}>
      <Cam dur={dur} from={1.15} to={1.0}>
        <Svg>
          <defs>
            <radialGradient id="velvet" cx="50%" cy="42%" r="60%">
              <stop offset="0" stopColor="#6A1E3A" />
              <stop offset="1" stopColor="#1A0E1E" />
            </radialGradient>
          </defs>
          <rect width={W} height={H} fill="url(#velvet)" />
          <ellipse cx={540} cy={960} rx={300} ry={50} fill="#000" opacity={0.35} />
          {new Array(Math.round(flood * 40)).fill(0).map((_, i) => (
            <Coin key={i} x={120 + random(`rc${i}`) * 840} y={500 + random(`rcy${i}`) * 560} r={36} spin={random(`rcs${i}`) * 6} />
          ))}
          <Coin x={540} y={760} r={150 - flood * 60} spin={f / 14} glint={1 - flood} />
        </Svg>
        <Glow x={540} y={760} r={420} color="#FFD46A" intensity={0.7 * (1 - flood * 0.7)} />
      </Cam>
      <Vignette strength={0.7} />
    </AbsoluteFill>
  );
};

// ---------- 15. Before: 1 mithqal of gold = 25+ silver dirhams ----------
export const ScaleBefore: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const silver = Math.round(interpolate(f, [4, dur * 0.7], [0, 25], clamp));
  return (
    <AbsoluteFill style={{background: "#3A2416"}}>
      <Cam dur={dur} from={1.02} to={1.1}>
        <ScaleScene f={f} dur={dur} silver={silver} removed={0} arrow={0} />
        <Glow x={540} y={600} r={480} color="#FFB347" intensity={0.35} />
      </Cam>
      <Vignette strength={0.6} />
    </AbsoluteFill>
  );
};

// ---------- 16. After: 22 or less ----------
export const ScaleAfter: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const removed = interpolate(f, [4, 22], [0, 1], clamp);
  const silver = 25 - Math.min(3, Math.floor(removed * 3.01));
  const arrow = interpolate(f, [16, 26], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#3A2416"}}>
      <Cam dur={dur} from={1.1} to={1.16} shake={removed > 0 && removed < 1 ? 4 : 0}>
        <ScaleScene f={f} dur={dur} silver={silver} removed={removed} arrow={arrow} />
        <Glow x={540} y={600} r={480} color="#FFB347" intensity={0.3} />
      </Cam>
      <Vignette strength={0.6} />
    </AbsoluteFill>
  );
};

// ---------- 17. About twelve years on, still not recovered ----------
export const ScribeLater: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: "#2A1E16"}}>
      <Cam dur={dur} from={1.1} to={1.02} dx={-20}>
        <ScribeRoom f={f} dur={dur} candle={0.6} older />
        {/* pages of a calendar flying past */}
        <Svg>
          {new Array(6).fill(0).map((_, i) => {
            const t = ((f + i * 8) % 40) / 40;
            return (
              <g key={i} transform={`translate(${200 + t * 700} ${380 - Math.sin(t * Math.PI) * 160 + i * 20}) rotate(${t * 220})`} opacity={1 - t}>
                <rect x={-50} y={-60} width={100} height={120} fill={palette.parchment} stroke={INK} strokeWidth={4} />
                <rect x={-50} y={-60} width={100} height={26} fill={palette.crimson} stroke={INK} strokeWidth={4} />
              </g>
            );
          })}
        </Svg>
        <Glow x={900} y={950} r={300} color="#FF9A4A" intensity={0.5} />
      </Cam>
      <Vignette strength={0.65} />
    </AbsoluteFill>
  );
};

// ---------- 18. Then the twist: heading home at dusk ----------
export const HomeDusk: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const scroll = f * 3;
  return (
    <AbsoluteFill style={{background: "#C8607A"}}>
      <Cam dur={dur} from={1.12} to={1.02}>
        <Svg>
          <DaySky frame={f} width={W} height={H} sunX={220} sunY={820} id="hd" dusk={1} />
          <Dune y={930} width={W} height={H} color="#B5604A" crest="#F6A25A" amp={40} seed="hd1" shift={-scroll * 0.3} />
          {new Array(5).fill(0).map((_, i) => {
            const x = W + 100 - (((i * 260 + scroll) % (W + 400)));
            return <Camel key={i} x={x} y={1080} scale={0.5} frame={f} offset={i * 9} facing={-1} color="#5A3A3A" />;
          })}
          <Dune y={1200} width={W} height={H} color="#8A3E3A" crest="#D8704A" amp={60} seed="hd2" shift={-scroll} />
          <SandDrift frame={f} width={W} y0={1100} y1={1500} color="#FFD0A0" />
        </Svg>
        <Glow x={220} y={820} r={520} color="#FFB070" intensity={0.55} />
      </Cam>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};

// ---------- 19. He ran out of money: an empty sack ----------
export const EmptySack: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const empty = beats.empty ?? Math.round(dur * 0.55);
  const tip = interpolate(f, [empty - 16, empty - 4], [0, 1], {...clamp, easing: easeOut});
  const shocked = f > empty;
  const moth = interpolate(f, [empty, dur], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: "#7A3E5A"}}>
      <Cam dur={dur} from={1.04} to={1.14} origin="50% 40%">
        <Svg>
          <DaySky frame={f} width={W} height={H} sunX={900} sunY={980} id="es" dusk={1} />
          <Dune y={1120} width={W} height={H} color="#9A4E46" crest="#D8704A" amp={30} seed="es1" />
          <Character
            x={440}
            y={1240}
            scale={1.7}
            expression={shocked ? "shocked" : "neutral"}
            blink={shocked ? 0 : blinkAt(f, 5)}
            look={0.6}
            pose={{armFrontUpper: 130, armFrontLower: 10, armBackUpper: 110, armBackLower: 30, headTilt: shocked ? 8 : 0, bob: breathe(f)}}
            outfit={MUSA}
          />
          <g transform={`translate(700 ${560 - tip * 30}) rotate(${180 * tip})`}>
            <Sack x={0} y={70} scale={1} full={0.15} gold={false} />
          </g>
          {/* a puff of dust and a moth */}
          {moth > 0 && (
            <g>
              {[0, 1, 2].map((i) => (
                <circle key={i} cx={700 + (i - 1) * 30} cy={660 + moth * 60} r={20 + moth * 40} fill="#E8D2B8" opacity={0.6 * (1 - moth)} />
              ))}
              <g transform={`translate(${700 + Math.sin(f / 3) * 40 + moth * 120} ${640 - moth * 260})`}>
                <ellipse cx={0} cy={0} rx={6} ry={14} fill="#6A5A4A" stroke={INK} strokeWidth={3} />
                <path d={`M 0 0 Q -30 ${-20 + Math.sin(f) * 12} -34 6 Z M 0 0 Q 30 ${-20 + Math.sin(f) * 12} 34 6 Z`} fill="#BFAE96" stroke={INK} strokeWidth={3} />
              </g>
            </g>
          )}
        </Svg>
        <Glow x={900} y={980} r={460} color="#FFB070" intensity={0.4} />
      </Cam>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};

// ---------- 20. Borrowing from Egyptian merchants, at high interest ----------
export const Borrow: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const sign = beats.sign ?? Math.round(dur * 0.6);
  const slide = interpolate(f, [4, 22], [0, 1], {...clamp, easing: easeOut});
  const stamp = interpolate(f, [sign, sign + 6], [0, 1], clamp);
  const abacus = Math.floor(f / 4) % 5;
  return (
    <AbsoluteFill style={{background: "#3A2416"}}>
      <Cam dur={dur} from={1.02} to={1.1}>
        <Svg>
          <rect width={W} height={H} fill="#5A3A26" />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${60 + i * 340} 1040 L ${60 + i * 340} 420 Q ${200 + i * 340} 260 ${340 + i * 340} 420 L ${340 + i * 340} 1040 Z`} fill="#6E4A30" stroke={INK} strokeWidth={6} />
          ))}
          {/* shelves of coin bags behind the merchant */}
          {[0, 1, 2, 3].map((i) => (
            <Sack key={i} x={700 + (i % 2) * 150} y={560 + Math.floor(i / 2) * 200} scale={0.45} />
          ))}
          <Character x={780} y={1100} scale={1.4} facing={-1} expression={stamp > 0.5 ? "laugh" : "smug"} blink={blinkAt(f, 14)} pose={{armFrontUpper: 70, armFrontLower: 40, bob: breathe(f)}} outfit={MERCHANT} />
          <Character x={280} y={1120} scale={1.4} expression={stamp > 0.5 ? "sad" : "thinking"} blink={blinkAt(f, 44)} look={0.6} pose={{armFrontUpper: 50, armFrontLower: 50, headTilt: 4, bob: breathe(f, 10)}} outfit={MUSA} />
          {/* table */}
          <rect x={60} y={980} width={960} height={70} rx={14} fill="#8A5A2E" stroke={INK} strokeWidth={7} />
          {/* abacus */}
          <g transform="translate(860 900)">
            <rect x={-90} y={-70} width={180} height={140} rx={10} fill="none" stroke={INK} strokeWidth={8} />
            {[0, 1, 2].map((r) => (
              <g key={r}>
                <line x1={-86} y1={-36 + r * 36} x2={86} y2={-36 + r * 36} stroke={INK} strokeWidth={4} />
                {[0, 1, 2, 3].map((b) => (
                  <circle key={b} cx={-60 + b * 26 + (b < abacus - r ? 50 : 0)} cy={-36 + r * 36} r={11} fill={palette.crimson} stroke={INK} strokeWidth={3} />
                ))}
              </g>
            ))}
          </g>
          {/* the loan: a small stack of coins slides across */}
          {[0, 1, 2].map((i) => (
            <Coin key={i} x={640 - slide * 250} y={960 - i * 14} r={30} />
          ))}
          {/* the contract */}
          <g transform="translate(540 700) rotate(-3)">
            <rect x={-130} y={-150} width={260} height={300} fill={palette.parchment} stroke={INK} strokeWidth={6} />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <line key={i} x1={-100} y1={-110 + i * 34} x2={i === 5 ? 20 : 100} y2={-110 + i * 34} stroke={palette.inkBrown} strokeWidth={4} opacity={0.7} />
            ))}
            {stamp > 0 && (
              <g transform={`translate(50 90) scale(${interpolate(stamp, [0, 0.5, 1], [1.8, 0.9, 1])})`} opacity={stamp}>
                <circle r={52} fill={palette.crimson} stroke={INK} strokeWidth={6} />
                <text y={14} textAnchor="middle" fontFamily={fonts.label} fontWeight={900} fontSize={40} fill="#FFFFFF">
                  %
                </text>
              </g>
            )}
          </g>
        </Svg>
        <Glow x={540} y={700} r={420} color="#FFB347" intensity={0.4} />
      </Cam>
      <Vignette strength={0.6} />
    </AbsoluteFill>
  );
};

// ---------- 21. Button: he made gold cheap... then borrowed it back ----------
export const Button: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const back = beats.back ?? Math.round(dur * 0.4);
  const toss = interpolate(f, [back - 4, back + 14], [0, 1], {...clamp, easing: easeOut});
  const walkX = lerp(f, 0, dur, 380, 300);
  return (
    <AbsoluteFill style={{background: "#C8607A"}}>
      <Cam dur={dur} from={1.16} to={1.0} dy={20}>
        <Svg>
          <DaySky frame={f} width={W} height={H} sunX={820} sunY={760} id="bt" dusk={1} />
          <Skyline y={980} width={W} color="#7A4A5A" seed="bt1" scale={0.9} windows="#FFD08A" />
          <Skyline y={1060} width={W} color="#9A5A5A" seed="bt2" scale={1.1} windows="#FFD08A" />
          <rect x={0} y={1060} width={W} height={H - 1060} fill="#8A4E46" stroke={INK} strokeWidth={5} />
          <Stall x={820} y={1260} w={360} color="#2F7A8A" frame={f} />
          <GoldPile x={820} y={1134} w={220} seed="bt" frame={f} />
          <Character x={760} y={1080} scale={0.9} facing={-1} expression="smug" blink={blinkAt(f, 9)} pose={{armFrontUpper: 100 * toss, armFrontLower: -20 * toss, bob: breathe(f)}} outfit={MERCHANT} />
          <Character x={walkX} y={1250} scale={1.3} facing={-1} expression={toss > 0.9 ? "happy" : "sad"} blink={blinkAt(f, 27)} pose={{...walkPose(f, 0.8), armFrontUpper: toss > 0.9 ? 140 : 20}} outfit={MUSA} />
          {toss > 0 && toss < 1 && <Coin x={740 - toss * (740 - walkX - 60)} y={900 - Math.sin(toss * Math.PI) * 320} r={34} spin={toss * 12} />}
          {toss >= 1 && <Coin x={walkX - 20 + 90} y={710} r={30} glint={0.9} />}
          <Sparkles x={walkX + 70} y={700} t={interpolate(f, [back + 14, back + 30], [0, 1], clamp)} seed="btsp" spread={120} />
        </Svg>
        <Glow x={820} y={760} r={520} color="#FFB070" intensity={0.5} />
      </Cam>
      <PaperTexture opacity={0.12} seed={9} />
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};
