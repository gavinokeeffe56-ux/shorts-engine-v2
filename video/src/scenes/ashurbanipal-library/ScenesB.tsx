import React from "react";
import {AbsoluteFill, interpolate, random, useCurrentFrame} from "remotion";
import {Character, blinkAt, breathe, walkPose} from "../../components/Character";
import {Embers, Flame} from "../../components/Sea";
import {
  AS,
  COLLEAGUE,
  COLLEAGUE2,
  CityMound,
  DIGGER,
  DIGGER2,
  DuskSky,
  EXCAVATOR,
  READER,
  READER_VEST,
  SHEPHERD,
  Tablet,
  VISITOR,
} from "../../components/Assyria";
import {Glow, Vignette} from "../../components/Finish";
import {INK, fonts, palette} from "../../style/theme";
import {Cam, H, Svg, W, clamp, easeInOut, easeOut, lerp, type SceneProps} from "../armada/kit";

// A layered mound in cross-section with a band of broken tablets inside.
const MoundSlice: React.FC<{f: number; grass?: number; seed: string}> = ({f, grass = 1, seed}) => (
  <g>
    <path d={`M -200 700 Q 200 520 540 500 Q 880 520 1280 700 L 1280 ${H + 200} L -200 ${H + 200} Z`} fill={AS.soil} stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} d={`M -200 ${800 + i * 170} Q 540 ${640 + i * 190} 1280 ${800 + i * 170}`} stroke={i % 2 ? AS.soilDark : "#A07A50"} strokeWidth={34} fill="none" opacity={0.55} />
    ))}
    {/* rubble and tablets band */}
    <path d="M -200 960 Q 540 840 1280 960 L 1280 1110 Q 540 1000 -200 1110 Z" fill="#6E4A2E" stroke={INK} strokeWidth={4} />
    {new Array(16).fill(0).map((_, i) => (
      <rect key={`r${i}`} x={-80 + i * 80} y={930 + random(`${seed}ry${i}`) * 110} width={50} height={30} rx={5} fill={AS.brickShade} stroke={INK} strokeWidth={3} transform={`rotate(${random(`${seed}rr${i}`) * 60 - 30} ${-55 + i * 80} ${945 + random(`${seed}ry${i}`) * 110})`} />
    ))}
    {new Array(7).fill(0).map((_, i) => (
      <Tablet key={i} x={140 + i * 135} y={980 + random(`${seed}ty${i}`) * 60} w={92} h={120} rot={random(`${seed}tr${i}`) * 140 - 70} seed={`${seed}t${i}`} broken={0.5 + random(`${seed}tb${i}`) * 0.4} baked={0.6} />
    ))}
    {/* grass skin */}
    <path d="M -200 700 Q 200 520 540 500 Q 880 520 1280 700" stroke={AS.grass} strokeWidth={26} fill="none" opacity={grass} />
    {new Array(30).fill(0).map((_, i) => {
      const gx = -100 + i * 46;
      const gy = 700 - Math.sin(((gx + 200) / 1480) * Math.PI) * 190;
      return <path key={i} d={`M ${gx} ${gy} l ${-6 + Math.sin(f / 10 + i) * 6} -26`} stroke="#4E6A2A" strokeWidth={5} opacity={grass} strokeLinecap="round" />;
    })}
  </g>
);

// ---------- 13. Buried in the rubble: the mound in cross-section ----------
export const MoundSection: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: "#9AC0E0"}}>
      <Cam dur={dur} from={1.0} to={1.14} origin="50% 52%">
        <Svg>
          <rect x={-200} y={-300} width={W + 400} height={H + 600} fill="#A8C8E0" />
          <circle cx={860} cy={240} r={80} fill="#FFF2C0" />
          <MoundSlice f={f} seed="ms" />
          <text x={540} y={1180} textAnchor="middle" fontFamily={fonts.label} fontSize={44} fontWeight={700} fill="#F2E6CF" opacity={0.8}>
            NINEVEH
          </text>
        </Svg>
        <Glow x={540} y={1200} r={420} color="#FFB070" intensity={0.25} />
      </Cam>
      <Vignette strength={0.38} />
    </AbsoluteFill>
  );
};

