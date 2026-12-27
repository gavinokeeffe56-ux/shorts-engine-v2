import React from "react";
import {AbsoluteFill, interpolate, random, useCurrentFrame} from "remotion";
import {Character, blinkAt, breathe, panicPose, walkPose} from "../../components/Character";
import {Glow, Vignette} from "../../components/Finish";
import {Room} from "../../components/Victorian";
import {
  BrickWall,
  Hanky,
  DOCTOR,
  ENGINEER,
  EggTunnel,
  Glass,
  HotSky,
  Lens,
  MP,
  MP2,
  MP3,
  NAVVY,
  NAVVY2,
  River,
  RiverStairs,
  RowHouse,
  SewerMap,
  Standpipe,
  StinkWisp,
  Sun,
  TS,
  WORKER,
  Warehouse,
  Westminster,
} from "../../components/Thames";
import {INK, fonts, palette} from "../../style/theme";
import {Cam, H, Svg, W, clamp, easeOut, lerp, type SceneProps} from "../armada/kit";

// ---------- 13. Panic in a Parliament corridor: MPs rush past, papers flying ----------
export const PanicHall: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const cast = [MP, MP2, MP3, MP, MP2];
  return (
    <AbsoluteFill style={{background: "#3A2A2E"}}>
      <Cam dur={dur} from={1.12} to={1.04} shake={4}>
        <Svg>
          <Room w={W} h={H} floorY={1380} wall="#5A3A3A" stripe="#4E3232" />
          {/* gothic arches receding */}
          {[0, 1, 2].map((i) => {
            const s = 1 - i * 0.25;
            const cx = 540;
            const top = 380 + i * 150;
            const half = 420 * s;
            return <path key={i} d={`M ${cx - half} 1380 L ${cx - half} ${top + 200 * s} Q ${cx} ${top - 80 * s} ${cx + half} ${top + 200 * s} L ${cx + half} 1380`} fill="none" stroke="#2A1A1E" strokeWidth={30 * s} />;
          })}
          <rect x={300} y={1380} width={480} height={600} fill={palette.crimson} opacity={0.7} />
          <StinkWisp x={540} y={900} frame={f} seed="ph1" s={1.6} opacity={0.5} />
          {cast.map((o, i) => {
            const x = ((f * (9 + i * 2) + i * 260) % 1500) - 200;
            return (
              <g key={i}>
                <Character x={x} y={1420 + (i % 2) * 60} scale={1.0 + (i % 2) * 0.1} outfit={o} expression={i % 2 ? "scared" : "shocked"} blink={blinkAt(f, i * 7)} pose={{...panicPose(f, i * 5), armFrontUpper: 150, armFrontLower: 40}} />
                <Hanky x={x + 8} y={1420 + (i % 2) * 60 - (1.0 + (i % 2) * 0.1) * 332} s={1.0} frame={f + i} />
              </g>
            );
          })}
          {new Array(10).fill(0).map((_, i) => {
            const t = ((f * 1.5 + i * 13) % 50) / 50;
            return (
              <rect
                key={i}
                x={((i * 137 + f * 6) % 1200) - 60}
                y={300 + i * 70 + t * 500}
                width={70}
                height={90}
                fill="#F4EAD2"
                stroke={INK}
                strokeWidth={3}
                transform={`rotate(${f * 5 + i * 40} ${((i * 137 + f * 6) % 1200) - 25} ${345 + i * 70 + t * 500})`}
              />
            );
          })}
        </Svg>
      </Cam>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};

