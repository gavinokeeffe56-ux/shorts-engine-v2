import React from "react";
import {AbsoluteFill, interpolate, random, useCurrentFrame} from "remotion";
import {geoMercator} from "d3-geo";
import {Character, blinkAt, breathe, walkPose} from "../../components/Character";
import {Glow, Vignette} from "../../components/Finish";
import {ParchmentMap} from "../../components/ParchmentMap";
import {SnowFall} from "../../components/Dutch";
import {Bench, CP, Flask, HEVESY, HEVESY_SUIT, LabRoom, MarchColumn, Medal, Motes, Parcel, Shelf, WindowView, handAt, CaptionShade} from "../../components/Copenhagen";
import {INK, palette} from "../../style/theme";
import {Cam, H, Svg, W, clamp, easeOut, lerp, type SceneProps} from "../armada/kit";

// ---------- 12. Inside the lab, flask in the foreground; through the window, helmets file past ----------
export const WindowMarch: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const bob = breathe(f);
  return (
    <AbsoluteFill style={{background: CP.wall}}>
      <Cam dur={dur} from={1.05} to={1.14} dx={-20} origin="55% 45%">
        <Svg>
          <LabRoom w={W} h={H} floorY={1300} frame={f} windowX={600}>
            <WindowView x={600} frame={f} seed="wm" />
            <defs>
              <clipPath id="wm-clip">
                <rect x={600} y={170} width={340} height={560} />
              </clipPath>
            </defs>
            <g clipPath="url(#wm-clip)">
              <MarchColumn y={900} frame={f} w={1540} s={0.5} count={10} speed={3} seed="wmc" />
            </g>
          </LabRoom>
          <Bench x={-60} y={1060} w={620} h={300} />
          <Character x={230} y={1300} scale={1.3} outfit={HEVESY} expression="determined" blink={blinkAt(f, 3)} look={0.7} pose={{armFrontUpper: 60, armFrontLower: 50, armBackUpper: 40, armBackLower: 40, bob, headTilt: 10}} />
          <Flask x={470} y={1040} s={0.8} liquid={CP.orange} level={0.56} bubbles={0.4} frame={f} seed="wmf" />
          <CaptionShade id="WindowMarch" />
        </Svg>
        <Glow x={470} y={950} r={280} color="#FF7A10" intensity={0.6} />
        <Glow x={770} y={450} r={420} color="#DDE6F0" intensity={0.3} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 13. The orange flask on a high shelf; the camera pulls back until it is one bottle among many ----------
export const ShelfPlainSight: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, dur], [1.9, 1.0], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#C9C2AE"}}>
      <AbsoluteFill style={{scale: s, transformOrigin: "62% 44%"}}>
        <Svg>
          <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#C9C2AE" />
          {[380, 640, 900, 1160].map((y, i) => (
            <Shelf key={i} x={-60} y={y} w={1200} seed={`sp${i}`} skip={i === 2 ? [600, 740] : undefined} />
          ))}
          <Flask x={670} y={900} s={0.55} level={0.66} seed="spf" />
          {/* labels of ordinary jars */}
          <rect x={-100} y={1200} width={W + 200} height={900} fill="#8A7A64" />
          <CaptionShade id="ShelfPlainSight" />
        </Svg>
        <Glow x={670} y={840} r={200} color="#FF7A10" intensity={0.5} />
      </AbsoluteFill>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 14. Parchment map: a dotted route from Copenhagen across the water to Stockholm ----------
