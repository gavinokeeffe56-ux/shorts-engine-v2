import React from "react";
import {AbsoluteFill, interpolate, random, useCurrentFrame} from "remotion";
import {Character, blinkAt, breathe, walkPose, type Outfit} from "../../components/Character";
import {Clouds, DawnSky, Embers, Flame, Galleon, NightSky, SeaLayer, Splash} from "../../components/Sea";
import {ParchmentMap} from "../../components/ParchmentMap";
import {Glow, PaperTexture, Vignette} from "../../components/Finish";
import {INK, palette} from "../../style/theme";
import {Cam, FPS, H, Svg, W, clamp, easeOut, lerp, type SceneProps} from "./kit";

export const SPANISH_ADMIRAL: Outfit = {coat: "#7A1F1A", coatTrim: "#4A120E", ruff: true, beard: "pointed", hat: "plumed", hatColor: "#1A1A1A"};
export const SPANISH_SOLDIER: Outfit = {coat: "#B8862E", coatTrim: "#7A1F1A", hat: "morion", beard: "mustache"};
export const SPANISH_SAILOR: Outfit = {coat: "#8A3A2A", coatTrim: "#5A2418", hat: "sailorCap", hatColor: "#7A1F1A"};
export const ENGLISH_SAILOR: Outfit = {coat: palette.hero, coatTrim: "#1D4E85", hat: "sailorCap", hatColor: "#2A3A5A", beard: "full"};

// ---------- 1. The fleet at night ----------
export const FleetIntro: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: palette.night}}>
      <Cam dur={dur} from={1} to={1.14} dx={-30} dy={20}>
        <Svg>
          <NightSky frame={f} width={W} height={H} />
          <SeaLayer frame={f} y={1040} amp={8} len={60} speed={0.04} color="#1D4468" width={W} height={H} />
          {new Array(11).fill(0).map((_, i) => (
            <Galleon key={i} x={20 + i * 105} y={1030 + Math.abs(i - 5) * 7} scale={0.2} frame={f} seed={i} dim={0.85} />
          ))}
          <SeaLayer frame={f} y={1120} amp={14} len={80} speed={0.05} color="#1A3D5E" width={W} height={H} highlight="#5D7EA6" />
          <Galleon x={230} y={1170} scale={0.55} frame={f} seed={11} dim={0.6} />
          <Galleon x={840} y={1200} scale={0.6} frame={f} seed={12} dim={0.6} />
          <SeaLayer frame={f} y={1300} amp={22} len={110} speed={0.06} color="#163654" width={W} height={H} highlight="#7FA0C8" />
          <Galleon x={500} y={1430} scale={1.2} frame={f} seed={13} dim={0.25} />
          <SeaLayer frame={f} y={1560} amp={30} len={140} speed={0.075} color="#112B45" width={W} height={H} highlight="#9DB8D8" foam />
        </Svg>
        <Glow x={320} y={1360} r={150} color="#F6C15E" intensity={0.55} />
      </Cam>
      <Vignette strength={0.7} />
    </AbsoluteFill>
  );
};

