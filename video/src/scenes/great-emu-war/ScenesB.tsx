import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {Character, blinkAt, breathe} from "../../components/Character";
import {Glow, Grain, Vignette} from "../../components/Finish";
import {AmmoCrate, DirtTrack, Dust, Emu, GumTree, LewisGun, MAJOR, OB, OutbackSky, Ridge, SOLDIER, SOLDIER2, Truck, Wheat} from "../../components/Outback";
import {INK, palette} from "../../style/theme";
import {Cam, H, Svg, W, WindLines, clamp, easeOut, lerp, type SceneProps} from "../armada/kit";

// ---------- 12. The truck can't keep up: the gunner is thrown about, the emus are specks ----------
export const TruckBounce: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const r = beats.bounce ?? Math.round(dur * 0.55);
  const hard = f > r ? 1.8 : 1;
  const jolt = Math.abs(Math.sin(f / 2.6)) * -38 * hard;
  const hatFly = interpolate(f, [r, r + 24], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: OB.skyTop}}>
      <Cam dur={dur} from={1.06} to={1.12} shake={6 * hard}>
        <Svg>
          <OutbackSky w={W} h={H} frame={f} id="tb" sunX={900} sunY={280} />
          <Ridge y={760} w={W} h={H} color="#C79A5C" amp={24} seed="tb1" shift={f * 6} />
          {[0, 1, 2, 3].map((i) => (
            <Emu key={i} x={700 + i * 60 + f * 1.4} y={800 + (i % 2) * 10} s={0.1} frame={f} facing={1} run={1} seed={`tb${i}`} />
          ))}
          <rect x={-20} y={830} width={W + 40} height={H} fill={OB.dirtLight} />
          <DirtTrack y0={830} y1={1500} x0={760} x1={500} topW={80} botW={1300} />
          {/* tray close-up */}
          <g transform={`translate(0 ${jolt}) rotate(${Math.sin(f / 3) * 2.5 * hard} 540 1100)`}>
            <rect x={-40} y={1020} width={1160} height={90} fill="#9A7A4A" stroke={INK} strokeWidth={8} />
            {[100, 300, 500, 700, 900].map((px) => (
              <path key={px} d={`M ${px} 1020 L ${px} 1110`} stroke="#6E5430" strokeWidth={6} />
            ))}
            <rect x={-40} y={1110} width={1160} height={40} fill="#4A3A2A" stroke={INK} strokeWidth={8} />
            <LewisGun x={520} y={1020} s={1.0} frame={f} aim={-34 + Math.sin(f / 2) * 10} />
            {/* back of the cab */}
            <path d="M 860 1030 L 860 640 Q 866 600 910 596 L 1120 596 L 1120 1030 Z" fill="#3F5E4A" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
            <rect x={900} y={660} width={200} height={130} rx={14} fill="#AFD3E6" stroke={INK} strokeWidth={6} />
            <path d="M 920 680 L 970 680 L 930 770" stroke="#FFFFFF" strokeWidth={6} opacity={0.6} fill="none" />
          </g>
          <Character
            x={300}
            y={1040 + jolt * 1.8}
            scale={1.3}
            facing={1}
            pose={{bodyLean: Math.sin(f / 2.6) * 14, armFrontUpper: 150, armFrontLower: 20, armBackUpper: -120, armBackLower: 20, legFrontUpper: 40, legBackUpper: -30, bob: jolt}}
            outfit={{...SOLDIER2, hat: hatFly > 0 ? "none" : "slouch"}}
            expression="scared"
            blink={0}
            look={0.9}
          />
          {hatFly > 0 ? (
            <g transform={`translate(${330 - hatFly * 420} ${780 - hatFly * 380}) rotate(${-hatFly * 540})`}>
              <ellipse rx={70} ry={14} fill="#736240" stroke={INK} strokeWidth={5} />
              <path d="M -40 -4 Q -40 -50 0 -52 Q 40 -50 40 -4 Z" fill="#736240" stroke={INK} strokeWidth={5} />
            </g>
          ) : null}
          <Dust x={900} y={1200} frame={f} seed="tb-d" s={1.8} n={9} drift={-1} />
          <WindLines frame={f} dir={-1} count={12} opacity={0.55} y0={500} y1={1300} />
        </Svg>
      </Cam>
      <Vignette strength={0.4} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 13. Bad press: newspapers drop onto a breakfast table, EMU WAR headlines ----------
