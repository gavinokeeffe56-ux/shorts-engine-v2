import React from "react";
import {AbsoluteFill, interpolate, random, useCurrentFrame} from "remotion";
import {Character, breathe, panicPose} from "../../components/Character";
import {
  CannonBlast,
  Clouds,
  DawnSky,
  Embers,
  Flame,
  Galleon,
  Lightning,
  NightSky,
  Rain,
  SeaLayer,
  Smoke,
  Splash,
  StormSky,
} from "../../components/Sea";
import {ParchmentMap} from "../../components/ParchmentMap";
import {Medal3D} from "../../components/Medal3D";
import {TopCard} from "../../components/Captions";
import {Glow, PaperTexture, Vignette} from "../../components/Finish";
import {INK, palette} from "../../style/theme";
import {Cam, FPS, H, Svg, W, WindLines, clamp, easeOut, lerp, type SceneProps} from "./kit";
import {SPANISH_SAILOR} from "./ScenesA";

// ---------- 11. Set them on fire, let the wind carry them in ----------
export const Ignite: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const fire = beats.fire ?? 10;
  const wind = beats.wind ?? dur * 0.5;
  const wide = interpolate(f, [wind - 3, wind + 4], [0, 1], clamp);
  const grow = interpolate(f, [fire, fire + 14], [0, 1], {...clamp, easing: easeOut});
  const torchX = interpolate(f, [0, fire], [980, 640], {...clamp, easing: easeOut});
  const drift = interpolate(f, [wind, dur], [0, -220], clamp);
  return (
    <AbsoluteFill style={{background: palette.night}}>
      {/* close-up: torch to tar-soaked sail */}
      <AbsoluteFill style={{opacity: 1 - wide}}>
        <Cam dur={dur} from={1.05} to={1.15} shake={grow * 5}>
          <Svg>
            <rect width={W} height={H} fill="#0D1522" />
            {/* sail canvas filling the frame */}
            <path d="M 80 300 Q 540 250 1000 300 Q 1060 900 1000 1500 Q 540 1560 80 1500 Q 140 900 80 300 Z" fill="#6E5A40" stroke={INK} strokeWidth={8} />
            <path d="M 300 320 Q 340 900 300 1480" stroke="#000" strokeOpacity={0.15} strokeWidth={30} fill="none" />
            <path d="M 700 320 Q 760 900 700 1480" stroke="#000" strokeOpacity={0.15} strokeWidth={30} fill="none" />
            {/* tar streaks */}
            {new Array(7).fill(0).map((_, i) => (
              <path key={i} d={`M ${180 + i * 120} 500 q 20 200 -10 420`} stroke="#1A1410" strokeWidth={22} strokeLinecap="round" opacity={0.7} />
            ))}
            {grow > 0 && (
              <g>
                <Smoke x={540} y={700} frame={f} seed="ig" scale={1.6 * grow} color="#1A1612" />
                {[
                  [380, 1200, 260],
                  [620, 1160, 340],
                  [820, 1240, 220],
                  [500, 1000, 200],
                  [740, 960, 180],
                ].map(([x, y, s], i) => (
                  <Flame key={i} x={x} y={y + (1 - grow) * 200} size={s * grow} frame={f} seed={200 + i} />
                ))}
              </g>
            )}
            {/* the torch, held from bottom right */}
            <g transform={`translate(${torchX} ${1360 - (1 - grow) * 30}) rotate(-35)`}>
              <rect x={-14} y={0} width={28} height={520} rx={10} fill="#6A4426" stroke={INK} strokeWidth={6} />
              <circle cx={0} cy={300} r={34} fill={palette.skin} stroke={INK} strokeWidth={6} />
              <Flame x={0} y={6} size={90} frame={f} seed={190} />
            </g>
            <Embers frame={f} x={560} y={1200} spread={700} count={Math.round(70 * grow)} seed="ig" />
          </Svg>
          <Glow x={torchX - 40} y={1280} r={320} color="#FFB347" intensity={0.55} />
          <Glow x={600} y={1050} r={760} color="#FF7A1A" intensity={0.65 * grow} />
        </Cam>
      </AbsoluteFill>
      {/* wide: fire ships riding wind and tide into the anchored fleet */}
      {wide > 0 && (
        <AbsoluteFill style={{opacity: wide}}>
          <Cam dur={dur} from={1.04} to={1}>
            <Svg>
              <NightSky frame={f + 900} width={W} height={H} moonX={900} moonY={300} id="ig" />
              <SeaLayer frame={f} y={980} amp={8} len={70} speed={0.04} color="#1D3F60" width={W} height={H} />
              {new Array(8).fill(0).map((_, i) => (
                <Galleon key={i} x={40 + i * 90} y={985 + Math.abs(i - 3) * 6} scale={0.22} frame={f} seed={80 + i} dim={0.8} billow={0} />
              ))}
              <SeaLayer frame={f} y={1120} amp={16} len={90} speed={0.06} color="#18385A" width={W} height={H} highlight="#C97A3A" />
              {[0, 1, 2, 3].map((i) => (
                <g key={i} transform={`translate(${drift * (1 + i * 0.25)} 0)`}>
                  <Galleon x={700 + i * 170} y={1160 + i * 120} scale={0.38 + i * 0.12} frame={f} seed={90 + i} dim={0.95} burning={1} spanish={false} flag="none" billow={-0.7} />
                </g>
              ))}
              <SeaLayer frame={f} y={1600} amp={28} len={140} speed={0.08} color="#10283F" width={W} height={H} highlight="#E39A4E" />
              <WindLines frame={f} dir={-1} opacity={0.55} y0={500} y1={1500} />
            </Svg>
            <Glow x={950 + drift} y={1300} r={650} color="#FF8A2A" intensity={0.55} />
          </Cam>
        </AbsoluteFill>
      )}
      <Vignette strength={0.75} />
    </AbsoluteFill>
  );
};