const MAP2: [[number, number], [number, number]] = [
  [8.5, 54.3],
  [21.8, 60.6],
];
export const MapToSweden: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const p = lerp(f, 6, dur * 0.85, 0, 1);
  const route: [number, number][] = [
    [12.57, 55.68],
    [13.0, 55.6],
    [14.2, 56.9],
    [15.6, 58.2],
    [18.07, 59.33],
  ];
  const proj = geoMercator().fitExtent(
    [
      [0, 0],
      [1000, 1150],
    ],
    {type: "MultiPoint", coordinates: [MAP2[0], [MAP2[1][0], MAP2[0][1]], MAP2[1], [MAP2[0][0], MAP2[1][1]]]},
  );
  const pts = route.map((q) => proj(q) as [number, number]);
  const segs = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
  let remain = segs.reduce((a, b) => a + b, 0) * p;
  let head = pts[0];
  for (let i = 0; i < segs.length && remain > 0; i++) {
    const k = Math.min(1, remain / segs[i]);
    head = [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k];
    remain -= segs[i];
  }
  return (
    <AbsoluteFill style={{background: palette.parchment}}>
      <Cam dur={dur} from={1.02} to={1.12} dx={-30} dy={40} origin="55% 45%">
        <div style={{position: "absolute", left: 40, top: 200, width: 1000, height: 1150}}>
          <ParchmentMap
            width={1000}
            height={1150}
            bounds={MAP2}
            frame={f}
            route={route}
            progress={p}
            labels={[
              {text: "DENMARK", at: [9.6, 55.6], size: 40},
              {text: "SWEDEN", at: [13.4, 59.4], size: 52},
              {text: "Baltic Sea", at: [18.6, 56.6], size: 30, italic: true},
            ]}
            pins={[
              {at: [12.57, 55.68], label: "Copenhagen", appearAt: 0},
              {at: [18.07, 59.33], label: "Stockholm", appearAt: 0.9},
            ]}
            pinProgress={p}
          />
        </div>
        <Svg>
          <g transform={`translate(${40 + head[0]} ${200 + head[1] - 44}) rotate(${Math.sin(f / 5) * 6})`}>
            <rect x={-46} y={-30} width={92} height={62} rx={8} fill="#7A4A2A" stroke={INK} strokeWidth={5} />
            <path d="M -18 -30 L -18 -44 L 18 -44 L 18 -30" stroke={INK} strokeWidth={6} fill="none" />
            <path d="M -46 0 L 46 0" stroke="#4A2A18" strokeWidth={4} />
          </g>
        </Svg>
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};

// ---------- 15. The empty lab at night; the flask glows faintly on the shelf while days and nights pass ----------
export const EmptyLab: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const cycle = (Math.sin((f / dur) * Math.PI * 6 - Math.PI / 2) + 1) / 2; // three day/night swings
  return (
    <AbsoluteFill style={{background: "#2A3242"}}>
      <Cam dur={dur} from={1.02} to={1.1} dx={-20} origin="60% 45%">
        <Svg>
          <LabRoom w={W} h={H} floorY={1300} frame={f} windowX={600} night={1}>
            <WindowView x={600} frame={f} night={1} seed="el" />
            <rect x={600} y={170} width={340} height={560} fill="#C9D6E0" opacity={cycle * 0.75} />
          </LabRoom>
          <Shelf x={-60} y={700} w={640} seed="els" skip={[300, 460]} />
          <Flask x={380} y={700} s={0.6} level={0.66} seed="elf" />
          <Bench x={-60} y={1080} w={1200} h={300} />
          {/* moonlight / daylight beam across the floor */}
          <path d="M 600 730 L 940 730 L 1180 1500 L 320 1500 Z" fill="#DDE6F0" opacity={0.08 + cycle * 0.12} />
          <Motes frame={f} x0={420} x1={1000} y0={760} y1={1300} seed="elm" />
        </Svg>
        <Glow x={380} y={630} r={200} color="#FF7A10" intensity={0.4 - cycle * 0.15} />
      </Cam>
      <Vignette strength={0.65} />
    </AbsoluteFill>
  );
};

