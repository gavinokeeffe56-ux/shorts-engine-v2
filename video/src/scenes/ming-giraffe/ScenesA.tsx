import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {Character, blinkAt, breathe, walkPose} from "../../components/Character";
import {Glow, Grain, Vignette} from "../../components/Finish";
import {
  ATTENDANT,
  BrushColumns,
  EMPEROR_M,
  ENVOY,
  ENVOY2,
  Giraffe,
  GiraffeHeadBig,
  Incense,
  Junk,
  Lantern,
  MC,
  OceanMap,
  MapGiraffeIcon,
  OFFICIAL_BLUE,
  OFFICIAL_GREEN,
  OFFICIAL_RED,
  PLACES_M,
  PalaceHall,
  PalaceRoof,
  Pillar,
  Qilin,
  RuyiCloud,
  SCRIBE,
  TealSea,
  useOceanProj,
} from "../../components/Ming";
import {INK, palette} from "../../style/theme";
import {Cam, H, Svg, W, clamp, easeOut, lerp, type SceneProps} from "../armada/kit";

const bowPose = (f: number, k = 0, deep = 1) => ({bodyLean: 18 * deep + Math.sin(f / 20 + k) * 2, headTilt: 10 * deep, armFrontUpper: 40, armFrontLower: 60, armBackUpper: 30, armBackLower: 60, bob: breathe(f, k)});