// ---------- 14. Time-lapse: sun and moon race over the quiet mound ----------
export const TimeLapse: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const cycle = 24;
  const ph = (f % cycle) / cycle;
  const day = Math.sin(ph * Math.PI * 2) * 0.5 + 0.5;
  const sky = `rgb(${Math.round(30 + day * 140)},${Math.round(30 + day * 160)},${Math.round(70 + day * 160)})`;
  const sx = -100 + ph * (W + 200);
  const sy = 600 - Math.sin(ph * Math.PI) * 360;
  const shep = lerp(f, 0, dur, -120, 1200, (t) => t);
  return (
    <AbsoluteFill style={{background: sky}}>
      <Cam dur={dur} from={1.06} to={1.0}>
        <Svg>
          <rect x={-200} y={-300} width={W + 400} height={H + 600} fill={sky} />
          <circle cx={sx} cy={sy} r={70} fill={ph < 0.5 ? "#FFE08A" : "#F2F2FF"} />
          {new Array(20).fill(0).map((_, i) => (
            <circle key={i} cx={random(`tls${i}`) * W} cy={100 + random(`tlsy${i}`) * 500} r={3} fill="#FFF" opacity={1 - day} />
          ))}
          <path d={`M -200 1000 Q 200 760 540 740 Q 880 760 1280 1000 L 1280 ${H + 200} L -200 ${H + 200} Z`} fill={day > 0.5 ? "#8AA04A" : "#3E4A2A"} stroke={INK} strokeWidth={6} />
          <path d={`M -200 1000 Q 200 760 540 740 Q 880 760 1280 1000`} stroke="#5E7A2A" strokeWidth={14} fill="none" />
          {/* a shepherd and sheep amble across the top */}
          <g>
            <Character x={shep} y={1000 - Math.sin(((shep + 200) / 1480) * Math.PI) * 220 + 30} scale={0.6} outfit={SHEPHERD} expression="neutral" blink={blinkAt(f)} pose={walkPose(f, 0.8)} holding="staff" frame={f} />
            {[1, 2, 3].map((k) => {
              const x = shep - k * 110;
              const y = 1000 - Math.sin(((x + 200) / 1480) * Math.PI) * 220 + 24;
              return (
                <g key={k} transform={`translate(${x} ${y + Math.abs(Math.sin(f / 3 + k)) * -6})`}>
                  <ellipse cx={0} cy={-40} rx={50} ry={34} fill="#F2EEE2" stroke={INK} strokeWidth={5} />
                  <circle cx={46} cy={-56} r={16} fill="#3A2A22" stroke={INK} strokeWidth={4} />
                  <path d="M -26 -10 L -26 6 M 24 -10 L 24 6" stroke={INK} strokeWidth={7} />
                </g>
              );
            })}
          </g>
          {/* seasonal tint: grass goes green then gold */}
          <rect x={-200} y={740} width={W + 400} height={H} fill={Math.floor(f / cycle) % 2 ? "#E0B040" : "#5AA040"} opacity={0.12} />
        </Svg>
      </Cam>
      <Vignette strength={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 15. An 1850s dig: workers, baskets and crates of tablet pieces ----------
export const Dig1850s: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const fill = interpolate(f, [0, dur], [0.2, 1], clamp);
  return (
    <AbsoluteFill style={{background: "#E8C89A"}}>
      <Cam dur={dur} from={1.1} to={1.0} origin="50% 55%" dx={10}>
        <Svg>
          <rect x={-200} y={-300} width={W + 400} height={H + 600} fill="#F2D6A6" />
          <circle cx={880} cy={260} r={80} fill="#FFF6D8" />
          <path d={`M -200 760 Q 540 560 1280 760 L 1280 ${H + 200} L -200 ${H + 200} Z`} fill="#C9A06A" stroke={INK} strokeWidth={6} />
          {/* trench */}
          <path d="M 120 980 L 960 980 L 900 1220 L 180 1220 Z" fill="#8A6440" stroke={INK} strokeWidth={6} />
          <path d="M 180 1220 L 900 1220 L 900 1260 L 180 1260 Z" fill="#6E4A2E" />
          {[0, 1, 2, 3].map((i) => (
            <Tablet key={i} x={260 + i * 170} y={1180} w={80} h={100} rot={random(`dgr${i}`) * 80 - 40} seed={`dg${i}`} broken={0.5} baked={0.6} />
          ))}
          <Character x={330} y={1200} scale={0.85} outfit={DIGGER} expression="determined" blink={blinkAt(f, 3)} pose={{armFrontUpper: 110 + Math.sin(f / 4) * 30, armFrontLower: 20, armBackUpper: 100 + Math.sin(f / 4) * 30, armBackLower: 20, bodyLean: 14, bob: breathe(f)}} holding="stick" frame={f} />
          <Character x={640} y={1200} scale={0.85} outfit={DIGGER2} facing={-1} expression="happy" blink={blinkAt(f, 41)} pose={{armFrontUpper: 150, armFrontLower: 10, armBackUpper: 140, armBackLower: 10, bob: breathe(f, 4)}} holding="basket" frame={f} />
          {/* excavator with notebook on the rim */}
          <Character x={880} y={960} scale={0.9} outfit={EXCAVATOR} facing={-1} expression="thinking" blink={blinkAt(f, 17)} pose={{armFrontUpper: 60, armFrontLower: 70, bob: breathe(f, 9)}} holding="clipboard" frame={f} />
          {/* crates */}
          {[0, 1].map((k) => (
            <g key={k} transform={`translate(${130 + k * 230} 960)`}>
              <rect x={-90} y={-130} width={180} height={130} fill="#A87A44" stroke={INK} strokeWidth={5} />
              <path d="M -90 -86 L 90 -86 M -90 -42 L 90 -42" stroke="#7A5428" strokeWidth={4} />
              {new Array(Math.round(fill * 5)).fill(0).map((_, i) => (
                <rect key={i} x={-76 + i * 30} y={-150 - (i % 2) * 8} width={26} height={34} rx={5} fill={AS.clay} stroke={INK} strokeWidth={3} />
              ))}
              <text x={0} y={-50} textAnchor="middle" fontFamily={fonts.label} fontSize={26} fontWeight={700} fill="#4A2E14">
                {k ? "K" : "NINEVEH"}
              </text>
            </g>
          ))}
        </Svg>
        <Glow x={880} y={260} r={500} color="#FFF4D0" intensity={0.35} />
      </Cam>
      <Vignette strength={0.34} />
    </AbsoluteFill>
  );
};

// The reading room in 1872: dim, daylit, plaster walls, planks on trestles (no gas lamps).
const StudyRoom: React.FC<{f: number}> = ({f}) => (
  <g>
    <rect x={-200} y={-300} width={W + 400} height={H + 600} fill="#6E7468" />
    {/* tall window, grey London light */}
    <rect x={620} y={160} width={340} height={640} fill="#C9D2D6" stroke={INK} strokeWidth={8} />
    <path d="M 790 160 L 790 800 M 620 373 L 960 373 M 620 586 L 960 586" stroke="#4A4A44" strokeWidth={12} />
    <path d="M 640 180 L 760 180 L 640 340 Z" fill="#FFF" opacity={0.25} />
    {/* light shaft */}
    <path d="M 620 800 L 960 800 L 760 1300 L 120 1300 Z" fill="#E8EEF0" opacity={0.12 + 0.02 * Math.sin(f / 20)} />
    {/* shelves of boxes */}
    <rect x={-60} y={200} width={560} height={600} fill="#5A4632" stroke={INK} strokeWidth={6} />
    {[0, 1, 2].map((r) => (
      <g key={r}>
        <rect x={-50} y={330 + r * 180} width={540} height={18} fill="#3E2E1E" />
        {[0, 1, 2, 3, 4].map((c) => (
          <rect key={c} x={-40 + c * 104} y={240 + r * 180} width={90} height={90} fill="#8A7050" stroke={INK} strokeWidth={4} />
        ))}
      </g>
    ))}
    <rect x={-200} y={1240} width={W + 400} height={900} fill="#5E4A36" stroke={INK} strokeWidth={6} />
  </g>
);

// Planks on trestles covered with fragments.
const Trestle: React.FC<{y: number; seed: string}> = ({y, seed}) => (
  <g>
    {[180, 900].map((tx) => (
      <path key={tx} d={`M ${tx - 50} ${y + 260} L ${tx} ${y} L ${tx + 50} ${y + 260}`} stroke="#4A3420" strokeWidth={16} fill="none" />
    ))}
    <rect x={60} y={y - 26} width={960} height={34} fill="#9A7A54" stroke={INK} strokeWidth={5} />
    {new Array(9).fill(0).map((_, i) => (
      <Tablet key={i} x={110 + i * 105} y={y - 50} w={70} h={56} rot={random(`${seed}r${i}`) * 40 - 20} seed={`${seed}${i}`} broken={0.5} baked={0.6} rows={3} />
    ))}
  </g>
);

// ---------- 16. Lucky break three: one broken piece in window light ----------
export const Fragment: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: "#3A3A36"}}>
      <Cam dur={dur} from={1.0} to={1.12} origin="50% 48%">
        <Svg>
          <rect x={-200} y={-300} width={W + 400} height={H + 600} fill="#4A4A42" />
          <rect x={-200} y={1060} width={W + 400} height={900} fill="#8A6A48" stroke={INK} strokeWidth={6} />
          {new Array(5).fill(0).map((_, i) => (
            <path key={i} d={`M -200 ${1100 + i * 60} L ${W + 200} ${1100 + i * 60}`} stroke="#6A4E34" strokeWidth={4} />
          ))}
          <path d="M 700 -300 L 1100 -300 L 760 1300 L 300 1300 Z" fill="#E8EEF0" opacity={0.14} />
          <Tablet x={540} y={820} w={420} h={520} rot={-4} seed="fr" broken={0.8} baked={0.55} rows={9} />
          {/* dust motes */}
          {new Array(16).fill(0).map((_, i) => {
            const t = ((f + i * 9) % 90) / 90;
            return <circle key={i} cx={400 + random(`frm${i}`) * 400 + Math.sin(f / 20 + i) * 30} cy={300 + t * 800} r={3} fill="#FFF" opacity={0.5 * Math.sin(t * Math.PI)} />;
          })}
        </Svg>
        <Glow x={620} y={720} r={460} color="#EEF4F8" intensity={0.35} />
      </Cam>
      <Vignette strength={0.48} />
    </AbsoluteFill>
  );
};