// ---------- 12. Not one Spanish ship caught fire ----------
export const ZeroBurned: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const drift = interpolate(f, [0, dur], [80, -260], clamp);
  return (
    <AbsoluteFill style={{background: palette.night}}>
      <Cam dur={dur} from={1.1} to={1}>
        <Svg>
          <NightSky frame={f + 1300} width={W} height={H} moonX={160} moonY={420} id="zb" />
          <SeaLayer frame={f} y={1060} amp={10} len={70} speed={0.04} color="#1D3F60" width={W} height={H} />
          <Galleon x={190} y={1110} scale={0.6} frame={f} seed={101} dim={0.45} />
          <Galleon x={860} y={1090} scale={0.55} frame={f} seed={102} dim={0.45} />
          <SeaLayer frame={f} y={1200} amp={14} len={90} speed={0.05} color="#18385A" width={W} height={H} highlight="#C97A3A" />
          <Galleon x={520} y={1330} scale={0.9} frame={f} seed={103} dim={0.3} />
          <g transform={`translate(${drift} 0)`}>
            <Galleon x={700} y={1560} scale={0.7} frame={f} seed={104} dim={0.95} burning={1} spanish={false} flag="none" billow={-0.6} />
          </g>
          <SeaLayer frame={f} y={1640} amp={26} len={140} speed={0.07} color="#10283F" width={W} height={H} highlight="#E39A4E" foam />
          <Embers frame={f} x={700 + drift} y={1450} spread={400} count={40} seed="zb" />
        </Svg>
        <Glow x={700 + drift} y={1400} r={600} color="#FF8A2A" intensity={0.55} />
      </Cam>
      <Vignette strength={0.75} />
    </AbsoluteFill>
  );
};

