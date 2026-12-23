import React from "react";
import {AbsoluteFill, interpolate, random, useCurrentFrame} from "remotion";
import {Character, blinkAt, breathe, type Outfit} from "../../components/Character";
import {Glow, Vignette} from "../../components/Finish";
import {
  ANDERS,
  BORMAN,
  CSM,
  CabinWall,
  CabinWindow,
  Earth,
  EarthriseView,
  FilmMag,
  LOVELL,
  LongLensCamera,
  MoonHorizon,
  PhotoPrint,
  SP,
  Starfield,
} from "../../components/Space";
import {INK, palette} from "../../style/theme";
import {Cam, H, Svg, W, clamp, easeOut, lerp, type SceneProps} from "../armada/kit";

const float = (f: number, k = 0) => Math.sin(f / 22 + k) * 10;
const flashAt = (f: number, at: number) => interpolate(f, [at, at + 2, at + 9], [0, 1, 0], clamp);

// ---------- 12. "Oh my God": Anders points at the window, Lovell spins round ----------
export const AndersWow: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, 10], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: SP.cabin}}>
      <Cam dur={dur} from={1.1} to={1.0} shake={2}>
        <Svg>
          <CabinWall frame={f} seed="aw" />
          <CabinWindow x={620} y={260} w={400} h={340} id="aw-w">
            <g transform="translate(620 260)">
              <EarthriseView w={400} h={340} frame={f} id="aw-v" rise={0.9} earthR={70} scroll={0.4} />
            </g>
          </CabinWindow>
          <Character x={850} y={1650 + float(f, 3)} scale={1.3} facing={-1} outfit={LOVELL} expression="happy" look={-0.8} pose={{headTilt: lerp(f, 0, 20, -10, 6), bob: breathe(f, 7)}} blink={blinkAt(f, 23)} />
          <Character
            x={380}
            y={1600}
            scale={1.75}
            outfit={ANDERS}
            expression="shocked"
            look={1}
            blink={0}
            pose={{armFrontUpper: 60 + t * 70, armFrontLower: -10, armBackUpper: -30, bodyLean: 6 * t, bob: breathe(f)}}
          />
        </Svg>
        <Glow x={820} y={430} r={360} color="#5AA0FF" intensity={0.4} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 13. Borman jokes "it's not scheduled": flight plan in hand, everyone laughing ----------
