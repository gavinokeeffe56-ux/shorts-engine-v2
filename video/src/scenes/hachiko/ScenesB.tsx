import React from "react";
import {AbsoluteFill, interpolate, random, useCurrentFrame} from "remotion";
import {Character, blinkAt, breathe, walkPose, type Outfit} from "../../components/Character";
import {Dog, Pedestal} from "../../components/Dog";
import {CrowdBand, DuskSky, Fall, Ginkgo, Lantern, NewsPage, Station, TK} from "../../components/Tokyo";
import {Embers, Flame} from "../../components/Sea";
import {Glow, Vignette} from "../../components/Finish";
import {INK, palette} from "../../style/theme";
import {Cam, H, Svg, W, clamp, easeOut, lerp, type SceneProps} from "../armada/kit";
import {BOY, COMMUTER, COMMUTER2, Ground, KIMONO, KIMONO2, PROF, STAFF} from "./ScenesA";

const BRONZE_MAN: Outfit = {coat: "#8A6638", coatTrim: "#5E4424", hat: "fedora", hatColor: "#6E5230", skin: "#A07A44", hair: "#5E4424", beard: "mustache"};
const MODERN1: Outfit = {coat: "#D0473A", coatTrim: "#8A2A22", hair: "#1A1A1A", skin: "#F1CFAA"};
const MODERN2: Outfit = {coat: "#2E7DBA", coatTrim: "#1E4E7A", hair: "#3A2A1A", skin: "#F6D8BC"};

// ---------- 12. Rain: umbrellas hurry past a wet dog who keeps waiting ----------
export const CommutersRain: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const walkX = lerp(f, 0, dur * 0.6, 1250, -200, (t) => t);
  return (
    <AbsoluteFill style={{background: "#1E2034"}}>
      <Cam dur={dur} from={1.06} to={1.0} dx={10}>
        <Svg>
          <DuskSky width={W} height={H} id="cr" night={1} />
          <rect width={W} height={H} fill="#3A3A5A" opacity={0.45} />
          <Station x={540} y={1000} s={1.0} lit={1} />
          <rect x={0} y={1000} width={W} height={H - 1000} fill="#3E3A4E" stroke={INK} strokeWidth={5} />
          {/* puddle reflections */}
          <ellipse cx={540} cy={1300} rx={300} ry={30} fill="#FFD98A" opacity={0.18} />
          <CrowdBand y={1080} width={W} frame={f} color="#24203A" speed={2.6} seed="cr1" umbrellas />
          <Dog x={560} y={1200} pose="sit" scale={0.86} frame={f} ear={0} headTilt={8} look={0.4} blink={blinkAt(f, 9)} wag={0} />
          <Character x={walkX} y={1420} scale={1.2} facing={-1} outfit={COMMUTER} holding="umbrella" frame={f} expression="neutral" look={-1} blink={blinkAt(f, 3)} pose={{...walkPose(f, 1.2), armFrontUpper: 70, armFrontLower: 40}} />
          <Fall frame={f} kind="rain" width={W} height={H} count={110} seed="cr" />
        </Svg>
        <Glow x={540} y={820} r={340} color="#FFD58A" intensity={0.3} />
      </Cam>
      <Vignette strength={0.6} />
    </AbsoluteFill>
  );
};

// ---------- 13. 1932: a newspaper spins in with his picture ----------
export const NewspaperSpin: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, 20], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#2A1E2A"}}>
      <Cam dur={dur} from={1.0} to={1.08}>
        <Svg>
          <rect width={W} height={H} fill="#2A1E2A" />
          {new Array(18).fill(0).map((_, i) => (
            <path key={i} d={`M 540 760 L ${540 + Math.cos(i / 2.86 + f / 80) * 1400} ${760 + Math.sin(i / 2.86 + f / 80) * 1400}`} stroke="#F6E05E" strokeWidth={40} opacity={0.06} />
          ))}
          <NewsPage x={540} y={760} s={0.25 + t * 0.85} rot={(1 - t) * 540 - 4}>
            <Dog x={-10} y={60} pose="sit" scale={0.62} frame={0} />
          </NewsPage>
        </Svg>
        <Glow x={540} y={760} r={520} color="#FFE9A8" intensity={0.25 + t * 0.15} />
      </Cam>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};