// ---------- 1. 1414: a giraffe is led into the palace hall ----------
export const GiraffeCourtEntry: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const gx = lerp(f, 0, dur, 240, 440);
  return (
    <AbsoluteFill style={{background: MC.redDeep}}>
      <Cam dur={dur} from={1.0} to={1.08} origin="55% 45%">
        <Svg>
          <PalaceHall w={W} h={H} frame={f} id="gce" doors={1} />
          <Lantern x={250} y={420} frame={f} seed="l1" s={0.9} />
          <Lantern x={830} y={400} frame={f} seed="l2" s={0.9} />
          <Incense x={880} y={1040} frame={f} seed="gi" />
          <Giraffe x={gx} y={1220} s={0.9} frame={f} walk={0.6} id="gce-g" blink={blinkAt(f, 30)} neck={-4} />
          <Character x={gx + 300} y={1260} scale={0.72} facing={1} pose={walkPose(f, 0.8)} outfit={ATTENDANT} expression="happy" blink={blinkAt(f, 9)} />
          <Character x={150} y={1420} scale={0.82} facing={1} pose={bowPose(f, 1)} outfit={OFFICIAL_RED} expression="shocked" blink={blinkAt(f, 3)} />
          <Character x={930} y={1440} scale={0.85} facing={-1} pose={bowPose(f, 2)} outfit={OFFICIAL_BLUE} expression="shocked" blink={blinkAt(f, 40)} />
        </Svg>
        <Glow x={540} y={720} r={420} color="#FFE7A8" intensity={0.35} />
      </Cam>
      <Cam dur={dur} from={1.0} to={1.14} dx={-30}>
        <Svg>
          <Pillar x={20} y0={0} y1={1920} r={70} />
          <Pillar x={1080} y0={0} y1={1920} r={70} />
        </Svg>
      </Cam>
      <Vignette strength={0.55} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 2. The official record: columns of brush strokes, a qilin glows up out of the ink ----------
export const RecordScroll: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const g = beats.glow ?? Math.round(dur * 0.7);
  const unroll = lerp(f, 0, dur * 0.4, 0.25, 1, easeOut);
  const reveal = lerp(f, 4, g, 0, 1);
  const glow = interpolate(f, [g - 4, g + 10], [0, 1], {...clamp, easing: easeOut});
  const sw = 900 * unroll;
  return (
    <AbsoluteFill style={{background: "#3A2414"}}>
      <Cam dur={dur} from={1.04} to={1.12} origin="50% 45%">
        <Svg>
          {/* desk planks */}
          {new Array(10).fill(0).map((_, i) => (
            <rect key={i} x={0} y={i * 200} width={W} height={200} fill={i % 2 ? "#4A2E1A" : "#55361F"} stroke={INK} strokeWidth={3} opacity={0.9} />
          ))}
          {/* the scroll */}
          <rect x={540 - sw / 2} y={560} width={sw} height={470} fill={MC.silk} stroke={INK} strokeWidth={6} />
          <rect x={540 - sw / 2} y={560} width={sw} height={470} fill="url(#none)" />
          <g clipPath="url(#rs-clip)">
            <BrushColumns x={540 + 380} y={610} cols={13} rows={7} reveal={reveal} seed="rs" gap={64} size={44} />
          </g>
          <defs>
            <clipPath id="rs-clip">
              <rect x={540 - sw / 2} y={560} width={sw} height={470} />
            </clipPath>
          </defs>
          <rect x={540 - sw / 2 - 30} y={540} width={34} height={510} rx={14} fill="#7A4A2C" stroke={INK} strokeWidth={5} />
          <rect x={540 + sw / 2 - 4} y={540} width={34} height={510} rx={14} fill="#7A4A2C" stroke={INK} strokeWidth={5} />
          {/* red seal */}
          <rect x={540 - sw / 2 + 40} y={940} width={64} height={64} fill={palette.crimson} stroke={INK} strokeWidth={4} opacity={reveal > 0.9 ? 1 : 0} />
          {/* the qilin rising, gold */}
          <g opacity={glow} transform={`translate(0 ${(1 - glow) * 60})`}>
            <Qilin x={540} y={540} s={0.62} frame={f} id="rs-q" gallop={0.3} glow={1} />
          </g>
          {/* scribe's sleeve and brush from the right */}
          <g transform={`translate(${lerp(f, 0, g, 900, 900 - reveal * 160)} ${lerp(f, 0, g, 1180, 1120)})`}>
            <path d="M 0 0 Q 120 -40 300 -10 L 320 160 L 40 160 Z" fill={SCRIBE.coat} stroke={INK} strokeWidth={7} />
            <circle cx={0} cy={0} r={30} fill={SCRIBE.skin} stroke={INK} strokeWidth={6} />
            <rect x={-10} y={-140} width={14} height={130} rx={5} fill="#8A5A2E" stroke={INK} strokeWidth={4} transform="rotate(-20)" />
          </g>
        </Svg>
        <Glow x={540} y={360} r={360} color={MC.goldLight} intensity={0.55 * glow} />
      </Cam>
      <Vignette strength={0.6} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 3. Almost nobody had seen one: courtiers gape up as the neck crosses overhead ----------
export const CourtiersGape: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const outfits = [OFFICIAL_GREEN, OFFICIAL_RED, OFFICIAL_BLUE, OFFICIAL_RED];
  return (
    <AbsoluteFill style={{background: MC.redDeep}}>
      <Cam dur={dur} from={1.08} to={1.0} dy={-20}>
        <Svg>
          <PalaceHall w={W} h={H} frame={f} id="cg" floorY={1700} />
          <Giraffe x={lerp(f, 0, dur, -260, -120)} y={2700} s={2.5} frame={f} walk={0.3} id="cg-g" neck={-10} blink={blinkAt(f, 20)} />
          {outfits.map((o, i) => (
            <Character
              key={i}
              x={170 + i * 250}
              y={1560 + (i % 2) * 40}
              scale={1.22}
              facing={i < 2 ? 1 : -1}
              expression="shocked"
              look={-0.6}
              blink={blinkAt(f, i * 17)}
              pose={{headTilt: -14 + Math.sin(f / 12 + i) * 3, bodyLean: -8, armFrontUpper: i % 2 ? 150 : 20, armFrontLower: i % 2 ? 10 : 30, bob: breathe(f, i * 5)}}
              outfit={o}
            />
          ))}
        </Svg>
      </Cam>
      <Vignette strength={0.5} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 4. The qilin of legend gallops through gold-edged clouds ----------
export const QilinClouds: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Cam dur={dur} from={1.0} to={1.1}>
        <Svg>
          <defs>
            <linearGradient id="qc-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#E8A04A" />
              <stop offset="0.6" stopColor="#F6D9A8" />
              <stop offset="1" stopColor="#F2C27A" />
            </linearGradient>
          </defs>
          <rect x={0} y={0} width={W} height={H} fill="url(#qc-sky)" />
          <circle cx={780} cy={460} r={150} fill="#FFF2C8" opacity={0.85} />
          <RuyiCloud x={lerp(f, 0, dur, 180, 120)} y={420} s={1.0} frame={f} seed="q1" />
          <RuyiCloud x={lerp(f, 0, dur, 900, 840)} y={760} s={0.8} frame={f} seed="q2" />
          <RuyiCloud x={lerp(f, 0, dur, 300, 240)} y={1260} s={1.3} frame={f} seed="q3" />
          <Qilin x={lerp(f, 0, dur, 300, 640)} y={1080} s={1.25} frame={f} gallop={1} id="qc-q" glow={0.8} />
          <RuyiCloud x={lerp(f, 0, dur, 760, 640)} y={1180} s={1.6} frame={f} seed="q4" />
          <RuyiCloud x={lerp(f, 0, dur, 80, 0)} y={1600} s={1.8} frame={f} seed="q5" />
        </Svg>
        <Glow x={560} y={800} r={420} color="#FFE7A8" intensity={0.4} />
      </Cam>
      <Vignette strength={0.45} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 5. Anatomy of a legend: deer's body, ox's tail, cloven hooves ----------
export const QilinAnatomy: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const b1 = beats.body ?? Math.round(dur * 0.3);
  const b2 = beats.tail ?? Math.round(dur * 0.55);
  const b3 = beats.hooves ?? Math.round(dur * 0.8);
  const pop = (b: number) => interpolate(f, [b - 3, b + 8], [0, 1], {...clamp, easing: easeOut});
  const tag = (b: number, x: number, y: number, tx: number, ty: number, r: number, text: string) => {
    const k = pop(b);
    return (
      <g opacity={k}>
        <circle cx={x} cy={y} r={r * (0.6 + 0.4 * k)} fill="none" stroke={palette.crimson} strokeWidth={9} strokeDasharray="18 10" />
        <path d={`M ${x} ${y - r} L ${tx} ${ty + 30}`} stroke={palette.crimson} strokeWidth={6} />
        <g transform={`translate(${tx} ${ty}) scale(${0.7 + 0.3 * k})`}>
          <rect x={-180} y={-38} width={360} height={70} rx={10} fill={MC.silk} stroke={INK} strokeWidth={5} />
          <text x={0} y={12} textAnchor="middle" fontFamily="Cinzel" fontWeight={900} fontSize={38} fill={INK} letterSpacing={2}>
            {text}
          </text>
        </g>
      </g>
    );
  };
  return (
    <AbsoluteFill style={{background: MC.silk}}>
      <Cam dur={dur} from={1.0} to={1.06}>
        <Svg>
          <rect x={40} y={260} width={W - 80} height={1000} fill="#F1E4C6" stroke={MC.silkDark} strokeWidth={10} />
          {new Array(20).fill(0).map((_, i) => (
            <path key={i} d={`M 40 ${300 + i * 48} L ${W - 40} ${300 + i * 48}`} stroke={MC.silkDark} strokeWidth={2} opacity={0.35} />
          ))}
          <Qilin x={560} y={1140} s={1.22} frame={f} id="qa-q" />
          {tag(b1, 560, 820, 760, 420, 120, "DEER'S BODY")}
          {tag(b2, 270, 620, 300, 340, 70, "OX'S TAIL")}
          {tag(b3, 430, 1140, 760, 1010, 60, "CLOVEN HOOVES")}
        </Svg>
      </Cam>
      <Vignette strength={0.35} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 6. A sign of a wise ruler: the emperor, and a qilin in the clouds beyond the doors ----------
export const ThroneOmen: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: MC.redDeep}}>
      <Cam dur={dur} from={1.06} to={1.0} dy={10}>
        <Svg>
          <defs>
            <linearGradient id="to-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#7FB6D8" />
              <stop offset="1" stopColor="#F6D9A8" />
            </linearGradient>
            <clipPath id="to-door">
              <path d="M 170 1060 L 170 420 Q 540 240 910 420 L 910 1060 Z" />
            </clipPath>
          </defs>
          <rect x={0} y={0} width={W} height={H} fill={MC.red} />
          <g clipPath="url(#to-door)">
            <rect x={0} y={0} width={W} height={H} fill="url(#to-sky)" />
            <RuyiCloud x={300} y={520} s={0.7} frame={f} seed="t1" />
            <Qilin x={lerp(f, 0, dur, 380, 640)} y={760} s={0.55} frame={f} gallop={0.8} id="to-q" glow={1} />
            <RuyiCloud x={760} y={640} s={0.6} frame={f} seed="t2" />
            <PalaceRoof x={540} y={930} w={900} s={0.9} />
          </g>
          <path d="M 170 1060 L 170 420 Q 540 240 910 420 L 910 1060" stroke={MC.gold} strokeWidth={22} fill="none" />
          <path d="M 170 1060 L 170 420 Q 540 240 910 420 L 910 1060" stroke={INK} strokeWidth={6} fill="none" />
          {/* throne back and emperor */}
          <path d="M 330 1500 L 330 900 Q 540 820 750 900 L 750 1500 Z" fill={MC.gold} stroke={INK} strokeWidth={7} />
          <path d="M 380 1460 L 380 940 Q 540 880 700 940 L 700 1460 Z" fill="#C8402E" stroke={INK} strokeWidth={5} />
          <Character x={540} y={1460} scale={1.05} outfit={EMPEROR_M} expression="smug" blink={blinkAt(f, 12)} pose={{bob: breathe(f), armFrontUpper: 30, armFrontLower: 70, armBackUpper: -30, armBackLower: -60}} look={-0.4} />
          <rect x={0} y={1460} width={W} height={460} fill={MC.floor} stroke={INK} strokeWidth={6} />
        </Svg>
        <Glow x={540} y={660} r={420} color="#FFF0C0" intensity={0.45} />
      </Cam>
      <Vignette strength={0.55} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 7. Look closely: skin-covered horns ----------
export const LookHorns: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const b = beats.ring ?? Math.round(dur * 0.45);
  const k = interpolate(f, [b - 6, b + 6], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: MC.red}}>
      <Cam dur={dur} from={1.0} to={1.1} origin="50% 30%">
        <Svg>
          <PalaceHall w={W} h={H} frame={f} id="lh" floorY={2100} />
          <rect x={0} y={0} width={W} height={H} fill="#3A0E0A" opacity={0.35} />
          <GiraffeHeadBig x={540} y={860} s={1.25} frame={f} blink={blinkAt(f, 25)} id="lh-h" />
          <g opacity={k} transform={`translate(${lerp(f, b - 6, b + 6, 900, 550)} 470)`}>
            <circle r={190} fill="none" stroke={INK} strokeWidth={26} />
            <circle r={190} fill="none" stroke={MC.gold} strokeWidth={14} />
            <path d="M 134 134 L 260 260" stroke={INK} strokeWidth={46} strokeLinecap="round" />
            <path d="M 134 134 L 260 260" stroke="#6A4426" strokeWidth={30} strokeLinecap="round" />
          </g>
        </Svg>
      </Cam>
      <Vignette strength={0.5} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 8. Cloven hooves on the palace tiles ----------
export const LookHooves: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [6, 16], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: MC.redDeep}}>
      <Cam dur={dur} from={1.04} to={1.12} origin="35% 60%">
        <Svg>
          <PalaceHall w={W} h={H} frame={f} id="lho" floorY={1080} />
          <Giraffe x={lerp(f, 0, dur, 600, 640)} y={1120} s={2.6} frame={f} facing={-1} walk={0.15} id="lho-g" />
          <g opacity={k}>
            <circle cx={lerp(f, 0, dur, 312, 352)} cy={1100} r={110 * (0.7 + 0.3 * k)} fill="none" stroke={INK} strokeWidth={18} />
            <circle cx={lerp(f, 0, dur, 312, 352)} cy={1100} r={110 * (0.7 + 0.3 * k)} fill="none" stroke={MC.gold} strokeWidth={9} />
          </g>
        </Svg>
      </Cam>
      <Vignette strength={0.55} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 9. A calm face, high above the crowd ----------