export const BormanJoke: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const wag = Math.sin(f / 4) * 14;
  return (
    <AbsoluteFill style={{background: SP.cabin}}>
      <Cam dur={dur} from={1.0} to={1.1} origin="40% 50%">
        <Svg>
          <CabinWall frame={f} seed="bj" />
          {/* the flight plan: a thick ring-bound checklist floating beside him */}
          <g transform={`translate(${700 + float(f, 2)} ${560 + float(f, 4)}) rotate(${-10 + Math.sin(f / 26) * 5})`}>
            <rect x={-150} y={-190} width={300} height={380} rx={10} fill="#F2EBDD" stroke={INK} strokeWidth={7} />
            {new Array(9).fill(0).map((_, i) => (
              <path key={i} d={`M -110 ${-130 + i * 36} L ${60 + random(`fp${i}`) * 50} ${-130 + i * 36}`} stroke="#8A8378" strokeWidth={8} strokeLinecap="round" />
            ))}
            {new Array(5).fill(0).map((_, i) => (
              <circle key={`r${i}`} cx={-150} cy={-150 + i * 75} r={12} fill="#9EA4AC" stroke={INK} strokeWidth={4} />
            ))}
            <rect x={-150} y={-190} width={300} height={56} fill="#2B6CB0" stroke={INK} strokeWidth={6} />
          </g>
          <Character
            x={380}
            y={1620}
            scale={1.7}
            outfit={BORMAN}
            expression="laugh"
            talk={0.4 + Math.abs(Math.sin(f / 3)) * 0.4}
            blink={blinkAt(f, 6)}
            pose={{armFrontUpper: 120 + wag, armFrontLower: -40, bob: breathe(f), headTilt: Math.sin(f / 6) * 4}}
          />
          <Character x={900} y={1700 + float(f, 1)} scale={1.3} facing={-1} outfit={ANDERS} expression="laugh" holding="camera" blink={blinkAt(f, 30)} pose={{bob: Math.abs(Math.sin(f / 4)) * -8}} />
        </Svg>
        <Glow x={420} y={800} r={380} color="#FFE2A0" intensity={0.25} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 14. Click: the first frame, in black and white ----------
export const BlackWhiteShot: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const at = beats.click ?? Math.round(dur * 0.35);
  const fl = flashAt(f, at);
  const slide = interpolate(f, [at + 6, at + 26], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: SP.cabin}}>
      <Cam dur={dur} from={1.04} to={1.1}>
        <Svg>
          <CabinWall frame={f} seed="bw" />
          <CabinWindow x={420} y={240} w={600} h={460} id="bw-w">
            <g transform="translate(420 240)">
              <EarthriseView w={600} h={460} frame={f} id="bw-v" rise={0.92} earthR={85} scroll={0.4} />
            </g>
          </CabinWindow>
          <LongLensCamera x={260} y={560} s={1.25} rot={-8} flash={fl} />
          <PhotoPrint x={lerp(slide, 0, 1, 1300, 720)} y={1000} w={420} frame={f} id="bw-p" grey rot={lerp(slide, 0, 1, 20, -6)} />
          <rect x={0} y={0} width={W} height={H} fill="#FFFFFF" opacity={fl * 0.7} />
        </Svg>
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 15. "Hand me that roll of color, quick!": Lovell digs through floating film ----------
export const FilmScramble: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const tapes = ["#3A7AE0", "#E04A3A", "#E0B33A", "#7A7A80", "#3AA06A"];
  return (
    <AbsoluteFill style={{background: SP.cabin}}>
      <Cam dur={dur} from={1.12} to={1.0} shake={3}>
        <Svg>
          <CabinWall frame={f} seed="fs" />
          {new Array(11).fill(0).map((_, i) => {
            const x = 140 + random(`fsx${i}`) * 800 + Math.sin(f / (10 + i) + i) * 40;
            const y = 330 + random(`fsy${i}`) * 650 + Math.cos(f / (12 + i) + i) * 40;
            return <FilmMag key={i} x={x} y={y} s={0.8 + random(`fss${i}`) * 0.5} rot={f * (i % 2 ? 2 : -2) + i * 40} tape={tapes[i % tapes.length]} />;
          })}
          <Character
            x={540}
            y={1640}
            scale={1.7}
            outfit={LOVELL}
            expression="determined"
            look={Math.sin(f / 5)}
            blink={blinkAt(f, 4)}
            pose={{armFrontUpper: 140 + Math.sin(f / 3) * 25, armFrontLower: -30, armBackUpper: -140 - Math.sin(f / 3 + 1) * 25, armBackLower: 30, bob: breathe(f), headTilt: Math.sin(f / 4) * 6}}
          />
        </Svg>
        <Glow x={540} y={700} r={480} color="#FFF2D0" intensity={0.22} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 16. Lovell finds it; the colour shot goes "click" ----------
export const ColorClick: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const at = beats.click ?? Math.round(dur * 0.6);
  const fl = flashAt(f, at);
  const pass = interpolate(f, [0, at - 6], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: SP.cabin}}>
      <Cam dur={dur} from={1.0} to={1.08}>
        <Svg>
          <CabinWall frame={f} seed="cc" />
          <Character x={260} y={1650} scale={1.55} outfit={LOVELL} expression="happy" blink={blinkAt(f, 14)} pose={{armFrontUpper: 100, armFrontLower: -20, bob: breathe(f)}} />
          <Character x={820} y={1650} scale={1.55} facing={-1} outfit={ANDERS} expression="determined" blink={blinkAt(f, 33)} pose={{armFrontUpper: 80, armFrontLower: -10, bob: breathe(f, 6)}} />
          <FilmMag x={lerp(pass, 0, 1, 380, 640)} y={lerp(pass, 0, 1, 820, 760) - Math.sin(pass * Math.PI) * 120} s={1.2} rot={pass * 360} tape="#E0B33A" />
          <CabinWindow x={560} y={230} w={440} h={330} id="cc-w">
            <g transform="translate(560 230)">
              <EarthriseView w={440} h={330} frame={f} id="cc-v" rise={0.95} earthR={62} scroll={0.4} />
            </g>
          </CabinWindow>
          <LongLensCamera x={600} y={700} s={1.0} rot={-28} flash={fl} />
          <rect x={0} y={0} width={W} height={H} fill="#FFFFFF" opacity={fl * 0.85} />
        </Svg>
        <Glow x={640} y={760} r={260} color={palette.gold} intensity={0.3 * (1 - pass) + 0.1} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 17. That frame became Earthrise: the colour print develops ----------
