import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {Character, blinkAt, breathe, walkPose, type Outfit} from "../../components/Character";
import {Dog, Pedestal} from "../../components/Dog";
import {CrowdBand, DuskSky, Fall, House, Lantern, Pole, Station, Steam, SteamTrain, TK, TrainCar} from "../../components/Tokyo";
import {Glow, Vignette} from "../../components/Finish";
import {INK, palette} from "../../style/theme";
import {Cam, H, Svg, W, clamp, easeOut, lerp, type SceneProps} from "../armada/kit";

// ---------- cast (1920s-30s Tokyo) ----------
export const PROF: Outfit = {coat: "#3A3F4A", coatTrim: "#2A2E36", hat: "fedora", hatColor: "#2E2A26", beard: "mustache", hair: "#1A1A1A", skin: "#F3D3B0"};
export const COMMUTER: Outfit = {coat: "#4A4038", coatTrim: "#332C26", hat: "fedora", hatColor: "#3A3A3A", skin: "#F1CFAA"};
export const COMMUTER2: Outfit = {coat: "#2E3A4E", coatTrim: "#1E2838", hat: "fedora", hatColor: "#5A4A3A", skin: "#EFC9A2", beard: "mustache"};
export const KIMONO: Outfit = {coat: "#7A3B5E", coatTrim: "#E9C46A", hair: "#141414", skin: "#F6D8BC"};
export const KIMONO2: Outfit = {coat: "#2E5A6A", coatTrim: "#F2E6C8", hair: "#141414", skin: "#F3D2B2"};
export const STAFF: Outfit = {coat: "#22304A", coatTrim: palette.gold, hat: "schoolCap", hatColor: "#22304A", skin: "#F1CFAA"};
export const BOY: Outfit = {coat: "#1E2230", coatTrim: palette.gold, hat: "schoolCap", hatColor: "#1E2230", skin: "#F6D8BC"};

export const Ground: React.FC<{y: number; color?: string; line?: string}> = ({y, color = "#5A4A52", line = "#433540"}) => (
  <g>
    <rect x={0} y={y} width={W} height={H - y} fill={color} stroke={INK} strokeWidth={5} />
    {new Array(8).fill(0).map((_, i) => (
      <path key={i} d={`M 0 ${y + 40 + i * 70} L ${W} ${y + 40 + i * 70}`} stroke={line} strokeWidth={4} opacity={0.6} />
    ))}
  </g>
);

// Red-and-white bunting strung across the top of a celebration.
const Bunting: React.FC<{y: number; frame: number}> = ({y, frame}) => (
  <g>
    <path d={`M -20 ${y} Q 540 ${y + 90} 1100 ${y}`} stroke={INK} strokeWidth={4} fill="none" />
    {new Array(13).fill(0).map((_, i) => {
      const x = -20 + i * 93;
      const t = x / 1120;
      const yy = y + 4 * 90 * t * (1 - t) + Math.sin(frame / 8 + i) * 3;
      return <path key={i} d={`M ${x - 26} ${yy} L ${x + 26} ${yy} L ${x} ${yy + 50} Z`} fill={i % 2 ? palette.crimson : palette.white} stroke={INK} strokeWidth={3} />;
    })}
  </g>
);

