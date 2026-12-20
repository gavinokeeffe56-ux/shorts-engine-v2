import React from "react";
import {AbsoluteFill, interpolate, random, useCurrentFrame} from "remotion";
import {Character, blinkAt, breathe, walkPose} from "../../components/Character";
import {Ahu, CREW, CREW2, CREW3, Dust, Grass, Hill, ISL, ISLANDER, ISLANDER2, ISLANDER3, Moai, PROF_DOUBT, Rope, TUFF} from "../../components/Island";
import {Glow, Vignette} from "../../components/Finish";
import {INK, palette} from "../../style/theme";
import {Cam, H, Svg, W, clamp, easeOut, lerp, type SceneProps} from "../armada/kit";
import {Backdrop} from "./ScenesA";

// ---------- 13. Close on a road statue's face: smooth brow, no eye sockets yet ----------
export const NoEyes: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const pulse = 0.5 + 0.5 * Math.sin(f / 5);
  return (
    <AbsoluteFill style={{background: ISL.sky0}}>
      <Cam dur={dur} from={1.0} to={1.12} origin="50% 40%">
        <Svg>
          <Backdrop f={f} id="ne" horizon={1300} cones={false} sunX={900} sunY={240} />
          <Moai x={540} y={2050} s={2.6} />
          {/* where eyes would be: dashed rings */}
          {[-1, 1].map((d) => (
            <ellipse key={d} cx={540 + d * 52 * 2.6} cy={2050 - 494 * 2.6} rx={30 * 2.6 + pulse * 10} ry={14 * 2.6 + pulse * 6} fill="none" stroke={palette.gold} strokeWidth={8} strokeDasharray="18 14" opacity={interpolate(f, [8, 18], [0, 1], clamp)} />
          ))}
        </Svg>
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 14. On its platform at last: a carver cuts the sockets, and coral eyes go in ----------
export const EyesCarved: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const cut = interpolate(f, [6, 26], [0, 1], clamp);
  const eyes = interpolate(f, [dur * 0.55, dur * 0.55 + 10], [0, 1], {...clamp, easing: easeOut});
  const tap = Math.abs(Math.sin(f / 2.5));
  return (
    <AbsoluteFill style={{background: ISL.sky0}}>
      <Cam dur={dur} from={1.12} to={1.04} dy={20}>
        <Svg>
          <Backdrop f={f} id="ec" horizon={980} cones={false} sunX={180} sunY={300} />
          <Hill y={1300} width={W} height={H} color={ISL.grass} amp={20} seed="ec" />
          <Ahu x={540} y={1340} w={560} h={110} />
          <Moai x={540} y={1230} s={1.2} sockets={cut > 0.5} eyes={eyes} look={0.2} />
          {/* scaffold and carver */}
          <path d="M 760 1230 L 760 560 M 900 1230 L 900 560 M 740 640 L 920 640" stroke="#7A4E2C" strokeWidth={16} strokeLinecap="round" />
          <path d="M 760 1230 L 760 560 M 900 1230 L 900 560 M 740 640 L 920 640" stroke={INK} strokeWidth={4} fill="none" opacity={0.5} />
          <Character x={820} y={640} scale={0.62} facing={-1} outfit={ISLANDER2} expression="determined" blink={blinkAt(f, 3)} holding="axe" frame={f} pose={{armFrontUpper: 70 + tap * 30, armFrontLower: -30, bob: breathe(f)}} />
          {f < dur * 0.55 &&
            new Array(5).fill(0).map((_, i) => (
              <circle key={i} cx={680 - random(`c${i}`) * 60 - (f % 8) * 4} cy={630 + random(`d${i}`) * 40 + (f % 8) * 3} r={5} fill={TUFF.light} stroke={INK} strokeWidth={2} />
            ))}
        </Svg>
        <Glow x={540} y={640} r={200} color="#FFFFFF" intensity={eyes * 0.3} />
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};

// ---------- 15. 2012: a concrete copy stands in a sunny field with a small crew and a camera ----------
export const ReplicaBuilt: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: ISL.sky0}}>
      <Cam dur={dur} from={1.1} to={1.02} dx={-20}>
        <Svg>
          <Backdrop f={f} id="rb" horizon={900} sea={false} cones={false} sunX={880} sunY={300} />
          <Hill y={900} width={W} height={H} color={ISL.hillFar} amp={30} seed="rb1" />
          <Hill y={1080} width={W} height={H} color={ISL.grass} amp={20} seed="rb2" />
          <Moai x={520} y={1250} s={0.95} concrete />
          <Character x={210} y={1420} scale={0.68} outfit={CREW} expression="happy" look={0.6} blink={blinkAt(f, 2)} holding="newspaper" pose={{bob: breathe(f), armFrontUpper: 60, armFrontLower: 50}} />
          <Character x={820} y={1430} scale={0.68} facing={-1} outfit={CREW2} expression="thinking" look={-0.4} blink={blinkAt(f, 9)} pose={{bob: breathe(f, 4), armFrontUpper: 140, armFrontLower: 0}} />
          <Character x={960} y={1500} scale={0.6} facing={-1} outfit={CREW3} expression="neutral" blink={blinkAt(f, 15)} holding="camera" pose={{bob: breathe(f, 7), armFrontUpper: 80, armFrontLower: 60}} />
          {/* coiled ropes ready on the ground */}
          {[[330, 1460], [700, 1470]].map(([x, y], i) => (
            <g key={i}>
              <ellipse cx={x} cy={y} rx={70} ry={22} fill="none" stroke={INK} strokeWidth={16} />
              <ellipse cx={x} cy={y} rx={70} ry={22} fill="none" stroke="#C9A066" strokeWidth={10} />
              <ellipse cx={x} cy={y - 8} rx={56} ry={16} fill="none" stroke="#C9A066" strokeWidth={8} />
            </g>
          ))}
          <Grass y={1560} width={W} frame={f} count={34} seed="rb" h={60} />
        </Svg>
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};