// ---------- 14. Suddenly famous: visitors, a camera flash, a boy petting him ----------
export const FamousCrowd: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const flash = f % 34 < 3 ? 1 : 0;
  return (
    <AbsoluteFill style={{background: "#2A2350"}}>
      <Cam dur={dur} from={1.1} to={1.0}>
        <Svg>
          <DuskSky width={W} height={H} id="fc" sunY={800} sunX={540} />
          <Station x={540} y={960} s={1.0} lit={0.9} />
          <Ground y={960} color="#6A5560" />
          <Character x={120} y={1180} scale={0.95} outfit={COMMUTER2} holding="camera" expression="happy" blink={blinkAt(f, 2)} pose={{armFrontUpper: 95, armFrontLower: -30, bob: breathe(f)}} />
          <Character x={300} y={1130} scale={0.85} outfit={KIMONO} expression="happy" blink={blinkAt(f, 11)} pose={{armFrontUpper: 60, armFrontLower: 30, bob: breathe(f, 4)}} holding="flowers" />
          <Character x={880} y={1150} scale={0.95} facing={-1} outfit={STAFF} expression="happy" blink={blinkAt(f, 19)} pose={{armFrontUpper: 150 + Math.sin(f / 5) * 20, armFrontLower: -10, bob: breathe(f, 2)}} />
          <Dog x={560} y={1220} pose="sit" scale={0.85} frame={f} mouth={0.5} ear={1} blink={blinkAt(f, 7)} />
          <Character x={740} y={1260} scale={0.7} facing={-1} outfit={BOY} expression="laugh" blink={blinkAt(f, 25)} pose={{armFrontUpper: 75 + Math.sin(f / 4) * 12, armFrontLower: 10, bodyLean: 10, bob: breathe(f, 6)}} />
          {flash > 0 && <circle cx={150} cy={830} r={70} fill="#FFFFFF" opacity={0.9} />}
        </Svg>
        <Glow x={150} y={830} r={400} color="#FFFFFF" intensity={flash * 0.6} />
        <Glow x={560} y={900} r={380} color="#FFD58A" intensity={0.3} />
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 15. Bronze poured in a foundry; sparks on "bronze" ----------
export const BronzePour: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const hit = beats.bronze ?? Math.round(dur * 0.5);
  const tip = interpolate(f, [4, hit], [0, 1], {...clamp, easing: easeOut});
  const pour = f > hit - 6;
  return (
    <AbsoluteFill style={{background: "#140C0A"}}>
      <Cam dur={dur} from={1.0} to={1.1} shake={pour ? 2 : 0}>
        <Svg>
          <rect width={W} height={H} fill="#1C120E" />
          <rect x={0} y={1080} width={W} height={H - 1080} fill="#2A1C16" stroke={INK} strokeWidth={5} />
          {/* clay model of the dog on a stand, behind */}
          <rect x={700} y={880} width={260} height={200} fill="#4A3A30" stroke={INK} strokeWidth={6} />
          <Dog x={820} y={880} pose="sit" scale={0.55} frame={0} bronze />
          {/* mould */}
          <rect x={260} y={900} width={260} height={180} rx={10} fill="#5A4A40" stroke={INK} strokeWidth={7} />
          <ellipse cx={390} cy={900} rx={60} ry={16} fill={pour ? "#FFB347" : "#1A1210"} stroke={INK} strokeWidth={5} />
          {/* crucible on a chain, tipping */}
          <path d="M 470 0 L 470 420" stroke="#555" strokeWidth={10} strokeDasharray="20 10" />
          <g transform={`translate(470 520) rotate(${-tip * 70})`}>
            <path d="M -90 -100 L 90 -100 L 70 60 Q 0 90 -70 60 Z" fill="#3A3A3E" stroke={INK} strokeWidth={8} />
            <ellipse cx={0} cy={-100} rx={90} ry={22} fill="#FF7A1A" stroke={INK} strokeWidth={6} />
          </g>
          {pour && <path d={`M ${400 - 10} 520 Q 360 700 ${390 + Math.sin(f) * 4} 890`} stroke="#FFB347" strokeWidth={26} fill="none" strokeLinecap="round" />}
          {pour && <path d={`M 390 520 Q 360 700 390 890`} stroke="#FFF2B0" strokeWidth={8} fill="none" />}
          {pour && <Embers frame={f} x={390} y={880} spread={260} count={30} seed="bp" />}
          <Character x={130} y={1320} scale={1.05} outfit={{coat: "#4A3A30", coatTrim: "#2A2018", hat: "sailorCap", hatColor: "#2A2A2A", skin: "#E9C7A6"}} expression="determined" blink={blinkAt(f, 4)} pose={{armFrontUpper: 100, armFrontLower: -20, bob: breathe(f)}} />
        </Svg>
        <Glow x={390} y={800} r={420} color="#FF9A3A" intensity={pour ? 0.7 : 0.3} />
      </Cam>
      <Vignette strength={0.6} />
    </AbsoluteFill>
  );
};