// ---------- 13. Panic did the job ----------
export const Panic: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const panic = beats.panic ?? 20;
  const chaos = interpolate(f, [panic - 4, panic + 4], [0.4, 1], clamp);
  const runners = [0, 1, 2, 3, 4];
  return (
    <AbsoluteFill style={{background: "#2A120A"}}>
      <Cam dur={dur} from={1.05} to={1.12} shake={6 + chaos * 8}>
        <Svg>
          <defs>
            <linearGradient id="pnSky" x1="1" y1="0" x2="0" y2="0">
              <stop offset="0" stopColor="#E0702A" />
              <stop offset="0.5" stopColor="#5A2414" />
              <stop offset="1" stopColor="#1A0C08" />
            </linearGradient>
          </defs>
          <rect width={W} height={H} fill="url(#pnSky)" />
          {/* rigging silhouettes */}
          <line x1={300} y1={0} x2={300} y2={1300} stroke="#120806" strokeWidth={26} />
          <line x1={120} y1={300} x2={560} y2={300} stroke="#120806" strokeWidth={18} />
          <path d="M 130 310 Q 330 520 550 310" fill="#3A2016" stroke="#120806" strokeWidth={8} />
          <line x1={300} y1={0} x2={980} y2={1250} stroke="#120806" strokeWidth={5} />
          <line x1={300} y1={0} x2={-40} y2={1250} stroke="#120806" strokeWidth={5} />
          <Smoke x={950} y={1000} frame={f} seed="pn" scale={1.5} color="#1E0E08" />
          {/* deck */}
          <rect x={0} y={1250} width={W} height={H - 1250} fill="#5A3A22" />
          {new Array(8).fill(0).map((_, i) => (
            <line key={i} x1={0} y1={1290 + i * 80} x2={W} y2={1290 + i * 80} stroke="#3A2414" strokeWidth={5} />
          ))}
          {/* the captain shouting orders */}
          <Character
            x={560}
            y={1580}
            scale={1.45}
            facing={1}
            expression="angry"
            talk={0.4 + 0.6 * Math.abs(Math.sin(f / 2.5))}
            look={0.8}
            pose={{armFrontUpper: 100, armFrontLower: -10, armBackUpper: -30, armBackLower: -60, bodyLean: 6, bob: breathe(f)}}
            outfit={{coat: "#7A1F1A", coatTrim: "#4A120E", beard: "pointed", hat: "captain", hatColor: "#1A1A1A", ruff: true}}
          />
          {runners.map((i) => {
            const speed = (9 + i * 2.5) * (0.6 + chaos * 0.6);
            const x = W + 200 - ((f * speed + i * 260) % (W + 500));
            const y = 1660 + (i % 3) * 90;
            return (
              <Character key={i} x={x} y={y} scale={0.85 + (i % 2) * 0.2} facing={-1} expression="scared" pose={panicPose(f, i * 5)} outfit={SPANISH_SAILOR} />
            );
          })}
          <Embers frame={f} x={800} y={1300} spread={900} count={70} seed="pe" />
        </Svg>
        <Glow x={1000} y={900} r={800} color="#FF7A1A" intensity={0.45 + 0.1 * Math.sin(f / 3)} />
      </Cam>
      <Vignette strength={0.8} />
    </AbsoluteFill>
  );
};

