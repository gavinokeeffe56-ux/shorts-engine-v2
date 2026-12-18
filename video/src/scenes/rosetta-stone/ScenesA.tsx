import React from "react";
import {AbsoluteFill, interpolate, random, useCurrentFrame} from "remotion";
import {Character, blinkAt, breathe, walkPose, type Outfit} from "../../components/Character";
import {ParchmentMap} from "../../components/ParchmentMap";
import {Glow, PaperTexture, Vignette} from "../../components/Finish";
import {DaySky, SKIN_MID, SandDrift} from "../../components/Desert";
import {Brick, MudFort, Nile, Palm, RosettaStone, TricolorFlag, MUD} from "../../components/Egypt";
import {Clouds, SeaLayer} from "../../components/Sea";
import {INK, fonts, palette} from "../../style/theme";
import {Cam, H, Svg, W, clamp, easeOut, lerp, type SceneProps} from "../armada/kit";

// ---------- cast ----------
export const FR_SOLDIER: Outfit = {coat: "#2B4C9A", coatTrim: "#C2362B", hat: "tricorn", hatColor: "#1C1C24", skin: "#F1D2B4"};
export const FR_OFFICER: Outfit = {coat: "#22397A", coatTrim: palette.gold, hat: "plumed", hatColor: "#1C1C24", beard: "mustache", skin: "#F1D2B4"};
export const LABOURER: Outfit = {coat: "#E9DFC8", coatTrim: "#B8A27A", hat: "turban", hatColor: "#F6F0E0", skin: SKIN_MID};
export const BR_OFFICER: Outfit = {coat: "#B8322A", coatTrim: "#F2E6C8", hat: "tricorn", hatColor: "#1C1C24", skin: "#F4D6BC"};

// Dust motes drifting in a light beam.
export const Dust: React.FC<{frame: number; x0?: number; x1?: number; y0?: number; y1?: number; count?: number; color?: string}> = ({
  frame,
  x0 = 0,
  x1 = W,
  y0 = 0,
  y1 = H,
  count = 40,
  color = "#FFE9B0",
}) => (
  <g>
    {new Array(count).fill(0).map((_, i) => {
      const bx = x0 + random(`dx${i}`) * (x1 - x0);
      const by = y0 + random(`dy${i}`) * (y1 - y0);
      const x = bx + Math.sin(frame / 40 + i) * 30;
      const y = by - ((frame * (0.4 + random(`dv${i}`) * 0.6)) % 200);
      return <circle key={i} cx={x} cy={y} r={2 + random(`dr${i}`) * 3} fill={color} opacity={0.25 + 0.3 * Math.sin(frame / 10 + i) ** 2} />;
    })}
  </g>
);

// ---------- 1. The stone in a dark void, a beam of light; glyphs flicker unread ----------
export const StoneReveal: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const beam = lerp(f, 0, 18, 0, 1, easeOut);
  const pulse = 0.5 + 0.5 * Math.sin(f / 9);
  return (
    <AbsoluteFill style={{background: "#120E0A"}}>
      <Cam dur={dur} from={1.16} to={1.02} dy={30}>
        <Svg>
          <defs>
            <linearGradient id="sr-beam" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FFE2A0" stopOpacity={0.55} />
              <stop offset="1" stopColor="#FFE2A0" stopOpacity={0} />
            </linearGradient>
          </defs>
          <path d={`M 400 0 L 680 0 L 960 1500 L 120 1500 Z`} fill="url(#sr-beam)" opacity={beam * 0.7} />
          <ellipse cx={540} cy={1210} rx={420} ry={60} fill="#000" opacity={0.5} />
          <RosettaStone x={540} y={760} s={1.02} frame={f} lit={{hiero: pulse * 0.4, demotic: 0, greek: 0}} id="sr" />
          {/* question marks hovering over the hieroglyphs: unread */}
          {[0, 1, 2].map((i) => {
            const t = interpolate(f, [14 + i * 8, 24 + i * 8], [0, 1], clamp);
            return (
              <text key={i} x={[150, 940, 930][i]} y={[560, 470, 900][i] - Math.sin(f / 10 + i) * 12} textAnchor="middle" fontFamily={fonts.label} fontWeight={900} fontSize={90} fill={palette.gold} stroke={INK} strokeWidth={8} paintOrder="stroke" opacity={t}>
                ?
              </text>
            );
          })}
          <Dust frame={f} x0={200} x1={880} y0={200} y1={1400} count={46} />
        </Svg>
        <Glow x={540} y={520} r={420} color="#FFD58A" intensity={0.25 + beam * 0.2} />
      </Cam>
      <Vignette strength={0.7} />
    </AbsoluteFill>
  );
};