// ---------- 16. Nearly ten years: the seasons turn behind him as he waits ----------
export const SeasonsWait: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const seasons = [
    {sky: ["#F2B6C8", "#FCE6D8"], ground: "#B8A08E", fall: "petal" as const},
    {sky: ["#4A5A7A", "#8A9AB4"], ground: "#5A5A6A", fall: "rain" as const},
    {sky: ["#D4703A", "#F6C46A"], ground: "#8A6A4A", fall: "ginkgo" as const},
    {sky: ["#5A6A9A", "#DCE2F0"], ground: "#E8ECF6", fall: "snow" as const},
  ];
  const per = dur / 4;
  const idx = Math.min(3, Math.floor(f / per));
  const s = seasons[idx];
  const into = (f - idx * per) / per;
  return (
    <AbsoluteFill style={{background: s.sky[0]}}>
      <Cam dur={dur} from={1.0} to={1.1}>
        <Svg>
          <defs>
            <linearGradient id={`sw-${idx}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={s.sky[0]} />
              <stop offset="1" stopColor={s.sky[1]} />
            </linearGradient>
          </defs>
          <rect width={W} height={H} fill={`url(#sw-${idx})`} />
          <Station x={540} y={1060} s={0.95} lit={0.5} snow={idx === 3} />
          {idx === 0 && <ellipse cx={130} cy={560} rx={200} ry={150} fill={TK.blossom} stroke={INK} strokeWidth={5} />}
          {idx === 2 && <Ginkgo x={980} y={1060} s={0.8} frame={f} />}
          <rect x={0} y={1060} width={W} height={H - 1060} fill={s.ground} stroke={INK} strokeWidth={5} />
          <Dog x={540} y={1220} pose="sit" scale={0.85} frame={f} ear={0.5} look={0.3} blink={blinkAt(f, 5)} />
          <Fall frame={f} kind={s.fall} width={W} height={H} count={s.fall === "rain" ? 90 : 45} seed={`sw${idx}`} />
          {/* flash between seasons */}
          <rect width={W} height={H} fill="#FFF" opacity={interpolate(into, [0, 0.12], [0.5, 0], clamp)} />
        </Svg>
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 17. March 1935: a quiet night; flowers at the foot of his statue ----------
export const LastNight: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: "#0C1226"}}>
      <Cam dur={dur} from={1.12} to={1.02} dy={30}>
        <Svg>
          <DuskSky width={W} height={H} id="ln" night={1} />
          <circle cx={820} cy={300} r={70} fill="#F4F1DE" opacity={0.9} />
          <Station x={540} y={1000} s={0.9} lit={0.5} />
          <Ground y={1000} color="#2E2A3E" line="#24202E" />
          <Pedestal x={540} y={900} w={240} h={300} />
          <Dog x={530} y={900} pose="sit" bronze scale={0.6} frame={f} />
          {/* flowers and offerings */}
          {[-110, -60, 0, 60, 110].map((dx, i) => (
            <g key={dx} transform={`translate(${540 + dx} ${1215})`}>
              <path d="M 0 0 L 0 -40" stroke="#3E7A3A" strokeWidth={6} />
              <circle cx={0} cy={-46} r={16} fill={i % 2 ? "#FFFDF7" : TK.blossom} stroke={INK} strokeWidth={4} />
            </g>
          ))}
          <Lantern x={250} y={700} frame={f} seed={2} color="#E8A23A" />
          <Lantern x={830} y={700} frame={f} seed={5} color="#E8A23A" />
        </Svg>
        <Glow x={250} y={720} r={260} color="#FFC46A" intensity={0.45} />
        <Glow x={830} y={720} r={260} color="#FFC46A" intensity={0.45} />
        <Glow x={540} y={1100} r={260} color="#FFE9B8" intensity={0.2} />
      </Cam>
      <Vignette strength={0.65} />
    </AbsoluteFill>
  );
};