export const EarthrisePrint: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const dev = interpolate(f, [0, 26], [0.15, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#141A2A"}}>
      <Cam dur={dur} from={1.12} to={1.0} origin="50% 42%">
        <Svg>
          <Starfield frame={f} seed="ep" count={90} />
          {new Array(10).fill(0).map((_, i) => (
            <circle key={i} cx={540} cy={760} r={260 + i * 70} fill="none" stroke={palette.gold} strokeWidth={3} opacity={0.12 * dev * (1 - i / 10)} />
          ))}
          <PhotoPrint x={540} y={760} w={780} frame={f} id="ep-p" rot={lerp(f, 0, dur, -3, 2)} develop={dev} />
        </Svg>
        <Glow x={540} y={720} r={520} color="#6CA8FF" intensity={0.25 * dev} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 18. Often credited with helping launch the environmental movement: Earth on placards, green park ----------
const CROWD: Outfit[] = [
  {coat: "#D98C3A", coatTrim: "#A86424", hair: "#5A3A22", skin: "#F6D9BE"},
  {coat: "#3E8A5A", coatTrim: "#2A6040", hair: "#2A2220", skin: "#C98E62"},
  {coat: "#B04A6A", coatTrim: "#80344C", hair: "#C9A050", skin: "#F3D3B2"},
  {coat: "#4A6AB0", coatTrim: "#344C80", hair: "#1E1A18", skin: "#8E5E3C"},
  {coat: "#E0C04A", coatTrim: "#A88E2E", hair: "#7A4A2A", skin: "#F1CFAA"},
];
export const PhotoEverywhere: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: "#8FD0F0"}}>
      <Cam dur={dur} from={1.0} to={1.08} dx={-30}>
        <Svg>
          <rect x={-100} y={-100} width={W + 200} height={1000} fill="#8FD0F0" />
          <circle cx={900} cy={170} r={70} fill="#FFF2B0" stroke={INK} strokeWidth={5} />
          {new Array(6).fill(0).map((_, i) => (
            <g key={i} transform={`translate(${-60 + i * 230} 760)`}>
              <rect x={-14} y={-40} width={28} height={140} fill="#6A4A2A" stroke={INK} strokeWidth={5} />
              <circle cx={0} cy={-120} r={110 + (i % 3) * 20} fill={i % 2 ? "#4E9A4A" : "#3E8A3E"} stroke={INK} strokeWidth={6} />
            </g>
          ))}
          <rect x={-100} y={880} width={W + 200} height={H} fill="#6CB85A" stroke={INK} strokeWidth={6} />
          {new Array(7).fill(0).map((_, i) => {
            const x = 80 + i * 155;
            const up = Math.sin(f / 7 + i * 1.3) * 16;
            return (
              <g key={i}>
                <path d={`M ${x} ${800 + up} L ${x} ${540 + up}`} stroke="#6A4A2A" strokeWidth={10} />
                <rect x={x - 95} y={330 + up} width={190} height={210} rx={8} fill={palette.white} stroke={INK} strokeWidth={6} />
                <rect x={x - 80} y={345 + up} width={160} height={150} fill={SP.space} />
                <Earth cx={x} cy={410 + up} r={46} frame={f} id={`pe-e${i}`} lit={0.55} />
                <path d={`M ${x - 80} ${482 + up} Q ${x} ${460 + up} ${x + 80} ${482 + up} L ${x + 80} ${495 + up} L ${x - 80} ${495 + up} Z`} fill={SP.moon} />
                <Character x={x} y={1180 + (i % 2) * 30} scale={0.95} outfit={CROWD[i % CROWD.length]} expression={i % 2 ? "happy" : "laugh"} blink={blinkAt(f, i * 13)} pose={{armFrontUpper: 150, armFrontLower: 10, bob: up * 0.5}} />
              </g>
            );
          })}
        </Svg>
        <Glow x={880} y={220} r={300} color="#FFF2B0" intensity={0.4} />
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};

