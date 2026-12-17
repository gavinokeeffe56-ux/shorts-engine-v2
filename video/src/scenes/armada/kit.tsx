import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from "remotion";
import {noise2D} from "@remotion/noise";
import {VIDEO} from "../../style/theme";

export const W = VIDEO.width;
export const H = VIDEO.height;
export const FPS = VIDEO.fps;
export const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
export const easeInOut = Easing.bezier(0.45, 0, 0.55, 1);

export type SceneProps = {dur: number; beats: Record<string, number>};

export const lerp = (f: number, a: number, b: number, from: number, to: number, easing = easeInOut) =>
  interpolate(f, [a, b], [from, to], {...clamp, easing});

// Slow camera move over a layer: push in (scale), drift (x, y), optional handheld shake.
export const Cam: React.FC<{
  children: React.ReactNode;
  dur: number;
  from?: number;
  to?: number;
  dx?: number;
  dy?: number;
  shake?: number;
  origin?: string;
}> = ({children, dur, from = 1, to = 1.08, dx = 0, dy = 0, shake = 0, origin = "50% 50%"}) => {
  const f = useCurrentFrame();
  const s = lerp(f, 0, dur, from, to);
  const sx = shake ? noise2D("cx", f / 6, 0) * shake : 0;
  const sy = shake ? noise2D("cy", f / 6, 3) * shake : 0;
  return (
    <AbsoluteFill
      style={{
        scale: s,
        transformOrigin: origin,
        translate: `${lerp(f, 0, dur, 0, dx) + sx}px ${lerp(f, 0, dur, 0, dy) + sy}px`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: "absolute", inset: 0}}>
    {children}
  </svg>
);

// Wind streaks: white speed lines sweeping across.
export const WindLines: React.FC<{frame: number; dir?: 1 | -1; count?: number; opacity?: number; y0?: number; y1?: number}> = ({
  frame,
  dir = 1,
  count = 14,
  opacity = 0.7,
  y0 = 200,
  y1 = 1500,
}) => (
  <g opacity={opacity}>
    {new Array(count).fill(0).map((_, i) => {
      const y = y0 + ((i * 137) % (y1 - y0));
      const speed = 38 + (i % 5) * 9;
      const len = 180 + (i % 4) * 90;
      const x = ((frame * speed + i * 311) % (W + len * 2)) - len;
      const xx = dir === 1 ? x : W - x;
      const wob = Math.sin(frame / 5 + i) * 10;
      return (
        <path
          key={i}
          d={`M ${xx} ${y} q ${(len / 2) * dir} ${-18 + wob} ${len * dir} 0`}
          stroke="#F4F8FF"
          strokeWidth={6}
          strokeLinecap="round"
          fill="none"
          opacity={0.35 + (i % 3) * 0.2}
        />
      );
    })}
  </g>
);