// ---------- 18. The war: the statue is hauled away and melted in a furnace ----------
export const StatueMelt: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const melt = beats.melt ?? Math.round(dur * 0.55);
  const lift = interpolate(f, [0, melt - 6], [0, 1], {...clamp, easing: easeOut});
  const sink = interpolate(f, [melt - 4, melt + 24], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: "#140A08"}}>
      <Cam dur={dur} from={1.0} to={1.08} shake={sink > 0 ? 3 : 0}>
        <Svg>
          <rect width={W} height={H} fill="#1E100C" />
          {/* furnace mouth */}
          <rect x={240} y={900} width={600} height={300} rx={20} fill="#3A2A26" stroke={INK} strokeWidth={8} />
          <path d="M 300 1200 L 300 1020 Q 540 900 780 1020 L 780 1200 Z" fill="#FF7A1A" stroke={INK} strokeWidth={7} />
          <path d="M 340 1200 L 340 1050 Q 540 960 740 1050 L 740 1200 Z" fill="#FFB347" />
          {[0, 1, 2, 3, 4].map((i) => (
            <Flame key={i} x={360 + i * 90} y={1060 + (i % 2) * 20} size={70} frame={f} seed={i} />
          ))}
          <rect x={0} y={1200} width={W} height={H - 1200} fill="#2A1A14" stroke={INK} strokeWidth={5} />
          {/* chain and the statue, lowered, glowing and slumping */}
          <path d={`M 540 0 L 540 ${lerp(lift, 0, 1, 380, 560) + sink * 300}`} stroke="#666" strokeWidth={10} strokeDasharray="22 12" />
          <g transform={`translate(0 ${lerp(lift, 0, 1, 0, 180) + sink * 300}) scale(1 ${1 - sink * 0.35})`} style={{transformOrigin: "540px 900px"}} opacity={1 - sink * 0.6}>
            <Dog x={520} y={760} pose="sit" bronze scale={0.6} frame={f} />
            <rect x={460} y={760} width={150} height={10} fill={palette.ember} opacity={sink} />
          </g>
          <Embers frame={f} x={540} y={1000} spread={500} count={40} seed="sm" />
          <rect width={W} height={H} fill="#FF6A1A" opacity={sink * 0.15} />
        </Svg>
        <Glow x={540} y={1050} r={520} color="#FF8A2A" intensity={0.5 + sink * 0.3} />
      </Cam>
      <Vignette strength={0.6} />
    </AbsoluteFill>
  );
};

// ---------- 19. 1948: the sculptor's son unveils a new statue at Shibuya ----------
export const NewStatue: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const shine = interpolate(f, [6, 30], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: "#F3C88A"}}>
      <Cam dur={dur} from={1.04} to={1.12} dx={-20}>
        <Svg>
          <defs>
            <linearGradient id="ns-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#7AA6D4" />
              <stop offset="1" stopColor="#F8D8A8" />
            </linearGradient>
          </defs>
          <rect width={W} height={H} fill="url(#ns-sky)" />
          <Station x={540} y={960} s={0.9} lit={0.2} />
          <Ground y={960} color="#9C8670" line="#86705C" />
          <Pedestal x={500} y={860} w={250} h={300} />
          <Dog x={490} y={860} pose="sit" bronze scale={0.62} frame={f} />
          <path d="M 420 660 L 440 640 M 600 700 L 630 690" stroke="#FFF" strokeWidth={6} opacity={shine} strokeLinecap="round" />
          <Character x={820} y={1200} scale={1.05} facing={-1} outfit={{coat: "#5A5A52", coatTrim: "#3A3A34", hair: "#1A1A1A", skin: "#F1CFAA"}} expression="happy" blink={blinkAt(f, 8)} pose={{armFrontUpper: 110, armFrontLower: -10, bob: breathe(f)}} />
          <Character x={180} y={1230} scale={0.95} outfit={KIMONO2} expression="happy" blink={blinkAt(f, 14)} pose={{armFrontUpper: 60 + Math.abs(Math.sin(f / 3)) * 30, armBackUpper: -60 - Math.abs(Math.sin(f / 3)) * 30, bob: breathe(f, 3)}} />
          <Character x={330} y={1300} scale={0.7} outfit={BOY} expression="laugh" blink={blinkAt(f, 21)} pose={{armFrontUpper: 160, armFrontLower: -10, bob: breathe(f, 5)}} />
        </Svg>
        <Glow x={500} y={700} r={360} color="#FFF4C8" intensity={0.25 + shine * 0.3} />
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};