// ---------- 16. The door swings open on spring daylight; the chemist steps back in with his case ----------
export const ReturnDoor: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const open = interpolate(f, [0, 16], [0, 1], {...clamp, easing: easeOut});
  const x = interpolate(f, [8, dur * 0.6], [170, 430], clamp);
  const walking = f < dur * 0.6;
  const pose = walking ? walkPose(f, 1.1) : {bob: breathe(f), headTilt: -12};
  return (
    <AbsoluteFill style={{background: CP.wall}}>
      <Cam dur={dur} from={1.04} to={1.1} dx={20} origin="45% 50%">
        <Svg>
          <LabRoom w={W} h={H} floorY={1300} frame={f} windowX={1400} />
          <Shelf x={560} y={560} w={560} seed="rds" skip={[760, 900]} />
          <Flask x={830} y={560} s={0.5} level={0.66} seed="rdf" dust={1} />
          {/* doorway with daylight */}
          <rect x={40} y={560} width={300} height={740} fill="#FFF4D0" stroke={INK} strokeWidth={10} />
          <path d={`M 340 1300 L ${340 + 480 * open} 1700 L ${340 + 200 * open} 1920 L 40 1920 L 40 1300 Z`} fill="#FFF4D0" opacity={0.35 * open} />
          <path d={`M 40 560 L ${40 + 300 * (1 - open * 0.8)} ${560 - 40 * open} L ${40 + 300 * (1 - open * 0.8)} ${1300 + 40 * open} L 40 1300 Z`} fill={CP.wood} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          <Character x={x} y={1300} scale={1.3} outfit={HEVESY_SUIT} holding="briefcase" expression={walking ? "neutral" : "shocked"} blink={blinkAt(f, 5)} look={walking ? 0.3 : 0.8} pose={pose} />
          <CaptionShade id="ReturnDoor" />
        </Svg>
        <Glow x={190} y={900} r={460} color="#FFF0C0" intensity={0.6 * open} />
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 17. Close-up: the flask under a film of dust, liquid still orange; a finger wipes a clean stripe ----------
export const FlaskDusty: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const wipe = interpolate(f, [dur * 0.45, dur * 0.75], [0, 1], {...clamp, easing: easeOut});
  const S = 2.0;
  const fx = 540 - 100 * S + wipe * 200 * S;
  return (
    <AbsoluteFill style={{background: "#3A3630"}}>
      <Cam dur={dur} from={1.0} to={1.08} origin="50% 45%">
        <Svg>
          <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#5A544A" />
          <rect x={-100} y={1240} width={W + 200} height={40} fill={CP.wood} stroke={INK} strokeWidth={7} />
          <rect x={-100} y={1280} width={W + 200} height={800} fill="#3A3430" />
          {/* cobweb in the corner */}
          <g stroke="#E8E4DA" strokeWidth={2} opacity={0.55}>
            {[0, 1, 2, 3, 4].map((i) => (
              <path key={i} d={`M 0 0 L ${260 * Math.cos((i * Math.PI) / 8)} ${260 * Math.sin((i * Math.PI) / 8)}`} />
            ))}
            {[80, 150, 220].map((r) => (
              <path key={r} d={`M ${r} 0 Q ${r * 0.8} ${r * 0.3} ${r * 0.7} ${r * 0.7} Q ${r * 0.3} ${r * 0.8} 0 ${r}`} fill="none" />
            ))}
          </g>
          <Flask x={540} y={1250} s={S} level={0.66} seed="fd" dust={1 - wipe * 0.6} frame={f} />
          {/* the clean stripe the finger leaves */}
          <path d={`M ${540 - 90 * S} ${1250 - 165 * S} L ${Math.max(540 - 90 * S, fx)} ${1250 - 175 * S}`} stroke="#FFD08A" strokeWidth={26} opacity={0.4 * wipe} strokeLinecap="round" />
          {wipe > 0 && wipe < 1 && (
            <g transform={`translate(${fx} ${1250 - 175 * S})`}>
              <path d="M 0 0 L 160 -120" stroke={INK} strokeWidth={62} strokeLinecap="round" />
              <path d="M 0 0 L 160 -120" stroke="#F3D3B2" strokeWidth={48} strokeLinecap="round" />
              <path d="M 120 -90 L 420 -320" stroke={INK} strokeWidth={110} strokeLinecap="round" />
              <path d="M 120 -90 L 420 -320" stroke="#2E3240" strokeWidth={94} strokeLinecap="round" />
            </g>
          )}
          <Motes frame={f} x0={120} x1={960} y0={200} y1={1200} seed="fdm" count={30} />
        </Svg>
        <Glow x={540} y={1030} r={420} color="#FF7A10" intensity={0.45} />
        <Glow x={800} y={200} r={500} color="#FFF2D0" intensity={0.3} />
      </Cam>
      <Vignette strength={0.6} />
    </AbsoluteFill>
  );
};

