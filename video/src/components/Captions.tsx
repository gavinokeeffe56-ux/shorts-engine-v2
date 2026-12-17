import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {fonts, palette} from "../style/theme";

export type CaptionToken = {text: string; start: number; end: number; key?: boolean; parts?: {text: string; key: boolean}[]};
export type CaptionVariant = "pop" | "chunk" | "boxed";

// One word (or short phrase) at a time, big and centred in the lower third,
// white with a heavy black stroke; key words in warm gold. Pops in on each word.
export const Captions: React.FC<{tokens: CaptionToken[]; top?: number; variant?: CaptionVariant}> = ({tokens, top = 1220, variant = "pop"}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const tok = tokens.find((w) => t >= w.start && t < w.end);
  if (!tok) return null;
  const local = frame - Math.round(tok.start * fps);
  if (variant !== "pop") return <ChunkCaption tok={tok} local={local} top={top} boxed={variant === "boxed"} />;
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

// Two-to-three word captions with the keyword picked out: "chunk" is stroked text,
// "boxed" sits on a dark rounded plate (reads well over busy, bright scenes).
const ChunkCaption: React.FC<{tok: CaptionToken; local: number; top: number; boxed: boolean}> = ({tok, local, top, boxed}) => {
  const rise = interpolate(local, [0, 4], [14, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.2, 1.4, 0.4, 1)});
  const op = interpolate(local, [0, 2], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const parts = tok.parts ?? [{text: tok.text, key: !!tok.key}];
  return (
    <AbsoluteFill style={{pointerEvents: "none"}}>
      <div style={{position: "absolute", top: top + 20, left: 70, right: 70, display: "flex", justifyContent: "center", opacity: op, translate: `0px ${rise}px`}}>
        <div
          style={{
            fontFamily: fonts.caption,
            fontWeight: 900,
            fontSize: boxed ? 74 : 88,
            lineHeight: 1.12,
            textAlign: "center",
            textTransform: "uppercase",
            color: palette.white,
            padding: boxed ? "14px 30px 18px" : 0,
            background: boxed ? "rgba(12,12,12,0.8)" : "transparent",
            borderRadius: boxed ? 22 : 0,
            WebkitTextStroke: boxed ? "0px" : "13px #0B0B0B",
            paintOrder: "stroke fill",
            textShadow: boxed ? "none" : "0 8px 0 rgba(0,0,0,0.45)",
          }}
        >
          {parts.map((p, i) => (
            <span
              key={i}
              style={{
                color: p.key ? (boxed ? "#141210" : palette.gold) : palette.white,
                background: p.key && boxed ? palette.gold : "transparent",
                borderRadius: 10,
                padding: p.key && boxed ? "0 10px" : 0,
                display: "inline-block",
                scale: p.key ? interpolate(local, [0, 5], [1.25, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.2, 1.6, 0.4, 1)}) : 1,
                marginRight: i < parts.length - 1 ? "0.28em" : 0,
              }}
            >
              {p.text}
            </span>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Small diagram card at the top of frame for numbers, dates and comparisons.
export type CardVariant = "gold" | "parchment" | "stamp";
export const TopCard: React.FC<{lines: string[]; from: number; dur: number; variant?: CardVariant}> = ({lines, from, dur, variant = "gold"}) => {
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
        background: variant === "gold" ? "rgba(14,16,14,0.82)" : variant === "parchment" ? palette.parchment : "rgba(255,250,240,0.93)",
        border: variant === "gold" ? `4px solid ${palette.gold}` : variant === "parchment" ? `5px solid ${palette.inkBrown}` : `7px double ${palette.crimson}`,
        borderRadius: variant === "stamp" ? 10 : 26,
        rotate: variant === "parchment" ? "-1.5deg" : variant === "stamp" ? "-4deg" : "0deg",
        padding: "22px 44px",
        textAlign: "center",
        boxShadow: "0 14px 40px rgba(0,0,0,0.5)",
      }}
    >
      <div style={{fontFamily: fonts.label, fontWeight: 900, fontSize: Math.min(lines[0].length <= 3 ? 150 : 64, Math.floor(880 / (lines[0].length * 0.8))), lineHeight: 1.1, color: variant === "gold" ? palette.gold : variant === "parchment" ? palette.inkBrown : palette.crimson, letterSpacing: 3, whiteSpace: "nowrap"}}>{lines[0]}</div>
      {lines[1] && (
        <div style={{fontFamily: fonts.caption, fontWeight: 800, fontSize: Math.min(34, Math.floor(900 / (lines[1].length * 0.72))), color: variant === "gold" ? palette.white : variant === "parchment" ? palette.inkBrown : palette.crimson, marginTop: 6, letterSpacing: 2, whiteSpace: "nowrap"}}>
          {lines[1]}
        </div>
      )}
    </div>
  );
};