// ---------- 16. Diagram from above: three ropes, one behind and one on each side ----------
export const RopesDiagram: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const b = beats.behind ?? Math.round(dur * 0.3);
  const sd = beats.sides ?? Math.round(dur * 0.65);
  const back = interpolate(f, [b - 6, b + 8], [0, 1], {...clamp, easing: easeOut});
  const side = interpolate(f, [sd - 10, sd + 6], [0, 1], {...clamp, easing: easeOut});
  const wob = Math.sin(f / 6) * 4;
  return (
    <AbsoluteFill style={{background: ISL.grass}}>
      <Cam dur={dur} from={1.0} to={1.08}>
        <Svg>
          <rect width={W} height={H} fill={ISL.grass} />
          {new Array(60).fill(0).map((_, i) => (
            <path key={i} d={`M ${random(`gx${i}`) * W} ${random(`gy${i}`) * H} l -8 -20 m 8 20 l 6 -22`} stroke={ISL.grassDark} strokeWidth={4} />
          ))}
          <path d="M 400 1920 L 400 0 M 680 1920 L 680 0" stroke={ISL.road} strokeWidth={0} />
          <rect x={380} y={0} width={320} height={H} fill={ISL.road} opacity={0.8} />
          {/* the statue from above: head disc over a D-shaped base */}
          <g transform={`translate(540 760) rotate(${wob})`}>
            <path d="M -150 -40 L -150 110 L 150 110 L 150 -40 Q 150 -150 0 -150 Q -150 -150 -150 -40 Z" fill={TUFF.light} stroke={INK} strokeWidth={8} transform="rotate(180)" />
            <ellipse cx={0} cy={0} rx={110} ry={96} fill="#9A9893" stroke={INK} strokeWidth={7} />
            <path d="M -30 -100 L 0 -150 L 30 -100" fill={INK} />
          </g>
          {/* rear rope */}
          <g opacity={back}>
            <Rope x1={540} y1={880} x2={540} y2={880 + 700 * back} taut={1} width={12} />
            {[0, 1, 2, 3, 4].map((i) => (
              <circle key={i} cx={540 + (i % 2 ? 40 : -40)} cy={1060 + i * 90} r={26} fill={CREW2.coat} stroke={INK} strokeWidth={5} opacity={back} />
            ))}
          </g>
          {/* side ropes */}
          <g opacity={side}>
            <Rope x1={440} y1={740} x2={440 - 380 * side} y2={600} taut={0.95} width={12} />
            <Rope x1={640} y1={740} x2={640 + 380 * side} y2={600} taut={0.95} width={12} />
            {[0, 1, 2, 3].map((i) => (
              <g key={i}>
                <circle cx={340 - i * 80} cy={680 - i * 22} r={26} fill={CREW.coat} stroke={INK} strokeWidth={5} />
                <circle cx={740 + i * 80} cy={680 - i * 22} r={26} fill={CREW3.coat} stroke={INK} strokeWidth={5} />
              </g>
            ))}
          </g>
          {/* direction of travel */}
          <path d="M 540 520 L 540 330" stroke={palette.white} strokeWidth={18} strokeLinecap="round" />
          <path d="M 490 380 L 540 310 L 590 380" stroke={palette.white} strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};

