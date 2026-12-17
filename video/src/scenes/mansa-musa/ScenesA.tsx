import React from "react";
import {AbsoluteFill, interpolate, random, useCurrentFrame} from "remotion";
import {Character, blinkAt, breathe, walkPose, type Outfit} from "../../components/Character";
import {ParchmentMap} from "../../components/ParchmentMap";
import {Glow, PaperTexture, Vignette} from "../../components/Finish";
import {Balance, Camel, Coin, DaySky, Dune, GoldPile, SAND, SKIN_DARK, SKIN_MID, SKIN_WARM, Sack, SandDrift, Skyline, Sparkles, Stall} from "../../components/Desert";
import {INK, fonts, palette} from "../../style/theme";
import {Cam, H, Svg, W, clamp, easeOut, lerp, type SceneProps} from "../armada/kit";

// ---------- cast ----------
export const MUSA: Outfit = {coat: "#F3E7C6", coatTrim: palette.gold, hat: "crown", skin: SKIN_DARK};
export const FOLLOWER: Outfit = {coat: "#2F4C8A", coatTrim: "#1E3360", hat: "kufi", hatColor: "#F4EEDC", skin: SKIN_MID};
export const FOLLOWER2: Outfit = {coat: "#D8A23A", coatTrim: "#8A5A20", hat: "kufi", hatColor: "#2F4C8A", skin: SKIN_DARK};
export const OFFICIAL: Outfit = {coat: "#3E7A5A", coatTrim: "#24503A", hat: "turban", hatColor: "#F4EEDC", beard: "mustache", skin: SKIN_WARM};
export const MERCHANT: Outfit = {coat: "#8A3A6A", coatTrim: "#5A2244", hat: "turban", hatColor: "#E8C25A", beard: "pointed", skin: SKIN_WARM};
export const SCRIBE: Outfit = {coat: "#4A4A8A", coatTrim: "#2E2E5E", hat: "turban", hatColor: "#F4EEDC", beard: "full", skin: SKIN_WARM};

// Red price arrow sign, swinging down when `t` goes 0 -> 1.
const DownArrow: React.FC<{x: number; y: number; t: number; s?: number}> = ({x, y, t, s = 1}) => {
  const drop = interpolate(t, [0, 1], [-60, 0], clamp);
  return (
    <g transform={`translate(${x} ${y + drop}) scale(${s})`} opacity={interpolate(t, [0, 0.2], [0, 1], clamp)}>
      <path d="M -50 -120 L 50 -120 L 50 0 L 100 0 L 0 120 L -100 0 L -50 0 Z" fill={palette.crimson} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <path d="M -30 -100 L -30 10" stroke="#FFFFFF" strokeOpacity={0.35} strokeWidth={12} strokeLinecap="round" />
    </g>
  );
};

// A red stamp X over a panel.
const BigX: React.FC<{x: number; y: number; t: number; size?: number}> = ({x, y, t, size = 170}) => {
  if (t <= 0) return null;
  const sc = interpolate(t, [0, 0.4, 1], [1.8, 0.92, 1], clamp);
  return (
    <g transform={`translate(${x} ${y}) scale(${sc}) rotate(-6)`} opacity={interpolate(t, [0, 0.15], [0, 1], clamp)}>
      <path d={`M ${-size} ${-size} L ${size} ${size} M ${size} ${-size} L ${-size} ${size}`} stroke={INK} strokeWidth={62} strokeLinecap="round" />
      <path d={`M ${-size} ${-size} L ${size} ${size} M ${size} ${-size} L ${-size} ${size}`} stroke={palette.crimson} strokeWidth={42} strokeLinecap="round" />
    </g>
  );
};