// ---------- 14. Cut the cables, flee into the dark ----------
export const AxeCut: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const cut = beats.cut ?? 8;
  const fled = beats.fled ?? dur * 0.55;
  const chop = interpolate(f, [cut - 6, cut], [0, 1], {...clamp, easing: (t) => t * t});
  const snapped = f >= cut;
  const recoil = interpolate(f, [cut, cut + 10], [0, 1], {...clamp, easing: easeOut});
  const wide = interpolate(f, [fled - 3, fled + 4], [0, 1], clamp);
  const flee = interpolate(f, [fled, dur], [0, 1], clamp);
  // rope runs from the bollard (bottom left) up to the hawse (top right), cut at C
  const C = {x: 640, y: 1150};
  return (
    <AbsoluteFill style={{background: "#140C08"}}>
      <AbsoluteFill style={{opacity: 1 - wide}}>
        <Cam dur={dur} from={1.04} to={1.1} shake={snapped ? 10 * (1 - recoil) : 2}>
          <Svg>
            <rect width={W} height={H} fill="#24160E" />
            <rect x={0} y={1350} width={W} height={H - 1350} fill="#4A2E1A" />
            {new Array(6).fill(0).map((_, i) => (
              <line key={i} x1={0} y1={1390 + i * 90} x2={W} y2={1390 + i * 90} stroke="#2E1C10" strokeWidth={6} />
            ))}
            {/* hawse hole */}
            <ellipse cx={1020} cy={560} rx={80} ry={60} fill="#0A0604" stroke={INK} strokeWidth={8} />
            {/* bollard */}
            <rect x={150} y={1450} width={110} height={200} rx={20} fill="#3A2414" stroke={INK} strokeWidth={8} />
            {/* rope: two halves; after the cut they whip apart */}
            <path d={`M 205 1480 Q 420 ${1340 + recoil * 120} ${C.x - 10 - recoil * 180} ${C.y + recoil * 220}`} stroke="#B08A54" strokeWidth={46} fill="none" strokeLinecap="round" />
            <path d={`M 205 1480 Q 420 ${1340 + recoil * 120} ${C.x - 10 - recoil * 180} ${C.y + recoil * 220}`} stroke={INK} strokeWidth={6} strokeDasharray="20 24" fill="none" opacity={0.5} />
            <path d={`M ${C.x + 10 + recoil * 160} ${C.y - recoil * 260} Q 860 780 1010 580`} stroke="#B08A54" strokeWidth={46} fill="none" strokeLinecap="round" />
            <path d={`M ${C.x + 10 + recoil * 160} ${C.y - recoil * 260} Q 860 780 1010 580`} stroke={INK} strokeWidth={6} strokeDasharray="20 24" fill="none" opacity={0.5} />
            {snapped &&
              new Array(14).fill(0).map((_, i) => {
                const t = Math.min(1, (f - cut) / 14);
                const a = random(`ch${i}`) * Math.PI * 2;
                const d = 40 + random(`cd${i}`) * 260 * t;
                return <rect key={i} x={C.x + Math.cos(a) * d} y={C.y + Math.sin(a) * d} width={10} height={4 + random(`ch2${i}`) * 14} fill="#D8B47A" opacity={1 - t} transform={`rotate(${a * 57} ${C.x + Math.cos(a) * d} ${C.y + Math.sin(a) * d})`} />;
              })}
            {/* the sailor with the axe */}
            <Character
              x={330}
              y={1820}
              scale={2.1}
              facing={1}
              expression="determined"
              holding="axe"
              frame={f}
              pose={{
                armFrontUpper: 172 - chop * 120,
                armFrontLower: 10 + chop * 15,
                armBackUpper: -30,
                armBackLower: -50,
                bodyLean: chop * 12,
                bob: breathe(f),
              }}
              outfit={SPANISH_SAILOR}
            />
          </Svg>
          <Glow x={700} y={700} r={700} color="#FF8A3A" intensity={0.3} />
        </Cam>
      </AbsoluteFill>
      {wide > 0 && (
        <AbsoluteFill style={{opacity: wide}}>
          <Cam dur={dur} from={1} to={1.06}>
            <Svg>
              <NightSky frame={f} width={W} height={H} moonX={880} moonY={360} id="ax" />
              <SeaLayer frame={f} y={1060} amp={10} len={70} speed={0.05} color="#162F48" width={W} height={H} />
              {new Array(7).fill(0).map((_, i) => {
                const x = 160 + i * 130 - flee * (300 + i * 70);
                const s = 0.42 - flee * 0.18 + (i % 3) * 0.05;
                return <Galleon key={i} x={x} y={1090 + (i % 3) * 70 - flee * 40} scale={s} frame={f} seed={110 + i} dim={0.7 + flee * 0.25} billow={0.8} rough={1.5} />;
              })}
              <SeaLayer frame={f} y={1400} amp={24} len={120} speed={0.07} color="#0F2236" width={W} height={H} highlight="#4E6E96" />
              <g transform={`translate(${520 - flee * 120} 0)`}>
                <Galleon x={620} y={1520} scale={0.75} frame={f} seed={118} dim={0.95} burning={0.8} spanish={false} flag="none" />
              </g>
              <SeaLayer frame={f} y={1700} amp={30} len={150} speed={0.08} color="#0A1828" width={W} height={H} />
            </Svg>
            <Glow x={1140 - flee * 120} y={1430} r={460} color="#FF8A2A" intensity={0.4} />
          </Cam>
        </AbsoluteFill>
      )}
      <Vignette strength={0.85} />
    </AbsoluteFill>
  );
};