const Paper: React.FC<{x: number; y: number; r: number; k: number; head: string; sub: string; seed: number}> = ({x, y, r, k, head, sub, seed}) => (
  <g transform={`translate(${x} ${y - (1 - k) * 700}) rotate(${r + (1 - k) * 30})`} opacity={k > 0 ? 1 : 0}>
    <rect x={-330} y={-420} width={660} height={840} fill="#F1E9D6" stroke={INK} strokeWidth={7} />
    <text x={0} y={-350} textAnchor="middle" fontFamily="Cinzel" fontWeight={900} fontSize={44} fill="#2A2420">
      {seed % 2 ? "THE DAILY WHEATBELT" : "MORNING COURIER"}
    </text>
    <path d="M -300 -320 L 300 -320 M -300 -312 L 300 -312" stroke="#2A2420" strokeWidth={4} />
    <text x={0} y={-200} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={118} fill="#1A1614">
      {head}
    </text>
    <text x={0} y={-130} textAnchor="middle" fontFamily="Montserrat" fontWeight={700} fontSize={40} fill="#4A4038">
      {sub}
    </text>
    {/* cartoon of an emu in a box */}
    <rect x={-290} y={-80} width={300} height={300} fill="#E3D8BE" stroke={INK} strokeWidth={5} />
    <g transform="translate(-140 200) scale(0.5)">
      <Emu x={0} y={0} s={1} frame={seed * 10} facing={seed % 2 ? 1 : -1} neck={-6} seed={`pp${seed}`} />
    </g>
    {new Array(9).fill(0).map((_, i) => (
      <path key={i} d={`M 40 ${-60 + i * 34} L 290 ${-60 + i * 34}`} stroke="#9A9284" strokeWidth={8} />
    ))}
    {new Array(4).fill(0).map((_, i) => (
      <path key={i} d={`M -290 ${270 + i * 34} L 290 ${270 + i * 34}`} stroke="#9A9284" strokeWidth={8} />
    ))}
  </g>
);

