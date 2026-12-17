import React, {useMemo} from "react";
import {AbsoluteFill, Easing, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig, type CalculateMetadataFunction} from "remotion";
import {Audio} from "@remotion/media";
import {Captions, TopCard} from "../components/Captions";
import {Grain} from "../components/Finish";
import {VIDEO} from "../style/theme";
import {VO_OFFSET, resolveTimeline, type EpisodeProps} from "../engine/timeline";
import type {SceneProps} from "./armada/kit";
import * as A from "./armada/ScenesA";
import * as B from "./armada/ScenesB";
import "../style/fonts";

const SCENES: Record<string, React.FC<SceneProps>> = {...(A as unknown as Record<string, React.FC<SceneProps>>), ...(B as unknown as Record<string, React.FC<SceneProps>>)};

const OVERLAP = 3; // frames the incoming shot overlaps the outgoing one during the whip
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

// Whip-pan entrance, alternating direction so cuts don't feel mechanical.
const WhipIn: React.FC<{dir: number; children: React.ReactNode}> = ({dir, children}) => {
  const f = useCurrentFrame();
  if (dir === 0) return <AbsoluteFill>{children}</AbsoluteFill>;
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

const src = (p: string) => (p.startsWith("http") ? p : staticFile(p));

export const calculateEpisodeMetadata: CalculateMetadataFunction<EpisodeProps> = ({props}) => {
  const {total} = resolveTimeline(props.storyboard, props.words);
  return {durationInFrames: Math.ceil(total * VIDEO.fps), fps: VIDEO.fps, width: VIDEO.width, height: VIDEO.height};
};

export const Episode: React.FC<EpisodeProps> = ({storyboard, words, audio}) => {
  const {fps, durationInFrames} = useVideoConfig();
  const tl = useMemo(() => resolveTimeline(storyboard, words), [storyboard, words]);
  const music = storyboard.music;
  const speechEndF = Math.round(tl.speechEnd * fps);

  return (
    <AbsoluteFill style={{background: "#000"}}>
      {tl.shots.map((s, i) => {
        const Scene = SCENES[s.scene];
        if (!Scene) throw new Error(`Unknown scene ${s.scene}`);
        const from = Math.max(0, Math.round(s.start * fps) - (i ? OVERLAP : 0));
        const to = Math.round(s.end * fps);
        const dur = Math.max(1, to - from);
        const beats = Object.fromEntries(Object.entries(s.beats).map(([k, v]) => [k, Math.round(v * fps) + (i ? OVERLAP : 0)]));
        return (
          <Sequence key={i} from={from} durationInFrames={i === tl.shots.length - 1 ? durationInFrames - from : dur + OVERLAP} layout="absolute-fill" name={s.scene}>
            <WhipIn dir={s.whip ? (i % 3) + 1 : 0}>
              <Scene dur={dur} beats={beats} />
            </WhipIn>
          </Sequence>
        );
      })}
      {tl.shots.map((s, i) =>
        s.card ? (
          <TopCard key={`c${i}`} lines={s.card} from={Math.round(s.start * fps) + 4} dur={Math.round((s.end - s.start) * fps) - 6} />
        ) : null,
      )}
      <Grain opacity={0.1} />
      <Captions tokens={tl.tokens} />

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
