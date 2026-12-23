import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {Character, blinkAt, breathe} from "../../components/Character";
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
  MoonGlobe,
  MoonHorizon,
  SP,
  Starfield,
} from "../../components/Space";
import {INK, palette} from "../../style/theme";
import {Cam, H, Svg, W, clamp, easeOut, lerp, type SceneProps} from "../armada/kit";

const float = (f: number, k = 0) => Math.sin(f / 22 + k) * 10;

// ---------- 1. Lunar orbit, Christmas Eve: the ship glides over the grey Moon ----------
export const OrbitApproach: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: SP.space}}>
      <Cam dur={dur} from={1.12} to={1.0} dy={20}>
        <Svg>
          <Starfield frame={f} seed="oa" count={170} drift={0.4} />
          <MoonHorizon y={1080} frame={f} id="oa-m" scroll={3} curve={3200} />
          <CSM x={lerp(f, 0, dur, 330, 640)} y={620 + Math.sin(f / 30) * 8} s={1.35} rot={-6} frame={f} />
        </Svg>
        <Glow x={lerp(f, 0, dur, 420, 730)} y={610} r={160} color="#FFD98A" intensity={0.35} />
        <Glow x={900} y={240} r={400} color="#6C8CFF" intensity={0.12} />
      </Cam>
      <Vignette strength={0.6} />
    </AbsoluteFill>
  );
};

// ---------- 2. The tease: Earth over the lunar horizon, and a viewfinder snaps around it ----------
export const EarthTease: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const snap = beats.earth ?? Math.round(dur * 0.6);
  const k = interpolate(f, [snap - 6, snap + 4], [0, 1], {...clamp, easing: easeOut});
  const flash = interpolate(f, [snap, snap + 3, snap + 10], [0, 0.8, 0], clamp);
  const box = (s: number) => {
    const w = 760 * s;
    const h = 760 * s;
    const x0 = 540 - w / 2;
    const y0 = 700 - h / 2;
    const L = 90;
    return (
      <g stroke={palette.white} strokeWidth={12} fill="none" strokeLinecap="square">
        <path d={`M ${x0} ${y0 + L} L ${x0} ${y0} L ${x0 + L} ${y0}`} />
        <path d={`M ${x0 + w - L} ${y0} L ${x0 + w} ${y0} L ${x0 + w} ${y0 + L}`} />
        <path d={`M ${x0} ${y0 + h - L} L ${x0} ${y0 + h} L ${x0 + L} ${y0 + h}`} />
        <path d={`M ${x0 + w - L} ${y0 + h} L ${x0 + w} ${y0 + h} L ${x0 + w} ${y0 + h - L}`} />
      </g>
    );
  };
  return (
    <AbsoluteFill style={{background: SP.space}}>
      <Cam dur={dur} from={1.0} to={1.1} origin="50% 40%">
        <Svg>
          <g transform="translate(0 -260)">
            <EarthriseView w={W} h={H} frame={f} id="et" rise={lerp(f, 0, dur, 0.55, 1)} earthR={190} scroll={0.8} />
          </g>
          <g opacity={k}>{box(1.4 - k * 0.4)}</g>
          <rect x={0} y={0} width={W} height={H} fill="#FFFFFF" opacity={flash} />
        </Svg>
        <Glow x={540} y={560} r={380} color="#5AA0FF" intensity={0.25} />
      </Cam>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};