export const BadPress: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const k = (at: number) => interpolate(f, [at, at + 9], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#6A4A30"}}>
      <Cam dur={dur} from={1.02} to={1.1} shake={(f > 9 && f < 14) || (f > 21 && f < 26) ? 6 : 0}>
        <Svg>
          <rect width={W} height={H} fill="#8A5A36" />
          {new Array(8).fill(0).map((_, i) => (
            <path key={i} d={`M 0 ${i * 260 + 40} Q 540 ${i * 260 + 70} 1080 ${i * 260 + 30}`} stroke="#6E4428" strokeWidth={10} fill="none" />
          ))}
          <ellipse cx={170} cy={340} rx={140} ry={44} fill="#F6F2EA" stroke={INK} strokeWidth={6} />
          <g transform={`translate(170 300) rotate(${f > 9 && f < 30 ? Math.sin(f * 3) * 4 : 0})`}>
            <path d="M -70 -60 L 70 -60 L 56 40 L -56 40 Z" fill="#F6F2EA" stroke={INK} strokeWidth={6} />
            <path d="M 70 -40 Q 120 -30 66 14" stroke={INK} strokeWidth={8} fill="none" />
            <ellipse cx={0} cy={-58} rx={66} ry={14} fill="#A0622E" stroke={INK} strokeWidth={4} />
          </g>
          <Paper x={560} y={820} r={-6} k={k(2)} head="EMU WAR" sub="Birds hold the wheatbelt" seed={1} />
          <Paper x={500} y={900} r={5} k={k(14)} head="EMU WAR" sub="Machine guns versus emus" seed={2} />
          <Paper x={590} y={980} r={-3} k={k(26)} head="EMU WAR" sub="Troops called back" seed={3} />
        </Svg>
        <Glow x={540} y={500} r={600} color="#FFE7A8" intensity={0.25} />
      </Cam>
      <Vignette strength={0.55} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 14. Pulled out... then sent back: the truck drives off, then reverses back in ----------
export const PullOutBack: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const b = beats.back ?? Math.round(dur * 0.55);
  const tx = f < b ? lerp(f, 0, b, 520, -560) : lerp(f, b, Math.min(dur, b + 30), -560, 480, easeOut);
  const dir = f < b ? -1 : 1;
  return (
    <AbsoluteFill style={{background: OB.skyTop}}>
      <Cam dur={dur} from={1.0} to={1.06}>
        <Svg>
          <OutbackSky w={W} h={H} frame={f} id="po" sunX={540} sunY={330} />
          <Ridge y={800} w={W} h={H} color="#C79A5C" amp={22} seed="po1" />
          <GumTree x={880} y={860} s={0.6} frame={f} />
          <Wheat y={860} w={W} h={H} frame={f} seed="po-w" depth={140} count={70} size={0.55} />
          <rect x={-20} y={1000} width={W + 40} height={H} fill={OB.dirtLight} />
          <rect x={-20} y={1040} width={W + 40} height={200} fill={OB.dirt} stroke={INK} strokeWidth={5} />
          {[0, 1, 2].map((i) => (
            <Emu key={i} x={700 + i * 140} y={990 + i * 12} s={0.42} frame={f} facing={-1} neck={i === 1 ? -6 : 40} seed={`po${i}`} blink={blinkAt(f, i * 9)} look={-0.5} />
          ))}
          <g transform={`translate(${tx} 0)`}>
            <g transform={dir === -1 ? "translate(0 0) scale(-1 1)" : ""}>
              <Truck x={0} y={1230} s={1.0} frame={f} bounce={0.4} wheelSpin={1}>
                <LewisGun x={-150} y={-200} s={0.6} frame={f} aim={-10} />
                <Character x={-260} y={-200} scale={0.75} facing={1} pose={{bob: breathe(f, 3)}} outfit={SOLDIER} expression={f < b ? "sad" : "determined"} blink={blinkAt(f, 4)} />
              </Truck>
            </g>
          </g>
          <Dust x={tx + (dir === -1 ? 280 : -280)} y={1170} frame={f} seed="po-d" s={1.2} n={7} drift={dir === -1 ? 1 : -1} />
        </Svg>
      </Cam>
      <Vignette strength={0.4} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 15. Nearly ten thousand rounds gone: empty crates pile up in the tent, a tally fills ----------
export const AmmoGone: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const marks = Math.floor(lerp(f, 0, dur * 0.85, 0, 40));
  return (
    <AbsoluteFill style={{background: "#4A3A22"}}>
      <Cam dur={dur} from={1.04} to={1.12} origin="50% 55%">
        <Svg>
          {/* tent interior */}
          <path d="M 0 0 L 540 180 L 1080 0 L 1080 1920 L 0 1920 Z" fill="#C9B48A" />
          <path d="M 0 0 L 540 180 L 540 1920 L 0 1920 Z" fill="#BCA67A" />
          <path d="M 540 180 L 540 1920" stroke="#8C7A52" strokeWidth={14} />
          <path d="M 0 0 L 540 180 L 1080 0" stroke={INK} strokeWidth={8} fill="none" />
          <rect x={0} y={1180} width={W} height={H} fill="#8A6A44" />
          {/* tally sheet pinned to the pole */}
          <g transform="translate(700 380) rotate(3)">
            <rect x={-170} y={0} width={340} height={440} fill="#F4ECD8" stroke={INK} strokeWidth={6} />
            <text x={0} y={60} textAnchor="middle" fontFamily="Courier New, monospace" fontWeight={700} fontSize={38} fill="#2A2420">
              ROUNDS
            </text>
            {new Array(marks).fill(0).map((_, i) => {
              const grp = Math.floor(i / 5);
              const inG = i % 5;
              const gx = -130 + (grp % 4) * 80;
              const gy = 110 + Math.floor(grp / 4) * 90;
              return inG < 4 ? (
                <path key={i} d={`M ${gx + inG * 14} ${gy} l 0 60`} stroke="#2A3A6A" strokeWidth={6} strokeLinecap="round" />
              ) : (
                <path key={i} d={`M ${gx - 8} ${gy + 50} L ${gx + 56} ${gy + 8}`} stroke="#2A3A6A" strokeWidth={6} strokeLinecap="round" />
              );
            })}
          </g>
          {/* stacks of empty crates */}
          {[
            [200, 1260, 0],
            [440, 1270, 0],
            [320, 1150, 1],
            [200, 1040, 2],
            [440, 1150, 1],
            [820, 1270, 0],
            [320, 940, 3],
          ].map(([x, y, i], k) => {
            const appear = interpolate(f, [k * 5, k * 5 + 8], [0, 1], {...clamp, easing: easeOut});
            return (
              <g key={k} transform={`translate(0 ${(1 - appear) * -400})`} opacity={appear}>
                <AmmoCrate x={x} y={y} s={0.95} open={0.35} full={false} />
              </g>
            );
          })}
          <Character x={820} y={1330} scale={1.3} facing={-1} pose={{armFrontUpper: 150, armFrontLower: 80, headTilt: 10, bob: breathe(f, 2)}} outfit={SOLDIER} expression="sad" blink={blinkAt(f, 8)} look={-0.6} />
        </Svg>
        <Glow x={540} y={300} r={600} color="#FFE7A8" intensity={0.3} />
      </Cam>
      <Vignette strength={0.6} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 16. And the emus were still there: grazing at sunset, one looks up and blinks ----------
export const EmusStill: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const up = interpolate(f, [dur * 0.35, dur * 0.55], [55, -4], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#3E6FB0"}}>
      <Cam dur={dur} from={1.0} to={1.1} origin="45% 50%">
        <Svg>
          <OutbackSky w={W} h={H} frame={f} id="est" mode="golden" sunX={820} sunY={640} />
          <Ridge y={800} w={W} h={H} color="#B57A4A" amp={20} seed="est1" />
          <GumTree x={100} y={840} s={0.5} frame={f} />
          <Wheat y={860} w={W} h={H} frame={f} seed="est-w1" depth={200} count={80} size={0.55} />
          {[0, 1, 2, 3].map((i) => (
            <Emu key={i} x={620 + i * 120} y={980 + (i % 2) * 20} s={0.3} frame={f} facing={i % 2 ? 1 : -1} neck={55} seed={`est${i}`} />
          ))}
          <Wheat y={1060} w={W} h={H} frame={f} seed="est-w2" depth={400} count={70} size={1.1} />
          <Emu x={420} y={1320} s={1.0} frame={f} facing={1} neck={up} blink={blinkAt(f, 6) || (f > dur * 0.7 && f < dur * 0.7 + 5 ? 1 : 0)} look={-0.8} seed="est-hero" />
          <Wheat y={1300} w={W} h={H} frame={f} seed="est-w3" depth={300} count={40} size={1.6} />
        </Svg>
        <Glow x={820} y={640} r={520} color="#FFC67A" intensity={0.45} />
      </Cam>
      <Vignette strength={0.45} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 17. The major's verdict: writing his report under a hurricane lamp ----------
export const MajorReport: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const flick = 0.9 + Math.sin(f / 2.3) * 0.05 + Math.sin(f / 5.1) * 0.04;
  const written = lerp(f, 0, dur, 0.1, 1);
  return (
    <AbsoluteFill style={{background: "#0E1A2B"}}>
      <Cam dur={dur} from={1.04} to={1.12} origin="50% 55%">
        <Svg>
          {/* canvas tent interior: two sloping walls, a pole, an open flap on the night */}
          <rect width={W} height={H} fill="#3A3020" />
          <path d="M 0 0 L 540 120 L 1080 0 L 1080 1100 L 0 1100 Z" fill="#6A5A3C" />
          <path d="M 0 0 L 540 120 L 540 1100 L 0 1100 Z" fill="#5E4F34" />
          <path d="M 70 260 L 250 320 L 250 900 L 70 960 Z" fill="#0E1A2B" stroke={INK} strokeWidth={6} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle key={i} cx={100 + (i * 37) % 140} cy={340 + (i * 97) % 520} r={3} fill="#FFF8E0" opacity={0.6 + 0.4 * Math.sin(f / 7 + i)} />
          ))}
          <path d="M 250 320 Q 300 620 250 900" stroke="#7A6A48" strokeWidth={20} fill="none" />
          <rect x={530} y={110} width={20} height={1000} fill="#7A5634" stroke={INK} strokeWidth={5} />
          <path d="M 0 0 L 540 120 L 1080 0" stroke={INK} strokeWidth={8} fill="none" />
          <rect x={0} y={1100} width={W} height={H} fill="#4A3A22" />
          <Character
            x={430}
            y={1340}
            scale={1.45}
            facing={1}
            pose={{bodyLean: 16, headTilt: 12, armFrontUpper: 70, armFrontLower: 60 + Math.sin(f / 3) * 6, armBackUpper: 50, armBackLower: 70, bob: breathe(f, 3)}}
            outfit={MAJOR}
            expression="thinking"
            blink={blinkAt(f, 12)}
            look={0.4}
            holding="quill"
          />
          {/* desk */}
          <rect x={60} y={1060} width={960} height={60} fill="#6A4428" stroke={INK} strokeWidth={6} />
          <rect x={90} y={1120} width={900} height={260} fill="#55361F" stroke={INK} strokeWidth={6} />
          <path d="M 120 1180 L 960 1180 M 120 1260 L 960 1260" stroke="#3A2414" strokeWidth={5} />
          {/* report */}
          <g transform="translate(520 1020) rotate(-4)">
            <rect x={-170} y={-40} width={340} height={70} fill="#F4ECD8" stroke={INK} strokeWidth={4} />
            <path d={`M -150 -14 L ${-150 + 300 * written} -14`} stroke="#2A3A6A" strokeWidth={5} />
            <path d={`M -150 8 L ${-150 + 220 * Math.max(0, written - 0.4) / 0.6} 8`} stroke="#2A3A6A" strokeWidth={5} />
          </g>
          {/* hurricane lamp */}
          <g transform="translate(820 1060)">
            <rect x={-40} y={-30} width={80} height={30} fill="#8A2A22" stroke={INK} strokeWidth={5} />
            <ellipse cx={0} cy={-90} rx={46} ry={64} fill="#FFE7A0" opacity={0.75} stroke={INK} strokeWidth={5} />
            <ellipse cx={0} cy={-84} rx={12 * flick} ry={26 * flick} fill="#FFB347" />
            <path d="M -46 -150 L 46 -150 L 30 -170 L -30 -170 Z" fill="#8A2A22" stroke={INK} strokeWidth={5} />
            <path d="M 0 -170 Q 0 -220 -30 -230" stroke={INK} strokeWidth={6} fill="none" />
          </g>
          {[0, 1].map((i) => (
            <circle key={i} cx={820 + Math.sin(f / 4 + i * 3) * 70} cy={930 + Math.cos(f / 5 + i) * 50} r={6} fill="#E8DCC0" stroke={INK} strokeWidth={2} />
          ))}
        </Svg>
        <Glow x={820} y={960} r={420 * flick} color="#FFC870" intensity={0.65} />
      </Cam>
      <Vignette strength={0.7} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 18. Praise for the enemy: the major salutes; an emu tilts its head ----------
export const MajorSalute: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const sal = interpolate(f, [4, 14], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: OB.skyTop}}>
      <Cam dur={dur} from={1.0} to={1.08} dx={-20}>
        <Svg>
          <OutbackSky w={W} h={H} frame={f} id="ms" mode="golden" sunX={560} sunY={560} />
          <Ridge y={860} w={W} h={H} color="#B57A4A" amp={18} seed="ms1" />
          <Wheat y={900} w={W} h={H} frame={f} seed="ms-w" depth={500} count={110} size={0.95} />
          <Character
            x={290}
            y={1330}
            scale={1.5}
            facing={1}
            pose={{armFrontUpper: 160 * sal + 10, armFrontLower: 120 * sal, bob: breathe(f, 1)}}
            outfit={MAJOR}
            expression="determined"
            blink={blinkAt(f, 22)}
            look={0.9}
          />
          <Emu x={800} y={1300} s={1.15} frame={f} facing={-1} neck={-8 + Math.sin(f / 8) * 6} blink={blinkAt(f, 14)} look={-0.9} seed="ms-e" />
        </Svg>
        <Glow x={560} y={560} r={500} color="#FFC67A" intensity={0.4} />
      </Cam>
      <Vignette strength={0.45} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 19. "Bullet-carrying capacity": a column of emus marches through red dust like armour ----------
export const EmuDivision: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const rows = [0, 1, 2, 3];
  return (
    <AbsoluteFill style={{background: "#7E3A22"}}>
      <Cam dur={dur} from={1.12} to={1.02} dy={20} origin="50% 70%">
        <Svg>
          <OutbackSky w={W} h={H} frame={f} id="ed" mode="golden" sunX={540} sunY={520} />
          <Ridge y={700} w={W} h={H} color={OB.dirt} edge={OB.dirtLight} amp={20} seed="ed1" />
          <Dust x={160} y={820} frame={f} seed="ed-d0" s={1.6} n={6} drift={-1} opacity={0.5} />
          <Dust x={920} y={820} frame={f} seed="ed-d2" s={1.6} n={6} drift={1} opacity={0.5} />
          {rows.map((r) =>
            [0, 1, 2].map((c) => {
              const k = 3 - r;
              const s = 0.28 + k * 0.16;
              const x = 540 + (c - 1) * (200 + k * 110) + (r % 2 ? 70 : -70) * (1 - k / 3);
              const y = 820 + k * 150 + ((f * (1 + k * 0.4)) % 1) * 0;
              return <Emu key={`${r}${c}`} x={x} y={y + Math.abs(Math.sin(f / 4 + c)) * -6} s={s} frame={f} facing={c === 0 ? 1 : -1} walk={1} neck={-2} seed={`ed${r}${c}`} blink={blinkAt(f, r * 9 + c * 4)} helmet={k === 3} look={c === 0 ? 0.8 : -0.8} />;
            }),
          )}
          <Dust x={540} y={1380} frame={f} seed="ed-d1" s={2.0} n={8} drift={0} opacity={0.5} />
        </Svg>
        <Glow x={540} y={520} r={520} color="#FFC67A" intensity={0.4} />
      </Cam>
      <Vignette strength={0.5} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 20. Today an emu still holds up Australia's coat of arms (simplified, original drawing) ----------
export const CoatOfArms: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const rise = interpolate(f, [0, 14], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: OB.skyTop}}>
      <Cam dur={dur} from={1.0} to={1.08} origin="50% 45%">
        <Svg>
          <OutbackSky w={W} h={H} frame={f} id="ca" sunX={540} sunY={330} />
          <g transform={`translate(0 ${(1 - rise) * 120 + 90})`} opacity={rise}>
            {/* star crest */}
            <g transform="translate(540 380)">
              {new Array(7).fill(0).map((_, i) => (
                <path key={i} d="M 0 0 L -18 -70 L 0 -96 L 18 -70 Z" fill={palette.gold} stroke={INK} strokeWidth={4} transform={`rotate(${i * (360 / 7)})`} />
              ))}
              <circle r={22} fill={palette.gold} stroke={INK} strokeWidth={4} />
            </g>
            {/* grassy mound */}
            <path d="M 120 1140 Q 540 1030 960 1140 Z" fill="#6E8A3A" stroke={INK} strokeWidth={6} />
            {/* shield */}
            <path d="M 380 560 L 700 560 L 700 820 Q 700 960 540 1020 Q 380 960 380 820 Z" fill="#E8D6AE" stroke={INK} strokeWidth={8} />
            <path d="M 540 560 L 540 1015 M 380 700 L 700 700 M 380 840 L 700 840" stroke="#B83A2E" strokeWidth={8} />
            <path d="M 380 560 L 700 560 L 700 820 Q 700 960 540 1020 Q 380 960 380 820 Z" fill="none" stroke={palette.gold} strokeWidth={14} opacity={0.9} />
            <path d="M 380 560 L 700 560 L 700 820 Q 700 960 540 1020 Q 380 960 380 820 Z" fill="none" stroke={INK} strokeWidth={5} />
            {/* kangaroo (left), simplified original drawing */}
            <g transform="translate(240 1110)">
              <path d="M -40 -40 Q -150 -10 -230 70" stroke={INK} strokeWidth={46} fill="none" strokeLinecap="round" />
              <path d="M -40 -40 Q -150 -10 -230 70" stroke="#B8703A" strokeWidth={34} fill="none" strokeLinecap="round" />
              <ellipse cx={10} cy={-60} rx={70} ry={58} fill="#B8703A" stroke={INK} strokeWidth={6} />
              <path d="M 30 -14 L 120 6 L 120 -10 L 40 -40 Z" fill="#9A5A2C" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
              <ellipse cx={30} cy={-190} rx={62} ry={110} fill="#B8703A" stroke={INK} strokeWidth={6} transform="rotate(14 30 -190)" />
              <ellipse cx={50} cy={-170} rx={30} ry={70} fill="#E2B48A" transform="rotate(14 50 -170)" />
              <path d="M 70 -250 Q 120 -250 150 -300" stroke={INK} strokeWidth={20} fill="none" strokeLinecap="round" />
              <path d="M 70 -250 Q 120 -250 150 -300" stroke="#B8703A" strokeWidth={10} fill="none" strokeLinecap="round" />
              <path d="M 66 -220 Q 120 -210 150 -250" stroke={INK} strokeWidth={20} fill="none" strokeLinecap="round" />
              <path d="M 66 -220 Q 120 -210 150 -250" stroke="#B8703A" strokeWidth={10} fill="none" strokeLinecap="round" />
              <path d="M 40 -300 Q 40 -360 90 -370 Q 140 -372 150 -340 Q 130 -320 100 -316 Q 70 -290 40 -300 Z" fill="#B8703A" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
              <path d="M 52 -350 L 36 -420 L 76 -366 Z M 72 -362 L 74 -432 L 96 -368 Z" fill="#B8703A" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
              <circle cx={150} cy={-340} r={7} fill={INK} />
              <circle cx={100} cy={-348} r={8} fill="#FFFDF7" stroke={INK} strokeWidth={3} />
              <circle cx={104} cy={-348} r={4} fill={INK} />
            </g>
            {/* emu (right) propping up the shield */}
            <Emu x={860} y={1120} s={1.0} frame={f} facing={-1} neck={-14} blink={blinkAt(f, 20)} look={-0.4} seed="ca-e" />
          </g>
        </Svg>
        <Glow x={540} y={420} r={500} color="#FFF1C0" intensity={0.4} />
      </Cam>
      <Vignette strength={0.4} />
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- 21. It never left: the opening paddock at golden hour, empty of soldiers; one emu looks in ----------
export const LoneEmu: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: "#3E6FB0"}}>
      <Cam dur={dur} from={1.12} to={1.0} origin="40% 55%">
        <Svg>
          <OutbackSky w={W} h={H} frame={f} id="le" mode="golden" sunX={860} sunY={560} />
          <Ridge y={820} w={W} h={H} color="#B57A4A" edge="#E0A868" amp={30} seed="es1" />
          <GumTree x={120} y={860} s={0.5} frame={f} />
          <GumTree x={960} y={850} s={0.42} frame={f} />
          <Wheat y={880} w={W} h={H} frame={f} seed="es-w1" depth={140} count={110} size={0.45} />
          <Wheat y={1010} w={W} h={H} frame={f} seed="es-w2" depth={500} count={120} size={1.1} />
          {/* an empty spent-cartridge glint where the gun stood */}
          <rect x={170} y={1296} width={14} height={36} rx={5} fill="#D9A43A" stroke={INK} strokeWidth={3} transform="rotate(70 177 1314)" />
          <Emu x={420} y={1330} s={1.45} frame={f} facing={1} neck={-6} blink={blinkAt(f, 16)} look={0.1} seed="le-e" />
        </Svg>
        <Glow x={860} y={560} r={520} color="#FFC67A" intensity={0.5} />
      </Cam>
      <Vignette strength={0.45} />
      <Grain />
    </AbsoluteFill>
  );
};