// ---------- 1. April 1934: a cloth slides off a bronze dog in front of the station ----------
export const StatueUnveil: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const pull = interpolate(f, [6, 26], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#2A2350"}}>
      <Cam dur={dur} from={1.12} to={1.22} dy={60} origin="50% 45%">
        <Svg>
          <DuskSky width={W} height={H} id="su" sunY={560} sunX={820} />
          <Station x={540} y={900} s={0.95} lit={0.6} />
          <Bunting y={300} frame={f} />
          <Ground y={900} color="#6A5560" />
          <Pedestal x={540} y={860} w={290} h={320} />
          <Dog x={528} y={860} pose="sit" bronze scale={0.78} frame={f} />
          {/* the cloth: a white sheet pulled down and away */}
          <g transform={`translate(${pull * 60} ${pull * 520})`} opacity={1 - pull}>
            <path d="M 370 860 Q 350 640 460 520 Q 540 470 620 530 Q 730 650 710 860 Z" fill="#F4F0E8" stroke={INK} strokeWidth={6} />
            <path d="M 460 560 Q 500 720 480 850 M 580 540 Q 600 720 620 860" stroke="#C9C2B4" strokeWidth={6} fill="none" />
          </g>
          {/* crowd */}
          <Character x={150} y={1180} scale={0.9} outfit={COMMUTER} expression={pull > 0.6 ? "happy" : "neutral"} blink={blinkAt(f, 2)} pose={{armFrontUpper: pull > 0.6 ? 150 : 20, armFrontLower: -10, bob: breathe(f)}} />
          <Character x={330} y={1230} scale={0.95} outfit={KIMONO} expression={pull > 0.6 ? "shocked" : "neutral"} look={0.5} blink={blinkAt(f, 9)} pose={{bob: breathe(f, 3)}} />
          <Character x={800} y={1220} scale={0.95} facing={-1} outfit={COMMUTER2} expression={pull > 0.6 ? "laugh" : "neutral"} blink={blinkAt(f, 17)} pose={{armFrontUpper: pull > 0.6 ? 160 : 10, armFrontLower: -20, bob: breathe(f, 6)}} />
          <Character x={960} y={1170} scale={0.7} facing={-1} outfit={BOY} expression="happy" blink={blinkAt(f, 23)} pose={{armFrontUpper: 150 + Math.sin(f / 4) * 20, armFrontLower: -10, bob: breathe(f, 1)}} />
        </Svg>
        <Glow x={540} y={700} r={360} color="#FFD58A" intensity={0.2 + pull * 0.35} />
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 2. Camera tilts down from the statue to the real dog sitting at its foot ----------
export const DogAtUnveil: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const see = beats.see ?? Math.round(dur * 0.55);
  const tilt = lerp(f, 0, Math.max(see, 20), 0, -520);
  const perk = interpolate(f, [see - 4, see + 6], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: "#2A2350"}}>
      <Cam dur={dur} from={1.04} to={1.0}>
        <AbsoluteFill style={{translate: `0px ${tilt}px`}}>
          <Svg>
            <rect x={0} y={-600} width={W} height={H + 1200} fill="#5A4458" />
            <DuskSky width={W} height={1100} id="du" sunY={400} sunX={200} />
            <Ground y={1500} color="#6A5560" />
            <Pedestal x={560} y={760} w={420} h={760} plaque="HACHIKO" />
            <Dog x={540} y={760} pose="sit" bronze scale={1.05} frame={f} />
            {/* Hachiko himself, older, sitting at the base and looking up */}
            <Dog x={330} y={1720} pose="sit" scale={1.15} frame={f} headTilt={-18 + perk * 6} ear={0.3 + perk * 0.7} look={1} blink={blinkAt(f, 5)} />
            <Character x={900} y={1790} scale={1.05} facing={-1} outfit={KIMONO2} expression={perk > 0.5 ? "happy" : "neutral"} look={-0.6} blink={blinkAt(f, 12)} pose={{armFrontUpper: perk * 40, bob: breathe(f, 2)}} />
            <Character x={760} y={1830} scale={0.75} facing={-1} outfit={BOY} expression={perk > 0.5 ? "shocked" : "neutral"} look={-0.8} blink={blinkAt(f, 20)} pose={{armFrontUpper: perk * 110, armFrontLower: -20, bob: breathe(f, 4)}} />
          </Svg>
        </AbsoluteFill>
        <Glow x={360} y={1100} r={380} color="#FFD58A" intensity={0.2 + perk * 0.3} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 3. Portrait: Hachiko against a dusk sky, petals drifting ----------
export const HachikoPortrait: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: "#2A2350"}}>
      <Cam dur={dur} from={1.12} to={1.02} dx={-20}>
        <Svg>
          <DuskSky width={W} height={H} id="hp" sunY={760} sunX={560} />
          <circle cx={560} cy={760} r={300} fill="#FFC76A" opacity={0.35} />
          <Ground y={1180} color="#4A3A4E" />
          <Dog x={470} y={1180} pose="sit" scale={1.7} frame={f} blink={blinkAt(f, 8)} headTilt={Math.sin(f / 25) * 3} ear={0.8} />
          <Fall frame={f} kind="petal" width={W} height={H} count={26} seed="hp" />
        </Svg>
        <Glow x={560} y={700} r={460} color="#FFD58A" intensity={0.35} />
      </Cam>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};