// Rocking walk: alternating tilt about each side of the base with a forward step per swing.
const rockAt = (f: number, period: number) => {
  const ph = (f / period) * Math.PI;
  const tilt = Math.sin(ph) * 7;
  const steps = Math.floor(f / period);
  return {tilt, steps, phase: (f % period) / period};
};

// ---------- 17. Eighteen people: side teams pull in turn, the statue tilts left, right ----------
export const RopeTeams: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const L = beats.left ?? Math.round(dur * 0.35);
  const R = beats.right ?? Math.round(dur * 0.6);
  // tilt toward the left team on "left", toward the right team on "right", back left after
  const tilt = interpolate(f, [0, L, (L + R) / 2, R, R + (R - L), dur], [0, -8, 0, 8, -8, -6], clamp);
  const dustT = (f - L) / 16;
  const dustT2 = (f - R) / 16;
  return (
    <AbsoluteFill style={{background: ISL.sky0}}>
      <Cam dur={dur} from={1.06} to={1.12} shake={2}>
        <Svg>
          <Backdrop f={f} id="rt" horizon={880} sea={false} cones={false} sunX={860} sunY={260} />
          <Hill y={880} width={W} height={H} color={ISL.hillFar} amp={30} seed="rt1" />
          <Hill y={1040} width={W} height={H} color={ISL.grass} amp={16} seed="rt2" />
          {/* rear team, small, behind the statue */}
          {[380, 460, 620, 700].map((x, i) => (
            <Character key={x} x={x} y={1030} scale={0.34} outfit={[CREW2, CREW, CREW3, CREW2][i]} expression="determined" blink={blinkAt(f, i * 5)} pose={{bodyLean: -10, armFrontUpper: 90, armBackUpper: 90, bob: breathe(f, i)}} />
          ))}
          <Moai x={540} y={1180} s={0.8} concrete rot={tilt} pivot={tilt < 0 ? "left" : "right"} />
          <Dust x={430} y={1180} t={dustT} size={0.8} />
          <Dust x={650} y={1180} t={dustT2} size={0.8} />
          {/* side ropes from the head to each team */}
          <Rope x1={505 + tilt * 5} y1={760} x2={190} y2={1080} taut={tilt < -2 ? 1 : 0.6} />
          <Rope x1={575 + tilt * 5} y1={760} x2={890} y2={1080} taut={tilt > 2 ? 1 : 0.6} />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <Character
                x={190 - i * 55}
                y={1220 + i * 40}
                scale={0.5}
                facing={-1}
                outfit={[CREW, CREW3, CREW2, CREW][i]}
                expression={tilt < -2 ? "determined" : "neutral"}
                blink={blinkAt(f, i * 4)}
                pose={{bodyLean: tilt < -2 ? 20 : 4, armFrontUpper: -80, armBackUpper: -70, bob: breathe(f, i)}}
              />
              <Character
                x={890 + i * 55}
                y={1220 + i * 40}
                scale={0.5}
                outfit={[CREW3, CREW2, CREW, CREW3][i]}
                expression={tilt > 2 ? "determined" : "neutral"}
                blink={blinkAt(f, i * 6)}
                pose={{bodyLean: tilt > 2 ? 20 : 4, armFrontUpper: -80, armBackUpper: -70, bob: breathe(f, i + 2)}}
              />
            </g>
          ))}
          <Grass y={1700} width={W} frame={f} count={30} seed="rt" h={60} />
        </Svg>
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};