// ---------- 3. The first crewed flight to the Moon: a glowing route from Earth to lunar orbit ----------
export const TrajectoryChart: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const t = lerp(f, 0, dur * 0.85, 0, 1);
  // free-return style loop: Earth (bottom) up to the Moon (top) and around it
  const path = "M 540 1420 C 300 1200, 260 820, 470 560 C 560 450, 760 420, 760 330 C 760 230, 600 200, 540 260 C 470 330, 520 430, 600 430";
  const len = 2100;
  return (
    <AbsoluteFill style={{background: SP.space2}}>
      <Cam dur={dur} from={1.04} to={1.12} dy={30}>
        <Svg>
          <Starfield frame={f} seed="tc" count={120} />
          {new Array(12).fill(0).map((_, i) => (
            <path key={i} d={`M ${i * 100} 0 L ${i * 100} ${H}`} stroke="#3A6CFF" strokeWidth={2} opacity={0.12} />
          ))}
          {new Array(20).fill(0).map((_, i) => (
            <path key={`h${i}`} d={`M 0 ${i * 100} L ${W} ${i * 100}`} stroke="#3A6CFF" strokeWidth={2} opacity={0.12} />
          ))}
          <Earth cx={540} cy={1500} r={170} frame={f} id="tc-e" lit={0.75} sun={60} />
          <MoonGlobe cx={640} cy={330} r={110} id="tc-m" />
          <path d={path} stroke={palette.gold} strokeWidth={10} fill="none" strokeDasharray="26 18" strokeDashoffset={-f * 2} opacity={0.35} />
          <path d={path} stroke={palette.gold} strokeWidth={12} fill="none" strokeDasharray={`${len * t} ${len}`} strokeLinecap="round" />
          <g transform={`translate(${lerp(f, 0, dur * 0.85, 540, 600)} ${lerp(f, 0, dur * 0.85, 1380, 430)})`}>
            <CSM x={0} y={0} s={0.32} rot={-80 + t * 80} frame={f} />
          </g>
        </Svg>
        <Glow x={540} y={1500} r={330} color="#4A90FF" intensity={0.35} />
      </Cam>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};

// ---------- 4. Ten times around: the ship loops the Moon, tally marks light up ----------
export const TenOrbits: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const laps = lerp(f, 0, dur, 0, 10, (x) => x);
  const ang = laps * Math.PI * 2;
  const rx = 380;
  const ry = 120;
  const cx = 540;
  const cy = 680;
  const px = cx + Math.cos(ang) * rx;
  const py = cy + Math.sin(ang) * ry;
  const behind = Math.sin(ang) < 0;
  const ship = <CSM x={px} y={py} s={0.34} rot={Math.cos(ang) > 0 ? 90 : -90} frame={f} />;
  return (
    <AbsoluteFill style={{background: SP.space}}>
      <Cam dur={dur} from={1.05} to={1.0}>
        <Svg>
          <Starfield frame={f} seed="to" count={150} />
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={palette.gold} strokeWidth={6} strokeDasharray="20 14" opacity={0.6} />
          {behind ? ship : null}
          <MoonGlobe cx={cx} cy={cy} r={260} id="to-m" />
          {!behind ? ship : null}
          {new Array(10).fill(0).map((_, i) => {
            const on = laps >= i + 0.5;
            return (
              <rect
                key={i}
                x={190 + i * 72}
                y={1050}
                width={34}
                height={110}
                rx={10}
                fill={on ? palette.gold : "#1E2436"}
                stroke={INK}
                strokeWidth={5}
                transform={`rotate(${on ? -6 : 0} ${207 + i * 72} 1105)`}
              />
            );
          })}
        </Svg>
        <Glow x={540} y={1100} r={420} color={palette.gold} intensity={0.12} />
      </Cam>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};

// ---------- 5. Inside the cabin: Bill Anders has the cameras (floating in zero gravity) ----------
export const CabinCameras: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: SP.cabin}}>
      <Cam dur={dur} from={1.12} to={1.02} origin="50% 45%">
        <Svg>
          <CabinWall frame={f} />
          <Character x={170} y={1620 + float(f, 2)} scale={1.25} outfit={BORMAN} expression="neutral" look={0.6} blink={blinkAt(f, 9)} pose={{bob: breathe(f, 4)}} />
          <Character x={910} y={1640 + float(f, 4)} scale={1.25} facing={-1} outfit={LOVELL} expression="happy" look={0.6} blink={blinkAt(f, 31)} pose={{bob: breathe(f, 9)}} />
          <Character
            x={540}
            y={1560 + float(f)}
            scale={1.6}
            outfit={ANDERS}
            expression="determined"
            blink={blinkAt(f, 2)}
            holding="camera"
            pose={{armFrontUpper: 70, armFrontLower: 40, bob: breathe(f)}}
          />
          <LongLensCamera x={790 + float(f, 1) * 2} y={560 + float(f, 3) * 2} s={0.9} rot={-14 + Math.sin(f / 30) * 8} />
          <FilmMag x={250 + float(f, 5)} y={470 + float(f, 6) * 2} s={0.9} rot={f * 0.8} tape="#3A7AE0" />
          <FilmMag x={420} y={320 + float(f, 7) * 2} s={0.7} rot={-f * 0.6} tape="#E04A3A" />
        </Svg>
        <Glow x={540} y={700} r={500} color="#FFF2D0" intensity={0.25} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 6. The job: shoot the grey surface below, landing sites sliding through the viewfinder ----------