// ---------- 15. Dawn: the English guns ----------
export const DawnGuns: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const guns = beats.guns ?? dur * 0.6;
  const shots = [0, 5, 10, 17, 24, 30];
  const kick = shots.reduce((a, s) => a + Math.max(0, 1 - Math.abs(f - guns - s) / 4), 0);
  return (
    <AbsoluteFill style={{background: "#2B3A62"}}>
      <Cam dur={dur} from={1} to={1.1} dx={-20} shake={kick * 10}>
        <Svg>
          <DawnSky frame={f} width={W} height={H} sunY={960} />
          <SeaLayer frame={f} y={1000} amp={8} len={70} speed={0.04} color="#6B6E8E" width={W} height={H} />
          {/* the crescent, broken and scattered */}
          {[
            [120, 1010, 0.22, -6],
            [330, 1030, 0.26, 8],
            [520, 1000, 0.2, -10],
            [700, 1040, 0.3, 5],
            [900, 1015, 0.24, -4],
          ].map(([x, y, s, t], i) => (
            <Galleon key={i} x={x} y={y} scale={s} frame={f} seed={120 + i} dim={0.5} tilt={t} />
          ))}
          {shots.map((s, i) => (
            <Splash key={i} x={150 + ((i * 230) % 850)} y={1060} t={(f - guns - s - 12) / 20} size={0.5} />
          ))}
          <SeaLayer frame={f} y={1150} amp={14} len={90} speed={0.05} color="#555A80" width={W} height={H} highlight="#F3B58A" />
          <Galleon x={330} y={1420} scale={0.95} frame={f} seed={130} dim={0.15} spanish={false} flag="england" />
          <Galleon x={880} y={1560} scale={0.75} frame={f} seed={131} dim={0.15} spanish={false} flag="england" />
          {shots.slice(0, 4).map((s, i) => (
            <CannonBlast key={i} x={330 - 80 * 0.95 + i * 47} y={1450} t={(f - guns - s) / FPS} scale={0.9} />
          ))}
          {shots.slice(2).map((s, i) => (
            <CannonBlast key={`b${i}`} x={880 - 60 + i * 38} y={1585} t={(f - guns - s - 3) / FPS} scale={0.7} />
          ))}
          <SeaLayer frame={f} y={1680} amp={26} len={150} speed={0.06} color="#3E4570" width={W} height={H} highlight="#F3B58A" foam />
        </Svg>
        <Glow x={734} y={960} r={520} color="#FFC070" intensity={0.35} />
      </Cam>
      <Vignette strength={0.6} />
    </AbsoluteFill>
  );
};

// ---------- 16. Then the wind turned ----------
export const WindTurns: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const turn = lerp(f, 8, 20, 0, 1);
  const billow = 0.8 - turn * 1.7;
  return (
    <AbsoluteFill style={{background: "#55636E"}}>
      <Cam dur={dur} from={1.08} to={1} shake={3 + turn * 5}>
        <Svg>
          <defs>
            <linearGradient id="wtSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3A4752" />
              <stop offset="1" stopColor="#8D9AA2" />
            </linearGradient>
          </defs>
          <rect width={W} height={H} fill="url(#wtSky)" />
          <Clouds frame={f * (1 + turn * 3)} width={W} y={260} colors={["#2E3A44", "#3E4C57"]} opacity={0.9} count={4} />
          <SeaLayer frame={f} y={1100} amp={14} len={80} speed={0.06} color="#4C6070" width={W} height={H} />
          <Galleon x={540} y={1300} scale={1.25} frame={f} seed={140} dim={0.25} billow={billow} tilt={-turn * 9} rough={1.6} />
          <SeaLayer frame={f} y={1450} amp={30} len={120} speed={0.09} color="#3A4E5E" width={W} height={H} highlight="#C8D6DE" foam />
          <SeaLayer frame={f} y={1680} amp={40} len={160} speed={0.1} color="#2C3E4C" width={W} height={H} foam />
          <g opacity={1 - turn}>
            <WindLines frame={f} dir={1} opacity={0.6} />
          </g>
          <g opacity={turn}>
            <WindLines frame={f} dir={-1} opacity={0.85} count={22} />
          </g>
        </Svg>
      </Cam>
      <Vignette strength={0.7} />
    </AbsoluteFill>
  );
};