// ---------- 1. Cairo market: gold pours in, the price arrow drops ----------
export const CairoGold: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const cheap = beats.cheap ?? Math.round(dur * 0.55);
  const pour = interpolate(f, [cheap - 10, cheap + 20], [0, 1], clamp);
  const arrow = interpolate(f, [cheap, cheap + 8], [0, 1], {...clamp, easing: easeOut});
  const shocked = f > cheap;
  return (
    <AbsoluteFill style={{background: "#8CC8EA"}}>
      <Cam dur={dur} from={1.12} to={1.02} dy={-20}>
        <Svg>
          <DaySky frame={f} width={W} height={H} sunX={860} sunY={330} id="cg" />
          <Skyline y={900} width={W} color="#D8B48A" seed="cg1" scale={0.8} />
          <Skyline y={1000} width={W} color="#E8C9A0" seed="cg2" windows="#7A4A2C" />
          <rect x={0} y={1000} width={W} height={H - 1000} fill="#D9B07A" stroke={INK} strokeWidth={5} />
          <Stall x={540} y={1260} w={640} color="#2F7A8A" frame={f} />
          <Character
            x={540}
            y={1210}
            scale={1.35}
            expression={shocked ? "shocked" : "happy"}
            blink={shocked ? 0 : blinkAt(f, 8)}
            look={shocked ? 0 : -0.3}
            pose={{armFrontUpper: shocked ? 120 : 40, armFrontLower: shocked ? -30 : 50, armBackUpper: shocked ? -120 : -30, armBackLower: shocked ? 30 : -40, bob: breathe(f)}}
            outfit={MERCHANT}
          />
          <rect x={220} y={1120} width={640} height={140} fill="#8A5A2E" stroke={INK} strokeWidth={6} />
          <GoldPile x={420} y={1124} w={220 + pour * 120} seed="cg" frame={f} />
          <GoldPile x={690} y={1124} w={160 + pour * 160} seed="cg2" frame={f} />
          {new Array(16).fill(0).map((_, i) => {
            const t0 = cheap - 12 + i * 2;
            const k = interpolate(f, [t0, t0 + 14], [0, 1], clamp);
            if (k <= 0 || k >= 1) return null;
            const cx = 300 + random(`cgx${i}`) * 480;
            return <Coin key={i} x={cx} y={200 + k * 900} r={30} spin={f / 3 + i} />;
          })}
          <DownArrow x={880} y={560} t={arrow} s={0.9} />
          <text x={880} y={392} textAnchor="middle" fontFamily={fonts.label} fontWeight={900} fontSize={54} fill={INK} opacity={arrow}>
            GOLD
          </text>
        </Svg>
        <Glow x={540} y={1100} r={380} color="#FFD46A" intensity={0.35 + pour * 0.35} />
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 2. Years pass over Cairo: the sun races across, the arrow stays down ----------
export const YearsPass: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const cycles = 3.2;
  const ph = (f / dur) * cycles;
  const p = ph % 1;
  const sunX = -100 + p * (W + 200);
  const sunY = 760 - Math.sin(p * Math.PI) * 520;
  const night = Math.max(0, Math.cos(p * Math.PI * 2)) * 0.0 + (p < 0.08 || p > 0.92 ? 0.5 : 0);
  return (
    <AbsoluteFill style={{background: "#3E8FD0"}}>
      <Cam dur={dur} from={1} to={1.06}>
        <Svg>
          <DaySky frame={f} width={W} height={H} sunX={sunX} sunY={sunY} id="yp" dusk={p < 0.12 || p > 0.88 ? 1 : 0} />
          <rect width={W} height={H} fill="#0E1A2B" opacity={night} />
          <Skyline y={1060} width={W} color="#B98E62" seed="yp1" scale={1.1} windows="#5A3A22" />
          <rect x={0} y={1060} width={W} height={H - 1060} fill="#C99A62" stroke={INK} strokeWidth={5} />
          {/* calendar years ticking on a wall banner */}
          <g transform="translate(250 470)">
            <rect x={-150} y={-120} width={300} height={240} rx={18} fill={palette.parchment} stroke={INK} strokeWidth={7} />
            <rect x={-150} y={-120} width={300} height={56} rx={18} fill={palette.crimson} stroke={INK} strokeWidth={7} />
            <text x={0} y={70} textAnchor="middle" fontFamily={fonts.label} fontWeight={900} fontSize={110} fill={INK}>
              {1324 + Math.min(12, Math.floor((f / dur) * 13))}
            </text>
          </g>
          <DownArrow x={850} y={500} t={1} s={0.75} />
        </Svg>
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 3. Wrong guesses: a new mine? a war? stamped out ----------
export const WrongGuesses: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const mine = beats.mine ?? 12;
  const war = beats.war ?? Math.round(dur * 0.6);
  const in2 = interpolate(f, [war - 14, war - 4], [1, 0], {...clamp, easing: easeOut});
  const swing = Math.sin(f / 4) * 30;
  return (
    <AbsoluteFill style={{background: "#2A1E14"}}>
      <PaperTexture opacity={0.25} seed={5} />
      <Cam dur={dur} from={1.02} to={1.08}>
        <Svg>
          {/* panel 1: a mine */}
          <g transform="translate(40 330)">
            <rect width={480} height={760} rx={24} fill="#7A5A3E" stroke={INK} strokeWidth={10} />
            <path d="M 40 760 L 40 260 Q 240 120 440 260 L 440 760 Z" fill="#5A3E28" stroke="#3A2618" strokeWidth={14} />
            <ellipse cx={240} cy={520} rx={170} ry={230} fill="#C98A4A" opacity={0.45} />
            <rect x={40} y={240} width={400} height={30} fill="#7A5230" stroke={INK} strokeWidth={5} />
            <rect x={60} y={260} width={26} height={500} fill="#7A5230" stroke={INK} strokeWidth={5} />
            <rect x={394} y={260} width={26} height={500} fill="#7A5230" stroke={INK} strokeWidth={5} />
            <circle cx={240} cy={300} r={16} fill={palette.fire} />
            <Character
              x={240}
              y={700}
              scale={0.95}
              expression="determined"
              blink={blinkAt(f, 3)}
              pose={{armFrontUpper: 110 + swing, armFrontLower: 20, armBackUpper: 90 + swing, armBackLower: 30, bodyLean: 6}}
              outfit={{coat: "#D8A23A", coatTrim: "#8A5A20", hat: "none", hair: "#2A1A10", skin: SKIN_WARM}}
              holding="axe"
            />
          </g>
          <Glow x={280} y={640} r={200} color="#FFB347" intensity={0.4} />
          <BigX x={280} y={710} t={interpolate(f, [mine, mine + 8], [0, 1], clamp)} />
          {/* panel 2: a war */}
          <g transform={`translate(${560 + in2 * 600} 330)`}>
            <rect width={480} height={760} rx={24} fill="#C9A27A" stroke={INK} strokeWidth={10} />
            <rect width={480} height={380} rx={24} fill="#E89A5A" />
            <rect y={380} width={480} height={380} fill="#B98A52" stroke={INK} strokeWidth={5} />
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <line x1={110 + i * 130} y1={250} x2={110 + i * 130} y2={700} stroke={INK} strokeWidth={10} />
                <path d={`M ${98 + i * 130} 250 L ${110 + i * 130} 200 L ${122 + i * 130} 250 Z`} fill="#B8C0C4" stroke={INK} strokeWidth={5} />
                <Character
                  x={80 + i * 130}
                  y={720}
                  scale={0.62}
                  expression="angry"
                  pose={{armFrontUpper: 70, armFrontLower: -40, bob: Math.sin(f / 5 + i) * 4}}
                  outfit={{coat: palette.crimson, coatTrim: "#7A1F1A", hat: "morion", skin: SKIN_WARM}}
                />
              </g>
            ))}
          </g>
          <BigX x={800} y={710} t={interpolate(f, [war + 2, war + 10], [0, 1], clamp)} />
        </Svg>
      </Cam>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};