// ---------- 18. Wide: the copy waddles forward along the track, a puff of dust on every step ----------
export const StatueWalks: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const P = 14;
  const {tilt, steps, phase} = rockAt(f, P);
  const x = 260 + steps * 46 + phase * 46;
  return (
    <AbsoluteFill style={{background: ISL.sky0}}>
      <Cam dur={dur} from={1.04} to={1.1} dx={-40}>
        <Svg>
          <Backdrop f={f} id="sw" horizon={860} sea={false} sunX={900} sunY={260} />
          <Hill y={980} width={W} height={H} color={ISL.hill} amp={20} seed="sw1" />
          <rect x={0} y={1260} width={W} height={160} fill={ISL.road} stroke={INK} strokeWidth={5} />
          {/* footprints left behind */}
          {new Array(Math.max(0, steps)).fill(0).map((_, i) => (
            <ellipse key={i} cx={260 + i * 46 + (i % 2 ? 30 : -30)} cy={1340} rx={34} ry={9} fill="#9A7048" opacity={0.6} />
          ))}
          <Rope x1={x + 30} y1={820} x2={x + 520} y2={1300} taut={0.9} />
          <Moai x={x} y={1340} s={0.72} concrete rot={tilt} pivot={tilt < 0 ? "left" : "right"} />
          <Dust x={x + (tilt < 0 ? -80 : 80)} y={1340} t={phase < 0.5 ? phase * 2 : 2 - phase * 2} size={0.6} />
          {[0, 1, 2].map((i) => (
            <Character key={i} x={x + 460 + i * 70} y={1420 + i * 20} scale={0.5} outfit={[CREW, CREW3, CREW2][i]} expression="determined" blink={blinkAt(f, i * 5)} pose={{...walkPose(f, 0.5, i * 4), bodyLean: 16, armFrontUpper: -80, armBackUpper: -70}} />
          ))}
          <Character x={x - 220} y={1440} scale={0.5} outfit={CREW2} expression="determined" blink={blinkAt(f, 9)} pose={{bodyLean: -14, armFrontUpper: 70, armBackUpper: 60, bob: breathe(f)}} />
          <Grass y={1500} width={W} frame={f} count={30} seed="sw" h={60} />
        </Svg>
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};

// ---------- 19. Like walking a fridge across a kitchen ----------
export const FridgeWalk: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const P = 10;
  const {tilt, steps, phase} = rockAt(f, P);
  const x = 300 + (steps + phase) * 34;
  const fw = 280;
  const fh = 620;
  const px = tilt < 0 ? -fw / 2 : fw / 2;
  return (
    <AbsoluteFill style={{background: "#F4E6C8"}}>
      <Cam dur={dur} from={1.06} to={1.12}>
        <Svg>
          <rect width={W} height={H} fill="#F4E6C8" />
          {/* tiles and cabinets */}
          <rect x={0} y={260} width={W} height={300} fill="#E2CFA6" stroke={INK} strokeWidth={5} />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={40 + i * 260} y={290} width={220} height={240} rx={10} fill="#8FB8A8" stroke={INK} strokeWidth={5} />
          ))}
          <rect x={0} y={880} width={W} height={60} fill="#5A8A7A" stroke={INK} strokeWidth={5} />
          <rect x={0} y={940} width={W} height={400} fill="#8FB8A8" stroke={INK} strokeWidth={5} />
          {new Array(12).fill(0).map((_, i) =>
            new Array(6).fill(0).map((__, j) => <rect key={`${i}-${j}`} x={i * 100 - (j % 2) * 50} y={1340 + j * 100} width={100} height={100} fill={(i + j) % 2 ? "#F2EBDD" : "#2E3A44"} />),
          )}
          {/* fridge rocking corner to corner */}
          <g transform={`translate(${x} 1500) translate(${px} 0) rotate(${tilt * 1.2}) translate(${-px} 0)`}>
            <rect x={-fw / 2} y={-fh} width={fw} height={fh} rx={26} fill="#F7F7F2" stroke={INK} strokeWidth={8} />
            <path d={`M ${-fw / 2} ${-fh * 0.62} L ${fw / 2} ${-fh * 0.62}`} stroke={INK} strokeWidth={6} />
            <rect x={fw / 2 - 50} y={-fh + 60} width={16} height={130} rx={8} fill="#B9BDC2" stroke={INK} strokeWidth={4} />
            <rect x={fw / 2 - 50} y={-fh * 0.55} width={16} height={160} rx={8} fill="#B9BDC2" stroke={INK} strokeWidth={4} />
            <circle cx={-60} cy={-fh + 120} r={20} fill={palette.crimson} stroke={INK} strokeWidth={4} />
          </g>
          <Character x={x + 260} y={1560} scale={0.95} facing={-1} outfit={CREW2} expression="determined" blink={blinkAt(f, 4)} pose={{armFrontUpper: 100, armFrontLower: -10, armBackUpper: 90, bodyLean: 8 + tilt, bob: breathe(f)}} />
        </Svg>
      </Cam>
      <Vignette strength={0.3} />
    </AbsoluteFill>
  );
};

