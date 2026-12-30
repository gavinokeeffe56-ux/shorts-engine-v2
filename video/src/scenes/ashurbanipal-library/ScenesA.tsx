import React from "react";
import {AbsoluteFill, interpolate, random, useCurrentFrame} from "remotion";
import {Character, blinkAt, breathe} from "../../components/Character";
import {Embers, Flame, Smoke} from "../../components/Sea";
import {
  AS,
  CityMound,
  DuskSky,
  GUARD,
  KING,
  Kiln,
  NicheWall,
  Pot,
  ReliefPanel,
  River,
  SCRIBE,
  SCRIBE2,
  Stylus,
  Tablet,
  VISITOR,
  Wedges,
} from "../../components/Assyria";
import {Glow, Vignette} from "../../components/Finish";
import {INK, fonts, palette} from "../../style/theme";
import {Cam, H, Svg, W, clamp, easeOut, type SceneProps} from "../armada/kit";

// Shared palace interior: mud-brick wall with carved relief panels and a tiled floor.
const PalaceHall: React.FC<{f: number; floorY?: number; tint?: string}> = ({f, floorY = 1180, tint = "#5A2A1E"}) => (
  <g>
    <rect x={-200} y={-300} width={W + 400} height={floorY + 300} fill={AS.brickShade} />
    {new Array(30).fill(0).map((_, r) => (
      <path key={r} d={`M -200 ${-260 + r * 48} L ${W + 200} ${-260 + r * 48}`} stroke={AS.brickDeep} strokeWidth={3} opacity={0.4} />
    ))}
    <ReliefPanel x={-60} y={260} w={540} h={620} seed="ph1" />
    <ReliefPanel x={600} y={260} w={540} h={620} seed="ph2" />
    <rect x={-200} y={floorY} width={W + 400} height={H - floorY + 300} fill="#9A7A56" stroke={INK} strokeWidth={6} />
    {new Array(12).fill(0).map((_, i) => (
      <path key={i} d={`M ${-200 + i * 140} ${floorY} L ${-400 + i * 180} ${H + 200}`} stroke="#7A5E40" strokeWidth={4} opacity={0.6} />
    ))}
    {new Array(6).fill(0).map((_, i) => (
      <path key={`h${i}`} d={`M -200 ${floorY + 40 + i * i * 22} L ${W + 200} ${floorY + 40 + i * i * 22}`} stroke="#7A5E40" strokeWidth={4} opacity={0.6} />
    ))}
    <rect x={-200} y={-300} width={W + 400} height={H + 600} fill={tint} opacity={0.12 + 0.02 * Math.sin(f / 9)} />
  </g>
);