// ---------- 4. One visitor: a lone rider on a dune crest ----------
export const OneVisitor: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const rx = lerp(f, 0, dur, 380, 560);
  return (
    <AbsoluteFill style={{background: SAND.light}}>
      <Cam dur={dur} from={1} to={1.18} origin="50% 42%">
        <Svg>
          <DaySky frame={f} width={W} height={H} sunX={600} sunY={720} id="ov" />
          <Dune y={1000} width={W} height={H} color={SAND.mid} crest="#FFE2A0" amp={50} seed="ov1" />
          <Dune y={860} width={W} height={H} color={SAND.light} crest="#FFF1C8" amp={30} seed="ov2" shift={200} />
          <Camel
            x={rx}
            y={880}
            scale={0.9}
            frame={f}
            walk={1}
            color="#7A4E2E"
            rider={
              <g transform="translate(-6 -250)">
                <Character x={0} y={0} scale={0.55} expression="neutral" pose={{legFrontUpper: 70, legBackUpper: 70, legFrontLower: -60, legBackLower: -60}} outfit={MUSA} />
              </g>
            }
          />
          <Dune y={1300} width={W} height={H} color={SAND.deep} crest="#F2C97A" amp={70} seed="ov3" shift={-100} />
          <SandDrift frame={f} width={W} y0={1150} y1={1600} />
        </Svg>
        <Glow x={600} y={720} r={520} color="#FFE6A0" intensity={0.55} />
      </Cam>
      <Vignette strength={0.4} />
    </AbsoluteFill>
  );
};