// ---------- 17. 1872: the reader at the trestles with a magnifying glass ----------
export const SmithStudy: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const lean = interpolate(f, [0, dur * 0.6], [0, 1], {...clamp, easing: easeInOut});
  return (
    <AbsoluteFill style={{background: "#4A4E46"}}>
      <Cam dur={dur} from={1.12} to={1.0} origin="50% 50%">
        <Svg>
          <StudyRoom f={f} />
          <Trestle y={1080} seed="ss" />
          <Character
            x={420}
            y={1330}
            scale={1.2}
            outfit={READER}
            expression="thinking"
            blink={blinkAt(f, 25)}
            look={0.7}
            pose={{bodyLean: 8 + lean * 10, headTilt: 10, armFrontUpper: 100, armFrontLower: 40, armBackUpper: 60, armBackLower: 60, bob: breathe(f)}}
          />
          {/* magnifying glass */}
          <g transform={`translate(${640 + Math.sin(f / 12) * 8} ${980 - lean * 20})`}>
            <path d="M -40 40 L -100 110" stroke="#5A3A22" strokeWidth={16} strokeLinecap="round" />
            <circle cx={0} cy={0} r={62} fill="#D8E8F0" opacity={0.45} stroke={INK} strokeWidth={8} />
            <circle cx={0} cy={0} r={62} fill="none" stroke={palette.gold} strokeWidth={4} />
            <path d="M -30 -30 Q -10 -44 14 -40" stroke="#FFF" strokeWidth={6} fill="none" opacity={0.7} />
          </g>
        </Svg>
        <Glow x={790} y={480} r={520} color="#EEF4F8" intensity={0.35} />
      </Cam>
      <Vignette strength={0.42} />
    </AbsoluteFill>
  );
};