// ---------- 14. The bill: calendar pages flip 1 to 18, a red LAW stamp slams down ----------
export const BillStamp: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const st = beats.stamp ?? Math.round(dur * 0.7);
  const day = Math.max(1, Math.min(18, Math.round(interpolate(f, [4, st - 4], [1, 18], clamp))));
  const hit = interpolate(f, [st - 3, st + 3], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#3E2A1E"}}>
      <Cam dur={dur} from={1.0} to={1.07} shake={hit > 0 && hit < 1 ? 8 : 0}>
        <Svg>
          <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#4E3422" />
          {new Array(12).fill(0).map((_, i) => (
            <path key={i} d={`M -100 ${i * 170} L 1200 ${i * 170 + 40}`} stroke="#3E2818" strokeWidth={6} />
          ))}
          {/* the bill */}
          <g transform="translate(540 980) rotate(-3)">
            <rect x={-340} y={-460} width={680} height={900} fill="#F4EAD2" stroke={INK} strokeWidth={6} />
            <text x={0} y={-370} textAnchor="middle" fontFamily={fonts.label} fontSize={46} fontWeight={700} fill={palette.inkBrown}>
              A BILL
            </text>
            <text x={0} y={-310} textAnchor="middle" fontFamily={fonts.label} fontSize={30} fill={palette.inkBrown}>
              for the Main Drainage
            </text>
            <text x={0} y={-270} textAnchor="middle" fontFamily={fonts.label} fontSize={30} fill={palette.inkBrown}>
              of the Metropolis, 1858
            </text>
            {new Array(14).fill(0).map((_, i) => (
              <path key={i} d={`M -280 ${-200 + i * 40} L ${200 + ((i * 37) % 80)} ${-200 + i * 40}`} stroke="#B8A27A" strokeWidth={8} strokeLinecap="round" />
            ))}
            {hit > 0 && (
              <g transform={`translate(40 -20) rotate(-14) scale(${2 - hit})`} opacity={hit}>
                <rect x={-200} y={-80} width={400} height={160} rx={16} fill="none" stroke={palette.crimson} strokeWidth={14} />
                <text x={0} y={42} textAnchor="middle" fontFamily={fonts.label} fontSize={120} fontWeight={900} fill={palette.crimson}>
                  LAW
                </text>
              </g>
            )}
          </g>
          {/* desk calendar */}
          <g transform="translate(830 470) rotate(6)">
            <rect x={-130} y={-150} width={260} height={300} rx={14} fill="#F8F4EA" stroke={INK} strokeWidth={6} />
            <rect x={-130} y={-150} width={260} height={70} rx={14} fill={palette.crimson} stroke={INK} strokeWidth={6} />
            <text x={0} y={-100} textAnchor="middle" fontFamily={fonts.label} fontSize={34} fontWeight={700} fill="#FFFDF7">
              DAY
            </text>
            <text x={0} y={90} textAnchor="middle" fontFamily={fonts.label} fontSize={150} fontWeight={900} fill={INK}>
              {day}
            </text>
          </g>
        </Svg>
        <Glow x={540} y={900} r={600} color="#FFD58A" intensity={0.3 + hit * 0.2} />
      </Cam>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};

