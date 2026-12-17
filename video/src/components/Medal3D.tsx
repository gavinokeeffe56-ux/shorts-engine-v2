import React, {useEffect, useMemo, useState} from "react";
import {ThreeCanvas} from "@remotion/three";
import {continueRender, delayRender, useCurrentFrame, useVideoConfig, interpolate, Easing} from "remotion";
import * as THREE from "three";

// A struck commemorative medal in real 3D: gold, embossed (bump map from the same
// artwork), lit by a warm key light with a moving glint. The face artwork is drawn
// on a 2D canvas: an inscription round the rim and ships scattered by the wind.

const drawFace = (inscription: string, year: string) => {
  const S = 1024;
  const c = document.createElement("canvas");
  c.width = S;
  c.height = S;
  const g = c.getContext("2d")!;
  const cx = S / 2;
  // base gold
  const grad = g.createRadialGradient(cx * 0.8, cx * 0.7, 40, cx, cx, cx);
  grad.addColorStop(0, "#FFE7A0");
  grad.addColorStop(0.6, "#E2B54E");
  grad.addColorStop(1, "#A97A22");
  g.fillStyle = grad;
  g.fillRect(0, 0, S, S);
  g.strokeStyle = "#5A3A0A";
  g.fillStyle = "#5A3A0A";
  // rims
  g.lineWidth = 16;
  g.beginPath();
  g.arc(cx, cx, cx - 18, 0, Math.PI * 2);
  g.stroke();
  g.lineWidth = 8;
  g.beginPath();
  g.arc(cx, cx, cx - 150, 0, Math.PI * 2);
  g.stroke();
  // beaded border
  for (let i = 0; i < 120; i++) {
    const a = (i / 120) * Math.PI * 2;
    g.beginPath();
    g.arc(cx + Math.cos(a) * (cx - 44), cx + Math.sin(a) * (cx - 44), 6, 0, Math.PI * 2);
    g.fill();
  }
  // inscription around the rim, starting at the bottom-left, reading clockwise
  g.font = "900 64px Cinzel, serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  const text = inscription.split("");
  const span = Math.PI * 1.62;
  const startA = Math.PI * 0.69;
  text.forEach((ch, i) => {
    const a = startA + (i / (text.length - 1)) * span;
    g.save();
    g.translate(cx + Math.cos(a) * (cx - 98), cx + Math.sin(a) * (cx - 98));
    g.rotate(a + Math.PI / 2);
    g.fillText(ch, 0, 0);
    g.restore();
  });
  // year at the bottom
  g.font = "900 70px Cinzel, serif";
  g.fillText(year, cx, S - 100);
  // scene: wind gusts from the upper left, ships tossed on waves
  g.lineCap = "round";
  g.lineWidth = 14;
  for (let k = 0; k < 4; k++) {
    g.beginPath();
    const y = 330 + k * 46;
    g.moveTo(220, y);
    g.bezierCurveTo(360, y - 30, 470, y + 30, 640 - k * 20, y + 10);
    g.arc(640 - k * 20, y - 12, 22, Math.PI / 2, -Math.PI, true);
    g.stroke();
  }
  // waves
  g.lineWidth = 12;
  for (let r = 0; r < 3; r++) {
    g.beginPath();
    for (let x = 230; x <= 800; x += 10) {
      const y = 690 + r * 46 + Math.sin(x / 34 + r) * 16;
      if (x === 230) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.stroke();
  }
  // three ships heeling in different directions
  const ship = (x: number, y: number, s: number, rot: number) => {
    g.save();
    g.translate(x, y);
    g.rotate(rot);
    g.scale(s, s);
    g.lineWidth = 10;
    g.beginPath();
    g.moveTo(-90, 0);
    g.lineTo(90, 0);
    g.lineTo(60, 40);
    g.lineTo(-70, 40);
    g.closePath();
    g.fill();
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(0, -150);
    g.moveTo(-50, 0);
    g.lineTo(-50, -110);
    g.stroke();
    g.beginPath();
    g.moveTo(8, -140);
    g.quadraticCurveTo(70, -90, 8, -30);
    g.closePath();
    g.fill();
    g.beginPath();
    g.moveTo(-42, -100);
    g.quadraticCurveTo(10, -66, -42, -26);
    g.closePath();
    g.fill();
    g.restore();
  };
  ship(380, 660, 1.0, -0.32);
  ship(610, 640, 0.85, 0.28);
  ship(760, 700, 0.6, 0.5);
  return c;
};

const Coin: React.FC<{spin: number; tilt: number; inscription: string; year: string}> = ({spin, tilt, inscription, year}) => {
  const {face, bump} = useMemo(() => {
    const canvas = drawFace(inscription, year);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    const b = new THREE.CanvasTexture(canvas);
    return {face: tex, bump: b};
  }, [inscription, year]);
  const gold = useMemo(() => new THREE.MeshStandardMaterial({color: "#D9A838", metalness: 0.85, roughness: 0.32}), []);
  const faceMat = useMemo(
    () => new THREE.MeshStandardMaterial({map: face, bumpMap: bump, bumpScale: -3, metalness: 0.7, roughness: 0.38}),
    [face, bump],
  );
  return (
    <group rotation={[tilt, spin, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={[gold, faceMat, faceMat]}>
        <cylinderGeometry args={[1.6, 1.6, 0.16, 128, 1]} />
      </mesh>
      {/* raised rim */}
      <mesh material={gold}>
        <torusGeometry args={[1.6, 0.05, 16, 128]} />
      </mesh>
    </group>
  );
};

export const Medal3D: React.FC<{landAt: number; inscription: string; year: string}> = ({landAt, inscription, year}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const [handle] = useState(() => delayRender("Cinzel font for medal"));
  const [ready, setReady] = useState(false);
  useEffect(() => {
    document.fonts
      .load("900 64px Cinzel")
      .then(() => setReady(true))
      .catch(() => setReady(true))
      .finally(() => continueRender(handle));
  }, [handle]);

  // spins in, decelerates and lands face-on at `landAt`, then breathes gently
  const spin = interpolate(frame, [0, landAt], [Math.PI * 5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.15, 0.6, 0.25, 1),
  }) + (frame > landAt ? Math.sin((frame - landAt) / 30) * 0.12 : 0);
  const tilt = 0.18 * Math.sin(frame / 40) - 0.12;
  const glintX = interpolate(frame, [0, landAt + 60], [-4, 4], {extrapolateRight: "clamp"});
  const zoom = interpolate(frame, [0, landAt, landAt + 120], [17, 13.6, 13], {extrapolateRight: "clamp", easing: Easing.bezier(0.2, 0.7, 0.3, 1)});

  return (
    <ThreeCanvas width={width} height={height} camera={{fov: 30, position: [0, 0, zoom]}} gl={{antialias: true}}>
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 4, 5]} intensity={2.6} color="#FFE2B0" />
      <directionalLight position={[-4, -2, 3]} intensity={0.7} color="#8FA8FF" />
      <pointLight position={[glintX, 1.5, 2.5]} intensity={18} distance={9} color="#FFFFFF" />
      {ready && (
        <group position={[0, 0.8, 0]}>
          <Coin spin={spin} tilt={tilt} inscription={inscription} year={year} />
        </group>
      )}
    </ThreeCanvas>
  );
};
