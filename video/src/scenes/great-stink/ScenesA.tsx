import React from "react";
import {AbsoluteFill, interpolate, random, useCurrentFrame} from "remotion";
import {Character, blinkAt, breathe, walkPose} from "../../components/Character";
import {Glow, Vignette} from "../../components/Finish";
import {Candle, Desk, Room} from "../../components/Victorian";
import {
  Bucket,
  Hanky,
  CLERK_S,
  DOCTOR,
  EXPERT,
  Germ,
  Glass,
  HeatShimmer,
  HotSky,
  LADY_S,
  LADY_S2,
  Lens,
  MP,
  MP2,
  MP3,
  Mudbank,
  Outfall,
  River,
  RiverStairs,
  RowHouse,
  StinkCloud,
  StinkWisp,
  StreetPump,
  Sun,
  TS,
  Warehouse,
  Westminster,
} from "../../components/Thames";
import {INK, fonts, palette} from "../../style/theme";
import {Cam, H, Svg, W, clamp, easeOut, lerp, type SceneProps} from "../armada/kit";

// Shared river view, 1858: hot sky, warehouses, Westminster across the water, mudbanks, wisps.
const RiverView: React.FC<{f: number; id: string; clean?: number; stink?: number; dusk?: number}> = ({f, id, clean = 0, stink = 1, dusk = 0}) => (
  <g>
    <HotSky w={W} h={H} id={id} low={dusk > 0 ? "#F29A6A" : TS.skyLow} />
    {dusk > 0 ? <circle cx={820} cy={560} r={120} fill="#FFD9A0" opacity={0.9} /> : <Sun x={860} y={260} r={80} frame={f} />}
    <Westminster x={560} y={900} s={0.82} frame={f} dark={dusk > 0} lit={dusk} />
    <River y={880} w={W} h={H} frame={f} clean={clean} />
    {clean < 0.5 && <Mudbank x={-40} y={1000} w={520} />}
    {clean < 0.5 && <Outfall x={880} y={1010} frame={f} s={0.55} />}
    <Warehouse x={-140} y={1320} w={360} h={520} seed={`${id}w`} />
    <RiverStairs x={120} y={1320} w={700} />
    {stink > 0 &&
      new Array(9).fill(0).map((_, i) => (
        <StinkWisp key={i} x={80 + i * 120} y={1060 + (i % 3) * 60} frame={f + i * 13} seed={`${id}s${i}`} s={0.8 + (i % 3) * 0.2} opacity={0.8 * stink} />
      ))}
    {clean < 0.5 && <HeatShimmer frame={f} y0={700} y1={900} w={W} />}
  </g>
);