// Sudano-Sahelian mud-brick wall with protruding wooden beams (toron).
const MudWall: React.FC<{y: number; color?: string}> = ({y, color = "#B8784A"}) => (
  <g>
    <rect x={0} y={y} width={W} height={H - y} fill={color} stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} d={`M ${40 + i * 230} ${H} L ${40 + i * 230} ${y - 80} Q ${100 + i * 230} ${y - 150} ${160 + i * 230} ${y - 80} L ${160 + i * 230} ${H} Z`} fill="#A8683C" stroke={INK} strokeWidth={6} />
    ))}
    {new Array(5).fill(0).map((_, i) =>
      [0, 1, 2, 3].map((r) => <rect key={`${i}${r}`} x={150 + i * 230} y={y + 60 + r * 160} width={50} height={14} rx={6} fill="#5A3A22" stroke={INK} strokeWidth={4} />),
    )}
  </g>
);

// ---------- 5. Mansa Musa on his throne ----------
export const KingThrone: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const fan = Math.sin(f / 8) * 14;
  return (
    <AbsoluteFill style={{background: "#B8784A"}}>
      <Cam dur={dur} from={1.04} to={1.16} dy={30} origin="50% 40%">
        <Svg>
          <MudWall y={260} />
          <rect x={0} y={1180} width={W} height={H - 1180} fill="#8A5230" stroke={INK} strokeWidth={6} />
          {/* canopy */}
          <path d="M 220 330 L 860 330 L 900 430 L 180 430 Z" fill={palette.crimson} stroke={INK} strokeWidth={7} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path key={i} d={`M ${190 + i * 125} 430 q 60 40 120 0`} fill={palette.gold} stroke={INK} strokeWidth={5} />
          ))}
          {/* throne */}
          <rect x={360} y={560} width={360} height={560} rx={30} fill={palette.amber} stroke={INK} strokeWidth={8} />
          <rect x={400} y={600} width={280} height={460} rx={20} fill="#B83A2E" stroke={INK} strokeWidth={6} />
          <rect x={320} y={930} width={440} height={90} rx={18} fill={palette.gold} stroke={INK} strokeWidth={7} />
          <Character x={540} y={1170} scale={1.45} expression="smug" blink={blinkAt(f, 30)} pose={{armFrontUpper: 40, armFrontLower: 60, legFrontUpper: 60, legFrontLower: -60, legBackUpper: 60, legBackLower: -60, bob: breathe(f)}} outfit={MUSA} holding="staff" frame={f} />
          {/* attendants with fans */}
          {[
            [160, 1, FOLLOWER],
            [920, -1, FOLLOWER2],
          ].map(([x, dir, o], i) => (
            <g key={i}>
              <Character x={x as number} y={1240} scale={1.05} facing={dir as 1 | -1} expression="neutral" blink={blinkAt(f, 50 + i * 20)} pose={{armFrontUpper: 150, armFrontLower: 10, bob: breathe(f, i * 9)}} outfit={o as Outfit} />
              <g transform={`translate(${(x as number) + (dir as number) * 70} 640) rotate(${(dir as number) * (fan + 10)})`}>
                <line x1={0} y1={0} x2={0} y2={200} stroke={INK} strokeWidth={10} />
                <path d="M 0 0 Q -90 -80 0 -170 Q 90 -80 0 0 Z" fill="#E8C25A" stroke={INK} strokeWidth={6} />
              </g>
            </g>
          ))}
          <Sparkles x={540} y={520} t={(f % 40) / 40} seed={`kt${Math.floor(f / 40)}`} />
        </Svg>
        <Glow x={540} y={720} r={420} color="#FFD46A" intensity={0.4} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 6. The route: Mali to Cairo to Mecca ----------