// ---------- 19. Anders, later: quiet at the window, the small Earth reflected in his eyes ----------
export const AndersQuote: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: SP.space}}>
      <Cam dur={dur} from={1.0} to={1.1} origin="50% 40%">
        <Svg>
          <Starfield frame={f} seed="aq" count={140} drift={0.15} />
          <Earth cx={720} cy={480} r={120} frame={f} id="aq-e" lit={0.52} sun={150} />
          <rect x={-100} y={880} width={W + 200} height={H} fill="#262A28" />
          <path d={`M -100 880 L ${W + 100} 880`} stroke={INK} strokeWidth={10} />
          <Character x={360} y={1700} scale={2.1} outfit={ANDERS} expression="happy" look={0.7} blink={blinkAt(f, 12)} pose={{headTilt: -4, bob: breathe(f)}} />
        </Svg>
        <Glow x={720} y={480} r={300} color="#5AA0FF" intensity={0.35} />
        <Glow x={360} y={960} r={340} color="#5A80C0" intensity={0.25} />
      </Cam>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};

// ---------- 20. The vast grey Moon, and one small blue Earth: slow pull back ----------
export const TinyEarthWide: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: SP.space}}>
      <Cam dur={dur} from={1.3} to={1.0} origin="50% 38%">
        <Svg>
          <Starfield frame={f} seed="tw" count={190} />
          <Earth cx={540} cy={600} r={62} frame={f} id="tw-e" lit={0.52} sun={150} />
          <MoonHorizon y={860} frame={f} id="tw-m" scroll={0.8} curve={2600} />
          <CSM x={lerp(f, 0, dur, 120, 300)} y={420} s={0.22} rot={-4} frame={f} />
        </Svg>
        <Glow x={540} y={600} r={200} color="#4A90FF" intensity={0.4} />
      </Cam>
      <Vignette strength={0.6} />
    </AbsoluteFill>
  );
};

// ---------- 21. Button: the viewfinder snaps around Earthrise again, looping back to the opening ----------
export const EndFrame: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [dur * 0.45, dur * 0.6], [0, 1], {...clamp, easing: easeOut});
  const fl = flashAt(f, Math.round(dur * 0.6));
  const s = 1.4 - k * 0.4;
  const w = 760 * s;
  const x0 = 540 - w / 2;
  const y0 = 640 - w / 2;
  const L = 90;
  return (
    <AbsoluteFill style={{background: SP.space}}>
      <Cam dur={dur} from={1.1} to={1.0}>
        <Svg>
          <g transform="translate(0 -320)">
            <EarthriseView w={W} h={H} frame={f} id="ef" rise={lerp(f, 0, dur, 0.85, 1)} earthR={200} scroll={0.6} />
          </g>
          <CSM x={lerp(f, 0, dur, 220, 420)} y={1240} s={0.5} rot={-4} frame={f} />
          <g stroke={palette.white} strokeWidth={12} fill="none" opacity={k}>
            <path d={`M ${x0} ${y0 + L} L ${x0} ${y0} L ${x0 + L} ${y0}`} />
            <path d={`M ${x0 + w - L} ${y0} L ${x0 + w} ${y0} L ${x0 + w} ${y0 + L}`} />
            <path d={`M ${x0} ${y0 + w - L} L ${x0} ${y0 + w} L ${x0 + L} ${y0 + w}`} />
            <path d={`M ${x0 + w - L} ${y0 + w} L ${x0 + w} ${y0 + w} L ${x0 + w} ${y0 + w - L}`} />
          </g>
          <rect x={0} y={0} width={W} height={H} fill="#FFFFFF" opacity={fl * 0.6} />
        </Svg>
        <Glow x={540} y={520} r={420} color="#4A90FF" intensity={0.28} />
      </Cam>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};