// Shared sea for the flood shots.
const FloodSea: React.FC<{f: number; y: number}> = ({f, y}) => (
  <g>
    <rect x={-200} y={y} width={W + 400} height={H} fill="#3E6A8A" stroke={INK} strokeWidth={6} />
    {new Array(7).fill(0).map((_, r) => (
      <path
        key={r}
        d={`M -200 ${y + 20 + r * 70} ${new Array(14).fill(0).map((__, i) => `q 50 ${-22 + Math.sin(f / 6 + i + r) * 6} 100 0`).join(" ")}`}
        stroke={r % 2 ? "#6A9ABA" : "#2E5270"}
        strokeWidth={8}
        fill="none"
        transform={`translate(${((f * (1 + r * 0.3)) % 100) - 100} 0)`}
      />
    ))}
  </g>
);

// The boat as drawn on the tablet's story: a big reed-and-pitch vessel with a house on deck.
const Ark: React.FC<{x: number; y: number; s?: number; rock?: number}> = ({x, y, s = 1, rock = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rock}) scale(${s})`}>
    <path d="M -280 -40 Q -300 40 -200 70 L 200 70 Q 300 40 280 -40 Z" fill="#5A3A22" stroke={INK} strokeWidth={7} />
    {[-10, 20, 46].map((ly) => (
      <path key={ly} d={`M -270 ${ly} L 270 ${ly}`} stroke="#3A2414" strokeWidth={5} />
    ))}
    <rect x={-150} y={-170} width={300} height={130} fill="#8A5A34" stroke={INK} strokeWidth={6} />
    <path d="M -180 -170 L 0 -240 L 180 -170 Z" fill="#6A4022" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-30} y={-130} width={60} height={60} fill="#2A1A10" stroke={INK} strokeWidth={4} />
  </g>
);

// ---------- 18. The story on the tablet: a flood and a boat stuck on a mountain ----------
export const FloodBoat: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const b = beats.boat ?? Math.round(dur * 0.4);
  const sink = interpolate(f, [b - 10, b + 16], [0, 1], {...clamp, easing: easeOut});
  const seaY = 900 + sink * 160;
  return (
    <AbsoluteFill style={{background: "#5A6A7A"}}>
      <Cam dur={dur} from={1.0} to={1.1} origin="50% 50%">
        <Svg>
          <rect x={-200} y={-300} width={W + 400} height={H + 600} fill="#6A7A8A" />
          {/* rain clearing */}
          {new Array(40).fill(0).map((_, i) => {
            const rx = (random(`fbr${i}`) * (W + 200) + f * 6) % (W + 200);
            const ry = (random(`fbry${i}`) * 900 + f * 40) % 1000;
            return <path key={i} d={`M ${rx} ${ry} l -14 46`} stroke="#C9D8E8" strokeWidth={4} opacity={0.6 * (1 - sink)} />;
          })}
          {/* mountain peak */}
          <path d="M 120 1200 L 540 640 L 960 1200 Z" fill="#7A6A5A" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <path d="M 540 640 L 640 780 L 590 760 L 540 800 L 490 760 L 440 780 Z" fill="#A89A8A" stroke={INK} strokeWidth={5} />
          <Ark x={540} y={700 - (1 - sink) * 40} s={0.9} rock={(1 - sink) * Math.sin(f / 6) * 6} />
          <FloodSea f={f} y={seaY} />
        </Svg>
        <Glow x={540} y={500} r={500} color="#F2F0E0" intensity={0.25 + sink * 0.2} />
      </Cam>
      <Vignette strength={0.42} />
    </AbsoluteFill>
  );
};

// ---------- 19. A bird sent out to find dry land ----------
export const BirdFlight: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const bx = lerp(f, 0, dur, 360, 860, (t) => t);
  const by = lerp(f, 0, dur, 820, 560, easeOut);
  const flap = Math.sin(f / 2.5) * 34;
  return (
    <AbsoluteFill style={{background: "#9AB8D0"}}>
      <Cam dur={dur} from={1.04} to={1.0} dx={-40}>
        <Svg>
          <rect x={-200} y={-300} width={W + 400} height={H + 600} fill="#A8C4DA" />
          <circle cx={900} cy={300} r={90} fill="#FFF2C0" opacity={0.9} />
          <path d="M 0 1050 L 260 820 L 520 1050 Z" fill="#7A6A5A" stroke={INK} strokeWidth={6} />
          <Ark x={260} y={880} s={0.45} />
          <FloodSea f={f} y={1040} />
          {/* the bird */}
          <g transform={`translate(${bx} ${by}) scale(2.4)`}>
            <path d={`M 0 0 Q -40 ${-20 - flap} -80 ${-flap * 0.6} Q -40 ${-4} 0 0 Z`} fill="#F4F2EA" stroke={INK} strokeWidth={4} />
            <ellipse cx={10} cy={4} rx={36} ry={16} fill="#F4F2EA" stroke={INK} strokeWidth={4} />
            <circle cx={44} cy={-2} r={11} fill="#F4F2EA" stroke={INK} strokeWidth={4} />
            <path d="M 54 -2 l 10 3 l -10 3 Z" fill={palette.amber} stroke={INK} strokeWidth={2} />
            <circle cx={47} cy={-4} r={2.5} fill={INK} />
            <path d={`M 0 0 Q 30 ${-24 - flap} 60 ${-flap * 0.7} Q 30 ${-6} 0 0 Z`} fill="#E6E2D6" stroke={INK} strokeWidth={4} />
          </g>
          <path d={`M ${bx - 200} ${by + 60} Q ${bx - 100} ${by + 30} ${bx - 30} ${by + 10}`} stroke="#FFF" strokeWidth={4} strokeDasharray="10 14" fill="none" opacity={0.7} />
        </Svg>
      </Cam>
      <Vignette strength={0.36} />
    </AbsoluteFill>
  );
};

// ---------- 20. The tablet glows: the Epic of Gilgamesh ----------
export const GilgameshTablet: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const b = beats.name ?? 12;
  const p = interpolate(f, [b - 4, b + 10], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#2A1E2A"}}>
      <Cam dur={dur} from={1.0} to={1.08} origin="50% 45%">
        <Svg>
          <rect x={-200} y={-300} width={W + 400} height={H + 600} fill="#2E2236" />
          {new Array(12).fill(0).map((_, i) => (
            <path key={i} d={`M 540 760 L ${540 + Math.cos((i / 12) * Math.PI * 2 + f / 60) * 1400} ${760 + Math.sin((i / 12) * Math.PI * 2 + f / 60) * 1400}`} stroke={palette.gold} strokeWidth={60} opacity={0.05 + p * 0.05} />
          ))}
          <Tablet x={540} y={660} w={420} h={520} seed="gg" broken={0.6} baked={0.55} rows={9} glow={p * 0.25} />
          <g opacity={p} transform={`translate(0 ${(1 - p) * 30})`}>
            <rect x={170} y={970} width={740} height={130} rx={14} fill={palette.parchment} stroke={INK} strokeWidth={6} />
            <text x={540} y={1056} textAnchor="middle" fontFamily={fonts.label} fontSize={62} fontWeight={700} fill={palette.inkBrown}>
              EPIC OF GILGAMESH
            </text>
          </g>
        </Svg>
        <Glow x={540} y={760} r={520} color="#FFD27A" intensity={0.3 + p * 0.3} />
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 21. By one account: he leaps up and starts pulling off his jacket ----------
export const SmithUndress: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const b = beats.jump ?? 8;
  const t = Math.max(0, f - b);
  const hop = Math.abs(Math.sin(t / 4)) * 40 * (t > 0 ? 1 : 0);
  const off = interpolate(t, [10, 26], [0, 1], clamp);
  const jx = 520 + off * 300;
  const jy = 900 - off * 500 + off * off * 300;
  return (
    <AbsoluteFill style={{background: "#4A4E46"}}>
      <Cam dur={dur} from={1.04} to={1.0} shake={t > 0 && t < 30 ? 4 : 0}>
        <Svg>
          <StudyRoom f={f} />
          <Trestle y={1120} seed="su" />
          <Character x={150} y={1360} scale={0.95} outfit={COLLEAGUE} facing={1} expression={t > 6 ? "shocked" : "neutral"} blink={blinkAt(f, 31)} look={0.8} pose={{bodyLean: -8, armFrontUpper: t > 6 ? 70 : 10, armFrontLower: 60, bob: breathe(f)}} />
          <Character x={960} y={1360} scale={0.95} outfit={COLLEAGUE2} facing={-1} expression={t > 6 ? "shocked" : "neutral"} blink={blinkAt(f, 51)} look={0.8} pose={{bodyLean: -10, armFrontUpper: t > 6 ? 120 : 10, armFrontLower: 20, armBackUpper: t > 6 ? 110 : 0, bob: breathe(f, 6)}} />
          <Character
            x={540}
            y={1300 - hop}
            scale={1.15}
            outfit={off > 0.3 ? READER_VEST : READER}
            expression={t > 0 ? "laugh" : "shocked"}
            blink={0}
            pose={{armFrontUpper: 160 + Math.sin(t / 3) * 20, armFrontLower: 10, armBackUpper: 150 - Math.sin(t / 3) * 20, armBackLower: 10, legFrontUpper: Math.sin(t / 4) * 20, legBackUpper: -Math.sin(t / 4) * 20, bob: 0}}
          />
          {/* the jacket flying off */}
          {off > 0.3 && (
            <g transform={`translate(${jx} ${jy}) rotate(${off * 300})`}>
              <path d="M -60 -50 L 60 -50 L 80 60 L 30 70 L 20 0 L -20 0 L -30 70 L -80 60 Z" fill="#2E3240" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            </g>
          )}
          {/* exclamation */}
          {t > 2 &&
            [0, 1].map((i) => (
              <text key={i} x={380 + i * 340} y={560 - ((t + i * 5) % 20)} textAnchor="middle" fontFamily={fonts.label} fontSize={110} fontWeight={700} fill={palette.gold} stroke={INK} strokeWidth={6} paintOrder="stroke">
                !
              </text>
            ))}
        </Svg>
        <Glow x={790} y={480} r={520} color="#EEF4F8" intensity={0.3} />
      </Cam>
      <Vignette strength={0.42} />
    </AbsoluteFill>
  );
};

// ---------- 22. Paper burns, clay bakes ----------
export const PaperClay: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const b1 = beats.paper ?? 2;
  const b2 = beats.clay ?? Math.round(dur * 0.45);
  const burn = interpolate(f, [b1, b1 + 30], [0, 1], clamp);
  const bake = interpolate(f, [b2, b2 + 24], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: "#1E1418"}}>
      <Cam dur={dur} from={1.0} to={1.06}>
        <Svg>
          <rect x={-200} y={-300} width={W / 2 + 200} height={H + 600} fill="#2A1A1E" />
          <rect x={W / 2} y={-300} width={W / 2 + 200} height={H + 600} fill="#3A2216" />
          <path d={`M ${W / 2} -300 L ${W / 2} ${H + 300}`} stroke={INK} strokeWidth={10} />
          {/* left: a paper scroll curls and burns away */}
          <g opacity={1 - burn * 0.9}>
            <rect x={90} y={520 + burn * 200} width={340} height={Math.max(0, 480 - burn * 460)} fill="#F2E6CF" stroke={INK} strokeWidth={6} />
            {new Array(7).fill(0).map((_, i) => (
              <path key={i} d={`M 120 ${580 + i * 60 + burn * 200} L ${400 - (i % 3) * 40} ${580 + i * 60 + burn * 200}`} stroke="#5A4A3A" strokeWidth={6} opacity={Math.max(0, 1 - burn * 1.6)} />
            ))}
          </g>
          <Flame x={260} y={1040} size={120 + 150 * Math.sin(burn * Math.PI)} frame={f} seed={70} />
          <Embers frame={f} x={260} y={1000} spread={300} count={25} seed="pce" />
          {/* right: clay glows and hardens */}
          <Tablet x={810} y={780} w={300} h={400} seed="pct" baked={0.2 + bake * 0.7} glow={Math.sin(bake * Math.PI) * 0.8} />
          <Flame x={810} y={1040} size={140 * (1 - bake * 0.6)} frame={f} seed={71} />
          <text x={260} y={360} textAnchor="middle" fontFamily={fonts.label} fontSize={64} fontWeight={700} fill="#F2E6CF" opacity={0.9}>
            PAPER
          </text>
          <text x={810} y={360} textAnchor="middle" fontFamily={fonts.label} fontSize={64} fontWeight={700} fill={palette.gold} opacity={0.9}>
            CLAY
          </text>
        </Svg>
        <Glow x={260} y={900} r={340} color="#FF7A1A" intensity={0.5 * Math.sin(burn * Math.PI) + 0.1} />
        <Glow x={810} y={800} r={340} color="#FF9A4A" intensity={0.4 * Math.sin(bake * Math.PI) + 0.1} />
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 23. Button: dusk over Nineveh dissolves to the tablet in its case ----------
export const FinalFire: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const b = beats.lucky ?? Math.round(dur * 0.55);
  const mix = interpolate(f, [b - 14, b + 8], [0, 1], {...clamp, easing: easeInOut});
  return (
    <AbsoluteFill style={{background: "#1A0E1A"}}>
      <AbsoluteFill style={{opacity: 1 - mix}}>
        <Cam dur={dur} from={1.0} to={1.08}>
          <Svg>
            <DuskSky w={W} h={H} id="ff" frame={f} sunX={260} sunY={900} glow={0.6} />
            <CityMound x={600} y={1120} w={900} frame={f} lit={1} burn={0.6} seed="ff" />
            <path d={`M -200 1160 L ${W + 200} 1160 L ${W + 200} ${H + 200} L -200 ${H + 200} Z`} fill="#3A2440" />
          </Svg>
          <Glow x={600} y={900} r={500} color="#FF8A3A" intensity={0.4} />
        </Cam>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: mix}}>
        <Cam dur={dur} from={1.12} to={1.04} origin="45% 40%">
          <Svg>
            <rect x={-200} y={-300} width={W + 400} height={H + 600} fill="#2A3242" />
            <rect x={-200} y={1240} width={W + 400} height={900} fill="#3E3A3A" stroke={INK} strokeWidth={6} />
            <rect x={200} y={980} width={680} height={300} fill="#4A4448" stroke={INK} strokeWidth={6} />
            <rect x={200} y={420} width={680} height={560} fill="#B8D4E0" opacity={0.16} stroke={INK} strokeWidth={6} />
            <rect x={250} y={900} width={580} height={80} fill="#2A2228" stroke={INK} strokeWidth={4} />
            <Tablet x={540} y={720} w={280} h={360} seed="ffm" baked={0.55} broken={0.5} />
            <path d="M 240 440 L 340 440 L 240 600 Z" fill="#FFF" opacity={0.16} />
            <Character x={900} y={1230} scale={0.95} outfit={VISITOR} facing={-1} expression="happy" blink={blinkAt(f, 4)} look={0.7} pose={{bodyLean: 6, bob: breathe(f)}} />
          </Svg>
          <Glow x={540} y={700} r={420} color="#FFD8A0" intensity={0.55} />
        </Cam>
      </AbsoluteFill>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};