// ---------- 1. 1858: the stinking Thames, a gent on the river stairs holds his nose ----------
export const StinkOpen: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: TS.skyTop}}>
      <Cam dur={dur} from={1.12} to={1.24} dy={-20} origin="40% 55%">
        <Svg>
          <RiverView f={f} id="so" />
          <Character x={380} y={1330} scale={1.15} outfit={MP2} expression="shocked" blink={blinkAt(f, 4)} pose={{armFrontUpper: 150, armFrontLower: 40, bob: breathe(f), headTilt: -6}} />
          <Hanky x={390} y={1330 - 1.15 * 332} s={1.1} frame={f} />
          <StinkWisp x={300} y={1150} frame={f + 30} seed="so-x" s={1.4} />
        </Svg>
        <Glow x={860} y={260} r={460} color="#FFF2C0" intensity={0.5} />
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 2. A glass of river water under a lens: comma-shaped germs, then BEATEN ----------
export const CholeraBeat: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const st = beats.stamp ?? Math.round(dur * 0.6);
  const hit = interpolate(f, [st, st + 6], [0, 1], {...clamp, easing: easeOut});
  const scatter = interpolate(f, [st, st + 24], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: "#2E2A22"}}>
      <Cam dur={dur} from={1.0} to={1.08} shake={hit > 0 && hit < 1 ? 6 : 0}>
        <Svg>
          <rect x={0} y={0} width={W} height={H} fill="#3A3426" />
          <rect x={0} y={1180} width={W} height={800} fill="#2A2418" stroke={INK} strokeWidth={5} />
          <Glass x={300} y={1200} s={1.3} water="#8E8248" />
          <Lens cx={600} cy={760} r={330} id="cb" bg="#C8D49E">
            {new Array(9).fill(0).map((_, i) => {
              const a = (i / 9) * Math.PI * 2;
              const r0 = 60 + (i % 3) * 80;
              const r = r0 + scatter * 600;
              return <Germ key={i} x={600 + Math.cos(a + f / 50) * r} y={760 + Math.sin(a + f / 50) * r} rot={(i * 47 + f * 2) % 360} s={1.3} frame={f} seed={i} />;
            })}
          </Lens>
          {hit > 0 && (
            <g transform={`translate(600 760) rotate(-12) scale(${2.2 - hit * 1.2})`} opacity={hit}>
              <rect x={-250} y={-80} width={500} height={160} rx={18} fill="none" stroke={palette.crimson} strokeWidth={14} />
              <text x={0} y={38} textAnchor="middle" fontFamily={fonts.label} fontSize={110} fontWeight={900} fill={palette.crimson}>
                BEATEN
              </text>
            </g>
          )}
        </Svg>
        <Glow x={600} y={760} r={480} color="#E8F2B0" intensity={0.25} />
      </Cam>
      <Vignette strength={0.6} />
    </AbsoluteFill>
  );
};