// ---------- 4. January 1924: a steam train crosses snowy country; a puppy peeks out ----------
export const PuppyTrain: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const tx = lerp(f, 0, dur, 760, 360, (t) => t);
  const ty = 1150;
  const ts = 1.05;
  // last carriage window (flipped train): window 2 spans x -500..-420, y -260..-190 before scaling
  const wx = tx + 420 * ts;
  const wy = ty - 260 * ts;
  return (
    <AbsoluteFill style={{background: "#9BB0CF"}}>
      <Cam dur={dur} from={1.0} to={1.08} dy={-20}>
        <Svg>
          <defs>
            <linearGradient id="pt-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#7E8FB8" />
              <stop offset="1" stopColor="#E7D2DA" />
            </linearGradient>
            <clipPath id="pt-win">
              <rect x={wx} y={wy} width={80 * ts} height={70 * ts} rx={8} />
            </clipPath>
          </defs>
          <rect width={W} height={H} fill="url(#pt-sky)" />
          {/* snowy mountains */}
          <path d="M -50 900 L 200 520 L 380 760 L 560 470 L 800 800 L 960 600 L 1150 900 Z" fill="#B9C3DA" stroke={INK} strokeWidth={6} />
          <path d="M 200 520 L 260 610 L 220 600 L 180 640 L 150 590 Z M 560 470 L 630 580 L 580 570 L 540 610 L 500 560 Z" fill="#FFF" />
          <rect x={0} y={880} width={W} height={H} fill="#EEF1F8" stroke={INK} strokeWidth={5} />
          {new Array(9).fill(0).map((_, i) => (
            <path key={i} d={`M ${60 + i * 130} 920 l -40 90 l 80 0 Z`} fill="#3E5A4A" stroke={INK} strokeWidth={4} />
          ))}
          {/* track */}
          <rect x={0} y={ty + 8} width={W} height={14} fill="#5A4A3A" />
          {new Array(24).fill(0).map((_, i) => (
            <rect key={i} x={i * 48 - ((f * 6) % 48)} y={ty + 2} width={20} height={26} fill="#4A3A2A" />
          ))}
          <Steam x={tx - 85 * ts} y={ty - 380 * ts} frame={f} dir={1} />
          <g transform={`translate(${tx} ${ty}) scale(${-ts} ${ts})`}>
            <SteamTrain x={0} y={0} frame={f} />
          </g>
          {/* the puppy peeking out of the carriage window */}
          <g clipPath="url(#pt-win)">
            <rect x={wx} y={wy} width={80 * ts} height={70 * ts} fill={TK.window} />
            <Dog x={wx + 34 * ts} y={wy + 150 * ts} pose="sit" scale={0.42 * ts} facing={-1} frame={f} ear={0.2} blink={blinkAt(f, 4)} />
          </g>
          {/* foreground snowy pines */}
          {[60, 980].map((px, i) => (
            <g key={px} transform={`translate(${px} ${1560 + i * 40})`}>
              <path d="M 0 -360 L -150 0 L 150 0 Z" fill="#2E4A3A" stroke={INK} strokeWidth={6} />
              <path d="M 0 -360 L -60 -210 L 60 -210 Z" fill="#FFF" stroke={INK} strokeWidth={4} />
            </g>
          ))}
          <Fall frame={f} kind="snow" width={W} height={H} count={60} seed="pt" />
        </Svg>
        <Glow x={wx + 40} y={wy + 35} r={140} color="#FFE9A8" intensity={0.5} />
      </Cam>
      <Vignette strength={0.4} />
    </AbsoluteFill>
  );
};