// ---------- 2. Fort near Rashid, July 1799: hazy heat, soldiers rebuilding ----------
export const FortRashid: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: "#E8C48A"}}>
      <Cam dur={dur} from={1.04} to={1.12} dx={-30}>
        <Svg>
          <DaySky frame={f} width={W} height={H} sunX={820} sunY={300} id="fr" />
          <rect width={W} height={H} fill="#F2D49A" opacity={0.25} />
          <Nile y={1000} width={W} h={90} frame={f} />
          <Palm x={90} y={1010} s={0.9} frame={f} seed={1} />
          <Palm x={980} y={1000} s={0.75} frame={f} seed={2} />
          <Palm x={890} y={1010} s={0.6} frame={f} seed={3} />
          <rect x={0} y={1080} width={W} height={H - 1080} fill="#D9AE72" stroke={INK} strokeWidth={5} />
          <MudFort x={150} y={1100} w={780} h={330} seed="fr" />
          {/* corner tower */}
          <rect x={120} y={640} width={170} height={460} fill={MUD.light} stroke={INK} strokeWidth={7} />
          <rect x={110} y={610} width={190} height={50} fill={MUD.wall} stroke={INK} strokeWidth={7} />
          <TricolorFlag x={205} y={380} frame={f} s={0.9} />
          {/* scaffolding */}
          <g stroke="#6A4A2A" strokeWidth={12} strokeLinecap="round">
            <path d="M 620 1100 L 620 720 M 820 1100 L 820 720 M 600 840 L 840 840 M 600 960 L 840 960" />
          </g>
          <rect x={600} y={830} width={240} height={20} fill="#8A6A40" stroke={INK} strokeWidth={4} />
          {/* workers */}
          <Character x={700} y={830} scale={0.75} outfit={FR_SOLDIER} holding="axe" frame={f} blink={blinkAt(f, 3)} pose={{armFrontUpper: 110 + Math.sin(f / 4) * 50, armFrontLower: -40, bob: breathe(f)}} />
          <Character x={420} y={1330} scale={1.05} outfit={FR_SOLDIER} holding="axe" frame={f} blink={blinkAt(f, 11)} pose={{armFrontUpper: 120 + Math.sin(f / 4 + 1.5) * 55, armFrontLower: -30, bodyLean: 6, bob: breathe(f, 4)}} />
          <Character x={760} y={1360} scale={1.0} facing={-1} outfit={LABOURER} frame={f} blink={blinkAt(f, 20)} pose={{...walkPose(f, 0.8), armFrontUpper: 60, armBackUpper: 60}} />
          <Brick x={560} y={1400} rot={8} />
          <Brick x={630} y={1420} rot={-6} />
          <SandDrift frame={f} width={W} y0={1100} y1={1500} count={20} color="#F6DDA8" />
        </Svg>
        <Glow x={820} y={300} r={420} color="#FFE7A8" intensity={0.5} />
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};