// ---------- 17. The long way home ----------
export const MapHome: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const progress = interpolate(f, [3, dur * 0.92], [0, 1], {...clamp, easing: (t) => t});
  const storm = (p: number) => interpolate(progress, [p, p + 0.08], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: palette.parchment}}>
      <Cam dur={dur} from={1.05} to={1.2} origin="40% 45%">
        <ParchmentMap
          width={W}
          height={H}
          frame={f}
          bounds={[
            [-13.5, 48.5],
            [6, 61],
          ]}
          route={[
            [2.1, 51.2],
            [2.9, 53.6],
            [1.6, 56.2],
            [-0.6, 58.6],
            [-2.9, 59.4],
            [-5.6, 59.1],
            [-8.6, 58.0],
            [-10.9, 56.0],
            [-11.6, 54.0],
            [-11.3, 52.2],
            [-10.6, 51.0],
            [-9.6, 49.2],
          ]}
          progress={progress}
          labels={[
            {text: "SCOTLAND", at: [-4.3, 57.1], size: 44},
            {text: "IRELAND", at: [-8.0, 53.2], size: 44},
            {text: "ENGLAND", at: [-1.6, 52.6], size: 44},
            {text: "North Sea", at: [3.4, 56.6], size: 36, italic: true},
          ]}
          icons={[
            {at: [-6.5, 60.1], kind: "storm", t: storm(0.45)},
            {at: [-12.2, 55.4], kind: "storm", t: storm(0.62)},
            {at: [-12.4, 52.9], kind: "storm", t: storm(0.75)},
            {at: [-10.0, 50.3], kind: "storm", t: storm(0.88)},
          ]}
        />
      </Cam>
      <PaperTexture opacity={0.22} seed={11} />
    </AbsoluteFill>
  );
};

// ---------- 18. Straight into the storms ----------
export const Storm: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const hit = beats.storms ?? 18;
  const flash = interpolate(f, [hit, hit + 2, hit + 5, hit + 8, hit + 16], [0, 1, 0.25, 0.8, 0], clamp);
  return (
    <AbsoluteFill style={{background: "#0B0F14"}}>
      <Cam dur={dur} from={1.1} to={1.02} shake={10}>
        <Svg>
          <StormSky frame={f} width={W} height={H} flash={flash} />
          <Lightning x={760} y={120} length={820} seed={3} opacity={flash} />
          <SeaLayer frame={f} y={1000} amp={40} len={90} speed={0.12} color="#22343E" width={W} height={H} foam />
          <Galleon x={220} y={1040} scale={0.4} frame={f} seed={150} dim={0.85} rough={3.5} tilt={10} />
          <SeaLayer frame={f} y={1250} amp={70} len={140} speed={0.14} color="#1B2B34" width={W} height={H} highlight="#9EB4C0" foam />
          <Galleon x={600} y={1330} scale={1.0} frame={f} seed={151} dim={0.45} rough={4} tilt={Math.sin(f / 9) * 10} billow={-0.6} />
          <SeaLayer frame={f} y={1520} amp={90} len={170} speed={0.16} color="#14222A" width={W} height={H} highlight="#B5C8D2" foam />
          <Rain frame={f} width={W} height={H} count={170} slant={-40} opacity={0.55} />
        </Svg>
      </Cam>
      <Vignette strength={0.85} />
    </AbsoluteFill>
  );
};