// ---------- 20. Today: neon Shibuya at night, people meeting at the statue ----------
export const ShibuyaToday: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const neon = ["#FF4FA0", "#3AD0FF", "#FFD24A", "#7AFF8A", "#FF7A3A"];
  return (
    <AbsoluteFill style={{background: "#0A0A18"}}>
      <Cam dur={dur} from={1.1} to={1.0} dy={-20}>
        <Svg>
          <rect width={W} height={H} fill="#0E0E22" />
          {/* towers with signs and screens */}
          {[[-20, 200, 260], [220, 120, 240], [440, 260, 220], [640, 90, 250], [870, 180, 240]].map(([x, top, w], i) => (
            <g key={i}>
              <rect x={x} y={top} width={w} height={1100 - top} fill={i % 2 ? "#1E1E36" : "#26263E"} stroke={INK} strokeWidth={5} />
              {new Array(10).fill(0).map((_, r) =>
                new Array(4).fill(0).map((__, c) => (
                  <rect key={`${r}${c}`} x={x + 20 + c * (w / 4.4)} y={top + 30 + r * 80} width={w / 7} height={36} fill="#FFE9A8" opacity={random(`w${i}${r}${c}`) > 0.5 ? 0.6 : 0.1} />
                )),
              )}
              <rect x={x + 20} y={top + 60 + (i % 3) * 120} width={w - 40} height={110} rx={10} fill={neon[i]} opacity={0.75 + 0.25 * Math.sin(f / 6 + i)} stroke={INK} strokeWidth={4} />
            </g>
          ))}
          <rect x={0} y={1080} width={W} height={H - 1080} fill="#2A2A3A" stroke={INK} strokeWidth={5} />
          {/* zebra crossing */}
          {new Array(9).fill(0).map((_, i) => (
            <rect key={i} x={40 + i * 120} y={1440} width={70} height={200} fill="#EEE" opacity={0.6} />
          ))}
          <CrowdBand y={1120} width={W} frame={f} color="#14142A" speed={2.5} seed="st" />
          <Pedestal x={540} y={1000} w={230} h={260} />
          <Dog x={530} y={1000} pose="sit" bronze scale={0.55} frame={f} />
          <Character x={280} y={1330} scale={0.95} outfit={MODERN1} expression="happy" blink={blinkAt(f, 4)} pose={{armFrontUpper: 150 + Math.sin(f / 4) * 20, armFrontLower: -10, bob: breathe(f)}} />
          <Character x={820} y={1330} scale={0.95} facing={-1} outfit={MODERN2} expression="laugh" blink={blinkAt(f, 13)} pose={{...walkPose(f, 1), armFrontUpper: 140}} />
        </Svg>
        <Glow x={540} y={800} r={460} color="#FF4FA0" intensity={0.25} />
        <Glow x={540} y={1000} r={300} color="#FFE9B8" intensity={0.25} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 21. 2015: a covered statue under golden ginkgo trees on campus ----------
export const CampusUnveil: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: "#F2C77A"}}>
      <Cam dur={dur} from={1.0} to={1.1} dy={20}>
        <Svg>
          <defs>
            <linearGradient id="cu-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#8AB4DA" />
              <stop offset="1" stopColor="#FBE6C2" />
            </linearGradient>
          </defs>
          <rect width={W} height={H} fill="url(#cu-sky)" />
          {/* university hall */}
          <rect x={160} y={420} width={760} height={600} fill="#B9785A" stroke={INK} strokeWidth={7} />
          <rect x={460} y={260} width={160} height={200} fill="#A8684A" stroke={INK} strokeWidth={7} />
          <path d="M 440 270 L 540 190 L 640 270 Z" fill="#5A6A6A" stroke={INK} strokeWidth={6} />
          {new Array(3).fill(0).map((_, r) =>
            new Array(6).fill(0).map((__, c) => <rect key={`${r}${c}`} x={200 + c * 120} y={480 + r * 160} width={60} height={110} rx={28} fill="#3A4A5A" stroke={INK} strokeWidth={4} />),
          )}
          <Ginkgo x={90} y={1060} s={1.0} frame={f} seed={1} />
          <Ginkgo x={1000} y={1060} s={1.0} frame={f} seed={3} />
          <Ground y={1020} color="#C9A86A" line="#B8975A" />
          <Pedestal x={540} y={880} w={300} h={260} />
          {/* draped sheet over the tall statue */}
          <path d="M 400 900 Q 380 640 470 500 Q 540 440 610 500 Q 700 640 680 900 Z" fill="#F4F0E8" stroke={INK} strokeWidth={6} />
          <path d="M 470 540 Q 500 720 480 890 M 580 520 Q 600 720 620 890" stroke="#C9C2B4" strokeWidth={6} fill="none" />
          <Character x={170} y={1280} scale={0.95} outfit={MODERN2} expression="happy" blink={blinkAt(f, 6)} pose={{bob: breathe(f)}} />
          <Character x={900} y={1290} scale={0.95} facing={-1} outfit={MODERN1} expression="happy" blink={blinkAt(f, 16)} pose={{armFrontUpper: 30, bob: breathe(f, 4)}} />
          <Fall frame={f} kind="ginkgo" width={W} height={H} count={40} seed="cu" />
        </Svg>
        <Glow x={540} y={600} r={380} color="#FFF4C8" intensity={0.3} />
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};