// ---------- 3. Bricks fall away and a dark stone corner appears in the wall ----------
export const WallFind: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const spot = beats.spot ?? Math.round(dur * 0.6);
  const fall = interpolate(f, [4, spot], [0, 1], clamp);
  const seen = f > spot - 4;
  return (
    <AbsoluteFill style={{background: "#C9925A"}}>
      <Cam dur={dur} from={1.0} to={1.1} dy={-20} shake={f < spot ? 2 : 0}>
        <Svg>
          <rect width={W} height={H} fill={MUD.wall} />
          {/* brick wall */}
          {new Array(26).fill(0).map((_, r) =>
            new Array(9).fill(0).map((__, c) => {
              const bx = c * 130 + (r % 2) * 65 - 40;
              const by = r * 62 + 40;
              const inHole = Math.hypot(bx + 60 - 540, (by - 760) * 1.25) < 300;
              if (inHole) return null;
              return <rect key={`${r}-${c}`} x={bx} y={by} width={122} height={54} rx={5} fill={random(`wb${r}${c}`) > 0.5 ? MUD.light : MUD.wall} stroke={MUD.deep} strokeWidth={4} />;
            }),
          )}
          {/* the hole with the stone inside */}
          <ellipse cx={540} cy={760} rx={300} ry={240} fill="#3A2A1A" stroke={INK} strokeWidth={8} />
          <g opacity={interpolate(f, [spot - 18, spot], [0.5, 1], clamp)}>
            <RosettaStone x={600} y={860} s={0.62} rot={-4} frame={f} id="wf" lit={{hiero: seen ? 0.3 : 0}} />
          </g>
          {/* rubble around the hole: covers stone until bricks fall */}
          {new Array(10).fill(0).map((_, i) => {
            const t0 = (i / 10) * 0.9;
            const k = interpolate(fall, [t0, t0 + 0.25], [0, 1], clamp);
            const sx = 360 + (i % 5) * 90;
            const sy = 600 + Math.floor(i / 5) * 140;
            return <Brick key={i} x={sx + k * (i % 2 ? 60 : -60)} y={sy + k * k * 1200} rot={k * (i % 2 ? 120 : -140)} s={1.6} />;
          })}
          {/* labourer's hand and lantern-ish pointing finger, soldier peeking */}
          <Character x={210} y={1460} scale={1.25} outfit={LABOURER} expression={seen ? "shocked" : "determined"} look={0.6} blink={blinkAt(f, 6)} pose={{armFrontUpper: seen ? 140 : 100, armFrontLower: seen ? 0 : -40, bob: breathe(f)}} />
          <Character x={880} y={1480} scale={1.15} facing={-1} outfit={FR_SOLDIER} expression={seen ? "shocked" : "neutral"} look={0.5} blink={blinkAt(f, 14)} pose={{armFrontUpper: seen ? 60 : 20, bob: breathe(f, 5)}} />
          <SandDrift frame={f} width={W} y0={500} y1={1100} count={26} color="#F2CF92" />
        </Svg>
        <Glow x={560} y={760} r={340} color="#FFD58A" intensity={seen ? 0.45 : 0.15} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 4-6. The three bands, each lit in turn, with a different framing ----------
const BandsBase: React.FC<{dur: number; band: "hiero" | "demotic" | "greek"; hit: number; children?: React.ReactNode; from: number; to: number; dy: number; bg: string}> = ({
  dur,
  band,
  hit,
  children,
  from,
  to,
  dy,
  bg,
}) => {
  const f = useCurrentFrame();
  const on = interpolate(f, [hit - 4, hit + 6], [0, 1], {...clamp, easing: easeOut});
  const lit = {hiero: band === "hiero" ? on : 0, demotic: band === "demotic" ? on : 0, greek: band === "greek" ? on : 0};
  return (
    <AbsoluteFill style={{background: bg}}>
      <Cam dur={dur} from={from} to={to} dy={dy}>
        <Svg>
          <rect width={W} height={H} fill={bg} />
          <Dust frame={f} count={30} color="#F6DDA8" />
          <RosettaStone x={470} y={800} s={1.08} frame={f} lit={lit} labels={from < 1 ? 1 : 0} id="bd" />
          {children}
        </Svg>
      </Cam>
      <PaperTexture opacity={0.12} seed={7} />
      <Vignette strength={0.6} />
      {from >= 1 && (
        <Svg>
          <g transform={`translate(540 1120) scale(${0.7 + on * 0.3})`} opacity={on}>
            <rect x={-230} y={-62} width={460} height={100} rx={14} fill="#140F0A" stroke={palette.gold} strokeWidth={6} />
            <text x={0} y={10} textAnchor="middle" fontFamily={fonts.label} fontWeight={900} fontSize={60} fill={palette.gold}>
              {band === "demotic" ? "DEMOTIC" : "GREEK"}
            </text>
          </g>
        </Svg>
      )}
    </AbsoluteFill>
  );
};

export const BandsHiero: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const hit = beats.hiero ?? Math.round(dur * 0.5);
  // three bars count in before the hieroglyphs light
  return (
    <BandsBase dur={dur} band="hiero" hit={hit} from={0.92} to={1.0} dy={40} bg="#2A2018">
      {[0, 1, 2].map((i) => {
        const t = interpolate(f, [4 + i * 7, 10 + i * 7], [0, 1], {...clamp, easing: easeOut});
        const yy = [-250, -20, 240][i] + 800;
        return <circle key={i} cx={150} cy={yy} r={44 * t} fill={palette.crimson} stroke={INK} strokeWidth={6} />;
      })}
      {[0, 1, 2].map((i) => (
        <text key={`n${i}`} x={150} y={[-250, -20, 240][i] + 816} textAnchor="middle" fontFamily={fonts.label} fontWeight={900} fontSize={46} fill={palette.white} opacity={interpolate(f, [8 + i * 7, 12 + i * 7], [0, 1], clamp)}>
          {i + 1}
        </text>
      ))}
    </BandsBase>
  );
};