// ---------- 19. Wrecked on Ireland's coast ----------
export const Wreck: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const wave = (k: number) => ((f + k * 23) % 46) / 26;
  return (
    <AbsoluteFill style={{background: "#3A4650"}}>
      <Cam dur={dur} from={1} to={1.1} dx={-30} shake={3}>
        <Svg>
          <defs>
            <linearGradient id="wrSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2A333B" />
              <stop offset="1" stopColor="#6E7C84" />
            </linearGradient>
          </defs>
          <rect width={W} height={H} fill="url(#wrSky)" />
          <Clouds frame={f * 2} width={W} y={220} colors={["#252E35", "#34404A"]} opacity={0.9} count={4} />
          {/* cliffs */}
          <path d="M 640 1180 L 700 760 L 820 700 L 930 640 L 1100 620 L 1100 1200 Z" fill="#5B5F63" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <path d="M 690 800 L 820 700 L 930 640 L 1100 620 L 1100 680 L 930 700 L 820 760 Z" fill="#4E6B45" stroke={INK} strokeWidth={6} />
          <path d="M 760 900 L 820 1100 M 900 760 L 950 1000 M 1020 700 L 1040 900" stroke="#3E4246" strokeWidth={6} />
          <SeaLayer frame={f} y={1130} amp={22} len={80} speed={0.1} color="#33505E" width={W} height={H} foam />
          {/* rocks */}
          {[
            [300, 1380, 160],
            [520, 1420, 120],
            [120, 1450, 110],
            [700, 1400, 140],
          ].map(([x, y, r], i) => (
            <path key={i} d={`M ${x - r} ${y + 40} L ${x - r * 0.6} ${y - r * 0.6} L ${x} ${y - r} L ${x + r * 0.7} ${y - r * 0.5} L ${x + r} ${y + 40} Z`} fill="#4A4E52" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          ))}
          <Galleon x={420} y={1300} scale={1.0} frame={f} seed={160} dim={0.5} tilt={24} broken rough={0.4} billow={-0.3} />
          {[0, 1, 2].map((k) => (
            <Splash key={k} x={180 + k * 250} y={1440} t={wave(k)} size={0.9} />
          ))}
          <SeaLayer frame={f} y={1500} amp={40} len={140} speed={0.12} color="#2A4250" width={W} height={H} highlight="#C8D8E0" foam />
          {/* floating wreckage */}
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={120 + i * 230 + Math.sin(f / 10 + i) * 20} y={1600 + Math.sin(f / 8 + i) * 16} width={110} height={18} rx={6} fill="#5A3A22" stroke={INK} strokeWidth={4} transform={`rotate(${i * 17 - 20} ${170 + i * 230} 1610)`} />
          ))}
          <Rain frame={f} width={W} height={H} count={90} slant={-30} opacity={0.4} />
        </Svg>
      </Cam>
      <Vignette strength={0.75} />
    </AbsoluteFill>
  );
};

// ---------- 20. The medal: "He blew, and they were scattered" ----------
export const Medal: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const land = Math.max(24, (beats.blew ?? dur * 0.5) - 6);
  return (
    <AbsoluteFill style={{background: "radial-gradient(circle at 50% 40%, #3A2614 0%, #120A05 70%)"}}>
      <Svg>
        {new Array(40).fill(0).map((_, i) => {
          const x = random(`dm${i}`) * W;
          const y = (random(`dy${i}`) * H - f * (0.6 + random(`ds${i}`))) % H;
          return <circle key={i} cx={x} cy={y < 0 ? y + H : y} r={1.5 + random(`dr${i}`) * 3} fill="#FFE2A0" opacity={0.25 + 0.2 * Math.sin(f / 10 + i)} />;
        })}
      </Svg>
      <Glow x={540} y={760} r={620} color="#FFB347" intensity={0.25 + lerp(f, land, land + 12, 0, 0.2)} />
      <Medal3D landAt={land} inscription="FLAVIT ET DISSIPATI SVNT" year="1588" />
      <Vignette strength={0.7} cy="40%" />
      <TopCard lines={["FLAVIT ET DISSIPATI SUNT", "\u201CHE BLEW, AND THEY WERE SCATTERED\u201D"]} from={land + 4} dur={dur + 60} />
    </AbsoluteFill>
  );
};