// ---------- 22. The 2015 statue: Hachiko leaps up to the professor; bronze warms to life ----------
export const Reunion: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const home = beats.home ?? Math.round(dur * 0.5);
  const warm = interpolate(f, [home - 6, home + 14], [0, 1], {...clamp, easing: easeOut});
  const statue = (bronze: boolean) => (
    <g>
      <Character x={640} y={1060} scale={1.25} facing={-1} outfit={bronze ? BRONZE_MAN : PROF} holding="none" expression="laugh" blink={0} pose={{armFrontUpper: 70, armFrontLower: 30, armBackUpper: -50, armBackLower: 40, bodyLean: -4, bob: bronze ? 0 : breathe(f)}} />
      <Dog x={330} y={1060} pose="leap" leap={0.85} scale={0.82} bronze={bronze} frame={f} mouth={0.7} ear={1} wag={bronze ? 0 : Math.sin(f / 2)} />
      <g transform="translate(470 1040)">
        <rect x={-46} y={-30} width={92} height={60} rx={8} fill={bronze ? "#6E5230" : "#5A3A22"} stroke={INK} strokeWidth={5} />
      </g>
    </g>
  );
  return (
    <AbsoluteFill style={{background: "#F2C77A"}}>
      <Cam dur={dur} from={1.06} to={1.16} dy={-30}>
        <Svg>
          <defs>
            <linearGradient id="re-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#E7905A" />
              <stop offset="1" stopColor="#FBE0B0" />
            </linearGradient>
          </defs>
          <rect width={W} height={H} fill="url(#re-sky)" />
          <Ginkgo x={120} y={1100} s={1.1} frame={f} seed={2} />
          <Ginkgo x={980} y={1080} s={0.9} frame={f} seed={4} />
          <Ground y={1060} color="#C9A86A" line="#B8975A" />
          <rect x={220} y={1040} width={640} height={60} rx={6} fill="#A59F96" stroke={INK} strokeWidth={6} />
          {statue(true)}
          <g opacity={warm}>{statue(false)}</g>
          <Fall frame={f} kind="ginkgo" width={W} height={H} count={30} seed="re" />
        </Svg>
        <Glow x={500} y={760} r={500} color="#FFE2A0" intensity={0.25 + warm * 0.45} />
      </Cam>
      <Vignette strength={0.4} />
      <AbsoluteFill style={{background: "#FFF3D6", opacity: interpolate(f, [home - 2, home + 4, home + 16], [0, 0.35, 0], clamp)}} />
    </AbsoluteFill>
  );
};