// ---------- 5. The professor kneels to greet the puppy at his Tokyo home ----------
export const ProfessorMeets: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const hop = Math.abs(Math.sin(f / 5)) * 18;
  return (
    <AbsoluteFill style={{background: "#E6D4B6"}}>
      <Cam dur={dur} from={1.02} to={1.1} dx={20}>
        <Svg>
          {/* interior: shoji wall and tatami */}
          <rect width={W} height={H} fill="#E9D8B8" />
          {new Array(6).fill(0).map((_, i) => (
            <g key={i}>
              <rect x={i * 190 - 30} y={240} width={180} height={760} fill="#FBF3E2" stroke={TK.woodDark} strokeWidth={8} />
              {[1, 2, 3].map((r) => (
                <path key={r} d={`M ${i * 190 - 30} ${240 + r * 190} L ${i * 190 + 150} ${240 + r * 190}`} stroke={TK.woodDark} strokeWidth={4} />
              ))}
              <path d={`M ${i * 190 + 60} 240 L ${i * 190 + 60} 1000`} stroke={TK.woodDark} strokeWidth={4} />
            </g>
          ))}
          <rect x={0} y={200} width={W} height={44} fill={TK.wood} stroke={INK} strokeWidth={5} />
          <rect x={0} y={1000} width={W} height={H - 1000} fill="#C9B47A" stroke={INK} strokeWidth={6} />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={i * 380 - 40} y={1000} width={370} height={900} fill="none" stroke="#3E5A3A" strokeWidth={8} />
          ))}
          <Character x={640} y={1190} scale={1.25} facing={-1} outfit={PROF} expression="happy" blink={blinkAt(f, 6)} pose={{bodyLean: 10, legFrontUpper: 90, legFrontLower: -90, legBackUpper: -4, legBackLower: -86, armFrontUpper: 80 + Math.sin(f / 6) * 10, armFrontLower: 10, bob: 66}} />
          <Dog x={330} y={1180 - hop} pose="stand" scale={0.55} frame={f} mouth={0.6} ear={0.3} wag={Math.sin(f / 2) * 0.8} blink={blinkAt(f, 3)} />
        </Svg>
        <Glow x={500} y={700} r={480} color="#FFE9B8" intensity={0.35} />
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};

// A street of houses and poles that scrolls past (parallax), shared by walking shots.
const Street: React.FC<{f: number; speed: number; seed: string; lit: number}> = ({f, speed, seed, lit}) => (
  <g>
    <g transform={`translate(${-((f * speed * 0.4) % 760)} 0)`}>
      {[0, 1, 2, 3].map((i) => (
        <House key={i} x={200 + i * 380} y={1000} w={330} s={0.9} lit={lit} seed={`${seed}${i}`} color={i % 2 ? "#E2CFAE" : TK.plaster} />
      ))}
    </g>
    <g transform={`translate(${-((f * speed) % 900)} 0)`}>
      {[0, 1, 2].map((i) => (
        <Pole key={i} x={150 + i * 900} y={1150} h={900} />
      ))}
    </g>
  </g>
);

// ---------- 6. Every morning: the two walk to the station, street scrolling past ----------
export const MorningWalk: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: "#F3D9B8"}}>
      <Cam dur={dur} from={1.0} to={1.06}>
        <Svg>
          <defs>
            <linearGradient id="mw-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#9FC2E0" />
              <stop offset="1" stopColor="#FBE3C2" />
            </linearGradient>
          </defs>
          <rect width={W} height={H} fill="url(#mw-sky)" />
          <circle cx={200} cy={420} r={90} fill="#FFF1C4" opacity={0.9} />
          <Street f={f} speed={6} seed="mw" lit={0.1} />
          <Ground y={1150} color="#B79B7E" line="#9C8264" />
          <Character x={480} y={1210} scale={1.15} outfit={PROF} holding="briefcase" expression="happy" frame={f} blink={blinkAt(f, 7)} pose={{...walkPose(f, 1), armFrontUpper: 10}} />
          <Dog x={760} y={1215} pose="walk" scale={0.62} frame={f} walkSpeed={1.4} mouth={0.4} look={-1} headTilt={-8} />
        </Svg>
        <Glow x={200} y={420} r={360} color="#FFF1C4" intensity={0.4} />
      </Cam>
      <Vignette strength={0.3} />
    </AbsoluteFill>
  );
};