export const SurfacePhotos: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const shot = (f % 26) < 3 ? 0.55 : 0;
  const siteX = lerp(f, 0, dur, 1100, -100, (x) => x);
  return (
    <AbsoluteFill style={{background: SP.moonDark}}>
      <Cam dur={dur} from={1.0} to={1.08}>
        <Svg>
          <rect x={0} y={0} width={W} height={H} fill={SP.moon} />
          <MoonHorizon y={-400} frame={f} id="sp-m" scroll={9} curve={9000} />
          <ellipse cx={siteX} cy={760} rx={150} ry={95} fill="none" stroke={palette.gold} strokeWidth={9} strokeDasharray="22 14" />
          <circle cx={siteX} cy={760} r={12} fill={palette.gold} />
          {/* viewfinder */}
          <rect x={120} y={330} width={840} height={840} fill="none" stroke={palette.white} strokeWidth={6} opacity={0.85} />
          <path d="M 540 690 L 540 830 M 470 760 L 610 760" stroke={palette.white} strokeWidth={6} opacity={0.85} />
          <rect x={0} y={0} width={W} height={330} fill="#000" opacity={0.55} />
          <rect x={0} y={1170} width={W} height={H - 1170} fill="#000" opacity={0.55} />
          <rect x={0} y={330} width={120} height={840} fill="#000" opacity={0.55} />
          <rect x={960} y={330} width={120} height={840} fill="#000" opacity={0.55} />
          <rect x={0} y={0} width={W} height={H} fill="#FFFFFF" opacity={shot} />
        </Svg>
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 7. Earth rises behind them, three times, unseen: the windows point at the ground ----------
export const UnseenRises: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const rise = lerp(f, 0, dur, 0, 1);
  return (
    <AbsoluteFill style={{background: SP.space}}>
      <Cam dur={dur} from={1.0} to={1.08} dx={-20}>
        <Svg>
          <Starfield frame={f} seed="ur" count={150} />
          <Earth cx={800} cy={lerp(f, 0, dur, 1180, 640)} r={150} frame={f} id="ur-e" lit={0.52} sun={150} />
          <MoonHorizon y={1000} frame={f} id="ur-m" scroll={2.2} curve={3000} />
          <g transform={`translate(330 ${560 + Math.sin(f / 25) * 6})`}>
            <CSM x={0} y={0} s={0.95} rot={90} frame={f} />
            {/* sight line from the windows straight down at the surface */}
            <path d="M -40 120 L -200 470 L 200 470 L 40 120 Z" fill="#FFE29A" opacity={0.13 + Math.sin(f / 6) * 0.03} />
          </g>
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={800} cy={640} r={180 + i * 40 + ((f * 2) % 40)} fill="none" stroke="#8FC0FF" strokeWidth={4} opacity={rise * 0.25} />
          ))}
        </Svg>
        <Glow x={800} y={lerp(f, 0, dur, 1180, 640)} r={300} color="#4A90FF" intensity={0.3} />
      </Cam>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};