// ---------- 2. Fire ships (the teaser) ----------
export const FireTeaser: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const drift = interpolate(f, [0, dur], [0, -170], clamp);
  return (
    <AbsoluteFill style={{background: palette.night}}>
      <Cam dur={dur} from={1.06} to={1} shake={3}>
        <Svg>
          <NightSky frame={f + 200} width={W} height={H} moonX={200} moonY={360} id="ft" />
          <SeaLayer frame={f} y={1000} amp={10} len={70} speed={0.04} color="#1D3F60" width={W} height={H} />
          <Galleon x={180} y={1010} scale={0.4} frame={f} seed={21} dim={0.75} />
          <Galleon x={420} y={1000} scale={0.35} frame={f} seed={22} dim={0.75} />
          <SeaLayer frame={f} y={1120} amp={16} len={90} speed={0.05} color="#18385A" width={W} height={H} highlight="#C97A3A" />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${drift * (1 + i * 0.3)} 0)`}>
              <Galleon x={760 + i * 150} y={1180 + i * 150} scale={0.5 + i * 0.18} frame={f} seed={30 + i} dim={0.95} burning={1} spanish={false} flag="none" />
            </g>
          ))}
          <SeaLayer frame={f} y={1560} amp={28} len={140} speed={0.07} color="#10283F" width={W} height={H} highlight="#E39A4E" />
          <Embers frame={f} x={900 + drift} y={1300} spread={520} count={60} seed="fs" />
        </Svg>
        <Glow x={880 + drift * 1.3} y={1200} r={600} color="#FF8A2A" intensity={0.6} />
        <Glow x={980 + drift * 1.6} y={1560} r={420} color="#FFB347" intensity={0.45} />
      </Cam>
      <Vignette strength={0.75} />
    </AbsoluteFill>
  );
};

// ---------- 3. The admiral's cabin, lightning on "weather" ----------
export const StormCabin: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const strike = 9;
  const flash = interpolate(f, [strike, strike + 2, strike + 5, strike + 8, strike + 14], [0, 1, 0.2, 0.7, 0], clamp);
  const shocked = f >= strike;
  const swing = Math.sin(f / 9) * (shocked ? 9 : 4);
  const punch = interpolate(f, [strike, strike + 6], [1, 1.2], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: palette.woodDark}}>
      <AbsoluteFill style={{scale: punch * lerp(f, 0, dur, 1, 1.05), transformOrigin: "50% 40%"}}>
        <Svg>
          {new Array(10).fill(0).map((_, i) => (
            <rect key={i} x={i * 108} y={0} width={108} height={1400} fill={i % 2 ? "#4E321D" : "#573822"} stroke="#2A190C" strokeWidth={4} />
          ))}
          <rect x={0} y={0} width={W} height={90} fill="#2E1D10" />
          <rect x={300} y={330} width={480} height={360} rx={24} fill={flash > 0.3 ? "#C9D6F0" : "#0F1B2E"} stroke={INK} strokeWidth={8} />
          {flash > 0.3 && <path d="M 600 340 L 560 450 L 600 450 L 540 600" stroke="#FFFFFF" strokeWidth={10} fill="none" strokeLinejoin="round" />}
          {new Array(26).fill(0).map((_, i) => {
            const x = 310 + ((i * 37 + f * 9) % 460);
            const y = 340 + ((i * 53 + f * 31) % 330);
            return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 34} stroke="#9FB4D8" strokeWidth={3} opacity={0.6} />;
          })}
          <line x1={540} y1={330} x2={540} y2={690} stroke={INK} strokeWidth={8} />
          <line x1={300} y1={510} x2={780} y2={510} stroke={INK} strokeWidth={8} />
          <rect x={0} y={1400} width={W} height={H - 1400} fill="#2C1B0E" />
          <g transform={`rotate(${swing} 540 90)`}>
            <line x1={540} y1={90} x2={540} y2={430} stroke={INK} strokeWidth={6} />
            <path d="M 500 430 L 580 430 L 568 520 L 512 520 Z" fill="#3A2A1A" stroke={INK} strokeWidth={6} />
            <rect x={516} y={442} width={48} height={66} rx={10} fill={palette.gold} />
          </g>
          <Character
            x={540}
            y={1600}
            scale={2.4}
            expression={shocked ? "shocked" : "determined"}
            blink={shocked ? 0 : blinkAt(f, 20)}
            look={shocked ? -0.8 : 0}
            pose={{
              armFrontUpper: shocked ? 128 : 25,
              armFrontLower: shocked ? -48 : 35,
              armBackUpper: shocked ? -128 : -25,
              armBackLower: shocked ? 48 : -15,
              headTilt: shocked ? -6 : 0,
              bob: breathe(f) + (shocked ? interpolate(f, [strike, strike + 4], [0, -24], clamp) : 0),
            }}
            outfit={SPANISH_ADMIRAL}
          />
          <rect x={120} y={1240} width={840} height={40} rx={12} fill="#6A4426" stroke={INK} strokeWidth={6} />
          <rect x={180} y={1280} width={30} height={240} fill="#4A2E1A" stroke={INK} strokeWidth={5} />
          <rect x={870} y={1280} width={30} height={240} fill="#4A2E1A" stroke={INK} strokeWidth={5} />
          <path d="M 560 1240 L 600 1196 L 860 1196 L 880 1240 Z" fill={palette.parchment} stroke={INK} strokeWidth={5} />
          <rect x={250} y={1150} width={34} height={90} rx={6} fill="#F3E7CC" stroke={INK} strokeWidth={5} />
          <Flame x={267} y={1150} size={26} frame={f} seed={77} />
        </Svg>
        <Glow x={540 + swing * 7} y={500} r={620} color="#F6B94E" intensity={0.5} />
        <Glow x={267} y={1130} r={170} color="#FFD27A" intensity={0.6} />
      </AbsoluteFill>
      <Vignette strength={0.9} cy="40%" />
      <AbsoluteFill style={{background: "#DDE8FF", opacity: flash * 0.55, mixBlendMode: "screen"}} />
    </AbsoluteFill>
  );
};

// ---------- 4. 130 ships pop into the crescent formation ----------
const TopDownShip: React.FC<{x: number; y: number; s: number; rot: number}> = ({x, y, s, rot}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M 0 -34 Q 14 -10 12 22 L -12 22 Q -14 -10 0 -34 Z" fill="#5A3A22" stroke={INK} strokeWidth={4} />
    <rect x={-18} y={-12} width={36} height={8} rx={3} fill="#EFE3C4" stroke={INK} strokeWidth={3} />
    <rect x={-15} y={6} width={30} height={7} rx={3} fill="#EFE3C4" stroke={INK} strokeWidth={3} />
    <line x1={-6} y1={-12} x2={6} y2={-4} stroke={palette.crimson} strokeWidth={3} />
  </g>
);

export const ShipCounter: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const rows = [28, 32, 34, 36];
  const ships: {x: number; y: number; order: number}[] = [];
  rows.forEach((n, r) => {
    const rad = 430 + r * 95;
    for (let i = 0; i < n; i++) {
      const a = (-74 + (148 * i) / (n - 1)) * (Math.PI / 180);
      const x = 540 + Math.sin(a) * rad;
      const y = 1500 - Math.cos(a) * rad * 0.9;
      ships.push({x, y, order: Math.abs(i - (n - 1) / 2) / ((n - 1) / 2) + r * 0.08 + random(`o${r}${i}`) * 0.08});
    }
  });
  const reveal = interpolate(f, [2, 36], [0, 1.2], clamp);
  return (
    <AbsoluteFill style={{background: "#0F2A3A"}}>
      <Cam dur={dur} from={1.12} to={1} dy={-30}>
        <Svg>
          <defs>
            <radialGradient id="seaTop" cx="50%" cy="55%" r="70%">
              <stop offset="0" stopColor="#1F4F66" />
              <stop offset="1" stopColor="#0A1C28" />
            </radialGradient>
          </defs>
          <rect width={W} height={H} fill="url(#seaTop)" />
          {new Array(60).fill(0).map((_, i) => {
            const x = (random(`wx${i}`) * W + f * 0.6) % W;
            const y = random(`wy${i}`) * H;
            return <path key={i} d={`M ${x} ${y} q 14 -8 28 0 q 14 8 28 0`} stroke="#6FA2BC" strokeWidth={3} fill="none" opacity={0.3} />;
          })}
          {ships.map((s, i) => {
            const k = Math.max(0, Math.min(1, (reveal - s.order) * 6));
            if (k <= 0) return null;
            const pop = k < 1 ? 0.4 + 0.8 * Math.sin(k * Math.PI * 0.6) : 1;
            return <TopDownShip key={i} x={s.x} y={s.y - f * 0.5} s={pop * 1.05} rot={(s.x - 540) * 0.02} />;
          })}
        </Svg>
      </Cam>
      <Vignette strength={0.7} />
    </AbsoluteFill>
  );
};

// ---------- 5. Nearly 30,000 men: soldiers marching to the ships ----------
export const Crowd: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const helmetRows = [0, 1, 2, 3];
  return (
    <AbsoluteFill style={{background: "#2B3A62"}}>
      <Cam dur={dur} from={1} to={1.07} dx={-20}>
        <Svg>
          <DawnSky frame={f} width={W} height={H} sunY={880} />
          {/* harbour masts on the horizon */}
          {new Array(14).fill(0).map((_, i) => (
            <g key={i} opacity={0.75}>
              <line x1={40 + i * 76} y1={900} x2={40 + i * 76} y2={720 - (i % 3) * 40} stroke="#3A2A3A" strokeWidth={6} />
              <line x1={20 + i * 76} y1={780 - (i % 3) * 30} x2={60 + i * 76} y2={780 - (i % 3) * 30} stroke="#3A2A3A" strokeWidth={5} />
            </g>
          ))}
          <rect x={0} y={900} width={W} height={H - 900} fill="#6B5A4A" />
          {/* distant ranks: a sea of helmets bobbing */}
          {helmetRows.map((r) =>
            new Array(30).fill(0).map((_, i) => {
              const x = ((i * 40 + r * 17 + f * (1.2 + r * 0.3)) % (W + 80)) - 40;
              const y = 960 + r * 34 + Math.abs(Math.sin((f + i * 3) / 4)) * -4;
              return (
                <g key={`${r}-${i}`}>
                  <line x1={x + 6} y1={y - 4} x2={x + 6} y2={y - 70} stroke="#3A2E26" strokeWidth={3} />
                  <path d={`M ${x - 14} ${y} Q ${x} ${y - 26} ${x + 14} ${y} Z`} fill="#9AA3A8" stroke={INK} strokeWidth={3} />
                  <rect x={x - 10} y={y} width={20} height={22} fill={r % 2 ? "#7A1F1A" : "#B8862E"} />
                </g>
              );
            }),
          )}
          {/* middle rank */}
          {new Array(7).fill(0).map((_, i) => {
            const x = ((i * 170 + f * 3.2) % (W + 200)) - 100;
            return (
              <g key={`m${i}`}>
                <line x1={x - 20} y1={1260} x2={x + 40} y2={940} stroke="#4A3524" strokeWidth={7} />
                <Character x={x} y={1290} scale={0.48} pose={walkPose(f, 1, i * 5)} outfit={SPANISH_SOLDIER} expression="determined" blink={blinkAt(f, i * 13)} />
              </g>
            );
          })}
          {/* front rank */}
          {new Array(4).fill(0).map((_, i) => {
            const x = ((i * 330 + f * 5.5) % (W + 360)) - 180;
            return (
              <g key={`f${i}`}>
                <line x1={x - 30} y1={1720} x2={x + 70} y2={1160} stroke="#4A3524" strokeWidth={12} />
                <path d={`M ${x + 70} 1160 l -14 -40 l 24 8 Z`} fill="#B8C0C4" stroke={INK} strokeWidth={4} />
                <Character x={x} y={1760} scale={0.95} pose={walkPose(f, 1.1, i * 9)} outfit={SPANISH_SOLDIER} expression={i % 2 ? "determined" : "neutral"} blink={blinkAt(f, i * 29)} />
              </g>
            );
          })}
        </Svg>
        <Glow x={734} y={880} r={500} color="#FFC070" intensity={0.35} />
      </Cam>
      <Vignette strength={0.65} />
    </AbsoluteFill>
  );
};

// ---------- 6. The plan, on the map ----------
export const MapPlan: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const flanders = beats.flanders ?? dur * 0.45;
  const invade = beats.invade ?? dur * 0.8;
  const progress = interpolate(f, [4, flanders], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: palette.parchment}}>
      <Cam dur={dur} from={1} to={1.28} origin="50% 38%">
        <ParchmentMap
          width={W}
          height={H}
          frame={f}
          bounds={[
            [-9.2, 42.8],
            [8.2, 56],
          ]}
          route={[
            [-8.4, 43.4],
            [-7.2, 46],
            [-5.6, 48.7],
            [-4.6, 49.8],
            [-2, 50.2],
            [0.4, 50.55],
            [1.7, 51.0],
          ]}
          progress={progress}
          pins={[{at: [1.85, 50.95], label: "Calais", appearAt: 0.97}]}
          pinProgress={progress}
          labels={[
            {text: "ENGLAND", at: [-1.7, 52.7]},
            {text: "FRANCE", at: [2.4, 47.6]},
            {text: "SPAIN", at: [-5, 43.3]},
            {text: "FLANDERS", at: [4.1, 51.75], size: 34},
            {text: "Channel", at: [-2.6, 49.75], size: 36, italic: true},
          ]}
          icons={[{at: [3.7, 50.3], kind: "army", t: interpolate(f, [flanders, flanders + 8], [0, 1], clamp)}]}
          arrows={[{from: [3.2, 50.75], to: [0.7, 51.45], progress: interpolate(f, [invade, invade + 12], [0, 1], {...clamp, easing: easeOut}), bend: -0.35}]}
        />
      </Cam>
      <PaperTexture opacity={0.22} seed={7} />
    </AbsoluteFill>
  );
};

// ---------- 7. The army in Flanders isn't ready ----------
export const ParmaNotReady: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const shrug = lerp(f, 6, 14, 0, 1);
  return (
    <AbsoluteFill style={{background: "#9DB3C4"}}>
      <Cam dur={dur} from={1.05} to={1.12} dx={20}>
        <Svg>
          <defs>
            <linearGradient id="flSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#7E97AD" />
              <stop offset="1" stopColor="#D5DCD6" />
            </linearGradient>
          </defs>
          <rect width={W} height={H} fill="url(#flSky)" />
          <Clouds frame={f} width={W} y={280} colors={["#B9C6CF", "#CCD5DA"]} opacity={0.9} />
          {/* windmill */}
          <g transform="translate(190 900)">
            <path d="M -50 0 L -36 -220 L 36 -220 L 50 0 Z" fill="#8A6A4A" stroke={INK} strokeWidth={6} />
            <path d="M -42 -220 L 0 -270 L 42 -220 Z" fill="#5A3A22" stroke={INK} strokeWidth={6} />
            <g transform={`translate(0 -230) rotate(${f * 1.6})`}>
              {[0, 90, 180, 270].map((a) => (
                <g key={a} transform={`rotate(${a})`}>
                  <line x1={0} y1={0} x2={0} y2={-200} stroke={INK} strokeWidth={8} />
                  <rect x={4} y={-196} width={44} height={150} fill="#EFE7D4" stroke={INK} strokeWidth={5} />
                </g>
              ))}
              <circle r={14} fill={INK} />
            </g>
          </g>
          <rect x={0} y={900} width={W} height={60} fill="#7C8F72" />
          <SeaLayer frame={f} y={930} amp={6} len={60} speed={0.04} color="#6E8796" width={W} height={1000} />
          <rect x={0} y={1000} width={W} height={H - 1000} fill="#C9B48A" />
          {/* unfinished barge: bare ribs on blocks */}
          <g transform="translate(720 1230)">
            <rect x={-260} y={40} width={60} height={40} fill="#6A4426" stroke={INK} strokeWidth={5} />
            <rect x={200} y={40} width={60} height={40} fill="#6A4426" stroke={INK} strokeWidth={5} />
            <path d="M -280 40 L 280 40" stroke={INK} strokeWidth={14} />
            {new Array(9).fill(0).map((_, i) => (
              <path key={i} d={`M ${-240 + i * 60} 40 Q ${-250 + i * 60} -80 ${-220 + i * 60} -150`} stroke="#8A6A4A" strokeWidth={14} fill="none" strokeLinecap="round" />
            ))}
            {new Array(9).fill(0).map((_, i) => (
              <path key={`o${i}`} d={`M ${-240 + i * 60} 40 Q ${-250 + i * 60} -80 ${-220 + i * 60} -150`} stroke={INK} strokeWidth={4} fill="none" transform="translate(8 0)" />
            ))}
            <path d="M -270 -20 L 250 -20" stroke="#8A6A4A" strokeWidth={18} />
            <path d="M -270 -20 L 250 -20" stroke={INK} strokeWidth={4} transform="translate(0 10)" />
          </g>
          {/* idle soldiers dozing */}
          <Character x={860} y={1480} scale={0.75} facing={-1} blink={1} expression="neutral" outfit={SPANISH_SOLDIER} pose={{bodyLean: -8, headTilt: 14, armFrontUpper: -10, armBackUpper: 10, bob: breathe(f) * 2}} />
          <Character x={1000} y={1520} scale={0.8} facing={-1} blink={blinkAt(f, 40) || 0.6} expression="neutral" outfit={SPANISH_SOLDIER} pose={{bodyLean: -14, headTilt: -10}} />
          {/* the commander, shrugging */}
          <Character
            x={360}
            y={1760}
            scale={1.7}
            facing={1}
            expression={shrug > 0.5 ? "sad" : "neutral"}
            blink={blinkAt(f, 10)}
            look={0.4}
            pose={{
              armFrontUpper: 20 + shrug * 45,
              armFrontLower: -shrug * 95,
              armBackUpper: -20 - shrug * 45,
              armBackLower: shrug * 95,
              headTilt: shrug * 10,
              bob: breathe(f) - shrug * 10,
            }}
            outfit={{coat: "#2F5A3A", coatTrim: "#1E3A26", beard: "full", hat: "plumed", hatColor: "#2A2A2A", ruff: true}}
          />
        </Svg>
      </Cam>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};

// ---------- 8. Anchor drops off Calais ----------
const Anchor: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <circle cx={0} cy={-80} r={16} fill="none" strokeWidth={9} />
    <rect x={-50} y={-66} width={100} height={14} rx={6} fill="#5A3A22" />
    <rect x={-9} y={-64} width={18} height={130} fill="#3E4448" />
    <path d="M -70 20 Q -60 74 0 72 Q 60 74 70 20 L 82 34 L 74 6 L 56 18 Q 50 52 0 52 Q -50 52 -56 18 L -74 6 L -82 34 Z" fill="#3E4448" />
  </g>
);

export const AnchorDrop: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const start = beats.anchor ?? 12;
  const land = start + Math.round(0.45 * FPS);
  const ay = interpolate(f, [start, land], [1060, 1330], {...clamp, easing: (t) => t * t});
  const sunk = f > land;
  return (
    <AbsoluteFill style={{background: "#2B3A62"}}>
      <Cam dur={dur} from={1.04} to={1.12} dy={-20}>
        <Svg>
          <DawnSky frame={f} width={W} height={H} sunY={1000} />
          {/* Calais on the shore */}
          <g transform="translate(700 1150)" opacity={0.85}>
            <path d="M -200 0 L -200 -60 L -150 -60 L -150 -90 L -110 -90 L -110 -40 L -40 -40 L -40 -170 L -20 -210 L 0 -170 L 0 -50 L 80 -50 L 80 -80 L 140 -80 L 140 -30 L 300 -30 L 300 0 Z" fill="#4A3A4E" stroke={INK} strokeWidth={4} />
            {[-180, -130, 30, 100, 220].map((x) => (
              <rect key={x} x={x} y={-30} width={10} height={14} fill="#FFD27A" opacity={0.8} />
            ))}
          </g>
          <SeaLayer frame={f} y={1150} amp={6} len={70} speed={0.03} color="#5E6E92" width={W} height={H} />
          {new Array(6).fill(0).map((_, i) => (
            <Galleon key={i} x={560 + i * 95} y={1185 + (i % 2) * 14} scale={0.2} frame={f} seed={40 + i} dim={0.8} billow={0} />
          ))}
          <SeaLayer frame={f} y={1290} amp={14} len={100} speed={0.04} color="#3E557E" width={W} height={H} highlight="#E7A988" />
          {/* our ship's bow, big in the foreground */}
          <Galleon x={60} y={1320} scale={1.7} frame={f} seed={48} dim={0.3} billow={0} rough={0.5} />
          {/* the cable */}
          <line x1={410} y1={1010} x2={430} y2={sunk ? 1330 : ay - 80} stroke="#4A3524" strokeWidth={9} />
          {!sunk && <Anchor x={430} y={ay} s={1.1} />}
          <Splash x={430} y={1330} t={(f - land) / 22} size={1} />
          {sunk &&
            [0, 1, 2].map((k) => {
              const t = (f - land - k * 6) / 40;
              if (t <= 0 || t > 1) return null;
              return <ellipse key={k} cx={430} cy={1335} rx={40 + t * 260} ry={10 + t * 40} fill="none" stroke="#E8F0F6" strokeWidth={5} opacity={1 - t} />;
            })}
          <SeaLayer frame={f} y={1600} amp={26} len={150} speed={0.05} color="#2C4066" width={W} height={H} highlight="#F0B090" foam />
        </Svg>
      </Cam>
      <Vignette strength={0.65} />
    </AbsoluteFill>
  );
};

// ---------- 9. ...and waited ----------
export const Waiting: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const night = lerp(f, 0, dur, 0, 0.85);
  const tap = Math.max(0, Math.sin(f / 3)) * 14;
  return (
    <AbsoluteFill style={{background: "#2B3A62"}}>
      <Cam dur={dur} from={1.02} to={1.1}>
        <Svg>
          <DawnSky frame={f} width={W} height={H} sunY={interpolate(f, [0, dur], [1000, 1150])} />
          <g opacity={night}>
            <NightSky frame={f} width={W} height={H} moonX={850} moonY={380} id="wt" />
          </g>
          <SeaLayer frame={f} y={1050} amp={6} len={70} speed={0.03} color="#435478" width={W} height={H} />
          {new Array(9).fill(0).map((_, i) => (
            <Galleon key={i} x={40 + i * 120} y={1060 + Math.abs(i - 4) * 10} scale={0.22} frame={f} seed={60 + i} dim={0.85} billow={0} />
          ))}
          {/* deck and rail */}
          <rect x={0} y={1300} width={W} height={H - 1300} fill="#5A3A22" />
          {new Array(8).fill(0).map((_, i) => (
            <line key={i} x1={0} y1={1340 + i * 80} x2={W} y2={1340 + i * 80} stroke="#3A2414" strokeWidth={5} />
          ))}
          <rect x={0} y={1180} width={W} height={26} fill="#6A4426" stroke={INK} strokeWidth={6} />
          {new Array(10).fill(0).map((_, i) => (
            <rect key={i} x={30 + i * 110} y={1206} width={22} height={100} fill="#6A4426" stroke={INK} strokeWidth={5} />
          ))}
          <Character
            x={520}
            y={1760}
            scale={2.0}
            expression="thinking"
            blink={blinkAt(f, 30)}
            look={0.6}
            holding="hourglass"
            frame={f}
            pose={{
              armFrontUpper: 70,
              armFrontLower: 60,
              armBackUpper: -10,
              armBackLower: -40,
              legFrontLower: -tap * 0.6,
              headTilt: 6 + Math.sin(f / 20) * 3,
              bob: breathe(f),
            }}
            outfit={SPANISH_ADMIRAL}
          />
        </Svg>
        <Glow x={850} y={380} r={300} color="#FFF4D6" intensity={night * 0.3} />
      </Cam>
      <Vignette strength={0.75} />
    </AbsoluteFill>
  );
};

// ---------- 10. The English pack old ships with tar and gunpowder ----------
export const EnglishLoad: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: palette.night}}>
      <Cam dur={dur} from={1} to={1.08} dx={-30}>
        <Svg>
          <NightSky frame={f + 500} width={W} height={H} moonX={260} moonY={330} id="el" />
          <SeaLayer frame={f} y={1100} amp={8} len={70} speed={0.04} color="#1D3F60" width={W} height={H} />
          <Galleon x={800} y={1160} scale={0.95} frame={f} seed={70} dim={0.55} spanish={false} flag="england" billow={0.1} rough={0.6} />
          {/* quay */}
          <rect x={0} y={1300} width={W} height={H - 1300} fill="#3E342C" />
          {new Array(9).fill(0).map((_, i) => (
            <line key={i} x1={i * 130} y1={1300} x2={i * 130 - 60} y2={H} stroke="#2A221C" strokeWidth={5} />
          ))}
          {/* gangplank */}
          <path d="M 520 1320 L 720 1150 L 750 1170 L 560 1330 Z" fill="#6A4426" stroke={INK} strokeWidth={5} />
          {/* lantern post */}
          <line x1={140} y1={1310} x2={140} y2={980} stroke={INK} strokeWidth={12} />
          <rect x={112} y={980} width={56} height={70} rx={8} fill={palette.gold} stroke={INK} strokeWidth={6} />
          {/* stacked barrels */}
          {[[880, 1520], [990, 1520], [935, 1400]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <path d="M -50 -64 Q -60 0 -50 64 L 50 64 Q 60 0 50 -64 Z" fill="#7A5230" stroke={INK} strokeWidth={5} />
              <line x1={-55} y1={-30} x2={55} y2={-30} stroke={INK} strokeWidth={6} />
              <line x1={-55} y1={30} x2={55} y2={30} stroke={INK} strokeWidth={6} />
            </g>
          ))}
          {[0, 1, 2].map((i) => {
            const x = ((f * 5 + i * 300) % 900) - 120;
            const carry = {...walkPose(f, 1, i * 7), armFrontUpper: 70, armFrontLower: 30, armBackUpper: 60, armBackLower: 30};
            return (
              <Character key={i} x={x} y={1620 + i * 40} scale={0.95 + i * 0.08} pose={carry} holding="barrel" frame={f} expression="determined" blink={blinkAt(f, i * 17)} outfit={ENGLISH_SAILOR} />
            );
          })}
        </Svg>
        <Glow x={140} y={1015} r={340} color="#F6C15E" intensity={0.6} />
      </Cam>
      <Vignette strength={0.8} />
    </AbsoluteFill>
  );
};