export const GiraffeTowers: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const crowd = [OFFICIAL_RED, OFFICIAL_BLUE, OFFICIAL_GREEN, OFFICIAL_RED, OFFICIAL_BLUE, OFFICIAL_GREEN];
  return (
    <AbsoluteFill style={{background: MC.redDeep}}>
      <Cam dur={dur} from={1.1} to={1.0} dy={30} origin="50% 30%">
        <Svg>
          <PalaceHall w={W} h={H} frame={f} id="gt" doors={1} />
          <Lantern x={180} y={380} frame={f} seed="g1" s={0.8} />
          <Lantern x={900} y={360} frame={f} seed="g2" s={0.8} />
          {crowd.slice(0, 3).map((o, i) => (
            <Character key={i} x={140 + i * 120} y={1160 + (i % 2) * 30} scale={0.48} facing={1} outfit={o} expression={i === 1 ? "happy" : "shocked"} look={0.5} pose={{headTilt: -18, bob: breathe(f, i * 9)}} blink={blinkAt(f, i * 11)} />
          ))}
          <Giraffe x={600} y={1200} s={1.05} frame={f} id="gt-g" blink={interpolate(f % 70, [40, 48, 56], [0, 1, 0], clamp)} headTilt={Math.sin(f / 30) * 3} neck={-2} />
          {crowd.slice(3).map((o, i) => (
            <Character key={`b${i}`} x={720 + i * 130} y={1250 + (i % 2) * 30} scale={0.52} facing={-1} outfit={o} expression="shocked" look={0.5} pose={{headTilt: -18, bob: breathe(f, i * 7)}} blink={blinkAt(f, i * 23)} />
          ))}
        </Svg>
        <Glow x={820} y={360} r={260} color="#FFE7A8" intensity={0.4} />
      </Cam>
      <Vignette strength={0.5} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 10. It came by sea: Bengal envoys and a giraffe aboard a Chinese junk ----------
export const SeaVoyage: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Cam dur={dur} from={1.0} to={1.08} dx={-20}>
        <Svg>
          <defs>
            <linearGradient id="sv-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#7A8CC0" />
              <stop offset="0.55" stopColor="#F2B48A" />
              <stop offset="1" stopColor="#FBD9A0" />
            </linearGradient>
          </defs>
          <rect x={0} y={0} width={W} height={H} fill="url(#sv-sky)" />
          <circle cx={860} cy={900} r={120} fill="#FFF0C8" />
          <RuyiCloud x={200} y={360} s={0.6} frame={f} seed="s1" color="#FCE6CC" edge="#E8A04A" />
          <TealSea w={W} y={1000} h={920} frame={f} id="sv" />
          <Junk x={lerp(f, 0, dur, 500, 580)} y={1110} s={0.9} frame={f} seed="sv">
            <Giraffe x={60} y={-90} s={0.56} frame={f} id="sv-g" neck={-6} blink={blinkAt(f, 14)} />
            <rect x={-60} y={-260} width={260} height={180} fill="#8A5A34" stroke={INK} strokeWidth={7} />
            {[0, 1, 2, 3, 4].map((i) => (
              <path key={i} d={`M ${-60 + i * 65} -260 L ${-60 + i * 65} -80`} stroke={INK} strokeWidth={5} opacity={0.5} />
            ))}
            <Character x={-250} y={-70} scale={0.55} facing={1} outfit={ENVOY} expression="happy" pose={{bob: breathe(f), armFrontUpper: 120, armFrontLower: 20}} blink={blinkAt(f, 5)} />
            <Character x={-140} y={-70} scale={0.52} facing={1} outfit={ENVOY2} expression="neutral" pose={{bob: breathe(f, 9)}} blink={blinkAt(f, 31)} />
          </Junk>
          <TealSea w={W} y={1240} h={700} frame={f + 30} id="sv2" />
        </Svg>
        <Glow x={860} y={900} r={360} color="#FFE7A8" intensity={0.45} />
      </Cam>
      <Vignette strength={0.45} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 11. Most likely from East Africa: the route Malindi -> Bengal -> China ----------
export const GiraffeRouteMap: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const P = useOceanProj(W, H);
  const a1 = lerp(f, 6, dur * 0.5, 0, 1);
  const a2 = lerp(f, dur * 0.45, dur * 0.9, 0, 1);
  const [mx, my] = P(PLACES_M.malindi);
  const ring = 70 + Math.sin(f / 5) * 8;
  return (
    <AbsoluteFill>
      <Cam dur={dur} from={1.12} to={1.0} origin="20% 55%">
        <OceanMap
          f={f}
          arrows={[
            {from: PLACES_M.malindi, to: PLACES_M.bengal, progress: a1, bend: -0.12},
            {from: PLACES_M.bengal, to: PLACES_M.china, progress: a2, bend: 0.25},
          ]}
          pins={[
            {at: PLACES_M.malindi, label: "Malindi"},
            {at: PLACES_M.bengal, label: "Bengal"},
            {at: PLACES_M.china, appearAt: 0.5},
          ]}
          pinProgress={a2}
        >
          <circle cx={mx} cy={my} r={ring} fill="none" stroke={palette.crimson} strokeWidth={8} strokeDasharray="16 10" />
          <MapGiraffeIcon x={mx - 10} y={my - 60} t={lerp(f, 0, 10, 0, 1)} frame={f} id="grm-i" />
        </OceanMap>
      </Cam>
      <Vignette strength={0.4} />
      <Grain />
    </AbsoluteFill>
  );
};