// ---------- 15. Bazalgette (slight, big moustache) over a huge egg-shaped sewer being built ----------
export const Bazalgette: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const swing = Math.sin(f / 30) * 8;
  return (
    <AbsoluteFill style={{background: TS.skyTop}}>
      <Cam dur={dur} from={1.02} to={1.12} dy={-30}>
        <Svg>
          <HotSky w={W} h={H} id="bz" />
          <Sun x={900} y={240} r={60} frame={f} />
          {/* crane */}
          <path d="M 860 1000 L 860 360 L 520 360" stroke={palette.woodDark} strokeWidth={26} fill="none" />
          <path d="M 860 360 L 760 460" stroke={palette.woodDark} strokeWidth={14} />
          <g transform={`rotate(${swing} 600 360)`}>
            <path d="M 600 360 L 600 600" stroke={INK} strokeWidth={5} />
            <rect x={540} y={600} width={120} height={70} fill={TS.brick} stroke={INK} strokeWidth={5} />
          </g>
          {/* trench walls */}
          <rect x={-100} y={760} width={W + 200} height={1300} fill="#6A5038" stroke={INK} strokeWidth={5} />
          <path d={`M -100 760 L ${W + 100} 760`} stroke="#4A3828" strokeWidth={10} />
          {new Array(8).fill(0).map((_, i) => (
            <rect key={i} x={-40 + i * 160} y={740} width={20} height={340} fill={palette.woodDark} stroke={INK} strokeWidth={3} />
          ))}
          {/* the egg-shaped sewer, half built */}
          <EggTunnel cx={540} cy={1260} s={0.62} frame={f} flow="#3A2E20" />
          <path d="M 220 1260 L 860 1260" stroke={INK} strokeWidth={6} strokeDasharray="20 14" opacity={0.4} />
          {/* navvies laying bricks */}
          <Character x={210} y={1560} scale={0.9} outfit={NAVVY} expression="determined" blink={blinkAt(f, 5)} pose={{armFrontUpper: 80 + Math.sin(f / 4) * 30, armFrontLower: 40, bodyLean: 14, bob: breathe(f)}} />
          <Character x={880} y={1560} scale={0.9} facing={-1} outfit={NAVVY2} expression="neutral" blink={blinkAt(f, 22)} pose={{armFrontUpper: 70 + Math.sin(f / 5 + 1) * 30, armFrontLower: 40, bodyLean: 12, bob: breathe(f, 6)}} />
          {/* the engineer on the trench edge with a plan (slight and slim) */}
          <Character x={300} y={760} scale={0.82} outfit={ENGINEER} expression="determined" blink={blinkAt(f, 14)} pose={{armFrontUpper: 100, armFrontLower: 10, bob: breathe(f, 3)}} holding="scroll" />
        </Svg>
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 16. Parchment map: intercepting sewers draw along both banks, street sewers branch in ----------
export const SewerLines: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const br = beats.branches ?? Math.round(dur * 0.4);
  const mains = lerp(f, 0, Math.max(10, br - 4), 0.15, 1);
  const branches = lerp(f, br - 6, dur - 4, 0, 1);
  return (
    <AbsoluteFill style={{background: palette.parchment}}>
      <Cam dur={dur} from={1.0} to={1.08} origin="50% 55%">
        <Svg>
          <SewerMap frame={f} mains={mains} branches={branches} />
        </Svg>
      </Cam>
      <Vignette strength={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 17. A mountain of bricks stacking up, a counter ticking, a cart rolling in ----------
export const BrickPile: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const grow = lerp(f, 0, dur * 0.85, 0.15, 1, easeOut);
  const cartX = lerp(f, 0, dur, -300, 160);
  const rows = Math.round(grow * 22);
  return (
    <AbsoluteFill style={{background: TS.skyTop}}>
      <Cam dur={dur} from={1.04} to={1.0} dy={20}>
        <Svg>
          <HotSky w={W} h={H} id="bp" />
          <rect x={-100} y={1380} width={W + 200} height={700} fill="#8C7458" stroke={INK} strokeWidth={5} />
          {/* stepped pyramid of bricks */}
          {new Array(rows).fill(0).map((_, r) => {
            const n = 22 - r;
            const y = 1380 - (r + 1) * 40;
            return new Array(n).fill(0).map((_, c) => (
              <rect key={`${r}-${c}`} x={540 - (n * 46) / 2 + c * 46 + (r % 2) * 10} y={y} width={44} height={38} fill={random(`b${r}${c}`) < 0.3 ? TS.brickLight : TS.brick} stroke={INK} strokeWidth={3} />
            ));
          })}
          {/* cart */}
          <g transform={`translate(${cartX} 1460)`}>
            <rect x={-130} y={-120} width={260} height={90} fill={palette.wood} stroke={INK} strokeWidth={5} />
            {new Array(5).fill(0).map((_, i) => (
              <rect key={i} x={-120 + i * 50} y={-160} width={44} height={38} fill={TS.brick} stroke={INK} strokeWidth={3} />
            ))}
            {[-80, 80].map((wx) => (
              <g key={wx} transform={`translate(${wx} -20) rotate(${f * 8})`}>
                <circle r={44} fill="#5A3A22" stroke={INK} strokeWidth={5} />
                <path d="M -44 0 L 44 0 M 0 -44 L 0 44" stroke={INK} strokeWidth={5} />
              </g>
            ))}
          </g>
          <Character x={cartX - 200} y={1480} scale={0.9} outfit={NAVVY2} expression="determined" blink={blinkAt(f, 4)} pose={walkPose(f, 1)} />
          <Character x={900} y={1500} scale={0.9} facing={-1} outfit={NAVVY} expression="shocked" blink={blinkAt(f, 30)} pose={{armFrontUpper: 140, armFrontLower: 10, bob: breathe(f)}} />
        </Svg>
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 18. Inside a finished tunnel: dirty water and the stink pulled away into the dark ----------
export const TunnelFlow: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: "#120C08"}}>
      <Cam dur={dur} from={1.0} to={1.25} origin="50% 52%">
        <Svg>
          <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#1E140C" />
          <EggTunnel cx={540} cy={980} s={1.25} frame={f} />
          {new Array(6).fill(0).map((_, i) => {
            const t = ((f * 0.012 + i / 6) % 1);
            const k = 1 - t;
            return (
              <g key={i} opacity={k}>
                <StinkWisp x={540 + (i % 2 ? 1 : -1) * 260 * k} y={900 + 200 * k} frame={f + i * 9} seed={`tf${i}`} s={k * 1.4 + 0.1} opacity={0.8} rise={0.2} />
              </g>
            );
          })}
        </Svg>
        {[260, 820].map((x, i) => (
          <Glow key={i} x={x} y={700} r={300} color="#FFB86A" intensity={0.45 + Math.sin(f / 4 + i) * 0.05} />
        ))}
      </Cam>
      <Vignette strength={0.7} />
    </AbsoluteFill>
  );
};