// ---------- 8. Facing the wrong way: inside, all three look down at the Moon; Earth is behind them ----------
export const FacingWrongWay: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: SP.cabin}}>
      <Cam dur={dur} from={1.08} to={1.0}>
        <Svg>
          <CabinWall frame={f} seed="fw" />
          <CabinWindow x={260} y={260} w={560} h={380} id="fw-w">
            <g transform="translate(260 260)">
              <rect x={0} y={0} width={560} height={380} fill={SP.moon} />
              <MoonHorizon y={-260} frame={f} id="fw-m" scroll={6} curve={9000} w={560} />
            </g>
          </CabinWindow>
          <Character x={300} y={1520} scale={1.3} outfit={BORMAN} expression="thinking" look={0.2} pose={{headTilt: 14, bob: breathe(f)}} blink={blinkAt(f, 3)} />
          <Character x={560} y={1500} scale={1.35} outfit={ANDERS} expression="neutral" pose={{headTilt: 12, bob: breathe(f, 5)}} holding="camera" blink={blinkAt(f, 20)} />
          <Character x={810} y={1530} scale={1.3} facing={-1} outfit={LOVELL} expression="thinking" pose={{headTilt: 10, bob: breathe(f, 11)}} blink={blinkAt(f, 41)} />
          {/* behind them, a small porthole the wrong side: Earth glimmers, ignored */}
          <circle cx={950} cy={820} r={70} fill={SP.space} stroke={INK} strokeWidth={14} />
          <Earth cx={950} cy={lerp(f, 0, dur, 860, 810)} r={30} frame={f} id="fw-e" />
        </Svg>
        <Glow x={540} y={450} r={360} color="#E8E4DA" intensity={0.3} />
        <Glow x={950} y={820} r={120} color="#5AA0FF" intensity={0.5} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 9. Orbit four: Borman rolls the ship as the plan says ----------
export const RollManeuver: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const r = lerp(f, 4, dur * 0.8, 90, 0);
  return (
    <AbsoluteFill style={{background: SP.space}}>
      <Cam dur={dur} from={1.0} to={1.1}>
        <Svg>
          <Starfield frame={f} seed="rm" count={160} drift={0.2} />
          <MoonHorizon y={1150} frame={f} id="rm-m" scroll={2} curve={3200} />
          <CSM x={540} y={640} s={1.25} rot={r} frame={f} />
          <path d="M 300 860 A 300 300 0 0 0 780 860" stroke={palette.gold} strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray={`${lerp(f, 0, dur * 0.6, 0, 700)} 900`} />
          <path d="M 790 850 l -58 10 l 40 -48 Z" fill={palette.gold} stroke={INK} strokeWidth={4} opacity={f > dur * 0.5 ? 1 : 0} />
        </Svg>
        <Glow x={540} y={640} r={260} color="#FFD98A" intensity={0.22} />
      </Cam>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};

// ---------- 10. And there it was: Earth slides into Anders' window, light on his face ----------
export const WindowEarth: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const rise = lerp(f, 0, dur, 0.2, 0.9);
  return (
    <AbsoluteFill style={{background: SP.cabin}}>
      <Cam dur={dur} from={1.0} to={1.12} origin="55% 40%">
        <Svg>
          <CabinWall frame={f} seed="we" />
          <CabinWindow x={360} y={250} w={620} h={520} id="we-w">
            <g transform="translate(360 250)">
              <EarthriseView w={620} h={520} frame={f} id="we-v" rise={rise} earthR={95} scroll={0.5} />
            </g>
          </CabinWindow>
          <Character x={250} y={1640} scale={2.0} outfit={ANDERS} expression="shocked" look={0.9} blink={0} pose={{headTilt: -6, bob: breathe(f), armFrontUpper: 40}} />
        </Svg>
        <Glow x={660} y={560} r={420} color="#5AA0FF" intensity={lerp(f, 0, dur, 0.1, 0.45)} />
        <Glow x={280} y={900} r={300} color="#8FC0FF" intensity={lerp(f, 0, dur, 0, 0.35)} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 11. A blue and white world, rising: the full Earthrise ----------
export const EarthriseHero: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: SP.space}}>
      <Cam dur={dur} from={1.0} to={1.12} origin="50% 38%">
        <Svg>
          <g transform="translate(0 -230)">
            <EarthriseView w={W} h={H} frame={f} id="eh" rise={lerp(f, 0, dur, 0.55, 0.95)} earthR={250} scroll={0.5} />
          </g>
        </Svg>
        <Glow x={540} y={520} r={480} color="#4A90FF" intensity={0.3} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};