// ---------- 1. Hook: Nineveh on its mound at dusk ----------
export const NinevehDusk: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Cam dur={dur} from={1.0} to={1.1} origin="55% 50%" dy={-10}>
        <Svg>
          <DuskSky w={W} h={H} id="nd" frame={f} sunX={230} sunY={820} />
          <path d={`M -200 1040 Q 300 960 700 1000 Q 1000 1030 1300 980 L 1300 1300 L -200 1300 Z`} fill="#6A3A4A" opacity={0.6} />
          <CityMound x={600} y={1080} w={900} frame={f} lit={1} seed="nd" />
          <River y={1140} w={W} h={260} frame={f} color="#5A4A7A" />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${120 + i * 300} ${1200 + i * 40} l 120 0`} stroke="#F0A070" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
          ))}
          <path d={`M -200 1400 L ${W + 200} 1400 L ${W + 200} ${H + 200} L -200 ${H + 200} Z`} fill="#3A2440" />
          {/* palms on the near bank */}
          {[90, 980].map((px, i) => (
            <g key={px} transform={`translate(${px} 1420) rotate(${Math.sin(f / 30 + i) * 2})`}>
              <path d="M -10 0 Q -4 -160 10 -300" stroke="#2A1A24" strokeWidth={20} fill="none" />
              {[0, 1, 2, 3, 4].map((k) => (
                <path key={k} d={`M 10 -300 q ${-120 + k * 60} ${-40 + Math.abs(k - 2) * 30} ${-170 + k * 85} ${40 + Math.abs(k - 2) * 20}`} stroke="#2A1A24" strokeWidth={16} fill="none" strokeLinecap="round" />
              ))}
            </g>
          ))}
        </Svg>
        <Glow x={540} y={820} r={300} color="#FFB060" intensity={0.5} />
        <Glow x={230} y={820} r={420} color="#FFD27A" intensity={0.45} />
      </Cam>
      <Vignette strength={0.42} />
    </AbsoluteFill>
  );
};

// ---------- 2. The library room: tablets in niches, firelight rolling in ----------
export const LibraryFire: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const heat = interpolate(f, [0, dur], [0.3, 1], clamp);
  return (
    <AbsoluteFill style={{background: "#2A1410"}}>
      <Cam dur={dur} from={1.12} to={1.0} origin="50% 45%" shake={2}>
        <Svg>
          <rect x={-200} y={-300} width={W + 400} height={H + 600} fill="#4A2A1C" />
          <NicheWall x={80} y={260} cols={5} rows={4} cw={186} rh={200} seed="lf" heat={heat} />
          <rect x={-200} y={1100} width={W + 400} height={900} fill="#5A3A26" stroke={INK} strokeWidth={6} />
          <Tablet x={300} y={1180} w={150} h={210} rot={-70} seed="lft1" />
          <Tablet x={700} y={1200} w={140} h={190} rot={80} seed="lft2" broken={0.5} />
          <Smoke x={160} y={300} frame={f} seed="lfs" scale={1.6} count={10} color="#1A0E0A" />
          <Smoke x={920} y={420} frame={f + 30} seed="lfs2" scale={1.3} count={8} color="#1A0E0A" />
          {[-40, 140, 900, 1060].map((fx, i) => (
            <Flame key={fx} x={fx} y={1130} size={150 + i * 30} frame={f} seed={i + 3} />
          ))}
          <Embers frame={f} x={540} y={1100} spread={1100} count={50} seed="lfe" />
        </Svg>
        <Glow x={540} y={1050} r={800} color="#FF7A2A" intensity={0.5 * heat + 0.2} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 3. Three tablets, each lighting up ----------
export const ThreeTablets: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const b = beats.three ?? 10;
  const on = (k: number) => interpolate(f, [b + k * 7, b + k * 7 + 8], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#24121A"}}>
      <Cam dur={dur} from={1.0} to={1.06}>
        <Svg>
          <rect x={-200} y={-300} width={W + 400} height={H + 600} fill="#3A1E2A" />
          <rect x={-200} y={1040} width={W + 400} height={900} fill="#5A3A26" stroke={INK} strokeWidth={6} />
          <path d={`M -200 1040 L ${W + 200} 1040`} stroke="#8A5E3A" strokeWidth={10} />
          {[0, 1, 2].map((k) => {
            const x = 220 + k * 320;
            const o = on(k);
            return (
              <g key={k}>
                <ellipse cx={x} cy={1050} rx={120} ry={20} fill="#000" opacity={0.3} />
                <g transform={`translate(0 ${-o * 30})`}>
                  <Tablet x={x} y={900} w={200} h={280} seed={`tt${k}`} glow={o * 0.5} baked={0.2} />
                  <text x={x} y={720 - o * 10} textAnchor="middle" fontFamily={fonts.label} fontSize={110} fontWeight={700} fill={palette.gold} stroke={INK} strokeWidth={6} paintOrder="stroke" opacity={o}>
                    {k + 1}
                  </text>
                </g>
              </g>
            );
          })}
        </Svg>
        {[0, 1, 2].map((k) => (
          <Glow key={k} x={220 + k * 320} y={880} r={260} color="#FFB060" intensity={0.55 * on(k)} />
        ))}
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 4. Today: a tablet behind museum glass ----------
export const MuseumCase: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const lean = interpolate(f, [0, dur * 0.6], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#1E2430"}}>
      <Cam dur={dur} from={1.04} to={1.12} origin="45% 45%">
        <Svg>
          <rect x={-200} y={-300} width={W + 400} height={H + 600} fill="#2A3242" />
          <rect x={-200} y={1240} width={W + 400} height={900} fill="#3E3A3A" stroke={INK} strokeWidth={6} />
          {/* display case */}
          <rect x={160} y={980} width={560} height={300} fill="#4A4448" stroke={INK} strokeWidth={6} />
          <rect x={160} y={460} width={560} height={520} fill="#B8D4E0" opacity={0.18} stroke={INK} strokeWidth={6} />
          <rect x={210} y={900} width={460} height={80} fill="#2A2228" stroke={INK} strokeWidth={4} />
          <Tablet x={440} y={760} w={220} h={290} seed="mc" baked={0.5} broken={0.35} rot={-3} />
          <path d="M 200 480 L 290 480 L 200 620 Z" fill="#FFF" opacity={0.18} />
          <path d="M 620 500 L 700 500 L 700 560 Z" fill="#FFF" opacity={0.12} />
          <rect x={240} y={1020} width={400} height={64} rx={6} fill="#E9E2D2" stroke={INK} strokeWidth={4} />
          <rect x={270} y={1040} width={250} height={10} fill="#5A5048" />
          <rect x={270} y={1060} width={170} height={8} fill="#8A8078" />
          <Character
            x={880}
            y={1230}
            scale={1.0}
            outfit={VISITOR}
            facing={-1}
            expression="thinking"
            blink={blinkAt(f, 12)}
            look={-0.6}
            pose={{bodyLean: 8 + lean * 8, headTilt: 6, armFrontUpper: 30, armFrontLower: 80, armBackUpper: -10, armBackLower: 20, bob: breathe(f)}}
          />
        </Svg>
        <Glow x={440} y={700} r={380} color="#FFE8C0" intensity={0.55} />
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 5. The king on his throne ----------
export const KingThrone: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: "#3A2016"}}>
      <Cam dur={dur} from={1.14} to={1.0} origin="50% 40%">
        <Svg>
          <PalaceHall f={f} />
          {/* dais and throne */}
          <rect x={250} y={1100} width={580} height={90} fill="#C9A04A" stroke={INK} strokeWidth={6} />
          <rect x={340} y={720} width={400} height={390} rx={20} fill="#7A4A2A" stroke={INK} strokeWidth={6} />
          <rect x={370} y={750} width={340} height={70} rx={10} fill={palette.gold} stroke={INK} strokeWidth={5} />
          {[400, 680].map((lx) => (
            <path key={lx} d={`M ${lx} 1100 l -20 -80 l 40 0 Z`} fill={palette.gold} stroke={INK} strokeWidth={4} />
          ))}
          <Character x={540} y={1110} scale={1.15} outfit={KING} expression="smug" blink={blinkAt(f, 9)} pose={{armFrontUpper: 60, armFrontLower: 30, armBackUpper: 30, armBackLower: 40, legFrontUpper: 70, legFrontLower: -70, legBackUpper: 70, legBackLower: -70, bob: breathe(f)}} holding="staff" frame={f} />
          <Character x={130} y={1250} scale={0.95} outfit={GUARD} facing={1} expression="neutral" blink={blinkAt(f, 40)} pose={{bob: breathe(f, 10)}} holding="staff" frame={f} />
          <Character x={960} y={1250} scale={0.95} outfit={GUARD} facing={-1} expression="neutral" blink={blinkAt(f, 70)} pose={{bob: breathe(f, 20)}} holding="staff" frame={f} />
          {/* fan bearer's parasol */}
          <path d="M 640 520 Q 760 440 880 520 Z" fill={AS.robe} stroke={INK} strokeWidth={5} />
          <path d="M 760 470 L 760 700" stroke={INK} strokeWidth={8} />
        </Svg>
        <Glow x={540} y={700} r={500} color="#FFC070" intensity={0.45} />
      </Cam>
      <Vignette strength={0.42} />
    </AbsoluteFill>
  );
};

// ---------- 6. The king reading a tablet, proud ----------
export const KingReads: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const raise = interpolate(f, [0, 14], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#3A2016"}}>
      <Cam dur={dur} from={1.0} to={1.1} origin="45% 35%">
        <Svg>
          <PalaceHall f={f} floorY={1400} />
          <Character
            x={440}
            y={1560}
            scale={1.7}
            outfit={KING}
            expression={f > dur * 0.5 ? "smug" : "thinking"}
            blink={blinkAt(f, 30)}
            look={0.8}
            pose={{armFrontUpper: 80 + raise * 30, armFrontLower: 50, armBackUpper: 20, armBackLower: 50, headTilt: 6, bob: breathe(f)}}
          />
          <Tablet x={700} y={700 - raise * 30} w={190} h={250} rot={8} seed="kr" baked={0.1} />
          {/* sparkle of pride */}
          {[0, 1, 2].map((i) => {
            const t = ((f + i * 12) % 36) / 36;
            return <path key={i} d={`M ${820 + i * 50} ${520 - i * 40} l 0 -24 M ${808 + i * 50} ${508 - i * 40} l 24 0`} stroke={palette.gold} strokeWidth={6} opacity={Math.sin(t * Math.PI)} strokeLinecap="round" />;
          })}
        </Svg>
        <Glow x={680} y={640} r={360} color="#FFD890" intensity={0.5} />
      </Cam>
      <Vignette strength={0.4} />
    </AbsoluteFill>
  );
};

// Small icons for the five kinds of text.
const Icon: React.FC<{kind: number; x: number; y: number; s: number}> = ({kind, x, y, s}) => {
  const st = {stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const};
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={62} fill="#F2E6CF" {...st} />
      {kind === 0 && (
        <g>
          <path d="M 0 36 L 0 -30" stroke="#3E7A3A" strokeWidth={7} />
          <path d="M 0 -6 Q -34 -16 -30 -40 Q -6 -34 0 -6 Z M 0 10 Q 34 0 32 -26 Q 6 -22 0 10 Z" fill="#5A9A4A" {...st} strokeWidth={4} />
        </g>
      )}
      {kind === 1 && <path d="M 0 -40 L 11 -12 L 40 -10 L 17 8 L 25 38 L 0 20 L -25 38 L -17 8 L -40 -10 L -11 -12 Z" fill={palette.gold} {...st} />}
      {kind === 2 && (
        <g>
          <path d="M -26 36 L -26 -6 Q -26 -30 -12 -34 L -12 4 M 26 36 L 26 -6 Q 26 -30 12 -34 L 12 4" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
        </g>
      )}
      {kind === 3 && (
        <g>
          <rect x={-34} y={-24} width={50} height={60} rx={8} fill={AS.clay} {...st} />
          <ellipse cx={18} cy={-6} rx={14} ry={30} fill="#C9B48A" {...st} />
          <path d="M 12 -20 L 24 -20 M 12 -6 L 24 -6 M 12 8 L 24 8" stroke={INK} strokeWidth={3} />
        </g>
      )}
      {kind === 4 && (
        <g>
          <circle cx={0} cy={-18} r={14} fill={palette.skin} {...st} />
          <path d="M -14 -4 L -18 36 L 18 36 L 14 -4 Z" fill={AS.robe} {...st} />
          <path d="M 14 0 L 40 -30" stroke={INK} strokeWidth={6} strokeLinecap="round" />
          <path d="M 34 -36 l 12 -4 l -4 12 Z" fill="#CCC" {...st} strokeWidth={3} />
        </g>
      )}
    </g>
  );
};

// ---------- 7. Scribes copying; the kinds of text pop up ----------
export const ScribesCopy: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const keys = ["medicine", "omens", "prayers", "letters", "epic"];
  return (
    <AbsoluteFill style={{background: "#3A2016"}}>
      <Cam dur={dur} from={1.04} to={1.0} dx={-20}>
        <Svg>
          <PalaceHall f={f} floorY={1150} />
          <NicheWall x={140} y={140} cols={4} rows={1} cw={200} rh={190} seed="sc" />
          {/* reed mats */}
          <rect x={60} y={1180} width={420} height={60} rx={10} fill="#C9A86A" stroke={INK} strokeWidth={5} />
          <rect x={600} y={1180} width={420} height={60} rx={10} fill="#C9A86A" stroke={INK} strokeWidth={5} />
          <Character x={270} y={1200} scale={0.95} outfit={SCRIBE} facing={1} expression="determined" blink={blinkAt(f, 5)} look={0.6} pose={{legFrontUpper: 80, legFrontLower: -90, legBackUpper: 80, legBackLower: -90, armFrontUpper: 60 + Math.sin(f / 3) * 6, armFrontLower: 40, armBackUpper: 50, armBackLower: 50, headTilt: 10, bob: breathe(f)}} />
          <Tablet x={420} y={1000} w={110} h={150} rot={-10} seed="sct1" reveal={interpolate(f, [0, dur], [0.3, 1], clamp)} />
          <Character x={800} y={1200} scale={0.95} outfit={SCRIBE2} facing={-1} expression="thinking" blink={blinkAt(f, 33)} look={-0.6} pose={{legFrontUpper: 80, legFrontLower: -90, legBackUpper: 80, legBackLower: -90, armFrontUpper: 64 + Math.sin(f / 3 + 2) * 6, armFrontLower: 40, armBackUpper: 50, armBackLower: 50, headTilt: 10, bob: breathe(f, 8)}} />
          <Tablet x={650} y={1000} w={110} h={150} rot={10} seed="sct2" reveal={interpolate(f, [0, dur], [0.1, 0.9], clamp)} />
          {keys.map((k, i) => {
            const b = beats[k] ?? 6 + i * 12;
            const p = interpolate(f, [b - 2, b + 8], [0, 1], {...clamp, easing: easeOut});
            const x = 150 + i * 195;
            const y = 520 + (i % 2) * 120;
            return (
              <g key={k} opacity={p} transform={`translate(0 ${(1 - p) * 60})`}>
                <Icon kind={i} x={x} y={y} s={0.7 + p * 0.5} />
              </g>
            );
          })}
        </Svg>
        <Glow x={540} y={600} r={520} color="#FFD08A" intensity={0.35} />
      </Cam>
      <Vignette strength={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 8. Close-up: a reed pressed into wet clay ----------
export const ReedPress: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const cyc = (f % 9) / 9;
  const press = Math.sin(cyc * Math.PI);
  const reveal = interpolate(f, [0, dur], [0.15, 0.85], clamp);
  const per = 9;
  const idx = Math.floor(reveal * 5 * per);
  const col = idx % per;
  const row = Math.floor(idx / per);
  const sx = 210 + (col + 0.5) * (660 / per);
  const sy = 470 + (row + 0.6) * 150;
  return (
    <AbsoluteFill style={{background: "#2A1A12"}}>
      <Cam dur={dur} from={1.0} to={1.08} origin="50% 50%">
        <Svg>
          <rect x={-200} y={-300} width={W + 400} height={H + 600} fill="#4A3020" />
          {new Array(8).fill(0).map((_, i) => (
            <path key={i} d={`M -200 ${300 + i * 180} Q 540 ${260 + i * 180} ${W + 200} ${310 + i * 180}`} stroke="#3A2416" strokeWidth={10} opacity={0.5} />
          ))}
          <g>
            <rect x={160} y={380} width={760} height={900} rx={80} fill={AS.clayLight} stroke={INK} strokeWidth={8} />
            <rect x={160} y={380} width={760} height={90} rx={60} fill="#E6C090" opacity={0.6} />
            <Wedges x={210} y={420} w={660} h={750} seed="rp" rows={5} reveal={reveal} size={3} color="#7A4E2E" />
            {/* wet sheen */}
            <path d="M 220 460 Q 300 420 380 450" stroke="#FFF" strokeWidth={8} opacity={0.35} fill="none" strokeLinecap="round" />
          </g>
          <g transform={`translate(${sx} ${sy - 10 - (1 - press) * 40})`}>
            <Stylus x={0} y={0} rot={-28} s={1.6} />
            {/* forearm and gripping hand */}
            <path d="M 170 -250 Q 300 -140 460 -60" stroke={INK} strokeWidth={84} strokeLinecap="round" fill="none" />
            <path d="M 170 -250 Q 300 -140 460 -60" stroke="#DDA97E" strokeWidth={70} strokeLinecap="round" fill="none" />
            <path d="M 300 -150 Q 380 -100 470 -64" stroke={AS.robe} strokeWidth={70} strokeLinecap="round" fill="none" opacity={0.95} />
            <path d="M 90 -330 Q 150 -372 196 -320 Q 220 -284 186 -236 Q 140 -206 104 -238 Q 70 -276 90 -330 Z" fill="#DDA97E" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
            <path d="M 100 -300 Q 130 -290 150 -306 M 104 -270 Q 134 -260 156 -276" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
            <path d="M 120 -330 Q 92 -360 70 -332" stroke={INK} strokeWidth={6} fill="#DDA97E" />
          </g>
          {press > 0.8 && (
            <g opacity={(press - 0.8) * 5}>
              {[0, 1, 2, 3].map((i) => (
                <circle key={i} cx={sx + Math.cos(i * 1.6) * 30} cy={sy + Math.sin(i * 1.6) * 20} r={5} fill="#E6C090" />
              ))}
            </g>
          )}
        </Svg>
        <Glow x={540} y={700} r={600} color="#FFD8A0" intensity={0.35} />
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 9. The city falls: glow and smoke over the palace roofs ----------
export const CityBurns: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const burn = interpolate(f, [0, dur * 0.6], [0.2, 1], clamp);
  return (
    <AbsoluteFill style={{background: "#1A0E1A"}}>
      <Cam dur={dur} from={1.08} to={1.0} origin="50% 55%">
        <Svg>
          <DuskSky w={W} h={H} id="cb" frame={f} sunX={900} sunY={980} glow={0.4} />
          <rect x={-300} y={-400} width={W + 600} height={H + 800} fill="#2A0E1A" opacity={0.45} />
          <CityMound x={540} y={1120} w={1000} frame={f} lit={1} burn={burn} seed="cb" />
          <Smoke x={300} y={760} frame={f} seed="cbs1" scale={2} count={10} color="#1A0E12" />
          <Smoke x={700} y={720} frame={f + 20} seed="cbs2" scale={2.3} count={10} color="#1A0E12" />
          <Smoke x={520} y={800} frame={f + 45} seed="cbs3" scale={1.6} count={8} color="#2A1418" />
          {[220, 420, 640, 860].map((fx, i) => (
            <Flame key={fx} x={fx} y={800 + (i % 2) * 40} size={90 + burn * 60} frame={f} seed={i + 20} />
          ))}
          <Embers frame={f} x={540} y={800} spread={900} count={60} seed="cbe" />
          <River y={1180} w={W} h={300} frame={f} color="#4A2A4A" />
          <rect x={-200} y={1180} width={W + 400} height={300} fill="#FF7A2A" opacity={0.12 * burn} />
          <rect x={-200} y={1480} width={W + 400} height={800} fill="#1E1020" />
        </Svg>
        <Glow x={540} y={820} r={700} color="#FF6A1A" intensity={0.45 * burn + 0.1} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 10. Lucky break one: a tablet in the flames survives ----------
export const TabletFlames: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const b = beats.survive ?? Math.round(dur * 0.55);
  const die = interpolate(f, [b, b + 20], [1, 0.25], clamp);
  return (
    <AbsoluteFill style={{background: "#1A0A06"}}>
      <Cam dur={dur} from={1.0} to={1.12} origin="50% 50%">
        <Svg>
          <rect x={-200} y={-300} width={W + 400} height={H + 600} fill="#2A120A" />
          <rect x={-200} y={1100} width={W + 400} height={900} fill="#3A1E10" stroke={INK} strokeWidth={6} />
          <Tablet x={540} y={820} w={340} h={460} seed="tf" baked={interpolate(f, [0, dur], [0.1, 0.75], clamp)} glow={die * 0.6} cracks={interpolate(f, [b, b + 20], [0, 0.6], clamp)} />
          {[-1, 0, 1, 2, 3].map((i) => (
            <Flame key={i} x={140 + i * 220 + (i === 1 ? 160 : 0)} y={1120} size={(160 + random(`tfs${i}`) * 120) * die} frame={f} seed={i + 40} />
          ))}
          <Embers frame={f} x={540} y={1100} spread={900} count={40} seed="tfe" />
        </Svg>
        <Glow x={540} y={900} r={700} color="#FF7A1A" intensity={0.55 * die + 0.1} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 11. Like pottery in a kiln ----------
export const KilnBake: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const cool = interpolate(f, [dur * 0.45, dur], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: "#2A1A20"}}>
      <Cam dur={dur} from={1.1} to={1.0} origin="50% 55%">
        <Svg>
          <DuskSky w={W} h={H} id="kb" frame={f} sunX={860} sunY={500} glow={0.6} />
          <rect x={-200} y={1180} width={W + 400} height={900} fill="#7A5A3A" stroke={INK} strokeWidth={6} />
          <Kiln x={540} y={1190} s={1.5} frame={f} heat={1 - cool * 0.4} />
          <Pot x={210} y={1300} s={1.1} color="#B0603A" />
          <Pot x={880} y={1310} s={1.0} color="#9A4E2E" rot={4} />
          <Tablet x={540} y={1160} w={150} h={200} seed="kbt" baked={0.3 + cool * 0.6} glow={1 - cool} />
          <Smoke x={540} y={560} frame={f} seed="kbs" scale={1} count={6} color="#4A3040" />
        </Svg>
        <Glow x={540} y={1050} r={440} color="#FF8A3A" intensity={0.55 * (1 - cool * 0.5)} />
      </Cam>
      <Vignette strength={0.42} />
    </AbsoluteFill>
  );
};

// ---------- 12. Lucky break two: rubble pours over scattered, broken tablets ----------
export const WallsFall: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const b = beats.fall ?? 10;
  const t = Math.max(0, f - b);
  return (
    <AbsoluteFill style={{background: "#2A1A12"}}>
      <Cam dur={dur} from={1.04} to={1.0} shake={f > b && f < b + 18 ? 10 : 0}>
        <Svg>
          <rect x={-200} y={-300} width={W + 400} height={H + 600} fill="#4A2E1E" />
          <NicheWall x={100} y={200} cols={4} rows={2} cw={220} rh={220} seed="wf" />
          <rect x={-200} y={1100} width={W + 400} height={900} fill="#5A3A26" stroke={INK} strokeWidth={6} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Tablet key={i} x={160 + i * 160 + random(`wfx${i}`) * 40} y={1140 + random(`wfy${i}`) * 60} w={110} h={150} rot={random(`wfr${i}`) * 160 - 80} seed={`wft${i}`} broken={0.4 + random(`wfb${i}`) * 0.5} baked={0.6} />
          ))}
          {/* falling bricks */}
          {new Array(26).fill(0).map((_, i) => {
            const delay = random(`wfd${i}`) * 16;
            const tt = Math.max(0, t - delay);
            const x0 = random(`wfbx${i}`) * W;
            const y = Math.min(-100 + tt * tt * 2.2, 1050 + random(`wfby${i}`) * 140 - (i % 4) * 30);
            const s = 40 + random(`wfbs${i}`) * 50;
            return (
              <g key={i} transform={`translate(${x0} ${y}) rotate(${tt * (random(`wfrr${i}`) * 8 - 4)})`}>
                <rect x={-s / 2} y={-s * 0.32} width={s} height={s * 0.64} rx={6} fill={i % 3 ? AS.brick : AS.brickShade} stroke={INK} strokeWidth={4} />
              </g>
            );
          })}
          {/* dust */}
          {new Array(10).fill(0).map((_, i) => {
            const p = interpolate(t, [6, 40], [0, 1], clamp);
            return <circle key={i} cx={100 + i * 100} cy={1100 - p * 200} r={60 + p * 120} fill="#B89A7A" opacity={p * (1 - p) * 1.4} />;
          })}
        </Svg>
        <Glow x={540} y={500} r={500} color="#FFB070" intensity={0.25} />
      </Cam>
      <Vignette strength={0.48} />
    </AbsoluteFill>
  );
};