// ---------- 19. Clear water from a standpipe into a glass; the lens finds no germs ----------
export const CleanWater: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const clr = beats.clear ?? Math.round(dur * 0.55);
  const fill = lerp(f, 0, clr, 0.1, 0.85);
  const lens = interpolate(f, [clr - 6, clr + 8], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#6E8EA0"}}>
      <Cam dur={dur} from={1.06} to={1.12} dy={-20}>
        <Svg>
          <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#9AB8C8" />
          <BrickWall x={-100} y={-100} w={W + 200} h={1500} color="#B0705A" mortar="#8A5440" />
          <rect x={-100} y={1240} width={W + 200} height={900} fill="#7A7468" stroke={INK} strokeWidth={5} />
          <Standpipe x={300} y={1260} s={2.2} flow={1} frame={f} />
          <Glass x={500} y={1262} s={1.7} water={TS.water} level={fill} />
          <Character x={820} y={1320} scale={1.05} facing={-1} outfit={{coat: "#2E6A8A", coatTrim: "#F2E6C8", hair: "#6A4428", skin: "#F8DEC6"}} expression="happy" blink={blinkAt(f, 10)} pose={{armFrontUpper: 60, armFrontLower: 40, bob: breathe(f)}} />
          {lens > 0 && (
            <g opacity={lens} transform={`translate(640 560) scale(${0.6 + lens * 0.4})`}>
              <Lens cx={0} cy={0} r={240} id="cw-l" handle={false} bg="#DFF2FA">
                {new Array(8).fill(0).map((_, i) => (
                  <circle key={i} cx={Math.cos(i + f / 30) * 120} cy={Math.sin(i * 1.7 + f / 40) * 110} r={10} fill="#FFFFFF" opacity={0.7} />
                ))}
              </Lens>
              <path d="M -60 120 L -10 170 L 90 50" stroke="#2F8A4A" strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          )}
        </Svg>
        <Glow x={540} y={900} r={600} color="#E8F8FF" intensity={0.3} />
      </Cam>
      <Vignette strength={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 20. 1866: an East London street in grey light, standpipe, shutters closed ----------
export const EastEnd1866: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: "#6A6A74"}}>
      <Cam dur={dur} from={1.1} to={1.18} dx={-30}>
        <Svg>
          <HotSky w={W} h={H} id="ee" low="#B8B4A8" />
          <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#5A5A66" opacity={0.45} />
          {[0, 1, 2, 3].map((i) => (
            <RowHouse key={i} x={-80 + i * 300} y={1380} w={290} h={760 + (i % 2) * 60} seed={`ee${i}`} color={i % 2 ? "#6A3A2E" : "#5A3228"} shutters={i !== 2} shade={0.25} />
          ))}
          <rect x={-100} y={1380} width={W + 200} height={700} fill="#6E6A60" stroke={INK} strokeWidth={5} />
          <path d="M -100 1500 Q 540 1520 1200 1490" stroke="#4A4636" strokeWidth={34} fill="none" />
          <path d="M -100 1500 Q 540 1520 1200 1490" stroke="#6A6040" strokeWidth={16} fill="none" />
          <Standpipe x={640} y={1440} s={1.2} flow={0} frame={f} />
          {/* doctor's bag on a step */}
          <g transform="translate(300 1380)">
            <path d="M -70 0 L -60 -90 L 60 -90 L 70 0 Z" fill="#2A1A14" stroke={INK} strokeWidth={5} />
            <path d="M -30 -90 Q 0 -130 30 -90" stroke={INK} strokeWidth={8} fill="none" />
            <rect x={-8} y={-80} width={16} height={18} fill={palette.gold} stroke={INK} strokeWidth={2} />
          </g>
          <Character x={860} y={1460} scale={0.95} facing={-1} outfit={{...DOCTOR, hat: "topHat", hatColor: "#141414"}} expression="sad" blink={blinkAt(f, 6)} pose={walkPose(f, 0.4)} />
          {new Array(20).fill(0).map((_, i) => {
            const t = ((f * 0.6 + i * 23) % 120) / 120;
            return <circle key={i} cx={(i * 71) % 1080} cy={300 + t * 1200} r={3} fill="#DADAE4" opacity={0.35} />;
          })}
        </Svg>
      </Cam>
      <Vignette strength={0.65} />
    </AbsoluteFill>
  );
};