// ---------- 18. A reagent poured in: gold powder clouds and settles; a box addressed STOCKHOLM slides in ----------
export const GoldPrecipitate: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const pour = interpolate(f, [4, dur * 0.3], [0, 1], clamp);
  const settle = interpolate(f, [dur * 0.2, dur * 0.6], [0, 1], clamp);
  const box = interpolate(f, [dur * 0.42, dur * 0.58], [0, 1], {...clamp, easing: easeOut});
  const S = 1.6;
  return (
    <AbsoluteFill style={{background: CP.wall}}>
      <Cam dur={dur} from={1.04} to={1.12} dx={-20} origin="45% 50%">
        <Svg>
          <LabRoom w={W} h={H} floorY={1500} frame={f} windowX={1400} />
          <Bench x={-60} y={1180} w={1200} h={400} />
          <Flask x={420} y={1150} s={S} liquid={settle > 0.5 ? "#F6D49A" : CP.orange} level={0.58} frame={f} seed="gp">
            {new Array(40).fill(0).map((_, i) => {
              const px = (random(`gpx${i}`) - 0.5) * 150;
              const py0 = -150 + random(`gpy${i}`) * 80;
              const py = py0 + settle * (80 - py0 - random(`gpz${i}`) * 14);
              return <circle key={i} cx={px * (1 - settle * 0.5)} cy={py} r={4 + (i % 3) * 2} fill={CP.gold} stroke={CP.goldDark} strokeWidth={1.5} opacity={Math.min(1, settle * 3)} />;
            })}
            <ellipse cx={0} cy={-10} rx={85 * settle} ry={24 * settle} fill={CP.gold} stroke={CP.goldDark} strokeWidth={4} />
          </Flask>
          {/* reagent bottle tipping into the neck */}
          <g transform={`translate(${420 + 150} ${1150 - 384 * S - 70}) rotate(${-(15 + pour * 55)})`} opacity={1 - interpolate(f, [dur * 0.32, dur * 0.4], [0, 1], clamp)}>
            <rect x={-40} y={-140} width={80} height={140} rx={12} fill="#DDEBF2" fillOpacity={0.6} stroke={INK} strokeWidth={6} />
            <rect x={-16} y={-170} width={32} height={34} fill="#DDEBF2" stroke={INK} strokeWidth={5} />
          </g>
          {pour > 0.25 && pour < 1 && <path d={`M ${420 + 60} ${1150 - 384 * S - 150} Q 440 ${1150 - 384 * S - 80} 425 ${1150 - 384 * S + 20}`} stroke="#DDEBF2" strokeWidth={10} strokeLinecap="round" fill="none" />}
          <g transform={`translate(${lerp(box, 0, 1, 1300, 760)} 1090)`}>
            <Parcel x={0} y={0} s={0.9} label="STOCKHOLM" glint={box} />
          </g>
          <CaptionShade id="GoldPrecipitate" />
        </Svg>
        <Glow x={420} y={1040} r={380} color="#FFC850" intensity={0.3 + settle * 0.3} />
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 19. A mint workshop: a screw press stamps down; two new gold medals slide out onto velvet ----------
export const RecastPress: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const hit = beats.press ?? Math.round(dur * 0.35);
  const ram = f < hit ? interpolate(f, [0, hit], [0, 1], {...clamp, easing: (t) => t * t}) : interpolate(f, [hit, hit + 20], [1, 0], clamp);
  const out = interpolate(f, [hit + 6, hit + 26], [0, 1], {...clamp, easing: easeOut});
  const wheel = f * 6 * (f < hit ? 1 : 0.2);
  return (
    <AbsoluteFill style={{background: "#2E2420"}}>
      <Cam dur={dur} from={1.04} to={1.12} dy={-20} shake={f >= hit && f < hit + 8 ? 7 : 0}>
        <Svg>
          <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#4A342A" />
          {new Array(24).fill(0).map((_, i) => (
            <rect key={i} x={-60 + (i % 6) * 200 + (Math.floor(i / 6) % 2) * 100} y={100 + Math.floor(i / 6) * 110} width={190} height={100} fill="#5A4034" stroke="#3A2820" strokeWidth={4} />
          ))}
          {/* press frame */}
          <path d="M 300 1080 L 300 420 Q 540 300 780 420 L 780 1080" stroke={INK} strokeWidth={90} fill="none" strokeLinejoin="round" />
          <path d="M 300 1080 L 300 420 Q 540 300 780 420 L 780 1080" stroke="#3E4A52" strokeWidth={70} fill="none" strokeLinejoin="round" />
          <rect x={500} y={300} width={80} height={260 + ram * 120} fill="#8A929A" stroke={INK} strokeWidth={6} />
          {/* crossbar with weighted ends */}
          <g transform={`translate(540 300) rotate(${wheel % 360 > 180 ? 0 : 0}) scale(${Math.cos((wheel * Math.PI) / 180)} 1)`}>
            <rect x={-360} y={-14} width={720} height={28} fill="#6A727A" stroke={INK} strokeWidth={6} />
            <circle cx={-360} cy={0} r={44} fill="#3E4A52" stroke={INK} strokeWidth={6} />
            <circle cx={360} cy={0} r={44} fill="#3E4A52" stroke={INK} strokeWidth={6} />
          </g>
          <rect x={470} y={560 + ram * 120} width={140} height={70} fill="#5A626A" stroke={INK} strokeWidth={6} />
          {/* anvil / die */}
          <rect x={400} y={790} width={280} height={290} fill="#3A4248" stroke={INK} strokeWidth={7} />
          <rect x={450} y={760} width={180} height={40} fill="#6A727A" stroke={INK} strokeWidth={6} />
          {f >= hit && f < hit + 6 && <circle cx={540} cy={760} r={90} fill="#FFF2B0" opacity={0.8} />}
          {/* velvet tray and the new medals */}
          <rect x={120} y={1090} width={840} height={110} rx={16} fill="#5A1E2A" stroke={INK} strokeWidth={7} />
          <Medal x={lerp(out, 0, 1, 540, 360)} y={1110} r={86} glint={(Math.sin(f / 5) + 1) / 2} opacity={out} />
          <Medal x={lerp(out, 0, 1, 540, 720)} y={1110} r={86} glint={(Math.sin(f / 5 + 2) + 1) / 2} opacity={out} />
        </Svg>
        <Glow x={540} y={1060} r={480} color="#FFD98A" intensity={0.25 + out * 0.4} />
      </Cam>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};

// A warm Stockholm study with a snowy window (shared by the last two shots).
const StockholmStudy: React.FC<{f: number; id: string}> = ({f, id}) => (
  <g>
    <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#6A4A3A" />
    {new Array(8).fill(0).map((_, i) => (
      <path key={i} d={`M ${-60 + i * 160} -100 L ${-60 + i * 160} 1300`} stroke="#5A3E30" strokeWidth={10} />
    ))}
    <rect x={560} y={200} width={400} height={560} fill="#2A3A58" stroke={INK} strokeWidth={12} />
    <defs>
      <clipPath id={`sw-${id}`}>
        <rect x={560} y={200} width={400} height={560} />
      </clipPath>
    </defs>
    <g clipPath={`url(#sw-${id})`}>
      <rect x={560} y={600} width={400} height={200} fill="#DCE4EE" />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M ${560 + i * 150} 620 L ${600 + i * 150} 520 L ${660 + i * 150} 620 Z`} fill="#3A4A68" stroke={INK} strokeWidth={4} />
      ))}
      <g transform="translate(560 200)">
        <SnowFall frame={f} w={400} h={560} count={40} seed={`sn${id}`} />
      </g>
    </g>
    <path d="M 760 200 L 760 760 M 560 480 L 960 480" stroke="#E8DCC0" strokeWidth={14} />
    <rect x={-100} y={1300} width={W + 200} height={700} fill="#3A2A20" />
    <rect x={-100} y={1280} width={W + 200} height={26} fill={CP.woodDark} stroke={INK} strokeWidth={5} />
  </g>
);

// ---------- 20. Stockholm study, snow outside: the chemist reads a telegram and his eyebrows shoot up ----------
export const HevesyStockholm: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const react = f > dur * 0.5;
  const bob = breathe(f);
  const hand = handAt(430, 1300, 1.35, 70, 60, 1, bob);
  return (
    <AbsoluteFill style={{background: "#4A3428"}}>
      <Cam dur={dur} from={1.04} to={1.14} dx={20} origin="45% 45%">
        <Svg>
          <StockholmStudy f={f} id="hs" />
          {/* desk lamp */}
          <g transform="translate(900 1080)">
            <rect x={-60} y={180} width={120} height={20} fill="#2A2A2A" />
            <path d="M 0 180 L 0 40 L -80 -30" stroke={INK} strokeWidth={12} fill="none" />
            <path d="M -150 20 L -40 -70 L 10 -10 Z" fill="#2E5A3A" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          </g>
          <Character x={430} y={1300} scale={1.35} outfit={{...HEVESY_SUIT, hat: "none"}} expression={react ? "shocked" : "thinking"} blink={blinkAt(f, 2)} look={0.5} pose={{armFrontUpper: 70, armFrontLower: 60, bob, headTilt: react ? -8 : 6}} />
          <g transform={`translate(${hand.x + 50} ${hand.y - 40}) rotate(${react ? -8 : 4})`}>
            <rect x={-80} y={-100} width={170} height={200} fill="#F4EAD2" stroke={INK} strokeWidth={5} />
            <rect x={-60} y={-80} width={130} height={18} fill="#3A3026" />
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={-60} y={-40 + i * 30} width={120 - (i % 2) * 30} height={10} fill="#8A7A62" />
            ))}
          </g>
          {react && (
            <g transform="translate(430 780)">
              {[-1, 1].map((d) => (
                <path key={d} d={`M ${d * 110} -40 l ${d * 40} -40 M ${d * 130} 0 l ${d * 56} -8`} stroke={palette.gold} strokeWidth={10} strokeLinecap="round" />
              ))}
            </g>
          )}
        </Svg>
        <Glow x={760} y={1060} r={460} color="#FFD98A" intensity={0.55} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 21. The chemist holds up a gold medal of his own, grinning; slow push in, gold glint ----------
export const OwnMedal: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const bob = breathe(f);
  const lift = interpolate(f, [0, 16], [70, 125], {...clamp, easing: easeOut});
  const hand = handAt(470, 1300, 1.5, lift, -20, 1, bob);
  const own = beats.own ?? Math.round(dur * 0.5);
  const flash = interpolate(f, [own, own + 10, own + 30], [0, 1, 0.3], clamp);
  return (
    <AbsoluteFill style={{background: "#4A3428"}}>
      <Cam dur={dur} from={1.02} to={1.16} origin="52% 40%">
        <Svg>
          <StockholmStudy f={f} id="om" />
          <Character x={470} y={1300} scale={1.5} outfit={{...HEVESY_SUIT, hat: "none"}} expression="laugh" blink={blinkAt(f, 7)} look={0.6} pose={{armFrontUpper: lift, armFrontLower: -20, bob, headTilt: -6}} />
          <Medal x={hand.x + 30} y={hand.y - 60} r={92} glint={0.4 + flash * 0.6} rot={Math.sin(f / 12) * 6} />
          {flash > 0.05 &&
            new Array(8).fill(0).map((_, i) => (
              <path key={i} d={`M 0 ${-120} L 0 ${-120 - 50 * flash}`} stroke={palette.gold} strokeWidth={8} strokeLinecap="round" transform={`translate(${hand.x + 30} ${hand.y - 60}) rotate(${i * 45})`} opacity={flash} />
            ))}
        </Svg>
        <Glow x={hand.x + 30} y={hand.y - 60} r={360} color="#FFD98A" intensity={0.4 + flash * 0.4} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};