export const MapRoute: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [4, dur - 6], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: palette.parchment}}>
      <Cam dur={dur} from={1} to={1.05}>
        <ParchmentMap
          width={W}
          height={H}
          bounds={[
            [-22, 4],
            [58, 36],
          ]}
          route={[
            [-8.4, 11.4],
            [-4, 17],
            [1, 24],
            [8, 27],
            [20, 29.5],
            [31.2, 30.0],
            [33.6, 27.5],
            [39.8, 21.4],
          ]}
          progress={p}
          labels={[
            {text: "SAHARA", at: [5, 21], size: 64, italic: true},
            {text: "MALI", at: [-6, 8], size: 58},
            {text: "EGYPT", at: [29, 26], size: 44},
          ]}
          pins={[
            {at: [-8.4, 11.4], appearAt: 0},
            {at: [31.2, 30.0], label: "CAIRO", appearAt: 0.62},
            {at: [39.8, 21.4], label: "MECCA", appearAt: 0.97},
          ]}
          pinProgress={p}
          frame={f}
        />
      </Cam>
      <PaperTexture opacity={0.22} seed={7} />
      <Vignette strength={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 7. Gold fields: a savanna, a baobab, a nugget held up ----------
export const GoldFields: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const gold = beats.gold ?? Math.round(dur * 0.7);
  const lift = interpolate(f, [gold - 10, gold], [0, 1], {...clamp, easing: easeOut});
  const shine = interpolate(f, [gold, gold + 18], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: "#9BC86A"}}>
      <Cam dur={dur} from={1} to={1.1} origin="50% 45%">
        <Svg>
          <DaySky frame={f} width={W} height={H} sunX={240} sunY={360} id="gf" />
          <path d={`M 0 980 Q 300 920 600 960 T 1080 940 L 1080 ${H} L 0 ${H} Z`} fill="#C9B25A" stroke={INK} strokeWidth={5} />
          {/* baobab */}
          <g transform="translate(860 980)">
            <path d="M -60 0 Q -70 -200 -40 -330 L 40 -330 Q 70 -200 60 0 Z" fill="#8A6A4A" stroke={INK} strokeWidth={6} />
            {[-120, -60, 0, 60, 120].map((dx, i) => (
              <path key={i} d={`M ${dx * 0.3} -320 Q ${dx * 0.8} -380 ${dx} -420`} stroke={INK} strokeWidth={22} strokeLinecap="round" fill="none" />
            ))}
            {[-120, -60, 0, 60, 120].map((dx, i) => (
              <ellipse key={`l${i}`} cx={dx} cy={-430} rx={60} ry={30} fill="#5E8A3A" stroke={INK} strokeWidth={5} />
            ))}
          </g>
          {/* river bank */}
          <path d={`M 0 1180 Q 400 1120 1080 1180 L 1080 ${H} L 0 ${H} Z`} fill="#4A8AA8" stroke={INK} strokeWidth={5} />
          {new Array(6).fill(0).map((_, i) => (
            <path key={i} d={`M ${((i * 190 + f * 3) % 1200) - 100} ${1240 + (i % 3) * 40} q 30 -10 60 0`} stroke="#BFE3F2" strokeWidth={5} fill="none" strokeLinecap="round" />
          ))}
          <Character
            x={480}
            y={1160}
            scale={1.4}
            expression={lift > 0.5 ? "happy" : "determined"}
            blink={blinkAt(f, 12)}
            look={0.4}
            pose={{armFrontUpper: 20 + lift * 140, armFrontLower: 10 - lift * 20, armBackUpper: -20, armBackLower: 20, bob: breathe(f)}}
            outfit={{coat: "#2F4C8A", coatTrim: "#1E3360", hat: "kufi", hatColor: "#E8C25A", skin: SKIN_DARK}}
          />
          {/* nugget in the raised hand */}
          <g transform={`translate(${480 + 60 + lift * 70} ${1160 - 300 - lift * 210})`}>
            <path d="M -40 0 Q -50 -40 -10 -50 Q 30 -60 44 -20 Q 50 20 10 26 Q -30 30 -40 0 Z" fill={palette.gold} stroke={INK} strokeWidth={6} />
            <path d="M -20 -30 Q 0 -40 16 -30" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.8} />
          </g>
          <Sparkles x={550 + lift * 70} y={720 - lift * 210} t={shine} count={10} spread={190} seed="gfs" />
          <GoldPile x={250} y={1170} w={200} seed="gf" frame={f} />
        </Svg>
        <Glow x={550} y={680} r={260 + shine * 160} color="#FFE07A" intensity={0.35 + shine * 0.5} />
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 8. The caravan crosses the Sahara ----------
export const Caravan: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const scroll = f * 3.2;
  return (
    <AbsoluteFill style={{background: SAND.light}}>
      <Cam dur={dur} from={1.08} to={1} dx={-30}>
        <Svg>
          <DaySky frame={f} width={W} height={H} sunX={880} sunY={300} id="cv" />
          <Dune y={820} width={W} height={H} color="#F0C886" amp={40} seed="cv1" shift={scroll * 0.2} />
          {/* far line of the caravan: tiny silhouettes */}
          {new Array(16).fill(0).map((_, i) => {
            const x = ((i * 90 + scroll * 0.4) % (W + 200)) - 100;
            return <Camel key={`far${i}`} x={x} y={860 + Math.sin(i) * 6} scale={0.18} frame={f} offset={i * 7} color="#8A5A34" />;
          })}
          <Dune y={1000} width={W} height={H} color={SAND.mid} crest="#FFE2A0" amp={55} seed="cv2" shift={scroll * 0.5} />
          {/* mid line: camels with walkers */}
          {new Array(7).fill(0).map((_, i) => {
            const x = ((i * 220 + scroll) % (W + 400)) - 200;
            return (
              <g key={`mid${i}`}>
                <Camel x={x} y={1080} scale={0.45} frame={f} offset={i * 11} load={i % 2 === 0} color={i % 3 ? "#C98B4E" : "#A8703E"} />
                <Character x={x + 120} y={1090} scale={0.42} expression="neutral" pose={walkPose(f, 1, i * 9)} outfit={i % 2 ? FOLLOWER : FOLLOWER2} />
              </g>
            );
          })}
          <Dune y={1260} width={W} height={H} color={SAND.deep} crest="#F2C97A" amp={60} seed="cv3" shift={scroll * 1.2} />
          <SandDrift frame={f} width={W} y0={1000} y1={1500} count={20} />
        </Svg>
        <Glow x={880} y={300} r={420} color="#FFF0B0" intensity={0.4} />
      </Cam>
      <Vignette strength={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 9. Close on a camel loaded with gold, dust trickling ----------
export const CamelGold: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: SAND.light}}>
      <Cam dur={dur} from={1} to={1.08} dx={-40}>
        <Svg>
          <DaySky frame={f} width={W} height={H} sunX={180} sunY={360} id="cgd" />
          <Dune y={980} width={W} height={H} color={SAND.light} crest="#FFF1C8" amp={40} seed="cgd1" shift={f * 2} />
          <Camel x={430} y={1180} scale={1.5} frame={f} load color="#C98B4E" />
          {/* gold dust trickling from the saddlebags */}
          {new Array(18).fill(0).map((_, i) => {
            const t = ((f + i * 5) % 30) / 30;
            const sx = 340 + (i % 3) * 30 + (i % 2 ? 190 : 0);
            return <circle key={i} cx={sx + t * 10} cy={880 + t * 300} r={6 - t * 3} fill={palette.gold} stroke={INK} strokeWidth={1.5} opacity={1 - t} />;
          })}
          <Sparkles x={480} y={850} t={(f % 30) / 30} seed={`cgs${Math.floor(f / 30)}`} spread={200} />
          <Dune y={1300} width={W} height={H} color={SAND.deep} amp={40} seed="cgd2" shift={f * 6} />
          <SandDrift frame={f} width={W} y0={1200} y1={1600} />
        </Svg>
        <Glow x={500} y={880} r={340} color="#FFE07A" intensity={0.45} />
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// Cairo palace courtyard background: arches, a fountain, palms.
export const Courtyard: React.FC<{frame: number; id: string}> = ({frame, id}) => (
  <g>
    <DaySky frame={frame} width={W} height={H} sunX={900} sunY={240} id={id} />
    <rect x={0} y={420} width={W} height={H - 420} fill="#E8D2A8" stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M ${30 + i * 270} 1200 L ${30 + i * 270} 640 Q ${145 + i * 270} 480 ${260 + i * 270} 640 L ${260 + i * 270} 1200 Z`} fill="#B7895A" stroke={INK} strokeWidth={6} />
    ))}
    {[0, 1, 2, 3].map((i) => (
      <path key={`s${i}`} d={`M ${30 + i * 270} 640 Q ${145 + i * 270} 480 ${260 + i * 270} 640`} fill="none" stroke="#2F7A8A" strokeWidth={16} />
    ))}
    <rect x={0} y={420} width={W} height={40} fill="#2F7A8A" stroke={INK} strokeWidth={5} />
    <rect x={0} y={1150} width={W} height={H - 1150} fill="#CDA878" stroke={INK} strokeWidth={6} />
    {new Array(8).fill(0).map((_, i) => (
      <path key={`t${i}`} d={`M ${i * 140} 1150 L ${i * 140 + 70} 1240 L ${i * 140 + 140} 1150`} fill="none" stroke="#B48A5A" strokeWidth={5} />
    ))}
  </g>
);

// ---------- 10. In Cairo he gives it away ----------
export const GiveAway: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const give = beats.give ?? Math.round(dur * 0.35);
  const k = interpolate(f, [give, give + 16], [0, 1], {...clamp, easing: easeOut});
  const k2 = interpolate(f, [give + 18, give + 34], [0, 1], {...clamp, easing: easeOut});
  const arc = (t: number, x0: number, x1: number) => ({x: x0 + (x1 - x0) * t, y: 1040 - Math.sin(t * Math.PI) * 220});
  const s1 = arc(k, 360, 700);
  const s2 = arc(k2, 360, 900);
  return (
    <AbsoluteFill style={{background: "#E8D2A8"}}>
      <Cam dur={dur} from={1.02} to={1.1}>
        <Svg>
          <Courtyard frame={f} id="ga" />
          <Character x={250} y={1200} scale={1.3} expression="happy" blink={blinkAt(f, 4)} pose={{armFrontUpper: 60 + Math.sin(f / 6) * 30, armFrontLower: 30, bob: breathe(f)}} outfit={MUSA} />
          <Character x={700} y={1210} scale={1.1} facing={-1} expression={k > 0.9 ? "laugh" : "shocked"} blink={blinkAt(f, 40)} pose={{armFrontUpper: 80, armFrontLower: 40, armBackUpper: 60, armBackLower: 50, bob: breathe(f, 8)}} outfit={OFFICIAL} />
          <Character x={920} y={1220} scale={1.0} facing={-1} expression={k2 > 0.9 ? "happy" : "neutral"} blink={blinkAt(f, 70)} pose={{armFrontUpper: 80, armFrontLower: 40, bob: breathe(f, 16)}} outfit={{...OFFICIAL, coat: "#7A5A2A", hatColor: "#E8C25A"}} />
          <Sack x={s1.x} y={s1.y - (k >= 1 ? 40 : 0)} scale={0.8} rot={(1 - k) * 40} />
          {k2 > 0 && <Sack x={s2.x} y={s2.y - (k2 >= 1 ? 30 : 0)} scale={0.7} rot={(1 - k2) * 40} />}
          {k <= 0 && <Sack x={360} y={1040} scale={0.8} />}
          <Sparkles x={700} y={900} t={interpolate(f, [give + 14, give + 30], [0, 1], clamp)} seed="ga1" />
        </Svg>
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 11. Al-Umari writes it down ----------
export const ScribeRoom: React.FC<{f: number; dur: number; candle: number; older?: boolean}> = ({f, dur, candle, older}) => {
  const lines = Math.floor(lerp(f, 0, dur, 2, 9));
  const write = Math.sin(f / 2.5) * 8;
  return (
    <Svg>
      <rect width={W} height={H} fill="#3A2A20" />
      <defs>
        <clipPath id="win">
          <path d="M 600 300 L 600 760 L 980 760 L 980 300 Q 790 140 600 300 Z" />
        </clipPath>
      </defs>
      {/* window with Cairo outside */}
      <g>
        <path d="M 600 300 L 600 760 L 980 760 L 980 300 Q 790 140 600 300 Z" fill={older ? "#E9946A" : "#8CC8EA"} stroke={INK} strokeWidth={8} />
        <g clipPath="url(#win)">
          <Skyline y={760} width={1080} color={older ? "#7A4A5A" : "#D8B48A"} seed="sw" scale={0.6} />
        </g>
        <path d="M 790 200 L 790 760 M 600 520 L 980 520" stroke={INK} strokeWidth={8} />
      </g>
      <rect x={0} y={1060} width={W} height={H - 1060} fill="#2A1E16" />
      <Character x={330} y={1240} scale={1.5} expression={older ? "thinking" : "determined"} blink={blinkAt(f, 22)} look={0.5} pose={{armFrontUpper: 70 + write * 0.4, armFrontLower: 30, armBackUpper: 40, armBackLower: 40, headTilt: 6, bob: breathe(f)}} outfit={older ? {...SCRIBE, coat: "#3E3E6E"} : SCRIBE} holding="quill" frame={f} />
      {/* desk with paper */}
      <rect x={120} y={1000} width={840} height={60} rx={10} fill="#6A4426" stroke={INK} strokeWidth={7} />
      <rect x={160} y={1060} width={30} height={200} fill="#4A2E1A" stroke={INK} strokeWidth={5} />
      <rect x={890} y={1060} width={30} height={200} fill="#4A2E1A" stroke={INK} strokeWidth={5} />
      <g transform="translate(560 870) rotate(-4)">
        <rect x={-150} y={0} width={300} height={130} fill={palette.parchment} stroke={INK} strokeWidth={5} />
        {new Array(lines).fill(0).map((_, i) => (
          <path key={i} d={`M -120 ${20 + i * 13} q 30 -5 60 0 t 60 0 t 60 0 t ${i === lines - 1 ? 40 : 60} 0`} stroke={palette.inkBrown} strokeWidth={3} fill="none" opacity={0.8} />
        ))}
      </g>
      {/* oil lamp */}
      <g transform="translate(860 990)">
        <path d="M -50 0 Q 0 -50 50 0 Z" fill={palette.amber} stroke={INK} strokeWidth={6} />
        <path d={`M 40 -16 Q ${46 + Math.sin(f / 3) * 4} ${-60 * candle} 54 -16 Z`} fill={palette.fire} stroke={INK} strokeWidth={3} />
      </g>
    </Svg>
  );
};

export const Scribe: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: "#3A2A20"}}>
      <Cam dur={dur} from={1.04} to={1.12} dx={20}>
        <ScribeRoom f={f} dur={dur} candle={1} />
        <Glow x={900} y={950} r={360} color="#FFB347" intensity={0.55} />
        <Glow x={790} y={500} r={320} color="#FFF0C0" intensity={0.25} />
      </Cam>
      <Vignette strength={0.6} />
    </AbsoluteFill>
  );
};

export const ScaleScene: React.FC<{f: number; dur: number; silver: number; removed: number; arrow: number}> = ({f, silver, removed, arrow}) => (
  <Svg>
    <rect width={W} height={H} fill="#3A2416" />
    {new Array(9).fill(0).map((_, i) => (
      <rect key={i} x={i * 120} y={0} width={120} height={1200} fill={i % 2 ? "#4A2E1C" : "#523320"} />
    ))}
    <rect x={0} y={1180} width={W} height={H - 1180} fill="#2A1A10" />
    <rect x={60} y={1120} width={960} height={70} rx={14} fill="#7A4E2C" stroke={INK} strokeWidth={7} />
    <Balance
      x={540}
      y={520}
      tilt={0}
      scale={0.98}
      left={<Coin x={0} y={-48} r={52} glint={0.5 + 0.5 * Math.sin(f / 6)} />}
      right={
        <g>
          {new Array(silver).fill(0).map((_, i) => {
            const col = i % 5;
            const row = Math.floor(i / 5);
            return <ellipse key={i} cx={-84 + col * 42} cy={-16 - row * 18} rx={22} ry={9} fill="#D9DEE2" stroke={INK} strokeWidth={3} />;
          })}
        </g>
      }
    />
    {/* coins knocked off the pan */}
    {new Array(3).fill(0).map((_, i) => {
      if (removed <= 0) return null;
      const t = Math.min(1, removed * 1.2 - i * 0.1);
      if (t <= 0) return null;
      return <Coin key={i} x={900 + i * 40 + t * 120} y={640 - Math.sin(t * Math.PI) * 220 + t * 500} r={24} silver spin={t * 9 + i} />;
    })}
    {arrow > 0 && <DownArrow x={170} y={1020} t={arrow} s={0.6} />}
    <text x={217} y={870} textAnchor="middle" fontFamily={fonts.label} fontWeight={900} fontSize={48} fill={palette.gold} opacity={0.9}>
      GOLD
    </text>
    <text x={863} y={870} textAnchor="middle" fontFamily={fonts.label} fontWeight={900} fontSize={48} fill="#D9DEE2" opacity={0.9}>
      SILVER
    </text>
  </Svg>
);