// ---------- 21. The map glows gold except a broad, unlit East End, circled red ----------
export const ConnectMap: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const c = beats.circle ?? Math.round(dur * 0.6);
  const glow = lerp(f, 0, c * 0.6, 0, 1);
  const circle = interpolate(f, [c - 8, c + 10], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: palette.parchment}}>
      <Cam dur={dur} from={1.06} to={1.24} dx={-120} dy={140} origin="75% 35%">
        <Svg>
          <SewerMap frame={f} mains={1} branches={1} glow={glow} eastDark={glow} circle={circle} />
        </Svg>
      </Cam>
      <Vignette strength={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 22. Today: a sewer worker with a headlamp walks the old brick tunnel ----------
export const TunnelToday: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const x = lerp(f, 0, dur, 300, 560);
  const beam = 0.8 + Math.sin(f / 6) * 0.05;
  return (
    <AbsoluteFill style={{background: "#120C08"}}>
      <Cam dur={dur} from={1.06} to={1.14}>
        <Svg>
          <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#1E140C" />
          <EggTunnel cx={540} cy={960} s={1.2} frame={f} flow="#4A4A3A" />
          {/* ledge walkway */}
          <rect x={-100} y={1300} width={W + 200} height={40} fill="#5A4A3A" stroke={INK} strokeWidth={5} />
          <path d={`M ${x + 30} ${1300 - 0.95 * 340} L ${x + 520} ${1080} L ${x + 520} ${1300}`} fill="#FFF6C8" opacity={0.18 * beam} />
          <Character x={x} y={1300} scale={0.95} outfit={WORKER} expression="neutral" blink={blinkAt(f, 9)} pose={walkPose(f, 0.6)} />
          {/* hi-vis stripes and a headlamp */}
          <rect x={x - 50} y={1300 - 0.95 * 180} width={100} height={14} fill="#E8E8E8" />
          <circle cx={x + 34} cy={1300 - 0.95 * 410} r={14} fill="#FFF6C8" stroke={INK} strokeWidth={4} />
        </Svg>
        <Glow x={x + 300} y={1150} r={360} color="#FFF6C8" intensity={0.35 * beam} />
      </Cam>
      <Vignette strength={0.7} />
    </AbsoluteFill>
  );
};

// ---------- 23. Dusk, clean river; the gent lowers his handkerchief; one last tiny wisp ----------
export const RightCure: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const wisp = beats.wisp ?? Math.round(dur * 0.6);
  const lower = lerp(f, 0, wisp - 10, 0, 1);
  const puff = interpolate(f, [wisp, wisp + 14, wisp + 40], [0, 1, 0], clamp);
  return (
    <AbsoluteFill style={{background: "#F29A6A"}}>
      <Cam dur={dur} from={1.2} to={1.1} dy={10} origin="40% 55%">
        <Svg>
          <HotSky w={W} h={H} id="rc" low="#F29A6A" />
          <circle cx={820} cy={600} r={120} fill="#FFD9A0" />
          <Westminster x={560} y={900} s={0.82} frame={f} dark lit={1} />
          <River y={880} w={W} h={H} frame={f} clean={1} />
          <Warehouse x={-140} y={1320} w={360} h={520} seed="rcw" color="#6A3A2E" />
          <RiverStairs x={120} y={1320} w={700} />
          <Character x={380} y={1330} scale={1.15} outfit={MP2} expression={lower > 0.6 ? "happy" : "neutral"} blink={blinkAt(f, 4)} pose={{armFrontUpper: 150 - lower * 120, armFrontLower: 40 - lower * 20, bob: breathe(f)}} />
          <Hanky x={390 + lower * 40} y={1330 - 1.15 * 332 + lower * 220} s={1.1} frame={f} />
          {puff > 0 && <StinkWisp x={560} y={1150} frame={f} seed="rc-p" s={0.6 + puff * 0.3} opacity={puff} rise={0.4} />}
        </Svg>
        <Glow x={820} y={600} r={520} color="#FFC48A" intensity={0.5} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

