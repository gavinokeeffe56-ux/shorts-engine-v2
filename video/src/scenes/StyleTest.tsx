import React from "react";
import {AbsoluteFill, Easing, Sequence, interpolate, staticFile, useCurrentFrame} from "remotion";
import {Audio} from "@remotion/media";
import {Character, blinkAt, breathe} from "../components/Character";
import {Embers, Flame, Galleon, NightSky, SeaLayer} from "../components/Sea";
import {Captions, TopCard, type CaptionToken} from "../components/Captions";
import {ParchmentMap} from "../components/ParchmentMap";
import {Glow, Grain, PaperTexture, Vignette} from "../components/Finish";
import {INK, VIDEO, palette} from "../style/theme";
import "../style/fonts";

const {width: W, height: H} = VIDEO;
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

// Whip-pan entrance: the new shot slides in fast with motion blur.
const Shot: React.FC<{from: number; dur: number; children: React.ReactNode; whip?: boolean}> = ({from, dur, children, whip = true}) => (
  <Sequence from={from} durationInFrames={dur} layout="absolute-fill">
    <WhipIn whip={whip}>{children}</WhipIn>
  </Sequence>
);

const WhipIn: React.FC<{whip: boolean; children: React.ReactNode}> = ({whip, children}) => {
  const f = useCurrentFrame();
  if (!whip) return <AbsoluteFill>{children}</AbsoluteFill>;
  return (
    <AbsoluteFill
      style={{
        translate: interpolate(f, [0, 6], ["1080px 0px", "0px 0px"], {...clamp, easing: Easing.bezier(0.2, 0.8, 0.2, 1)}),
        filter: `blur(${interpolate(f, [0, 6], [26, 0], clamp)}px)`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

// ---------- Shot 1: the fleet at night ----------
const FleetShot: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: palette.night}}>
      <AbsoluteFill
        style={{
          scale: interpolate(f, [0, 95], [1.0, 1.12], {...clamp, easing: Easing.bezier(0.3, 0, 0.6, 1)}),
          translate: interpolate(f, [0, 95], ["0px 0px", "-30px 20px"], clamp),
        }}
      >
        <svg width={W} height={H}>
          <NightSky frame={f} width={W} height={H} />
          <SeaLayer frame={f} y={1040} amp={8} len={60} speed={0.04} color="#1D4468" width={W} height={H} />
          {/* distant crescent of ships on the horizon */}
          {new Array(9).fill(0).map((_, i) => (
            <Galleon key={i} x={60 + i * 120} y={1032 + Math.abs(i - 4) * 6} scale={0.22} frame={f} seed={i} dim={0.85} />
          ))}
          <SeaLayer frame={f} y={1120} amp={14} len={80} speed={0.05} color="#1A3D5E" width={W} height={H} highlight="#5D7EA6" />
          <Galleon x={250} y={1170} scale={0.55} frame={f} seed={11} dim={0.6} />
          <Galleon x={820} y={1200} scale={0.6} frame={f} seed={12} dim={0.6} />
          <SeaLayer frame={f} y={1300} amp={22} len={110} speed={0.06} color="#163654" width={W} height={H} highlight="#7FA0C8" />
          <Galleon x={520} y={1420} scale={1.15} frame={f} seed={13} dim={0.3} />
          <SeaLayer frame={f} y={1540} amp={30} len={140} speed={0.075} color="#112B45" width={W} height={H} highlight="#9DB8D8" />
        </svg>
        {/* lantern glow on the hero ship */}
        <Glow x={360} y={1360} r={140} color="#F6C15E" intensity={0.55} />
      </AbsoluteFill>
      <TopCard lines={["1588", "THE SPANISH ARMADA"]} from={10} dur={105} />
    </AbsoluteFill>
  );
};

// ---------- Shot 2: the route on the map ----------
const MapShot: React.FC = () => {
  const f = useCurrentFrame();
  const progress = interpolate(f, [3, 34], [0, 1], {...clamp, easing: Easing.bezier(0.45, 0, 0.55, 1)});
  return (
    <AbsoluteFill style={{background: palette.parchment}}>
      <AbsoluteFill
        style={{
          scale: interpolate(f, [0, 48], [1.0, 1.15], clamp),
          translate: interpolate(f, [0, 48], ["0px 60px", "-40px -80px"], clamp),
        }}
      >
        <ParchmentMap
          width={W}
          height={H}
          bounds={[
            [-11, 42.5],
            [8, 58.5],
          ]}
          route={[
            [-8.4, 43.4],
            [-7.5, 46.5],
            [-5.3, 49.6],
            [-3.5, 50.0],
            [-1.3, 50.4],
            [1.6, 50.95],
          ]}
          progress={progress}
          labels={[
            {text: "ENGLAND", at: [-1.6, 52.6]},
            {text: "FRANCE", at: [2.4, 47.4]},
            {text: "SPAIN", at: [-4.6, 42.9]},
            {text: "Atlantic", at: [-8.6, 48.4], size: 40, italic: true},
          ]}
          pins={[{at: [1.85, 50.95], label: "Calais", appearAt: 0.95}]}
          pinProgress={progress}
        />
      </AbsoluteFill>
      <PaperTexture opacity={0.22} seed={7} />
    </AbsoluteFill>
  );
};