export const BandsDemotic: React.FC<SceneProps> = ({dur}) => {
  return (
    <BandsBase dur={dur} band="demotic" hit={2} from={1.25} to={1.32} dy={-60} bg="#2A2018">
    </BandsBase>
  );
};

export const BandsGreek: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <BandsBase dur={dur} band="greek" hit={2} from={1.22} to={1.3} dy={-300} bg="#2A2018">
      {/* scholar's reading glass sweeping the Greek */}
      <g transform={`translate(${380 + Math.sin(f / 14) * 120} 1080)`}>
        <circle r={90} fill="#FFF6D8" fillOpacity={0.18} stroke={INK} strokeWidth={10} />
        <circle r={90} fill="none" stroke={palette.gold} strokeWidth={5} />
        <path d="M 64 64 L 150 150" stroke="#5A3A22" strokeWidth={22} strokeLinecap="round" />
        <path d="M 64 64 L 150 150" stroke={INK} strokeWidth={6} strokeLinecap="round" opacity={0.4} />
      </g>
    </BandsBase>
  );
};

// ---------- 7. The Greek band becomes a golden key and turns in the hieroglyph lock ----------
export const GreekKey: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const key = beats.key ?? Math.round(dur * 0.55);
  const rise = interpolate(f, [key - 16, key + 2], [0, 1], {...clamp, easing: easeOut});
  const turn = interpolate(f, [key + 4, key + 12], [0, 90], {...clamp, easing: easeOut});
  const open = f > key + 10;
  return (
    <AbsoluteFill style={{background: "#1E1812"}}>
      <Cam dur={dur} from={1.0} to={1.08}>
        <Svg>
          <RosettaStone x={540} y={820} s={0.95} frame={f} lit={{greek: 1 - rise * 0.6, hiero: open ? 1 : 0, demotic: open ? 0.6 : 0}} id="gk" />
          {/* keyhole in the hieroglyph band */}
          <g transform="translate(540 560)">
            <circle r={44} fill="#0E0A06" stroke={palette.gold} strokeWidth={6} />
            <path d="M -16 20 L 16 20 L 8 90 L -8 90 Z" fill="#0E0A06" stroke={palette.gold} strokeWidth={6} />
          </g>
          {/* the key */}
          <g transform={`translate(540 ${lerp(rise, 0, 1, 1120, 600)}) rotate(${-90 + turn})`} opacity={interpolate(f, [key - 18, key - 12], [0, 1], clamp)}>
            <circle cx={0} cy={180} r={70} fill={palette.gold} stroke={INK} strokeWidth={9} />
            <circle cx={0} cy={180} r={30} fill="#1E1812" stroke={INK} strokeWidth={6} />
            <rect x={-18} y={-20} width={36} height={150} fill={palette.gold} stroke={INK} strokeWidth={8} />
            <rect x={18} y={-10} width={40} height={24} fill={palette.gold} stroke={INK} strokeWidth={7} />
            <rect x={18} y={30} width={28} height={22} fill={palette.gold} stroke={INK} strokeWidth={7} />
            <text x={0} y={192} textAnchor="middle" fontFamily="'DejaVu Serif', serif" fontWeight={700} fontSize={44} fill={INK}>
              Α
            </text>
          </g>
          {open &&
            new Array(12).fill(0).map((_, i) => {
              const a = (i / 12) * Math.PI * 2;
              const k = interpolate(f, [key + 10, key + 24], [0, 1], clamp);
              return <path key={i} d={`M ${540 + Math.cos(a) * 80} ${560 + Math.sin(a) * 80} L ${540 + Math.cos(a) * (120 + k * 160)} ${560 + Math.sin(a) * (120 + k * 160)}`} stroke={palette.gold} strokeWidth={10} strokeLinecap="round" opacity={1 - k} />;
            })}
        </Svg>
        <Glow x={540} y={560} r={380} color="#FFD46A" intensity={open ? 0.6 : 0.2} />
      </Cam>
      <Vignette strength={0.6} />
    </AbsoluteFill>
  );
};