// ---------- 3. Blazing sun, thermometer climbing, mudbanks and an outfall pouring in ----------
export const BlazingSun: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const temp = lerp(f, 0, dur * 0.7, 0.3, 0.92);
  const sw = beats.sewage ?? Math.round(dur * 0.6);
  const pour = interpolate(f, [sw - 10, sw + 8], [0.3, 1.4], clamp);
  return (
    <AbsoluteFill style={{background: TS.skyTop}}>
      <Cam dur={dur} from={1.04} to={1.14} dy={30} origin="50% 40%">
        <Svg>
          <HotSky w={W} h={H} id="bs" />
          <Sun x={540} y={430} r={150} frame={f} />
          {[0, 1, 2, 3].map((i) => (
            <RowHouse key={i} x={-60 + i * 300} y={1000} w={270} h={380 + (i % 2) * 90} seed={`bs${i}`} color={i % 2 ? TS.brickLight : TS.brick} />
          ))}
          <River y={1000} w={W} h={H} frame={f} />
          <Mudbank x={-60} y={1100} w={600} />
          <Mudbank x={560} y={1150} w={600} flip />
          <Outfall x={760} y={1120} frame={f} s={0.9} flow={pour} />
          <HeatShimmer frame={f} y0={760} y1={1000} w={W} opacity={0.5} />
          {/* thermometer */}
          <g transform="translate(170 760)">
            <rect x={-46} y={-330} width={92} height={420} rx={46} fill="#F4EAD2" stroke={INK} strokeWidth={6} />
            <rect x={-14} y={-300 + 330 * (1 - temp)} width={28} height={330 * temp} fill={palette.crimson} />
            <circle cx={0} cy={60} r={38} fill={palette.crimson} stroke={INK} strokeWidth={6} />
            {new Array(8).fill(0).map((_, i) => (
              <path key={i} d={`M 18 ${-280 + i * 40} l 20 0`} stroke={INK} strokeWidth={4} />
            ))}
          </g>
        </Svg>
        <Glow x={540} y={430} r={600} color="#FFF0B0" intensity={0.55} />
      </Cam>
      <Vignette strength={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 4. A plain water closet: chain pulled, a cutaway pipe runs out to the river ----------
export const FlushToilet: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const pull = beats.pull ?? Math.round(dur * 0.3);
  const out = beats.out ?? Math.round(dur * 0.65);
  const chain = interpolate(f, [pull - 6, pull, pull + 10], [0, 70, 0], clamp);
  const flow = interpolate(f, [pull, out + 10], [0, 1], clamp);
  const pipe = "M 540 1180 L 540 1420 Q 540 1500 620 1500 L 1200 1500";
  return (
    <AbsoluteFill style={{background: "#5E4A3A"}}>
      <Cam dur={dur} from={1.04} to={1.12} dy={-20} origin="50% 40%">
        <Svg>
          <rect x={-100} y={-100} width={W + 200} height={1400} fill="#3E6A6A" />
          {new Array(30).fill(0).map((_, r) =>
            new Array(14).fill(0).map((_, c) => (
              <rect key={`${r}-${c}`} x={-60 + c * 90} y={700 + r * 60} width={88} height={58} fill={(r + c) % 2 ? "#E8E2D0" : "#D8D0BA"} stroke="#A89E86" strokeWidth={2} />
            )),
          ).slice(0, 10)}
          <rect x={-100} y={690} width={W + 200} height={18} fill="#7A5634" stroke={INK} strokeWidth={4} />
          {/* small window with hot daylight */}
          <rect x={760} y={240} width={220} height={300} fill="#FFF0B0" stroke={INK} strokeWidth={10} />
          <path d="M 870 240 L 870 540 M 760 390 L 980 390" stroke={INK} strokeWidth={8} />
          {/* framed print */}
          <rect x={90} y={300} width={200} height={240} fill="#C9A04A" stroke={INK} strokeWidth={6} />
          <rect x={115} y={325} width={150} height={190} fill="#E8D6AE" stroke={INK} strokeWidth={3} />
          <path d="M 130 480 Q 190 380 250 480" stroke="#6A8A6A" strokeWidth={10} fill="none" />
          {/* high cistern and chain */}
          <rect x={410} y={250} width={260} height={140} rx={8} fill="#4A3426" stroke={INK} strokeWidth={6} />
          <path d="M 540 390 L 540 860" stroke={INK} strokeWidth={24} />
          <path d="M 540 390 L 540 860" stroke="#9A9A9A" strokeWidth={13} />
          <path d={`M 640 390 L 640 ${640 + chain}`} stroke="#B8A060" strokeWidth={7} strokeDasharray="12 6" />
          <ellipse cx={640} cy={660 + chain} rx={18} ry={26} fill="#E8E0C8" stroke={INK} strokeWidth={4} />
          {/* wooden box seat */}
          <rect x={330} y={880} width={420} height={420} fill="#7A5634" stroke={INK} strokeWidth={7} />
          <rect x={350} y={900} width={380} height={380} fill="none" stroke="#553A20" strokeWidth={5} />
          <rect x={300} y={850} width={480} height={50} rx={12} fill="#8E6A44" stroke={INK} strokeWidth={7} />
          <ellipse cx={540} cy={872} rx={140} ry={22} fill="#2A1E14" stroke={INK} strokeWidth={5} />
          {chain > 5 && [0, 1, 2, 3].map((i) => <path key={i} d={`M ${450 + i * 60} 862 q 12 -40 24 0`} stroke="#BFE3F2" strokeWidth={9} fill="none" />)}
          {/* cutaway floor and pipe out to the river */}
          <rect x={-100} y={1300} width={W + 200} height={800} fill="#3A2C20" stroke={INK} strokeWidth={5} />
          {new Array(8).fill(0).map((_, i) => (
            <path key={i} d={`M -100 ${1340 + i * 40} L 1200 ${1340 + i * 40}`} stroke="#2E2218" strokeWidth={3} />
          ))}
          <path d={pipe} stroke={INK} strokeWidth={70} fill="none" />
          <path d={pipe} stroke="#7A7A7A" strokeWidth={52} fill="none" />
          <path d={pipe} stroke="#6A5428" strokeWidth={34} fill="none" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - flow} />
          <g opacity={flow}>
            <rect x={600} y={1580} width={420} height={70} rx={10} fill="#F4EAD2" stroke={INK} strokeWidth={4} />
            <text x={810} y={1630} textAnchor="middle" fontFamily={fonts.label} fontSize={40} fontWeight={700} fill={palette.inkBrown}>
              TO THE THAMES →
            </text>
          </g>
        </Svg>
        <Glow x={870} y={390} r={460} color="#FFF0B0" intensity={0.45} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 5. A crowded bridge: everyone holding handkerchiefs to their noses ----------
export const BridgeCrowd: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const people = [MP, LADY_S, MP2, LADY_S2, MP3, LADY_S, MP];
  return (
    <AbsoluteFill style={{background: TS.skyTop}}>
      <Cam dur={dur} from={1.05} to={1.14} dx={-50}>
        <Svg>
          <HotSky w={W} h={H} id="bc" />
          <Sun x={180} y={280} r={70} frame={f} />
          <River y={1240} w={W} h={H} frame={f} />
          <g transform="translate(0 130)">
          {/* stone arch bridge */}
          <rect x={-100} y={1000} width={1300} height={70} fill={TS.stone} stroke={INK} strokeWidth={6} />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${-60 + i * 420} 1240 L ${-60 + i * 420} 1070 L ${360 + i * 420} 1070 L ${360 + i * 420} 1240 A 210 150 0 0 0 ${-60 + i * 420} 1240 Z`} fill={TS.stoneDark} stroke={INK} strokeWidth={5} />
          ))}
          {[0, 1, 2].map((i) => (
            <path key={`a${i}`} d={`M ${-30 + i * 420} 1240 A 180 140 0 0 1 ${330 + i * 420} 1240`} fill="#3A3422" stroke={INK} strokeWidth={5} />
          ))}
          <rect x={-100} y={930} width={1300} height={24} fill={TS.stone} stroke={INK} strokeWidth={5} />
          {new Array(26).fill(0).map((_, i) => (
            <rect key={i} x={-90 + i * 50} y={954} width={18} height={46} fill={TS.stone} stroke={INK} strokeWidth={3} />
          ))}
          {people.map((o, i) => {
            const x = 60 + i * 160 + ((f * (i % 2 ? 1.2 : -0.8)) % 40);
            const sc = 0.95;
            return (
              <g key={i}>
                <Character x={x} y={1000} scale={sc} facing={i % 2 ? -1 : 1} outfit={o} expression={i % 3 === 0 ? "shocked" : "sad"} blink={blinkAt(f, i * 11)} pose={{...walkPose(f, 0.5, i * 9), armFrontUpper: 150, armFrontLower: 40}} />
                <Hanky x={x + (i % 2 ? -8 : 8)} y={1000 - sc * 332} s={0.95} frame={f + i * 5} />
              </g>
            );
          })}
          {new Array(8).fill(0).map((_, i) => (
            <StinkWisp key={i} x={60 + i * 140} y={1300} frame={f + i * 17} seed={`bc${i}`} s={1.1} rise={1.4} />
          ))}
          </g>
        </Svg>
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 6. The Palace of Westminster on the river; a green cloud rolls toward it ----------
export const ParliamentRiver: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const cx = lerp(f, 0, dur, 1300, 760);
  return (
    <AbsoluteFill style={{background: TS.skyTop}}>
      <Cam dur={dur} from={1.0} to={1.1} dy={-30} origin="50% 45%">
        <Svg>
          <HotSky w={W} h={H} id="pr" />
          <Sun x={170} y={240} r={70} frame={f} />
          <Westminster x={560} y={1040} s={1.0} frame={f} />
          <River y={1040} w={W} h={H} frame={f} />
          <StinkCloud x={cx} y={760} frame={f} s={1.6} opacity={0.75} />
          <StinkCloud x={cx + 260} y={980} frame={f + 40} s={1.2} opacity={0.6} />
          {new Array(7).fill(0).map((_, i) => (
            <StinkWisp key={i} x={120 + i * 150} y={1220} frame={f + i * 11} seed={`pr${i}`} s={1.0} />
          ))}
        </Svg>
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 7. Committee room: clerks dunk curtains in chloride of lime and hang them ----------
export const CurtainSoak: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const dunk = beats.dunk ?? 10;
  const hang = beats.hang ?? Math.round(dur * 0.6);
  const lift = interpolate(f, [dunk, dunk + 12, hang - 6, hang + 10], [0, 1, 1, 0], clamp); // curtain dipped (1) then lifted
  const hung = interpolate(f, [hang - 4, hang + 12], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#4A3A44"}}>
      <Cam dur={dur} from={1.08} to={1.16} dx={20}>
        <Svg>
          <Room w={W} h={H} floorY={1300} wall="#5A4654" stripe="#4E3C4A" />
          {/* tall gothic windows with the green haze outside */}
          {[150, 640].map((wx, i) => (
            <g key={i}>
              <path d={`M ${wx} 980 L ${wx} 420 Q ${wx + 145} 260 ${wx + 290} 420 L ${wx + 290} 980 Z`} fill="#C8D68A" stroke={INK} strokeWidth={8} />
              <path d={`M ${wx + 145} 330 L ${wx + 145} 980 M ${wx} 660 L ${wx + 290} 660`} stroke={INK} strokeWidth={8} />
              <StinkWisp x={wx + 145} y={900} frame={f + i * 20} seed={`cw${i}`} s={1.1} opacity={0.6} />
            </g>
          ))}
          {/* hanging curtain on the left window: drips after it is hung */}
          <g opacity={hung}>
            <path d={`M 130 380 L 130 1000 Q 170 ${1010 + Math.sin(f / 6) * 6} 210 1000 Q 250 990 290 1000 L 290 380 Z`} fill={TS.curtainDark} stroke={INK} strokeWidth={5} />
            {[0, 1, 2].map((i) => {
              const t = ((f + i * 12) % 36) / 36;
              return <circle key={i} cx={150 + i * 60} cy={1006 + t * 260} r={8} fill="#E8F0D8" opacity={1 - t} />;
            })}
          </g>
          <path d="M 100 370 L 460 370" stroke={palette.gold} strokeWidth={12} />
          {/* bucket and the curtain being dunked */}
          <Bucket x={720} y={1360} s={1.3} label="CHLORIDE|OF LIME" />
          <g transform={`translate(0 ${lift * 180})`} opacity={1 - hung}>
            <path d={`M 640 760 Q 720 ${740 + Math.sin(f / 5) * 10} 820 760 L 840 1040 Q 730 1060 620 1040 Z`} fill={TS.curtain} stroke={INK} strokeWidth={5} />
          </g>
          <Character x={560} y={1380} scale={1.0} outfit={CLERK_S} expression="determined" blink={blinkAt(f, 3)} pose={{armFrontUpper: 120 - lift * 40, armFrontLower: 20, armBackUpper: 100 - lift * 30, bob: breathe(f), bodyLean: 8 + lift * 6}} />
          <Character x={880} y={1380} scale={1.0} facing={-1} outfit={{...CLERK_S, coat: "#5A4A3A"}} expression="scared" blink={blinkAt(f, 31)} pose={{armFrontUpper: 120 - lift * 40, armFrontLower: 20, bob: breathe(f, 9)}} />
          <Character x={320} y={1420} scale={1.08} outfit={MP} expression="sad" blink={blinkAt(f, 17)} pose={{armFrontUpper: 150, armFrontLower: 40, bob: breathe(f, 4)}} />
          <Hanky x={330} y={1420 - 1.08 * 332} s={1.05} frame={f} />
        </Svg>
        <Glow x={300} y={600} r={420} color="#D8F08A" intensity={0.25} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 8. Miasma: experts point at a green cloud drawn like a diagram ----------
export const MiasmaBelief: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const arrow = lerp(f, 6, dur * 0.6, 0, 1);
  return (
    <AbsoluteFill style={{background: palette.parchment}}>
      <Cam dur={dur} from={1.0} to={1.08}>
        <Svg>
          <rect x={0} y={0} width={W} height={H} fill="#5A4A3E" />
          {/* a lecture board */}
          <rect x={90} y={330} width={900} height={760} fill={palette.parchment} stroke={INK} strokeWidth={10} />
          <rect x={70} y={310} width={940} height={800} fill="none" stroke={palette.woodDark} strokeWidth={24} />
          <StinkCloud x={330} y={640} frame={f} s={0.95} opacity={0.9} />
          {/* a profile head breathing it in */}
          <circle cx={780} cy={720} r={120} fill={palette.skin} stroke={INK} strokeWidth={6} />
          <path d="M 662 720 L 630 750 L 668 760" fill={palette.skin} stroke={INK} strokeWidth={6} />
          <circle cx={720} cy={690} r={10} fill={INK} />
          <path
            d="M 470 640 Q 560 600 640 740"
            stroke={palette.crimson}
            strokeWidth={10}
            fill="none"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1 - arrow}
          />
          {arrow > 0.95 && <path d="M 620 718 L 642 748 L 650 712" fill="none" stroke={palette.crimson} strokeWidth={10} strokeLinejoin="round" />}
          <text x={780} y={950} textAnchor="middle" fontFamily={fonts.label} fontSize={44} fill={palette.inkBrown}>
            = CHOLERA?
          </text>
          {/* the experts */}
          {[0, 1, 2].map((i) => (
            <Character
              key={i}
              x={230 + i * 300}
              y={1500}
              scale={1.05}
              facing={i === 2 ? -1 : 1}
              outfit={i === 1 ? {...EXPERT, coat: "#2E3A4A"} : EXPERT}
              expression={i === 1 ? "determined" : "thinking"}
              blink={blinkAt(f, i * 19)}
              pose={{armFrontUpper: i === 1 ? 150 : 40, armFrontLower: i === 1 ? -10 : 70, bob: breathe(f, i * 7)}}
            />
          ))}
        </Svg>
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 9. Night: a stink wisp snakes down the street and curls round a shuttered house ----------
export const StinkKill: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const curl = beats.curl ?? Math.round(dur * 0.6);
  const t = interpolate(f, [0, curl], [0, 1], {...clamp, easing: easeOut});
  const flick = 0.75 + Math.sin(f / 2) * 0.1 + (f > curl ? Math.sin(f * 1.7) * 0.2 : 0);
  const path = `M -60 1420 C 200 1380 260 1300 420 1320 C 600 1340 640 1200 760 1160 C 880 1120 900 980 820 900 C 740 820 640 900 700 980`;
  return (
    <AbsoluteFill style={{background: "#141A2A"}}>
      <Cam dur={dur} from={1.1} to={1.2} dx={-40} dy={-20}>
        <Svg>
          <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#1A2238" />
          {new Array(30).fill(0).map((_, i) => (
            <circle key={i} cx={random(`sk${i}`) * W} cy={random(`sky${i}`) * 500} r={2 + (i % 3)} fill="#E8ECFF" opacity={0.6} />
          ))}
          <RowHouse x={-80} y={1380} w={300} h={760} color="#4A2E2A" seed="k1" shutters />
          <RowHouse x={220} y={1380} w={280} h={680} color="#3E2A28" seed="k2" shutters />
          <RowHouse x={600} y={1380} w={320} h={820} color="#4A3230" seed="k3" shutters />
          <rect x={-100} y={1380} width={W + 200} height={700} fill="#2A2A30" stroke={INK} strokeWidth={5} />
          {new Array(14).fill(0).map((_, i) => (
            <ellipse key={i} cx={(i * 97) % 1100} cy={1440 + (i % 4) * 50} rx={38} ry={12} fill="#3A3A42" stroke={INK} strokeWidth={2} />
          ))}
          {/* gas lamp */}
          <rect x={520} y={860} width={18} height={520} fill="#1E2420" stroke={INK} strokeWidth={4} />
          <path d="M 495 866 L 489 796 L 569 796 L 563 866 Z" fill="#FFE29A" opacity={flick} stroke={INK} strokeWidth={5} />
          <path
            d={path}
            stroke={TS.stinkDark}
            strokeWidth={60}
            fill="none"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1 - t}
            opacity={0.75}
          />
          <path d={path} stroke={TS.stink} strokeWidth={30} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - t} opacity={0.85} />
        </Svg>
        <Glow x={529} y={830} r={360} color="#FFD27A" intensity={0.5 * flick} />
        <Glow x={760} y={1000} r={300} color="#A8E05A" intensity={0.3 * t} />
      </Cam>
      <Vignette strength={0.65} />
    </AbsoluteFill>
  );
};

// ---------- 10. Snow's study: a clean-shaven doctor and a map of stacked black bars ----------
export const SnowStudy: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const bars = lerp(f, 0, dur * 0.8, 0, 1);
  const streets = ["M 120 520 L 960 560", "M 140 760 L 940 720", "M 330 360 L 360 940", "M 700 340 L 650 960"];
  return (
    <AbsoluteFill style={{background: "#2A1E1A"}}>
      <Cam dur={dur} from={1.08} to={1.18} dy={-40} origin="50% 40%">
        <Svg>
          <Room w={W} h={H} floorY={1500} wall="#3E2A26" stripe="#34231F" />
          {/* the map on the desk, tilted up toward us */}
          <g transform="translate(70 260)">
            <rect x={0} y={0} width={940} height={760} fill={palette.parchment} stroke={INK} strokeWidth={8} />
            {streets.map((d, i) => (
              <path key={i} d={d} stroke="#B8A27A" strokeWidth={34} fill="none" />
            ))}
            {/* the pump */}
            <circle cx={520} cy={540} r={20} fill={palette.crimson} stroke={INK} strokeWidth={4} />
            {new Array(46).fill(0).map((_, i) => {
              const a = random(`ba${i}`) * Math.PI * 2;
              const r = 40 + random(`br${i}`) * 300 * random(`bq${i}`);
              const x = 520 + Math.cos(a) * r;
              const y = 540 + Math.sin(a) * r * 0.8;
              const n = 1 + Math.floor(random(`bn${i}`) * (r < 120 ? 6 : 3));
              const show = bars * 46 > i;
              return show ? (
                <g key={i}>
                  {new Array(n).fill(0).map((_, k) => (
                    <rect key={k} x={x - 12} y={y - k * 9} width={24} height={6} fill={INK} />
                  ))}
                </g>
              ) : null;
            })}
            <text x={470} y={720} textAnchor="middle" fontFamily={fonts.label} fontSize={34} fill={palette.inkBrown}>
              BROAD STREET, 1854
            </text>
          </g>
          <Desk x={540} y={1240} w={900} />
          <Candle x={180} y={1240} frame={f} s={1.2} />
          <Character x={760} y={1500} scale={1.2} facing={-1} outfit={DOCTOR} expression="thinking" blink={blinkAt(f, 8)} pose={{armFrontUpper: 70, armFrontLower: 60, bob: breathe(f), headTilt: -6}} holding="quill" />
        </Svg>
        <Glow x={180} y={1080} r={520} color="#FFC46A" intensity={0.55} />
      </Cam>
      <Vignette strength={0.6} />
    </AbsoluteFill>
  );
};

// ---------- 11. The Soho street pump: a cup fills; a magnified inset shows germs in the water ----------
export const WaterPump: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const lens = beats.lens ?? Math.round(dur * 0.55);
  const pumpH = (Math.sin(f / 5) + 1) / 2;
  const inset = interpolate(f, [lens - 8, lens + 6], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: TS.skyTop}}>
      <Cam dur={dur} from={1.06} to={1.12} dx={20}>
        <Svg>
          <HotSky w={W} h={H} id="wp" />
          <RowHouse x={-60} y={1420} w={320} h={900} seed="wp1" />
          <RowHouse x={260} y={1420} w={300} h={820} seed="wp2" color={TS.brickLight} />
          <RowHouse x={560} y={1420} w={340} h={940} seed="wp3" />
          <rect x={-100} y={1420} width={W + 200} height={600} fill="#8C8270" stroke={INK} strokeWidth={5} />
          <StreetPump x={380} y={1480} s={1.25} handle={pumpH} />
          <Character x={700} y={1520} scale={1.05} facing={-1} outfit={LADY_S2} expression="neutral" blink={blinkAt(f, 12)} pose={{armFrontUpper: 70, armFrontLower: 30, bob: breathe(f)}} />
          {/* bucket under the spout */}
          <Bucket x={530} y={1480} s={0.55} liquid="#A8B890" />
          {inset > 0 && (
            <g opacity={inset} transform={`translate(760 640) scale(${0.6 + inset * 0.4})`}>
              <Lens cx={0} cy={0} r={250} id="wp-l" handle={false} bg="#B8C890">
                {new Array(7).fill(0).map((_, i) => (
                  <Germ key={i} x={Math.cos(i * 0.9 + f / 30) * 130} y={Math.sin(i * 1.3 + f / 40) * 120} rot={i * 50 + f * 2} s={1.1} frame={f} seed={i} />
                ))}
              </Lens>
              <path d="M -120 330 L -180 480" stroke="#FFFDF7" strokeWidth={6} strokeDasharray="14 10" />
            </g>
          )}
        </Svg>
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 12. Officials turn away; the doctor's empty chair, his candle goes out ----------
export const EmptyChair: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const out = beats.out ?? Math.round(dur * 0.75);
  const cut = Math.round(out - 22);
  const candle = interpolate(f, [out - 2, out + 8], [1, 0], clamp);
  if (f < cut) {
    return (
      <AbsoluteFill style={{background: TS.skyTop}}>
        <Cam dur={cut} from={1.0} to={1.06}>
          <Svg>
            <HotSky w={W} h={H} id="ec" />
            <RowHouse x={-40} y={1400} w={360} h={820} seed="ec1" color={TS.stoneDark} />
            <RowHouse x={720} y={1400} w={400} h={900} seed="ec2" color={TS.stoneDark} />
            <rect x={-100} y={1400} width={W + 200} height={600} fill="#8C8270" stroke={INK} strokeWidth={5} />
            {[MP, MP2, MP3].map((o, i) => (
              <Character key={i} x={lerp(f, 0, cut, 300 + i * 200, 420 + i * 260)} y={1420} scale={1.05} outfit={o} expression="smug" blink={blinkAt(f, i * 9)} pose={walkPose(f, 0.8, i * 7)} />
            ))}
            <Character x={180} y={1440} scale={1.1} outfit={DOCTOR} expression="sad" blink={blinkAt(f, 2)} pose={{armFrontUpper: 60, armFrontLower: 50, bob: breathe(f)}} holding="scroll" />
          </Svg>
        </Cam>
        <Vignette strength={0.45} />
      </AbsoluteFill>
    );
  }
  const g = f - cut;
  return (
    <AbsoluteFill style={{background: "#1E1614"}}>
      <Cam dur={dur - cut} from={1.1} to={1.18}>
        <Svg>
          <Room w={W} h={H} floorY={1420} wall="#2E2220" stripe="#281D1B" />
          <Desk x={420} y={1160} w={640} />
          <Candle x={300} y={1160} frame={g} s={1.3 * (0.2 + candle * 0.8)} />
          {candle < 0.5 &&
            [0, 1, 2].map((i) => {
              const t = ((g + i * 8) % 40) / 40;
              return <circle key={i} cx={300 + Math.sin(g / 6 + i) * 20} cy={1000 - t * 260} r={12 + t * 20} fill="#9A9AA8" opacity={0.4 * (1 - t)} />;
            })}
          {/* empty chair */}
          <rect x={700} y={980} width={180} height={30} fill={palette.wood} stroke={INK} strokeWidth={5} />
          <rect x={860} y={700} width={26} height={540} fill={palette.woodDark} stroke={INK} strokeWidth={5} />
          <rect x={704} y={1010} width={22} height={230} fill={palette.woodDark} stroke={INK} strokeWidth={4} />
          <rect x={700} y={700} width={186} height={180} rx={20} fill="#5A2A24" stroke={INK} strokeWidth={5} />
        </Svg>
        <Glow x={300} y={1000} r={460} color="#FFC46A" intensity={0.55 * candle + 0.05} />
      </Cam>
      <Vignette strength={0.7} />
    </AbsoluteFill>
  );
};
