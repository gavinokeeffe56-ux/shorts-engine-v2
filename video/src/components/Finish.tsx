import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";

// Film grain: animated SVG turbulence, re-seeded every frame, blended over the image.
export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.09}) => {
  const frame = useCurrentFrame();
  const id = "grain";
  return (
    <AbsoluteFill style={{pointerEvents: "none", mixBlendMode: "overlay", opacity}}>
      <svg width="100%" height="100%">
        <filter id={id}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="2"
            seed={frame % 12}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${id})`} />
      </svg>
    </AbsoluteFill>
  );
};

// Deep circular vignette, the Edison-short signature.
export const Vignette: React.FC<{strength?: number; cx?: string; cy?: string}> = ({
  strength = 0.85,
  cx = "50%",
  cy = "45%",
}) => (
  <AbsoluteFill
    style={{
      pointerEvents: "none",
      background: `radial-gradient(ellipse 75% 55% at ${cx} ${cy}, rgba(0,0,0,0) 35%, rgba(5,6,5,${
        strength * 0.6
      }) 72%, rgba(3,4,3,${strength}) 100%)`,
    }}
  />
);

// Paper texture: low-frequency mottling that keeps flat colour from looking digital.
export const PaperTexture: React.FC<{opacity?: number; seed?: number}> = ({
  opacity = 0.18,
  seed = 3,
}) => (
  <AbsoluteFill style={{pointerEvents: "none", mixBlendMode: "multiply", opacity}}>
    <svg width="100%" height="100%">
      <filter id={`paper-${seed}`}>
        <feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="4" seed={seed} />
        <feColorMatrix
          type="matrix"
          values="0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.28  0 0 0 1.4 -0.35"
        />
      </filter>
      <rect width="100%" height="100%" filter={`url(#paper-${seed})`} />
    </svg>
  </AbsoluteFill>
);

// Warm light pool (lamp, fire): additive glow layer.
export const Glow: React.FC<{
  x: number;
  y: number;
  r: number;
  color: string;
  intensity?: number;
}> = ({x, y, r, color, intensity = 0.8}) => (
  <div
    style={{
      position: "absolute",
      left: x - r,
      top: y - r,
      width: r * 2,
      height: r * 2,
      borderRadius: "50%",
      background: `radial-gradient(circle, ${color} 0%, rgba(0,0,0,0) 70%)`,
      opacity: intensity,
      mixBlendMode: "screen",
      pointerEvents: "none",
    }}
  />
);