// ---------- 7. Every evening: a train pulls in, the professor steps out, the dog leaps ----------
export const EveningMeet: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const meet = beats.meet ?? Math.round(dur * 0.6);
  const trainX = lerp(f, 0, meet - 14, 1500, 560, easeOut);
  const door = interpolate(f, [meet - 12, meet - 4], [0, 1], clamp);
  const jump = interpolate(f, [meet - 2, meet + 8], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#2A2350"}}>
      <Cam dur={dur} from={1.0} to={1.1} dy={20}>
        <Svg>
          <DuskSky width={W} height={H} id="em" sunY={820} sunX={260} />
          <TrainCar x={trainX} y={1000} s={1.15} door={door} />
          {/* platform */}
          <rect x={0} y={990} width={W} height={H - 990} fill="#6E5A66" stroke={INK} strokeWidth={6} />
          <rect x={0} y={990} width={W} height={18} fill="#E8D27A" />
          {[160, 920].map((lx) => (
            <Lantern key={lx} x={lx} y={330} frame={f} seed={lx} />
          ))}
          <g opacity={door}>
            <Character x={trainX + 120} y={1180} scale={1.05} facing={-1} outfit={PROF} holding="briefcase" expression="laugh" blink={blinkAt(f, 4)} pose={{armBackUpper: -40 * jump, bob: breathe(f)}} />
          </g>
          <Dog x={lerp(jump, 0, 1, 240, 420)} y={1190} pose={jump > 0.05 ? "leap" : "sit"} leap={jump} scale={0.88} frame={f} mouth={jump} ear={1} wag={Math.sin(f / 2)} />
        </Svg>
        <Glow x={trainX} y={760} r={420} color="#FFD58A" intensity={0.3 + door * 0.3} />
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 8. May 1925: an empty chair and the professor's hat in his office ----------
export const EmptyDesk: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: "#2A2632"}}>
      <Cam dur={dur} from={1.0} to={1.12} dy={-30}>
        <Svg>
          <rect width={W} height={H} fill="#3A3442" />
          {/* window with evening light */}
          <rect x={560} y={260} width={380} height={520} fill="#E0875A" stroke={INK} strokeWidth={10} />
          <rect x={560} y={260} width={380} height={260} fill="#9A4A7A" />
          <path d="M 750 260 L 750 780 M 560 520 L 940 520" stroke={INK} strokeWidth={10} />
          <path d="M 560 780 L 300 1300 L 1080 1300 L 940 780 Z" fill="#E0875A" opacity={0.18} />
          {/* bookshelf */}
          <rect x={60} y={240} width={300} height={700} fill={TK.woodDark} stroke={INK} strokeWidth={7} />
          {[0, 1, 2, 3].map((r) =>
            new Array(7).fill(0).map((_, i) => (
              <rect key={`${r}${i}`} x={80 + i * 38} y={270 + r * 170} width={30} height={130} fill={["#7A3B2E", "#2E4A5A", "#8A7A3A", "#4A3A5A"][(i + r) % 4]} stroke={INK} strokeWidth={3} />
            )),
          )}
          {/* desk, papers, empty chair */}
          <rect x={0} y={1060} width={W} height={H - 1060} fill="#2A2228" />
          <rect x={200} y={900} width={700} height={40} fill={TK.wood} stroke={INK} strokeWidth={7} />
          <rect x={230} y={940} width={30} height={220} fill={TK.woodDark} stroke={INK} strokeWidth={5} />
          <rect x={840} y={940} width={30} height={220} fill={TK.woodDark} stroke={INK} strokeWidth={5} />
          <rect x={300} y={860} width={160} height={40} fill="#F2EBDD" stroke={INK} strokeWidth={4} transform="rotate(-4 380 880)" />
          <rect x={520} y={870} width={120} height={30} fill="#F2EBDD" stroke={INK} strokeWidth={4} />
          <g transform="translate(560 1130)">
            <rect x={-90} y={-170} width={180} height={30} rx={8} fill={TK.wood} stroke={INK} strokeWidth={6} />
            <rect x={-80} y={-380} width={160} height={210} rx={20} fill={TK.wood} stroke={INK} strokeWidth={6} />
            <path d="M -80 -140 L -80 0 M 80 -140 L 80 0" stroke={INK} strokeWidth={14} />
          </g>
          {/* the hat on a stand */}
          <rect x={980} y={600} width={14} height={540} fill={TK.woodDark} stroke={INK} strokeWidth={4} />
          <g transform="translate(987 660)">
            <ellipse cx={0} cy={0} rx={70} ry={14} fill="#2E2A26" stroke={INK} strokeWidth={5} />
            <path d="M -42 -4 Q -44 -54 -14 -56 Q 0 -46 14 -56 Q 44 -54 42 -4 Z" fill="#2E2A26" stroke={INK} strokeWidth={5} />
          </g>
          {/* slow clock */}
          <g transform="translate(380 180)">
            <circle r={60} fill="#F6EEDC" stroke={INK} strokeWidth={7} />
            <path d={`M 0 0 L ${Math.sin(f / 40) * 40} ${-Math.cos(f / 40) * 40}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
            <path d="M 0 0 L 22 10" stroke={INK} strokeWidth={8} strokeLinecap="round" />
          </g>
        </Svg>
        <Glow x={750} y={520} r={420} color="#F7A65A" intensity={0.35} />
      </Cam>
      <Vignette strength={0.6} />
    </AbsoluteFill>
  );
};

// ---------- 9. A young dog alone at the station entrance as crowds stream past ----------
export const YoungAlone: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: "#2A2350"}}>
      <Cam dur={dur} from={1.12} to={1.0} dy={20}>
        <Svg>
          <DuskSky width={W} height={H} id="ya" sunY={900} sunX={540} />
          <Station x={540} y={1050} s={1.1} lit={0.9} />
          <Ground y={1050} color="#5E4A58" />
          <CrowdBand y={1100} width={W} frame={f} color="#3A2E4A" speed={2.2} seed="ya1" />
          <Dog x={540} y={1250} pose="sit" scale={0.85} facing={-1} frame={f} headTilt={-10 + Math.sin(f / 30) * 6} ear={0.4} look={0.6} blink={blinkAt(f, 10)} />
          <CrowdBand y={1500} width={W} frame={f} color="#1E1828" speed={3.5} seed="ya2" />
        </Svg>
        <Glow x={540} y={880} r={320} color="#FFD58A" intensity={0.35} />
      </Cam>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};

// ---------- 10. Passed between homes: different doorways slide past ----------
export const PassedHomes: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const pan = lerp(f, 0, dur, 0, -900, (t) => t);
  const colors = ["#EADCC4", "#D9C2A0", "#C9D2C4", "#E2CFAE"];
  return (
    <AbsoluteFill style={{background: "#3A2E4A"}}>
      <Cam dur={dur} from={1.04} to={1.04}>
        <Svg>
          <DuskSky width={W} height={H} id="ph" sunY={700} sunX={900} />
          <g transform={`translate(${pan} 0)`}>
            {colors.map((c, i) => (
              <g key={i}>
                <House x={300 + i * 560} y={1060} w={480} s={1} color={c} lit={0.7} seed={`ph${i}`} />
                <Lantern x={80 + i * 560} y={560} s={0.8} frame={f} seed={i} color={i % 2 ? TK.lantern : "#E8A23A"} />
              </g>
            ))}
          </g>
          <Ground y={1060} color="#7A6470" />
          <Dog x={540} y={1200} pose="walk" scale={0.75} frame={f} walkSpeed={1.1} ear={0.3} headTilt={6} />
        </Svg>
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 11. Evening trains: one after another pulls in while he watches the doors ----------
export const EveningTrains: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const cycle = 70;
  const k = (f % cycle) / cycle;
  const trainX = k < 0.4 ? lerp(k, 0, 0.4, 1600, 540, easeOut) : k > 0.75 ? lerp(k, 0.75, 1, 540, -600) : 540;
  return (
    <AbsoluteFill style={{background: "#2A2350"}}>
      <Cam dur={dur} from={1.0} to={1.08} dx={-20}>
        <Svg>
          <DuskSky width={W} height={H} id="et" sunY={700} sunX={820} night={0} />
          <Pole x={120} y={1000} h={760} />
          <TrainCar x={trainX} y={980} s={1.1} door={k > 0.42 && k < 0.7 ? 1 : 0} color={Math.floor(f / cycle) % 2 ? TK.trainBrown : TK.trainGreen} />
          <rect x={0} y={970} width={W} height={H - 970} fill="#6E5A66" stroke={INK} strokeWidth={6} />
          <rect x={0} y={970} width={W} height={18} fill="#E8D27A" />
          <CrowdBand y={1150} width={W} frame={f} color="#2E2440" speed={1.5} seed="et" />
          <Dog x={300} y={1220} pose="sit" scale={0.78} frame={f} look={1} headTilt={-6} ear={k > 0.42 && k < 0.7 ? 1 : 0.4} blink={blinkAt(f, 6)} />
          <Lantern x={900} y={380} frame={f} seed={3} />
        </Svg>
        <Glow x={540} y={760} r={420} color="#FFD58A" intensity={0.3} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};