// ---------- Shot 3: the fire ships ----------
const FireShot: React.FC = () => {
  const f = useCurrentFrame();
  const drift = interpolate(f, [0, 66], [0, -160], clamp);
  return (
    <AbsoluteFill style={{background: palette.night}}>
      <AbsoluteFill style={{scale: interpolate(f, [0, 66], [1.05, 1.0], clamp)}}>
        <svg width={W} height={H}>
          <NightSky frame={f + 200} width={W} height={H} moonX={200} moonY={360} />
          <SeaLayer frame={f} y={1000} amp={10} len={70} speed={0.04} color="#1D3F60" width={W} height={H} />
          <Galleon x={200} y={1010} scale={0.4} frame={f} seed={21} dim={0.75} />
          <Galleon x={420} y={1000} scale={0.35} frame={f} seed={22} dim={0.75} />
          <SeaLayer frame={f} y={1120} amp={16} len={90} speed={0.05} color="#18385A" width={W} height={H} highlight="#C97A3A" />
          {/* three fire ships drifting in from the right */}
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${drift * (1 + i * 0.3)} 0)`}>
              <Galleon x={760 + i * 150} y={1180 + i * 150} scale={0.5 + i * 0.18} frame={f} seed={30 + i} dim={0.95} burning={1} spanish={false} />
            </g>
          ))}
          <SeaLayer frame={f} y={1560} amp={28} len={140} speed={0.07} color="#10283F" width={W} height={H} highlight="#E39A4E" />
          <Embers frame={f} x={900 + drift} y={1300} spread={500} count={55} seed="fs" />
          <Flame x={1000 + drift * 1.6} y={1700} size={180} frame={f} seed={99} />
        </svg>
        <Glow x={880 + drift * 1.3} y={1200} r={560} color="#FF8A2A" intensity={0.55} />
        <Glow x={980 + drift * 1.6} y={1600} r={420} color="#FFB347" intensity={0.45} />
      </AbsoluteFill>
      <TopCard lines={["130 SHIPS vs 8", "FIRE SHIPS AT CALAIS"]} from={6} dur={58} />
    </AbsoluteFill>
  );
};

// ---------- Shot 4: the admiral's cabin, storm outside ----------
const CabinShot: React.FC = () => {
  const f = useCurrentFrame();
  const strike = 15; // lightning on "WEATHER"
  const flash = interpolate(f, [strike, strike + 2, strike + 5, strike + 8, strike + 14], [0, 1, 0.2, 0.7, 0], clamp);
  const shocked = f >= strike;
  const swing = Math.sin(f / 9) * (shocked ? 9 : 4);
  const punch = interpolate(f, [strike, strike + 6], [1, 1.22], {...clamp, easing: Easing.bezier(0.2, 1.4, 0.4, 1)});
  return (
    <AbsoluteFill style={{background: palette.woodDark}}>
      <AbsoluteFill style={{scale: punch, transformOrigin: "50% 40%"}}>
        <svg width={W} height={H}>
          {/* plank wall */}
          {new Array(10).fill(0).map((_, i) => (
            <rect key={i} x={i * 108} y={0} width={108} height={1400} fill={i % 2 ? "#4E321D" : "#573822"} stroke="#2A190C" strokeWidth={4} />
          ))}
          <rect x={0} y={0} width={W} height={90} fill="#2E1D10" />
          {/* stern window with storm and rain */}
          <g>
            <rect x={300} y={330} width={480} height={360} rx={24} fill={flash > 0.3 ? "#C9D6F0" : "#0F1B2E"} stroke={INK} strokeWidth={8} />
            {flash > 0.3 && <path d="M 600 340 L 560 450 L 600 450 L 540 600" stroke="#FFFFFF" strokeWidth={10} fill="none" strokeLinejoin="round" />}
            {new Array(26).fill(0).map((_, i) => {
              const x = 310 + ((i * 37 + f * 9) % 460);
              const y = 340 + ((i * 53 + f * 31) % 330);
              return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 34} stroke="#9FB4D8" strokeWidth={3} opacity={0.6} />;
            })}
            <line x1={540} y1={330} x2={540} y2={690} stroke={INK} strokeWidth={8} />
            <line x1={300} y1={510} x2={780} y2={510} stroke={INK} strokeWidth={8} />
          </g>
          {/* floor */}
          <rect x={0} y={1400} width={W} height={H - 1400} fill="#2C1B0E" />
          {/* hanging lamp */}
          <g transform={`rotate(${swing} 540 90)`}>
            <line x1={540} y1={90} x2={540} y2={430} stroke={INK} strokeWidth={6} />
            <path d="M 500 430 L 580 430 L 568 520 L 512 520 Z" fill="#3A2A1A" stroke={INK} strokeWidth={6} />
            <rect x={516} y={442} width={48} height={66} rx={10} fill={palette.gold} />
          </g>
          {/* the admiral */}
          <Character
            x={540}
            y={1560}
            scale={2.55}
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
            outfit={{coat: "#7A1F1A", coatTrim: "#4A120E", ruff: true, beard: "pointed", hat: "tudorCap", hatColor: "#1A1A1A"}}
          />
          {/* table with map and candle */}
          <rect x={120} y={1240} width={840} height={40} rx={12} fill="#6A4426" stroke={INK} strokeWidth={6} />
          <rect x={180} y={1280} width={30} height={240} fill="#4A2E1A" stroke={INK} strokeWidth={5} />
          <rect x={870} y={1280} width={30} height={240} fill="#4A2E1A" stroke={INK} strokeWidth={5} />
          <path d="M 560 1240 L 600 1196 L 860 1196 L 880 1240 Z" fill={palette.parchment} stroke={INK} strokeWidth={5} />
          <rect x={250} y={1150} width={34} height={90} rx={6} fill="#F3E7CC" stroke={INK} strokeWidth={5} />
        </svg>
        {/* lamp light pool */}
        <Glow x={540 + swing * 7} y={500} r={620} color="#F6B94E" intensity={0.5} />
        <Glow x={267} y={1140} r={160} color="#FFD27A" intensity={0.6} />
      </AbsoluteFill>
      <Vignette strength={0.9} cy="40%" />
      <AbsoluteFill style={{background: "#DDE8FF", opacity: flash * 0.55, mixBlendMode: "screen"}} />
    </AbsoluteFill>
  );
};

// Word timing measured from Harrison's take (sped up 8%), in seconds of video time.
// In production these come from whisper.cpp word timestamps.
const AUDIO_OFFSET = 0.25;
const words: CaptionToken[] = [
  ["IN", 0.3, 0.42],
  ["1588,", 0.42, 1.8, true],
  ["THE BIGGEST", 1.8, 2.46],
  ["FLEET", 2.46, 2.68, true],
  ["EUROPE", 2.68, 3.12],
  ["HAD EVER SEEN", 3.12, 3.98],
  ["SAILED", 3.98, 4.2],
  ["FOR ENGLAND.", 4.2, 5.26, true],
  ["IT LOST", 5.26, 5.82],
  ["TO EIGHT", 5.82, 6.38, true],
  ["BURNING SHIPS...", 6.38, 7.58],
  ["AND THE", 7.58, 8.08],
  ["WEATHER.", 8.08, 9.7, true],
].map(([text, s, e, key]) => ({text: text as string, start: s as number, end: e as number, key: Boolean(key)}));

export const StyleTest: React.FC<{audioSrc?: string; audioRate?: number}> = ({audioSrc, audioRate = 1}) => (
  <AbsoluteFill style={{background: "#000"}}>
    <Shot from={0} dur={122} whip={false}>
      <FleetShot />
    </Shot>
    <Shot from={119} dur={42}>
      <MapShot />
    </Shot>
    <Shot from={158} dur={72}>
      <FireShot />
    </Shot>
    <Shot from={227} dur={73}>
      <CabinShot />
    </Shot>
    <Grain opacity={0.1} />
    <Captions tokens={words} />
    {audioSrc ? (
      <Sequence from={Math.round(AUDIO_OFFSET * 30)}>
        <Audio src={audioSrc.startsWith("http") ? audioSrc : staticFile(audioSrc)} playbackRate={audioRate} />
      </Sequence>
    ) : null}
  </AbsoluteFill>
);