// ---------- 8. French soldiers crate the stone; a white flag goes up over the fort ----------
export const FrenchCrate: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const flag = interpolate(f, [dur * 0.35, dur * 0.8], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#E2B67A"}}>
      <Cam dur={dur} from={1.1} to={1.02} dx={20}>
        <Svg>
          <DaySky frame={f} width={W} height={H} sunX={260} sunY={420} id="fc" dusk={0.6} />
          <MudFort x={-40} y={980} w={1160} h={260} seed="fc" />
          <TricolorFlag x={760} y={720 - flag * 260} frame={f} s={0.8} white />
          <rect x={0} y={980} width={W} height={H - 980} fill="#CFA066" stroke={INK} strokeWidth={5} />
          {/* crate with the stone half inside */}
          <g transform="translate(540 1230)">
            <RosettaStone x={0} y={-150} s={0.42} frame={f} id="fcs" />
            <rect x={-170} y={-120} width={340} height={220} fill="#9A6A3A" stroke={INK} strokeWidth={8} />
            {[0, 1, 2].map((i) => (
              <rect key={i} x={-170} y={-110 + i * 70} width={340} height={14} fill="#7A4E26" />
            ))}
            <text x={0} y={40} textAnchor="middle" fontFamily={fonts.label} fontWeight={900} fontSize={40} fill="#3A2414" opacity={0.8}>
              FRAGILE
            </text>
          </g>
          <Character x={250} y={1400} scale={1.1} outfit={FR_SOLDIER} expression="sad" blink={blinkAt(f, 2)} look={0.5} pose={{armFrontUpper: 70, armFrontLower: 30, bob: breathe(f)}} />
          <Character x={830} y={1410} scale={1.15} facing={-1} outfit={FR_OFFICER} expression="sad" blink={blinkAt(f, 9)} pose={{armFrontUpper: 40, headTilt: -8, bob: breathe(f, 3)}} />
        </Svg>
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 9. 1801: on the quay at Alexandria, the stone goes to a British officer ----------
export const Handover: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const hand = beats.hand ?? Math.round(dur * 0.6);
  const slide = interpolate(f, [hand - 14, hand + 6], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#8CC0D8"}}>
      <Cam dur={dur} from={1.06} to={1.0}>
        <Svg>
          <DaySky frame={f} width={W} height={H} sunX={880} sunY={360} id="ho" />
          <Clouds frame={f} width={W} y={300} colors={["#FFFFFF", "#E8F0F4"]} opacity={0.6} />
          <SeaLayer frame={f} width={W} y={880} height={260} color="#3E86A8" amp={10} len={160} speed={0.08} highlight="#8CC8E0" />
          {/* British ship sails on the horizon */}
          <g transform={`translate(${860 + Math.sin(f / 30) * 6} 860)`}>
            <path d="M -90 0 L 90 0 L 70 40 L -70 40 Z" fill="#5A3A22" stroke={INK} strokeWidth={6} />
            <path d="M 0 0 L 0 -170 M -40 -20 L 40 -20" stroke={INK} strokeWidth={6} />
            <path d="M 4 -160 Q 60 -100 4 -40 Z" fill="#F4EEDC" stroke={INK} strokeWidth={5} />
            <path d="M -4 -150 Q -50 -100 -4 -50 Z" fill="#F4EEDC" stroke={INK} strokeWidth={5} />
          </g>
          {/* stone quay */}
          <rect x={0} y={1120} width={W} height={H - 1120} fill="#C9B08A" stroke={INK} strokeWidth={6} />
          {new Array(8).fill(0).map((_, i) => (
            <path key={i} d={`M ${i * 140} 1120 L ${i * 140 + 40} 1500`} stroke="#A88E68" strokeWidth={4} />
          ))}
          <TricolorFlag x={130} y={760} frame={f} s={0.7} white />
          {/* the stone on a hand cart sliding right */}
          <g transform={`translate(${lerp(slide, 0, 1, 380, 640)} 1250)`}>
            <RosettaStone x={0} y={-120} s={0.36} frame={f} id="hos" />
            <rect x={-130} y={-30} width={260} height={40} fill="#7A5230" stroke={INK} strokeWidth={6} />
            <circle cx={-90} cy={26} r={28} fill="#5A3A22" stroke={INK} strokeWidth={6} />
            <circle cx={90} cy={26} r={28} fill="#5A3A22" stroke={INK} strokeWidth={6} />
          </g>
          <Character x={200} y={1440} scale={1.15} outfit={FR_OFFICER} expression="sad" blink={blinkAt(f, 4)} look={0.6} pose={{armFrontUpper: 80 + slide * 20, armFrontLower: -10, bob: breathe(f)}} />
          <Character x={890} y={1440} scale={1.15} facing={-1} outfit={BR_OFFICER} expression={slide > 0.6 ? "smug" : "neutral"} blink={blinkAt(f, 12)} look={0.4} pose={{armFrontUpper: 70 + slide * 30, armFrontLower: -20, bob: breathe(f, 6)}} />
        </Svg>
        <Glow x={880} y={360} r={360} color="#FFF1C2" intensity={0.45} />
      </Cam>
      <Vignette strength={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 10. The race: London vs Paris on a parchment map ----------
export const RaceMap: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const p = lerp(f, 2, dur - 6, 0, 1);
  return (
    <AbsoluteFill style={{background: palette.parchment}}>
      <Cam dur={dur} from={1.02} to={1.12} dy={-20}>
        <div style={{position: "absolute", left: 40, top: 250, width: 1000, height: 1150}}>
          <ParchmentMap
            width={1000}
            height={1150}
            bounds={[
              [-8, 47],
              [5, 54.5],
            ]}
            frame={f}
            labels={[
              {text: "ENGLAND", at: [-1.8, 52.6], size: 44},
              {text: "FRANCE", at: [2.2, 47.9], size: 44},
              {text: "Channel", at: [-2.6, 50.1], size: 30, italic: true},
            ]}
            pins={[
              {at: [-0.13, 51.5], label: "London", appearAt: 0},
              {at: [2.35, 48.86], label: "Paris", appearAt: 0},
            ]}
            arrows={[
              {from: [-0.13, 51.5], to: [0.9, 50.3], progress: p, bend: 0.2},
              {from: [2.35, 48.86], to: [1.3, 50.1], progress: p, bend: -0.2},
            ]}
          />
        </div>
        <Svg>
          {/* finish flag in the channel */}
          <g transform={`translate(560 ${840 + Math.sin(f / 8) * 6}) scale(${0.6 + p * 0.4})`} opacity={p}>
            <rect x={-4} y={-120} width={8} height={130} fill={INK} />
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3, 4].map((c) => <rect key={`${r}${c}`} x={4 + c * 18} y={-120 + r * 18} width={18} height={18} fill={(r + c) % 2 ? INK : palette.white} />),
            )}
          </g>
          <text x={540} y={230} textAnchor="middle" fontFamily={fonts.label} fontWeight={900} fontSize={60} fill={palette.crimson} stroke={INK} strokeWidth={4} paintOrder="stroke" opacity={interpolate(f, [6, 14], [0, 1], clamp)}>
            THE RACE TO READ IT
          </text>
        </Svg>
      </Cam>
      <PaperTexture opacity={0.25} seed={3} />
      <Vignette strength={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 2a. Map: the Nile delta, a pin at Rashid ----------
export const DeltaMap: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const pin = interpolate(f, [6, 16], [0, 1], clamp);
  const p = lerp(f, 4, dur - 4, 0, 1);
  return (
    <AbsoluteFill style={{background: palette.parchment}}>
      <Cam dur={dur} from={1.0} to={1.14} dx={60} dy={60} origin="35% 40%">
        <div style={{position: "absolute", left: 40, top: 300, width: 1000, height: 1100}}>
          <ParchmentMap
            width={1000}
            height={1100}
            bounds={[
              [28.6, 29.6],
              [33.4, 31.9],
            ]}
            frame={f}
            route={[
              [31.2, 30.06],
              [30.9, 30.6],
              [30.6, 31.1],
              [30.42, 31.4],
            ]}
            progress={p}
            labels={[
              {text: "Mediterranean Sea", at: [31.2, 31.75], size: 40, italic: true},
              {text: "EGYPT", at: [29.5, 30.3], size: 56},
              {text: "Nile", at: [31.05, 30.45], size: 34, italic: true},
            ]}
            pins={[
              {at: [30.42, 31.4], label: "Rashid", appearAt: 0},
              {at: [31.24, 30.04], label: "Cairo", appearAt: 0},
            ]}
            pinProgress={pin}
          />
        </div>
      </Cam>
      <PaperTexture opacity={0.25} seed={9} />
      <Vignette strength={0.4} />
    </AbsoluteFill>
  );
};
