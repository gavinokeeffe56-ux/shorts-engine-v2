import React, {useMemo} from "react";
import {AbsoluteFill, Easing, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig, type CalculateMetadataFunction} from "remotion";
import {Audio} from "@remotion/media";
import {Captions, TopCard} from "../components/Captions";
import {Grain} from "../components/Finish";
import {VIDEO} from "../style/theme";
import {VO_OFFSET, resolveTimeline, type EpisodeProps} from "../engine/timeline";
import {SCENES} from "./registry";
import "../style/fonts";

const OVERLAP = 3; // frames the incoming shot overlaps the outgoing one during the whip
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

// Whip-pan entrance, alternating direction so cuts don't feel mechanical.
const WhipIn: React.FC<{dir: number; kind: string; children: React.ReactNode}> = ({dir, kind, children}) => {
  const f = useCurrentFrame();
  if (dir === 0 || kind === "cut") return <AbsoluteFill>{children}</AbsoluteFill>;
  if (kind === "zoom") {
    return (
      <AbsoluteFill
        style={{
          scale: interpolate(f, [0, 7], [1.35, 1], {...clamp, easing: Easing.bezier(0.2, 0.8, 0.2, 1)}),
          filter: `blur(${interpolate(f, [0, 6], [18, 0], clamp)}px)`,
          opacity: interpolate(f, [0, 3], [0, 1], clamp),
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }
  if (kind === "slide") dir = 3;
  const from = dir === 1 ? "1080px 0px" : dir === 2 ? "-1080px 0px" : "0px 1920px";
  return (
    <AbsoluteFill
      style={{
        translate: interpolate(f, [0, 6], [from, "0px 0px"], {...clamp, easing: Easing.bezier(0.2, 0.8, 0.2, 1)}),
        filter: `blur(${interpolate(f, [0, 6], [26, 0], clamp)}px)`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

// Every gold keyword lands with a quick camera punch-in that settles over ~6 frames,
// plus a light grade (contrast, saturation) over the whole picture.
const GRADES: Record<string, {filter: string; tint?: string; blend?: string; amount?: number}> = {
  classic: {filter: "contrast(1.06) saturate(1.1)"},
  noir: {filter: "contrast(1.2) saturate(0.55) brightness(0.96)", tint: "#13305A", blend: "soft-light", amount: 0.35},
  sepia: {filter: "sepia(0.38) contrast(1.06) saturate(0.95)", tint: "#C9A26A", blend: "multiply", amount: 0.12},
  vivid: {filter: "contrast(1.1) saturate(1.32)"},
  dusk: {filter: "contrast(1.05) saturate(1.12)", tint: "linear-gradient(180deg, #7A3FA0 0%, #FF8A4A 100%)", blend: "soft-light", amount: 0.3},
};

const GradeOverlay: React.FC<{grade: string}> = ({grade}) => {
  const g = GRADES[grade] ?? GRADES.classic;
  if (!g.tint) return null;
  return <AbsoluteFill style={{background: g.tint, mixBlendMode: g.blend as React.CSSProperties["mixBlendMode"], opacity: g.amount, pointerEvents: "none"}} />;
};

const BeatPunch: React.FC<{keyFrames: number[]; grade: string; strength: number; children: React.ReactNode}> = ({keyFrames, grade, strength, children}) => {
  const f = useCurrentFrame();
  let k = 0;
  for (const kf of keyFrames) if (f >= kf && f < kf + 24) k += Math.exp(-(f - kf) / 5);
  const scale = 1 + Math.min(1.4, k) * 0.035 * strength;
  return (
    <AbsoluteFill style={{scale, filter: (GRADES[grade] ?? GRADES.classic).filter}}>
      {children}
    </AbsoluteFill>
  );
};

// A short white flash on every whip cut sells the impact of the transition.
const CutFlash: React.FC<{cutFrames: number[]; strength?: number}> = ({cutFrames, strength = 1}) => {
  const f = useCurrentFrame();
  const d = cutFrames.map((c) => f - c).find((x) => x >= -1 && x < 4);
  if (d === undefined) return null;
  const o = interpolate(d, [-1, 0, 3], [0, 0.32 * strength, 0], clamp);
  return <AbsoluteFill style={{background: "#FFF6E0", opacity: o, mixBlendMode: "screen", pointerEvents: "none"}} />;
};

const src = (p: string) => (p.startsWith("http") ? p : staticFile(p));

export const calculateEpisodeMetadata: CalculateMetadataFunction<EpisodeProps> = ({props}) => {
  const {total} = resolveTimeline(props.storyboard, props.words);
  return {durationInFrames: Math.ceil(total * VIDEO.fps), fps: VIDEO.fps, width: VIDEO.width, height: VIDEO.height};
};

export const Episode: React.FC<EpisodeProps> = ({storyboard, words, audio}) => {
  const {fps, durationInFrames} = useVideoConfig();
  const tl = useMemo(() => resolveTimeline(storyboard, words), [storyboard, words]);
  const style = storyboard.style ?? {};
  const music = storyboard.music;
  const speechEndF = Math.round(tl.speechEnd * fps);
  const keyFrames = useMemo(() => tl.tokens.filter((t) => t.key).map((t) => Math.round(t.start * fps)), [tl, fps]);
  const cutFrames = useMemo(() => tl.shots.slice(1).filter((s) => s.whip).map((s) => Math.round(s.start * fps)), [tl, fps]);

  return (
    <AbsoluteFill style={{background: "#000"}}>
      <BeatPunch keyFrames={keyFrames} grade={style.grade ?? "classic"} strength={style.punch ?? 1}>
      {tl.shots.map((s, i) => {
        const Scene = SCENES[s.scene];
        if (!Scene) throw new Error(`Unknown scene ${s.scene}`);
        const from = Math.max(0, Math.round(s.start * fps) - (i ? OVERLAP : 0));
        const to = Math.round(s.end * fps);
        const dur = Math.max(1, to - from);
        const beats = Object.fromEntries(Object.entries(s.beats).map(([k, v]) => [k, Math.round(v * fps) + (i ? OVERLAP : 0)]));
        return (
          <Sequence key={i} from={from} durationInFrames={i === tl.shots.length - 1 ? durationInFrames - from : dur + OVERLAP} layout="absolute-fill" name={s.scene}>
            <WhipIn dir={s.whip ? (i % 3) + 1 : 0} kind={style.transition ?? "whip"}>
              <Scene dur={dur} beats={beats} />
            </WhipIn>
          </Sequence>
        );
      })}
      </BeatPunch>
      <GradeOverlay grade={style.grade ?? "classic"} />
      <CutFlash cutFrames={cutFrames} strength={style.transition === "cut" ? 1.6 : 1} />
      {tl.shots.map((s, i) =>
        s.card ? (
          <TopCard key={`c${i}`} variant={style.cards ?? "gold"} lines={s.card} from={Math.round(s.start * fps) + 4} dur={Math.round((s.end - s.start) * fps) - 6} />
        ) : null,
      )}
      <Grain opacity={0.1} />
      <Captions tokens={tl.tokens} variant={style.captions ?? "pop"} />

      {audio.vo ? (
        <Sequence from={Math.round(VO_OFFSET * fps)} name="voiceover">
          <Audio src={src(audio.vo)} />
        </Sequence>
      ) : null}
      {audio.lib.music && music ? (
        <Audio
          src={src(audio.lib.music)}
          loop
          volume={(f) => {
            const base = music.volume ?? 0.16;
            const end = music.endVolume ?? base * 2;
            const fadeIn = interpolate(f, [0, 8], [0, 1], clamp);
            const swell = interpolate(f, [speechEndF - 6, speechEndF + 10], [base, end], clamp);
            const fadeOut = interpolate(f, [durationInFrames - 30, durationInFrames - 1], [1, 0], clamp);
            return swell * fadeIn * fadeOut;
          }}
        />
      ) : null}
      {tl.cues.map((c, i) =>
        audio.lib[c.id] ? (
          <Sequence key={`s${i}`} from={Math.round(c.time * fps)} name={`sfx ${c.id}`}>
            <Audio src={src(audio.lib[c.id])} volume={c.volume} />
          </Sequence>
        ) : null,
      )}
    </AbsoluteFill>
  );
};
