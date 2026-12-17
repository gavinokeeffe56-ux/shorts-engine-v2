import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {fonts, palette} from "../style/theme";

export type CaptionToken = {text: string; start: number; end: number; key?: boolean};

// One word (or short phrase) at a time, big and centred in the lower third,
// white with a heavy black stroke; key words in warm gold. Pops in on each word.
export const Captions: React.FC<{tokens: CaptionToken[]; top?: number}> = ({tokens, top = 1220}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const tok = tokens.find((w) => t >= w.start && t < w.end);
  if (!tok) return null;
  const local = frame - Math.round(tok.start * fps);
  return (
    <AbsoluteFill style={{pointerEvents: "none"}}>
      <div
        style={{
          position: "absolute",
          top,
          left: 60,
          right: 60,
          textAlign: "center",
          fontFamily: fonts.caption,
          fontWeight: 900,
          fontSize: tok.text.length > 12 ? 96 : 118,
          lineHeight: 1.05,
          letterSpacing: -1,
          textTransform: "uppercase",
          color: tok.key ? palette.gold : palette.white,
          WebkitTextStroke: "16px #0B0B0B",
          paintOrder: "stroke fill",
          textShadow: "0 10px 0 rgba(0,0,0,0.45)",
          scale: interpolate(local, [0, tok.key ? 5 : 4], [tok.key ? 1.4 : 0.82, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.2, 1.6, 0.4, 1),
          }),
          rotate: tok.key ? `${interpolate(local, [0, 6], [-4, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})}deg` : "0deg",
          translate: interpolate(local, [0, 4], ["0px 18px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {tok.text}
      </div>
    </AbsoluteFill>
  );
};

// Small diagram card at the top of frame for numbers, dates and comparisons.
export const TopCard: React.FC<{lines: string[]; from: number; dur: number}> = ({lines, from, dur}) => {
  const frame = useCurrentFrame() - from;
  if (frame < 0 || frame > dur) return null;
  const inOut = interpolate(frame, [0, 7, dur - 6, dur], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  return (
    <div
      style={{
        position: "absolute",
        top: 190,
        left: "50%",
        translate: `-50% ${(1 - inOut) * -40}px`,
        opacity: inOut,
        background: "rgba(14,16,14,0.82)",
        border: `4px solid ${palette.gold}`,
        borderRadius: 26,
        padding: "22px 44px",
        textAlign: "center",
        boxShadow: "0 14px 40px rgba(0,0,0,0.5)",
      }}
    >
      <div style={{fontFamily: fonts.label, fontWeight: 900, fontSize: Math.min(lines[0].length <= 3 ? 150 : 64, Math.floor(880 / (lines[0].length * 0.8))), lineHeight: 1.1, color: palette.gold, letterSpacing: 3, whiteSpace: "nowrap"}}>{lines[0]}</div>
      {lines[1] && (
        <div style={{fontFamily: fonts.caption, fontWeight: 800, fontSize: Math.min(34, Math.floor(900 / (lines[1].length * 0.72))), color: palette.white, marginTop: 6, letterSpacing: 2, whiteSpace: "nowrap"}}>
          {lines[1]}
        </div>
      )}
    </div>
  );
};