// ---------- 20. A hundred meters in forty minutes: a tape unrolls, a clock hand sweeps ----------
export const HundredMeters: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const t = lerp(f, 0, dur, 0, 1);
  const hand = t * 240;
  return (
    <AbsoluteFill style={{background: ISL.sky0}}>
      <Cam dur={dur} from={1.0} to={1.08}>
        <Svg>
          <Backdrop f={f} id="hm" horizon={980} sea={false} cones={false} sunX={180} sunY={300} />
          <Hill y={1000} width={W} height={H} color={ISL.grass} amp={14} seed="hm" />
          {/* tape along the ground with start and finish flags */}
          <path d="M 80 1500 L 1000 1380" stroke="#F2D04A" strokeWidth={22} strokeDasharray={`${1000 * t} 2000`} strokeLinecap="round" />
          <path d="M 80 1500 L 1000 1380" stroke={INK} strokeWidth={4} strokeDasharray="4 46" opacity={0.6} />
          {[
            [80, 1500, palette.white],
            [1000, 1380, palette.crimson],
          ].map(([x, y, c], i) => (
            <g key={i} opacity={i === 0 || t > 0.9 ? 1 : 0.3}>
              <path d={`M ${x} ${y} L ${x} ${(y as number) - 220}`} stroke={INK} strokeWidth={10} />
              <path d={`M ${x} ${(y as number) - 220} L ${(x as number) + 90 + Math.sin(f / 5 + i) * 6} ${(y as number) - 190} L ${x} ${(y as number) - 160} Z`} fill={c as string} stroke={INK} strokeWidth={5} />
            </g>
          ))}
          <Moai x={80 + 920 * t} y={1500 - 120 * t} s={0.42} concrete rot={Math.sin(f / 4) * 6} />
          {/* clock */}
          <g transform="translate(540 700)">
            <circle r={230} fill={palette.white} stroke={INK} strokeWidth={12} />
            <path d={`M 0 0 L 0 -200 A 200 200 0 ${hand > 180 ? 1 : 0} 1 ${Math.sin((hand * Math.PI) / 180) * 200} ${-Math.cos((hand * Math.PI) / 180) * 200} Z`} fill="#F2D04A" opacity={0.6} />
            {new Array(12).fill(0).map((_, i) => (
              <path key={i} d={`M 0 -200 L 0 ${i % 3 ? -180 : -165}`} stroke={INK} strokeWidth={i % 3 ? 6 : 10} transform={`rotate(${i * 30})`} />
            ))}
            <path d="M 0 0 L 0 -175" stroke={INK} strokeWidth={12} strokeLinecap="round" transform={`rotate(${hand})`} />
            <circle r={16} fill={INK} />
          </g>
        </Svg>
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};

// ---------- 21. The sceptic: arms folded in front of the footage ----------
export const Skeptic: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const shake = Math.sin(f / 3) * 6 * interpolate(f, [10, 20, dur - 10, dur], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{background: "#2A3140"}}>
      <Cam dur={dur} from={1.04} to={1.1}>
        <Svg>
          <rect width={W} height={H} fill="#3A4152" />
          {/* bookshelves */}
          {[0, 1, 2].map((r) => (
            <g key={r}>
              <rect x={0} y={1000 + r * 180} width={W} height={20} fill="#5A3A22" />
              {new Array(16).fill(0).map((_, i) => (
                <rect key={i} x={20 + i * 66} y={1000 + r * 180 - 120 - (i % 3) * 14} width={52} height={120 + (i % 3) * 14} fill={["#7A3B2E", "#2E5A6A", "#C9A04A", "#4A5A3A"][(i + r) % 4]} stroke={INK} strokeWidth={3} />
              ))}
            </g>
          ))}
          {/* screen with the walking statue */}
          <rect x={140} y={330} width={800} height={500} rx={20} fill="#1A1E26" stroke={INK} strokeWidth={10} />
          <rect x={170} y={360} width={740} height={440} fill={ISL.sky1} />
          <rect x={170} y={640} width={740} height={160} fill={ISL.grass} />
          <g clipPath="none">
            <Moai x={540 + Math.sin(f / 7) * 30} y={720} s={0.5} concrete rot={Math.sin(f / 4) * 7} />
          </g>
          <circle cx={880} cy={390} r={12} fill={palette.crimson} opacity={f % 20 < 10 ? 1 : 0.3} />
          <Character x={540} y={1390} scale={1.15} outfit={PROF_DOUBT} expression="smug" blink={blinkAt(f, 6)} look={0.2} pose={{armFrontUpper: 80, armFrontLower: 100, armBackUpper: 70, armBackLower: 110, headTilt: shake, bob: breathe(f)}} />
        </Svg>
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 22. 2025: the same team's physics: a swinging pendulum, points on a chart, a tick ----------
export const PhysicsStudy: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const held = dur + 60; // the tick lands in TeamVerdict
  const swing = Math.sin(f / 7) * 22;
  const pts = lerp(f, 0, held, 0, 1);
  const stamp = interpolate(f, [held - 2, held + 6], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#5A3A22"}}>
      <Cam dur={dur} from={1.02} to={1.1} dy={-20}>
        <Svg>
          <rect width={W} height={H} fill="#6A4428" />
          {new Array(10).fill(0).map((_, i) => (
            <path key={i} d={`M 0 ${i * 200 + 40} Q 540 ${i * 200 + 10} 1080 ${i * 200 + 50}`} stroke="#5A3820" strokeWidth={8} fill="none" />
          ))}
          {/* paper */}
          <g transform="translate(540 980) rotate(-3)">
            <rect x={-400} y={-640} width={800} height={1100} fill="#FBF6EA" stroke={INK} strokeWidth={8} />
            {new Array(6).fill(0).map((_, i) => (
              <rect key={i} x={-340} y={-580 + i * 34} width={i === 0 ? 520 : 680 - (i % 3) * 90} height={i === 0 ? 22 : 12} rx={6} fill={i === 0 ? INK : "#B8AE98"} />
            ))}
            {/* pendulum figure: statue as an inverted pendulum swinging */}
            <g transform="translate(-170 40)">
              <rect x={-150} y={-260} width={300} height={320} fill="none" stroke="#B8AE98" strokeWidth={4} />
              <path d="M 0 40 L 0 -220" stroke={INK} strokeWidth={4} strokeDasharray="10 8" />
              <g transform={`rotate(${swing} 0 40)`}>
                <path d="M -30 40 L -24 -140 Q 0 -190 24 -140 L 30 40 Z" fill={TUFF.light} stroke={INK} strokeWidth={5} />
                <path d="M 0 -100 L 0 40" stroke={palette.crimson} strokeWidth={4} />
                <circle cx={0} cy={-60} r={10} fill={palette.crimson} />
              </g>
              <path d={`M -80 -230 A 120 120 0 0 1 80 -230`} stroke={palette.hero} strokeWidth={5} fill="none" />
            </g>
            {/* chart of road statues */}
            <g transform="translate(180 40)">
              <path d="M -150 60 L -150 -240 M -150 60 L 160 60" stroke={INK} strokeWidth={5} />
              {new Array(16).fill(0).map((_, i) => {
                const k = i / 15;
                return <circle key={i} cx={-130 + k * 280} cy={40 - k * 230 + (random(`pt${i}`) - 0.5) * 60} r={10} fill={palette.hero} stroke={INK} strokeWidth={3} opacity={pts > k ? 1 : 0} />;
              })}
              <path d="M -140 40 L 150 -200" stroke={palette.crimson} strokeWidth={5} strokeDasharray={`${400 * pts} 400`} />
            </g>
            {new Array(5).fill(0).map((_, i) => (
              <rect key={i} x={-340} y={200 + i * 40} width={680 - (i % 2) * 120} height={12} rx={6} fill="#B8AE98" />
            ))}
          </g>
          {/* the tick stamp */}
          <g opacity={stamp} transform={`translate(800 560) scale(${1.6 - 0.6 * stamp}) rotate(-12)`}>
            <circle r={120} fill="none" stroke="#2E8A3A" strokeWidth={16} />
            <path d="M -56 0 L -14 44 L 62 -48" stroke="#2E8A3A" strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </Svg>
        <Glow x={540} y={900} r={600} color="#FFE6B0" intensity={0.25} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 23. Maybe the islanders were right: Rapa Nui people on the coast at golden hour ----------
export const IslandersRight: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: "#E9A070"}}>
      <Cam dur={dur} from={1.12} to={1.04}>
        <Svg>
          <Backdrop f={f} id="ir" horizon={900} warm={0.75} cones={false} sunX={760} sunY={760} />
          <Ahu x={540} y={1180} w={900} h={90} />
          {[200, 380, 560, 740, 900].map((x, i) => (
            <Moai key={x} x={x} y={1100} s={0.6} eyes={i === 2 ? 1 : 0} sockets={i !== 2} />
          ))}
          <Hill y={1300} width={W} height={H} color="#7A8E44" amp={20} seed="ir" />
          {[
            [190, ISLANDER, "happy"],
            [430, ISLANDER2, "laugh"],
            [660, ISLANDER3, "happy"],
            [880, ISLANDER, "smug"],
          ].map(([x, o, e], i) => (
            <Character
              key={i}
              x={x as number}
              y={1400 + (i % 2) * 30}
              scale={0.9}
              facing={(x as number) > 540 ? -1 : 1}
              outfit={o as typeof ISLANDER}
              expression={e as "happy"}
              blink={blinkAt(f, i * 11)}
              look={(x as number) > 540 ? -0.3 : 0.3}
              pose={{bob: breathe(f, i * 4), armFrontUpper: i === 1 ? 150 : 20, armFrontLower: i === 1 ? -20 : 10}}
            />
          ))}
          <Grass y={1780} width={W} frame={f} count={30} seed="ir" h={60} color="#5C6E30" />
        </Svg>
        <Glow x={760} y={760} r={420} color="#FFC37A" intensity={0.45} />
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 24. If they walked: a moai rocks along the road at sunset, ropes in many hands ----------
export const FinalWalk: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const end = beats.rope ?? Math.round(dur * 0.7);
  const P = 12;
  const {tilt, steps, phase} = rockAt(Math.min(f, end + P * 0.5), P);
  const z = 0.62 + (steps + phase) * 0.025;
  const dustT = (f - end) / 20;
  return (
    <AbsoluteFill style={{background: "#E9A070"}}>
      <Cam dur={dur} from={1.05} to={1.14} dy={20} shake={f > end && f < end + 8 ? 6 : 0}>
        <Svg>
          <Backdrop f={f} id="fw" horizon={820} warm={0.85} sunX={300} sunY={700} />
          <Hill y={1000} width={W} height={H} color="#8A9A50" amp={24} seed="fw1" />
          <path d="M 470 1010 L 610 1010 L 940 1920 L 140 1920 Z" fill="#C99160" stroke={INK} strokeWidth={5} />
          <Rope x1={500 + tilt * 5} y1={1340 - 640 * z * 0.9} x2={90} y2={1500} taut={tilt < -2 ? 1 : 0.6} />
          <Rope x1={580 + tilt * 5} y1={1340 - 640 * z * 0.9} x2={990} y2={1500} taut={tilt > 2 ? 1 : 0.6} />
          <Moai x={540} y={1340 + (z - 0.62) * 500} s={z} rot={tilt} pivot={tilt < 0 ? "left" : "right"} eyes={0} />
          <Dust x={540} y={1340 + (z - 0.62) * 500} t={dustT} size={1.2} />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <Character x={110 - i * 50} y={1600 + i * 60} scale={0.72} facing={-1} outfit={[ISLANDER, ISLANDER2, ISLANDER3][i]} expression="determined" blink={blinkAt(f, i * 5)} pose={{bodyLean: tilt < -2 ? 18 : 6, armFrontUpper: -80, armBackUpper: -70, bob: breathe(f, i)}} />
              <Character x={970 + i * 50} y={1600 + i * 60} scale={0.72} outfit={[ISLANDER3, ISLANDER, ISLANDER2][i]} expression="determined" blink={blinkAt(f, i * 7)} pose={{bodyLean: tilt > 2 ? 18 : 6, armFrontUpper: -80, armBackUpper: -70, bob: breathe(f, i + 3)}} />
            </g>
          ))}
          <Grass y={1780} width={W} frame={f} count={30} seed="fw" h={60} color="#5C6E30" />
        </Svg>
        <Glow x={300} y={700} r={420} color="#FFC37A" intensity={0.5} />
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 15b. The copy's size: a crew member runs a tape from its base to the top of its head ----------
export const ReplicaSize: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const tape = interpolate(f, [4, 34], [0, 1], {...clamp, easing: easeOut});
  const top = 1460 - 656 * 1.25;
  return (
    <AbsoluteFill style={{background: ISL.sky0}}>
      <Cam dur={dur} from={1.04} to={1.12} dy={30} origin="50% 40%">
        <Svg>
          <Backdrop f={f} id="rs" horizon={1000} sea={false} cones={false} sunX={200} sunY={260} />
          <Hill y={1080} width={W} height={H} color={ISL.hillFar} amp={20} seed="rs1" />
          <Hill y={1300} width={W} height={H} color={ISL.grass} amp={12} seed="rs2" />
          <Moai x={500} y={1460} s={1.25} concrete />
          {/* measuring tape: a yellow strip rising beside the statue */}
          <rect x={700} y={1460 - (1460 - top) * tape} width={34} height={(1460 - top) * tape} fill="#F2D04A" stroke={INK} strokeWidth={5} />
          {new Array(12).fill(0).map((_, i) => (
            <path key={i} d={`M 700 ${1460 - i * 68} L 716 ${1460 - i * 68}`} stroke={INK} strokeWidth={4} opacity={i * 68 < (1460 - top) * tape ? 1 : 0} />
          ))}
          <rect x={680} y={1450} width={74} height={50} rx={10} fill="#E04A2E" stroke={INK} strokeWidth={5} />
          <path d={`M 640 ${top} L 790 ${top}`} stroke={palette.crimson} strokeWidth={8} strokeDasharray="16 12" opacity={tape > 0.95 ? 1 : 0} />
          <Character x={860} y={1560} scale={0.72} facing={-1} outfit={CREW3} expression={tape > 0.95 ? "shocked" : "determined"} look={-0.3} blink={blinkAt(f, 3)} pose={{armFrontUpper: 150 * tape, armFrontLower: -10, headTilt: -10 * tape, bob: breathe(f)}} />
          <Character x={230} y={1570} scale={0.66} outfit={CREW} expression="happy" look={0.4} blink={blinkAt(f, 12)} holding="newspaper" pose={{armFrontUpper: 60, armFrontLower: 50, bob: breathe(f, 5)}} />
          <Grass y={1640} width={W} frame={f} count={30} seed="rs" h={60} />
        </Svg>
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};

// ---------- 22b. "They say it holds up": two researchers watch their model rock on a laptop; a tick lands ----------
export const TeamVerdict: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const held = beats.held ?? Math.round(dur * 0.6);
  const stamp = interpolate(f, [held - 2, held + 6], [0, 1], {...clamp, easing: easeOut});
  const sw = Math.sin(f / 6) * 8;
  return (
    <AbsoluteFill style={{background: "#2E3A4A"}}>
      <Cam dur={dur} from={1.06} to={1.12}>
        <Svg>
          <rect width={W} height={H} fill="#3A4A5C" />
          <rect x={0} y={1180} width={W} height={740} fill="#6A4428" stroke={INK} strokeWidth={6} />
          {/* window with the island far away */}
          <rect x={120} y={260} width={840} height={420} rx={16} fill={ISL.sky1} stroke={INK} strokeWidth={10} />
          <rect x={120} y={520} width={840} height={160} fill={ISL.sea} />
          <path d="M 560 530 Q 660 460 760 530 Z" fill={ISL.hill} stroke={INK} strokeWidth={4} />
          {/* laptop */}
          <g transform="translate(540 1180)">
            <path d="M -300 0 L -260 -380 L 260 -380 L 300 0 Z" fill="#2A2E36" stroke={INK} strokeWidth={8} />
            <rect x={-236} y={-356} width={472} height={330} fill="#EAF2F6" />
            <path d="M -200 -60 L 200 -60" stroke="#9AA8B4" strokeWidth={4} />
            <g transform={`translate(0 -60) rotate(${sw})`}>
              <path d="M -50 0 L -40 -180 Q 0 -240 40 -180 L 50 0 Z" fill="#9A9893" stroke={INK} strokeWidth={5} />
            </g>
            <path d="M -340 0 L 340 0 L 360 30 L -360 30 Z" fill="#4A4E56" stroke={INK} strokeWidth={6} />
          </g>
          <Character x={150} y={1330} scale={0.92} outfit={CREW2} expression={f > held ? "happy" : "thinking"} look={0.6} blink={blinkAt(f, 4)} pose={{armFrontUpper: f > held ? 140 : 60, armFrontLower: -10, bob: breathe(f)}} />
          <Character x={930} y={1340} scale={0.92} facing={-1} outfit={CREW} expression={f > held ? "smug" : "neutral"} look={-0.5} blink={blinkAt(f, 13)} pose={{armFrontUpper: 70, armFrontLower: 80, bob: breathe(f, 6)}} />
          <g opacity={stamp} transform={`translate(800 470) scale(${1.6 - 0.6 * stamp}) rotate(-12)`}>
            <circle r={110} fill={palette.white} stroke="#2E8A3A" strokeWidth={16} />
            <path d="M -52 0 L -12 40 L 58 -44" stroke="#2E8A3A" strokeWidth={24} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </Svg>
        <Glow x={540} y={980} r={360} color="#BFE3FF" intensity={0.3} />
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};
