import React from "react";
import {random} from "remotion";
import {INK, palette} from "../style/theme";
import type {Outfit} from "./Character";

// Nazca desert kit: white noon skies, bare ochre hills, dark desert crust with a geoglyph, cobble-lined
// funnel shafts (ojos) seen from above, at an angle and in cutaway, underground galleries with water,
// an aquifer band, irrigated fields, huarango trees, painted Nasca pottery, a satellite and a small plane.

export const NZ = {
  skyTop: "#1F74D0",
  skyMid: "#5DB2EA",
  skyLow: "#CDEFFA",
  sand: "#EDC98E",
  sandMid: "#DCAA6C",
  sandDeep: "#BC8650",
  crust: "#8E5A3C",
  crustDark: "#6A412C",
  hill: "#B07650",
  hillShade: "#8C5A3A",
  hillFar: "#D2A27A",
  hillFar2: "#E2BC98",
  cobble: "#BCA88C",
  cobbleLight: "#DACBB0",
  cobbleDark: "#8C7862",
  pit: "#5A3A26",
  pitDeep: "#2A1A12",
  water: "#2F9FD4",
  waterLight: "#A6E2F6",
  green: "#74AC3A",
  greenLight: "#9CCB52",
  greenDark: "#4C7E28",
  line: "#F6E6C6",
  clay: "#A8754E",
  gravel: "#C79A6A",
  rock: "#6E5646",
};

export const SKIN_N = "#B07A4E";
export const SKIN_N2 = "#9A6640";
export const SKIN_N3 = "#C48A5C";
export const NAZCA_FARMER: Outfit = {coat: "#E6D2A8", coatTrim: "#B83A2E", hair: "#17110D", skin: SKIN_N, tunic: true, feet: "#8A5A34"};
export const NAZCA_BUILDER: Outfit = {coat: "#C2562E", coatTrim: "#2F2A24", hat: "chullo", hatColor: "#E8D6AE", hair: "#17110D", skin: SKIN_N2, tunic: true, feet: "#8A5A34"};
export const NAZCA_BUILDER2: Outfit = {coat: "#3F7A78", coatTrim: "#E8C25A", hair: "#17110D", skin: SKIN_N3, tunic: true, feet: "#8A5A34"};
export const NAZCA_BUILDER3: Outfit = {coat: "#E0B04A", coatTrim: "#5A2E22", hair: "#17110D", skin: SKIN_N, tunic: true, feet: "#8A5A34"};
export const WORKER_87: Outfit = {coat: "#3E6E9E", coatTrim: "#24486E", hat: "hardHat", hatColor: "#F2C230", hair: "#17110D", skin: SKIN_N2, feet: "#3A2A1E"};
export const WORKER_87B: Outfit = {coat: "#C9682E", coatTrim: "#8A421A", hat: "hardHat", hatColor: "#FFFDF7", beard: "mustache", hair: "#17110D", skin: SKIN_N, feet: "#3A2A1E"};
export const TOURIST: Outfit = {coat: "#D84B6A", coatTrim: "#9A2A44", hat: "sunHat", hatColor: "#F3E6C8", hair: "#C98A3A", skin: "#F3D3B2", feet: "#FFFDF7"};
export const ARCHAEOLOGIST: Outfit = {coat: "#B9A26E", coatTrim: "#7E6A40", hat: "sunHat", hatColor: "#E8D6AE", longHair: "#5A3A26", hair: "#5A3A26", glasses: true, skin: "#F1CFAA", feet: "#5A3A22"};
export const FARMER_TODAY: Outfit = {coat: "#2F6AA0", coatTrim: "#1E4A74", hat: "straw", hatColor: "#E6C46A", hair: "#17110D", skin: SKIN_N2, feet: "#3A2A1E"};

// ---------- sky ----------
export const NoonSky: React.FC<{w: number; h: number; id: string; frame: number; sunX?: number; sunY?: number; mood?: "noon" | "gold"; sunR?: number}> = ({
  w,
  h,
  id,
  frame,
  sunX = 800,
  sunY = 300,
  mood = "noon",
  sunR = 90,
}) => {
  const C = mood === "noon" ? [NZ.skyTop, NZ.skyMid, NZ.skyLow] : ["#4A3A8A", "#E2764E", "#FFD58A"];
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-sk`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C[0]} />
          <stop offset="0.45" stopColor={C[1]} />
          <stop offset="0.85" stopColor={C[2]} />
        </linearGradient>
        <radialGradient id={`${id}-sun`}>
          <stop offset="0" stopColor="#FFFFFF" stopOpacity={0.95} />
          <stop offset="0.35" stopColor={mood === "noon" ? "#FFF8D8" : "#FFE6A0"} stopOpacity={0.55} />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-300} y={-300} width={w + 600} height={h + 600} fill={`url(#${id}-sk)`} />
      {new Array(14).fill(0).map((_, i) => {
        const a = (i / 14) * Math.PI * 2 + frame / 200;
        const b = a + 0.12;
        return <path key={i} d={`M ${sunX} ${sunY} L ${sunX + Math.cos(a) * 1300} ${sunY + Math.sin(a) * 1300} L ${sunX + Math.cos(b) * 1300} ${sunY + Math.sin(b) * 1300} Z`} fill="#FFFBE8" opacity={0.08} />;
      })}
      <circle cx={sunX} cy={sunY} r={sunR * 3.2} fill={`url(#${id}-sun)`} />
      <circle cx={sunX} cy={sunY} r={sunR} fill={mood === "noon" ? "#FFFBEA" : "#FFE28A"} stroke={INK} strokeWidth={5} />
    </g>
  );
};

// Rolling bare hills (no vegetation), lit from the left.
export const Hills: React.FC<{y: number; w: number; amp: number; color: string; shade?: string; seed: string; n?: number; shift?: number}> = ({y, w, amp, color, shade, seed, n = 4, shift = 0}) => {
  const pts: string[] = [];
  const step = (w + 400) / n;
  let d = `M -200 ${y + 400} L -200 ${y}`;
  for (let i = 0; i <= n; i++) {
    const x0 = -200 + i * step + shift;
    const top = y - amp * (0.5 + random(`${seed}${i}`) * 0.6);
    d += ` Q ${x0 + step * 0.5} ${top} ${x0 + step} ${y - amp * 0.15 * random(`${seed}b${i}`)}`;
    pts.push(`${x0 + step * 0.5},${top}`);
  }
  d += ` L ${w + 400} ${y + 400} Z`;
  return (
    <g>
      <path d={d} fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {shade &&
        new Array(n + 1).fill(0).map((_, i) => {
          const x0 = -200 + i * step + shift;
          const top = y - amp * (0.5 + random(`${seed}${i}`) * 0.6);
          return <path key={i} d={`M ${x0 + step * 0.5} ${top + 30} Q ${x0 + step * 0.62} ${y - amp * 0.2} ${x0 + step * 0.8} ${y + 10} L ${x0 + step * 0.98} ${y + 10} Q ${x0 + step * 0.8} ${y - amp * 0.3} ${x0 + step * 0.52} ${top + 8} Z`} fill={shade} opacity={0.55} />;
        })}
    </g>
  );
};

// Flat ground band with scattered pebbles.
export const Ground: React.FC<{y: number; w: number; h: number; color?: string; dot?: string; seed?: string; n?: number}> = ({y, w, h, color = NZ.sand, dot = NZ.sandDeep, seed = "gr", n = 60}) => (
  <g>
    <rect x={-200} y={y} width={w + 400} height={h + 400} fill={color} stroke={INK} strokeWidth={6} />
    {new Array(n).fill(0).map((_, i) => {
      const yy = y + 20 + random(`${seed}y${i}`) ** 1.4 * h;
      const s = 0.5 + (yy - y) / h;
      return <ellipse key={i} cx={random(`${seed}x${i}`) * w} cy={yy} rx={7 * s} ry={3.5 * s} fill={dot} opacity={0.7} />;
    })}
  </g>
);

// Heat shimmer: soft wavy bands that drift upward.
export const Heat: React.FC<{frame: number; y0: number; y1: number; w: number; opacity?: number}> = ({frame, y0, y1, w, opacity = 0.18}) => (
  <g opacity={opacity}>
    {new Array(6).fill(0).map((_, i) => {
      const y = y1 - (((frame * 1.6 + i * 60) % (y1 - y0)) as number);
      let d = `M -40 ${y}`;
      for (let x = -40; x <= w + 40; x += 60) d += ` Q ${x + 15} ${y - 10 + Math.sin(frame / 7 + x / 90 + i) * 6} ${x + 30} ${y} T ${x + 60} ${y}`;
      return <path key={i} d={d} stroke="#FFFFFF" strokeWidth={5} fill="none" />;
    })}
  </g>
);

// Dust blowing low along the ground.
export const Dust: React.FC<{frame: number; w: number; y0: number; y1: number; count?: number; color?: string; dir?: 1 | -1; seed?: string}> = ({frame, w, y0, y1, count = 26, color = "#F3DDB4", dir = 1, seed = "du"}) => (
  <g>
    {new Array(count).fill(0).map((_, i) => {
      const sp = 3 + random(`${seed}s${i}`) * 6;
      const x0 = ((random(`${seed}x${i}`) * (w + 300) + frame * sp) % (w + 300)) - 150;
      const x = dir === 1 ? x0 : w - x0;
      const y = y0 + random(`${seed}y${i}`) * (y1 - y0) + Math.sin(frame / 9 + i) * 8;
      return <ellipse key={i} cx={x} cy={y} rx={10 + random(`${seed}r${i}`) * 26} ry={4 + random(`${seed}q${i}`) * 6} fill={color} opacity={0.35 + random(`${seed}o${i}`) * 0.35} />;
    })}
  </g>
);

// A single cobble.
export const Cobble: React.FC<{x: number; y: number; r: number; seed: string; shade?: number; sw?: number}> = ({x, y, r, seed, shade = 0, sw = 3.5}) => {
  const c = [NZ.cobbleLight, NZ.cobble, NZ.cobbleDark][Math.min(2, Math.floor(random(seed) * 2.2 + shade))];
  const rx = r * (0.85 + random(`${seed}a`) * 0.4);
  const ry = r * (0.6 + random(`${seed}b`) * 0.3);
  return <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={c} stroke={INK} strokeWidth={sw} transform={`rotate(${(random(`${seed}c`) - 0.5) * 40} ${x} ${y})`} />;
};

// ---------- the funnel (ojo) seen at an angle ----------
// Terraced cobble-lined cone; optional modern spiral wall. Rim centre (x, y), rim half-width rx.
export const FunnelAngle: React.FC<{x: number; y: number; rx: number; seed: string; spiral?: number; levels?: number; glint?: number; frame?: number; tilt?: number; rise?: number}> = ({
  x,
  y,
  rx,
  seed,
  spiral = 0,
  levels = 6,
  glint = 0,
  frame = 0,
  tilt = 0.34,
  rise = 1,
}) => {
  const depth = rx * (tilt - 0.08);
  const ring = (k: number) => {
    const t = k / levels;
    const r = rx * (1 - 0.82 * t);
    return {cx: x, cy: y + depth * t, rx: r, ry: r * tilt, t};
  };
  const cols = ["#9A6A46", "#855A3A", "#734C30", "#623F28", "#523420", "#43291A", "#361F14", "#2A180F"];
  return (
    <g>
      {/* outer lip of sand */}
      <ellipse cx={x} cy={y + 6} rx={rx * 1.12} ry={rx * tilt * 1.16} fill={NZ.sandMid} stroke={INK} strokeWidth={6} />
      {new Array(levels).fill(0).map((_, k) => {
        const R = ring(k);
        return <ellipse key={k} cx={R.cx} cy={R.cy} rx={R.rx} ry={R.ry} fill={cols[Math.min(cols.length - 1, k)]} stroke={INK} strokeWidth={4} />;
      })}
      {/* bottom hole with water */}
      {(() => {
        const R = ring(levels);
        return (
          <g>
            <ellipse cx={R.cx} cy={R.cy} rx={R.rx} ry={R.ry} fill={NZ.pitDeep} stroke={INK} strokeWidth={4} />
            <ellipse cx={R.cx} cy={R.cy + R.ry * 0.25} rx={R.rx * 0.72} ry={R.ry * 0.45} fill={NZ.water} opacity={0.85} />
            {glint > 0 && <ellipse cx={R.cx - R.rx * 0.2} cy={R.cy + R.ry * 0.15} rx={R.rx * 0.3 * glint} ry={R.ry * 0.12 * glint} fill={NZ.waterLight} opacity={0.6 + 0.4 * Math.sin(frame / 4)} />}
          </g>
        );
      })()}
      {/* cobbles on each far wall band (upper arc) */}
      {new Array(levels).fill(0).map((_, k) => {
        const R = ring(k);
        const n = Math.round(10 + R.rx / 16);
        return (
          <g key={k}>
            {new Array(n).fill(0).map((__, i) => {
              const a = Math.PI + (i / (n - 1)) * Math.PI;
              const show = random(`${seed}${k}v${i}`) < rise * 1.2;
              if (!show) return null;
              const cr = Math.max(5, (R.rx / 14) * 0.9);
              return <Cobble key={i} x={R.cx + Math.cos(a) * R.rx * 0.97} y={R.cy + Math.sin(a) * R.ry * 0.97 + cr * 0.3} r={cr} seed={`${seed}${k}c${i}`} shade={k / levels} sw={3} />;
            })}
          </g>
        );
      })}
      {/* front lip cobbles (rim) */}
      {new Array(Math.round(16 + rx / 12)).fill(0).map((_, i, arr) => {
        const a = (i / (arr.length - 1)) * Math.PI;
        const cr = rx / 12;
        return random(`${seed}f${i}`) < rise * 1.2 ? <Cobble key={i} x={x + Math.cos(a) * rx} y={y + Math.sin(a) * rx * tilt} r={cr} seed={`${seed}f${i}`} /> : null;
      })}
      {/* modern spiral retaining wall */}
      {spiral > 0 &&
        (() => {
          const N = 90;
          const pts: [number, number][] = [];
          for (let i = 0; i <= N * spiral; i++) {
            const t = i / N;
            const a = -Math.PI / 2 + t * Math.PI * 2 * 2.2;
            const r = rx * (0.98 - 0.78 * t);
            pts.push([x + Math.cos(a) * r, y + depth * t + Math.sin(a) * r * tilt]);
          }
          const d = pts.map((p, i) => `${i ? "L" : "M"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
          return (
            <g>
              <path d={d} stroke={INK} strokeWidth={rx / 7 + 8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <path d={d} stroke={NZ.cobbleLight} strokeWidth={rx / 7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <path d={d} stroke={NZ.cobbleDark} strokeWidth={3} strokeDasharray="10 14" fill="none" />
            </g>
          );
        })()}
    </g>
  );
};

// ---------- the funnel seen from straight above ----------
export const FunnelTop: React.FC<{x: number; y: number; r: number; seed: string; spiral?: boolean; rot?: number; frame?: number; rings?: number; glint?: number}> = ({x, y, r, seed, spiral = false, rot = 0, frame = 0, rings = 6, glint = 1}) => {
  const cols = ["#A87650", "#946440", "#7E5434", "#69442A", "#553620", "#432918", "#2E1C10"];
  return (
    <g transform={`rotate(${rot} ${x} ${y})`}>
      <circle cx={x} cy={y} r={r * 1.1} fill={NZ.sandMid} stroke={INK} strokeWidth={6} />
      {new Array(rings).fill(0).map((_, k) => {
        const rr = r * (1 - (0.8 * k) / rings);
        const n = Math.round(14 + rr / 9);
        return (
          <g key={k}>
            <circle cx={x} cy={y} r={rr} fill={cols[Math.min(cols.length - 1, k)]} stroke={INK} strokeWidth={4} />
            {!spiral &&
              new Array(n).fill(0).map((__, i) => {
                const a = (i / n) * Math.PI * 2 + k * 0.3;
                return <Cobble key={i} x={x + Math.cos(a) * rr * 0.95} y={y + Math.sin(a) * rr * 0.95} r={rr / 15 + 4} seed={`${seed}${k}t${i}`} shade={k / rings} sw={3} />;
              })}
          </g>
        );
      })}
      <circle cx={x} cy={y} r={r * 0.2} fill={NZ.pitDeep} stroke={INK} strokeWidth={4} />
      <circle cx={x} cy={y} r={r * 0.13} fill={NZ.water} opacity={0.9} />
      <ellipse cx={x - r * 0.04} cy={y - r * 0.04} rx={r * 0.06 * glint} ry={r * 0.025 * glint} fill={NZ.waterLight} opacity={0.5 + 0.4 * Math.sin(frame / 5)} />
      {spiral &&
        (() => {
          const N = 120;
          let d = "";
          for (let i = 0; i <= N; i++) {
            const t = i / N;
            const a = t * Math.PI * 2 * 2.3;
            const rr = r * (1 - 0.78 * t);
            d += `${i ? "L" : "M"} ${(x + Math.cos(a) * rr).toFixed(1)} ${(y + Math.sin(a) * rr).toFixed(1)} `;
          }
          return (
            <g>
              <path d={d} stroke={INK} strokeWidth={r / 9 + 8} fill="none" strokeLinecap="round" />
              <path d={d} stroke={NZ.cobbleLight} strokeWidth={r / 9} fill="none" strokeLinecap="round" />
              <path d={d} stroke={NZ.cobbleDark} strokeWidth={3} strokeDasharray="12 16" fill="none" />
            </g>
          );
        })()}
    </g>
  );
};

// ---------- underground ----------
// Ground layers from surfaceY down; aquifer band glows and shimmers.
export const Strata: React.FC<{w: number; surfaceY: number; aquiferY: number; aquiferH?: number; frame: number; seed?: string; h?: number}> = ({w, surfaceY, aquiferY, aquiferH = 220, frame, seed = "st", h = 1920}) => {
  const span = aquiferY - surfaceY;
  const bands = [
    {y: surfaceY, c: NZ.sandMid},
    {y: surfaceY + span * 0.22, c: NZ.gravel},
    {y: surfaceY + span * 0.5, c: NZ.clay},
    {y: surfaceY + span * 0.78, c: "#93664A"},
  ];
  return (
    <g>
      {bands.map((b, i) => {
        const yy = b.y;
        const wav = (k: number) => Math.sin(k * 1.7 + i) * 14;
        let d = `M -100 ${yy + wav(0)}`;
        for (let x = 0; x <= w + 200; x += 180) d += ` Q ${x + 90} ${yy + wav(x / 180 + 0.5) * 1.4} ${x + 180} ${yy + wav(x / 180 + 1)}`;
        d += ` L ${w + 200} ${h + 200} L -100 ${h + 200} Z`;
        return <path key={i} d={d} fill={b.c} stroke={INK} strokeWidth={i ? 4 : 7} />;
      })}
      {/* pebbles in the gravel band */}
      {new Array(70).fill(0).map((_, i) => (
        <Cobble key={i} x={random(`${seed}px${i}`) * w} y={surfaceY + span * (0.26 + random(`${seed}py${i}`) * 0.2)} r={6 + random(`${seed}pr${i}`) * 8} seed={`${seed}p${i}`} sw={2.5} />
      ))}
      {/* aquifer */}
      <defs>
        <linearGradient id={`${seed}-aq`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5FC4EA" />
          <stop offset="1" stopColor="#2478B0" />
        </linearGradient>
      </defs>
      <rect x={-100} y={aquiferY} width={w + 200} height={aquiferH} fill={`url(#${seed}-aq)`} stroke={INK} strokeWidth={5} />
      {new Array(80).fill(0).map((_, i) => {
        const x = (random(`${seed}ax${i}`) * (w + 100) + frame * (0.6 + random(`${seed}as${i}`))) % (w + 100);
        return <ellipse key={i} cx={x} cy={aquiferY + 16 + random(`${seed}ay${i}`) * (aquiferH - 30)} rx={9} ry={6} fill="#D6F3FC" opacity={0.25 + 0.35 * Math.abs(Math.sin(frame / 10 + i))} />;
      })}
      <rect x={-100} y={aquiferY + aquiferH} width={w + 200} height={h} fill={NZ.rock} stroke={INK} strokeWidth={5} />
    </g>
  );
};

// A stone-lined gallery (tunnel) in cross-section along its length: slab roof, cobble walls, flowing water.
export const Gallery: React.FC<{x0: number; x1: number; y: number; h: number; frame: number; flow?: number; seed?: string; water?: number}> = ({x0, x1, y, h, frame, flow = 1, seed = "ga", water = 1}) => {
  const n = Math.ceil((x1 - x0) / 46);
  return (
    <g>
      <rect x={x0} y={y} width={x1 - x0} height={h} fill="#2E1D12" stroke={INK} strokeWidth={5} />
      {/* back wall cobbles */}
      {new Array(n * 2).fill(0).map((_, i) => (
        <Cobble key={i} x={x0 + 14 + ((i * 23) % (x1 - x0 - 20))} y={y + 18 + (i % 3) * (h * 0.22)} r={11} seed={`${seed}w${i}`} shade={1} sw={2.5} />
      ))}
      {/* roof slabs */}
      {new Array(n).fill(0).map((_, i) => (
        <rect key={i} x={x0 + i * 46 - 2} y={y - 22} width={48} height={24} rx={4} fill={i % 2 ? NZ.cobble : NZ.cobbleLight} stroke={INK} strokeWidth={4} />
      ))}
      {/* floor cobbles */}
      {new Array(n).fill(0).map((_, i) => (
        <Cobble key={i} x={x0 + 20 + i * 46} y={y + h + 6} r={16} seed={`${seed}fl${i}`} sw={3} />
      ))}
      {/* water */}
      {water > 0 && (
        <g>
          <rect x={x0} y={y + h - 26 * water} width={x1 - x0} height={26 * water} fill={NZ.water} opacity={0.95} />
          {new Array(Math.ceil((x1 - x0) / 60)).fill(0).map((_, i) => {
            const xx = x0 + (((i * 60 + frame * 5 * flow) % (x1 - x0)) + (x1 - x0)) % (x1 - x0);
            return <path key={i} d={`M ${xx} ${y + h - 14 * water} q 14 -6 28 0`} stroke={NZ.waterLight} strokeWidth={4} fill="none" strokeLinecap="round" />;
          })}
        </g>
      )}
    </g>
  );
};

// ---------- plants and fields ----------
export const Maize: React.FC<{x: number; y: number; s?: number; sway?: number}> = ({x, y, s = 1, sway = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sway})`}>
    <path d="M 0 0 L 0 -150" stroke={NZ.greenDark} strokeWidth={9} strokeLinecap="round" />
    <path d="M 0 0 L 0 -150" stroke={INK} strokeWidth={13} strokeLinecap="round" opacity={0} />
    {[[-40, 1], [-80, -1], [-110, 1]].map(([yy, d], i) => (
      <path key={i} d={`M 0 ${yy} q ${30 * d} -20 ${58 * d} 6 q ${-30 * d} -4 ${-58 * d} 4 Z`} fill={NZ.green} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    ))}
    <ellipse cx={10} cy={-78} rx={9} ry={20} fill="#F2D35A" stroke={INK} strokeWidth={4} />
    <path d="M 0 -150 l -8 -22 M 0 -150 l 0 -26 M 0 -150 l 9 -22" stroke="#D9B040" strokeWidth={5} strokeLinecap="round" />
  </g>
);

export const Cotton: React.FC<{x: number; y: number; s?: number; sway?: number; seed?: string}> = ({x, y, s = 1, sway = 0, seed = "ct"}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sway})`}>
    <path d="M 0 0 L 0 -70 M 0 -40 L -26 -70 M 0 -50 L 24 -84" stroke="#6A4A2A" strokeWidth={6} strokeLinecap="round" />
    <ellipse cx={0} cy={-76} rx={44} ry={30} fill={NZ.greenDark} stroke={INK} strokeWidth={4} />
    {new Array(5).fill(0).map((_, i) => (
      <circle key={i} cx={-30 + random(`${seed}${i}`) * 60} cy={-90 + random(`${seed}y${i}`) * 30} r={9} fill="#FFFDF7" stroke={INK} strokeWidth={3} />
    ))}
  </g>
);

// Rows of crops receding to a horizon line (yTop) from the foreground (yBot).
export const Field: React.FC<{yTop: number; yBot: number; x0: number; x1: number; frame: number; kind?: "maize" | "cotton" | "mix"; rows?: number; seed?: string}> = ({yTop, yBot, x0, x1, frame, kind = "mix", rows = 5, seed = "fd"}) => (
  <g>
    <rect x={x0} y={yTop - 10} width={x1 - x0} height={yBot - yTop + 40} fill="#7A5A36" stroke={INK} strokeWidth={5} />
    {new Array(rows).fill(0).map((_, r) => {
      const t = r / Math.max(1, rows - 1);
      const y = yTop + (yBot - yTop) * t;
      const s = 0.35 + t * 0.75;
      const gap = 70 * s + 20;
      const n = Math.ceil((x1 - x0) / gap);
      return (
        <g key={r}>
          <path d={`M ${x0} ${y + 6} L ${x1} ${y + 6}`} stroke="#5E4226" strokeWidth={6 * s + 2} />
          {new Array(n).fill(0).map((_, i) => {
            const x = x0 + i * gap + (r % 2) * gap * 0.5;
            const sw = Math.sin(frame / 18 + i * 0.7 + r) * 3;
            const k = kind === "mix" ? (r % 2 ? "cotton" : "maize") : kind;
            return k === "maize" ? <Maize key={i} x={x} y={y} s={s} sway={sw} /> : <Cotton key={i} x={x} y={y} s={s} sway={sw} seed={`${seed}${r}${i}`} />;
          })}
        </g>
      );
    })}
  </g>
);

// Huarango (Prosopis) tree: twisted trunk, flat spreading crown.
export const Huarango: React.FC<{x: number; y: number; s?: number; frame?: number; dry?: boolean}> = ({x, y, s = 1, frame = 0, dry = false}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -14 0 Q -26 -70 4 -120 Q 20 -150 -10 -190 M 4 -120 Q 50 -140 80 -180 M -6 -150 Q -60 -170 -90 -200" stroke={INK} strokeWidth={30} fill="none" strokeLinecap="round" />
    <path d="M -14 0 Q -26 -70 4 -120 Q 20 -150 -10 -190 M 4 -120 Q 50 -140 80 -180 M -6 -150 Q -60 -170 -90 -200" stroke="#6A4A32" strokeWidth={20} fill="none" strokeLinecap="round" />
    <g transform={`rotate(${Math.sin(frame / 30) * 1.2} 0 -200)`}>
      {[[-90, -214, 90], [0, -232, 120], [90, -206, 86], [-30, -262, 80], [50, -250, 74]].map(([cx, cy, r], i) => (
        <ellipse key={i} cx={cx} cy={cy} rx={r} ry={r * 0.42} fill={dry ? "#8E8A52" : i % 2 ? NZ.greenDark : NZ.green} stroke={INK} strokeWidth={5} />
      ))}
    </g>
  </g>
);

// Small desert lizard; `dart` 0..1 moves it along its body axis.
export const Lizard: React.FC<{x: number; y: number; s?: number; rot?: number; frame?: number}> = ({x, y, s = 1, rot = 0, frame = 0}) => {
  const w = Math.sin(frame / 2) * 10;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d={`M -60 0 Q -110 ${w} -150 ${-w}`} stroke={INK} strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d={`M -60 0 Q -110 ${w} -150 ${-w}`} stroke="#7A8A46" strokeWidth={7} fill="none" strokeLinecap="round" />
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M 10 0 l 14 ${22 * d} l 10 ${4 * d}`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d={`M -40 0 l -12 ${22 * d} l -10 ${4 * d}`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      ))}
      <ellipse cx={-14} cy={0} rx={52} ry={16} fill="#8E9C52" stroke={INK} strokeWidth={5} />
      <ellipse cx={46} cy={0} rx={20} ry={13} fill="#8E9C52" stroke={INK} strokeWidth={5} />
      <circle cx={54} cy={-4} r={3.5} fill={INK} />
      {[-30, -10, 10].map((xx) => (
        <circle key={xx} cx={xx} cy={-3} r={4} fill="#5E6A30" />
      ))}
    </g>
  );
};

// ---------- the geoglyph ----------
// Hummingbird drawn as one continuous light line on dark crust. Origin at its centre, ~620 px tall at s=1.
export const HUMMINGBIRD =
  "M 0 -50 L 0 -330 M -16 -40 Q -34 -70 0 -82 Q 34 -70 16 -40 M -24 -30 Q -50 60 -22 150 L 22 150 Q 50 60 24 -30 M -30 0 L -290 -90 L -250 -58 L -300 -40 L -244 -16 L -292 8 L -236 30 L -270 56 L -40 70 M 30 0 L 290 -90 L 250 -58 L 300 -40 L 244 -16 L 292 8 L 236 30 L 270 56 L 40 70 M -22 150 L -70 290 L -36 270 L -20 310 L 0 280 L 20 310 L 36 270 L 70 290 L 22 150";

export const Geoglyph: React.FC<{x: number; y: number; s?: number; rot?: number; draw?: number; color?: string; width?: number}> = ({x, y, s = 1, rot = 0, draw = 1, color = NZ.line, width = 14}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d={HUMMINGBIRD} stroke="#4A2E1E" strokeWidth={width + 10} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={0.35} pathLength={1} strokeDasharray={`${draw} 1`} />
    <path d={HUMMINGBIRD} stroke={color} strokeWidth={width} fill="none" strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={`${draw} 1`} />
  </g>
);

// Dark desert crust (pampa) seen from above, with long straight lines and stony speckle.
export const Pampa: React.FC<{w: number; h: number; seed?: string}> = ({w, h, seed = "pa"}) => (
  <g>
    <rect x={-400} y={-400} width={w + 800} height={h + 800} fill={NZ.crust} />
    {new Array(220).fill(0).map((_, i) => (
      <circle key={i} cx={random(`${seed}x${i}`) * (w + 600) - 300} cy={random(`${seed}y${i}`) * (h + 600) - 300} r={3 + random(`${seed}r${i}`) * 7} fill={random(`${seed}c${i}`) > 0.5 ? NZ.crustDark : "#A06A48"} />
    ))}
    {[
      [-300, 300, w + 300, -200, 26],
      [-200, h + 100, w + 100, 500, 18],
      [200, -300, 700, h + 300, 14],
      [-300, 1300, w + 300, 1650, 30],
    ].map(([a, b, c, d, wd], i) => (
      <path key={i} d={`M ${a} ${b} L ${c} ${d}`} stroke="#D9B88E" strokeWidth={wd} opacity={0.6} strokeLinecap="round" />
    ))}
  </g>
);

// ---------- props ----------
// Nasca double-spout-and-bridge vessel, painted with a stylised orca.
export const NascaPot: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -34 -96 L -30 -150 M 34 -96 L 30 -150" stroke={INK} strokeWidth={26} strokeLinecap="round" />
    <path d="M -34 -96 L -30 -150 M 34 -96 L 30 -150" stroke="#E8D2A8" strokeWidth={16} strokeLinecap="round" />
    <path d="M -30 -140 Q 0 -168 30 -140" stroke={INK} strokeWidth={22} fill="none" />
    <path d="M -30 -140 Q 0 -168 30 -140" stroke="#E8D2A8" strokeWidth={12} fill="none" />
    <ellipse cx={0} cy={-46} rx={92} ry={66} fill="#EAD5AC" stroke={INK} strokeWidth={6} />
    <path d="M -92 -46 Q 0 -10 92 -46" stroke="#A8342A" strokeWidth={12} fill="none" />
    <path d="M -84 -18 Q 0 18 84 -18" stroke="#2A1A12" strokeWidth={6} fill="none" />
    {/* orca */}
    <path d="M -50 -60 Q -10 -92 40 -72 Q 60 -64 50 -54 Q 10 -46 -30 -50 L -54 -40 L -50 -60 Z" fill="#1E1A1A" stroke={INK} strokeWidth={3} />
    <path d="M 0 -84 L 8 -104 L 16 -80 Z" fill="#1E1A1A" />
    <ellipse cx={-4} cy={-60} rx={14} ry={5} fill="#FFFDF7" />
    <circle cx={30} cy={-68} r={3} fill="#FFFDF7" />
    <path d="M 36 -62 L 48 -60" stroke="#A8342A" strokeWidth={4} />
    <ellipse cx={0} cy={18} rx={50} ry={8} fill="#000" opacity={0.15} />
  </g>
);

export const Basket: React.FC<{x: number; y: number; s?: number; full?: number}> = ({x, y, s = 1, full = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {full > 0 && <ellipse cx={0} cy={-34 - 10 * full} rx={46} ry={18 + 8 * full} fill={NZ.sandMid} stroke={INK} strokeWidth={4} />}
    <path d="M -54 -40 L -40 20 L 40 20 L 54 -40 Z" fill="#C9A060" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {[-24, -4, 16].map((yy) => (
      <path key={yy} d={`M -50 ${yy} L 50 ${yy}`} stroke="#8E6A36" strokeWidth={4} />
    ))}
    <ellipse cx={0} cy={-40} rx={54} ry={10} fill="#B08848" stroke={INK} strokeWidth={4} />
  </g>
);

export const Satellite: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {[-1, 1].map((d) => (
      <g key={d}>
        <path d={`M ${d * 50} 0 L ${d * 80} 0`} stroke={INK} strokeWidth={8} />
        <rect x={d > 0 ? 80 : -260} y={-46} width={180} height={92} fill="#2A4E8A" stroke={INK} strokeWidth={6} />
        {[1, 2, 3].map((k) => (
          <path key={k} d={`M ${(d > 0 ? 80 : -260) + k * 45} -46 L ${(d > 0 ? 80 : -260) + k * 45} 46`} stroke="#7FA8E0" strokeWidth={3} />
        ))}
        <path d={`M ${d > 0 ? 80 : -260} 0 L ${d > 0 ? 260 : -80} 0`} stroke="#7FA8E0" strokeWidth={3} />
      </g>
    ))}
    <rect x={-50} y={-60} width={100} height={120} rx={8} fill={palette.amber} stroke={INK} strokeWidth={6} />
    <path d="M -50 -20 L 50 -20 M -50 20 L 50 20" stroke="#B07A1A" strokeWidth={4} />
    <ellipse cx={0} cy={78} rx={34} ry={14} fill="#D8D8D8" stroke={INK} strokeWidth={5} />
    <path d="M 0 60 L 0 78" stroke={INK} strokeWidth={6} />
  </g>
);

// Small high-wing sightseeing plane, side view, facing +x.
export const SmallPlane: React.FC<{x: number; y: number; s?: number; rot?: number; frame: number; flash?: number}> = ({x, y, s = 1, rot = 0, frame, flash = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -150 -10 L -190 -70 L -160 -70 L -120 -16 Z" fill="#FFFDF7" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -170 0 Q -100 -34 60 -30 Q 130 -26 150 0 Q 120 26 40 28 Q -90 26 -170 0 Z" fill="#FFFDF7" stroke={INK} strokeWidth={6} />
    <path d="M -150 -2 Q 0 8 146 0" stroke="#C2342B" strokeWidth={8} fill="none" />
    <rect x={-60} y={-52} width={150} height={16} rx={6} fill="#FFFDF7" stroke={INK} strokeWidth={5} />
    {[0, 1, 2].map((i) => (
      <rect key={i} x={-30 + i * 44} y={-22} width={32} height={20} rx={5} fill={flash > 0 && i === (Math.floor(frame / 5) % 3) ? "#FFFFFF" : "#7FC4E8"} stroke={INK} strokeWidth={4} />
    ))}
    <ellipse cx={156} cy={0} rx={6} ry={40 * Math.abs(Math.sin(frame * 1.3))} fill="#888" opacity={0.6} />
    <path d="M 20 28 L 10 52 M 70 26 L 80 52" stroke={INK} strokeWidth={5} />
    <circle cx={10} cy={56} r={9} fill={INK} />
    <circle cx={80} cy={56} r={9} fill={INK} />
    {flash > 0 && Math.floor(frame / 5) % 3 === 1 && <circle cx={14} cy={-12} r={34} fill="#FFFFFF" opacity={0.7} />}
  </g>
);

// Parchment field-notes page.
export const FieldPage: React.FC<{x: number; y: number; w: number; h: number; rot?: number}> = ({x, y, w, h, rot = 0}) => (
  <g transform={`rotate(${rot} ${x + w / 2} ${y + h / 2})`}>
    <rect x={x + 14} y={y + 16} width={w} height={h} fill="#000" opacity={0.2} />
    <path d={`M ${x} ${y} L ${x + w} ${y + 6} L ${x + w - 6} ${y + h} L ${x + 4} ${y + h - 4} Z`} fill={palette.parchment} stroke={INK} strokeWidth={6} />
    {new Array(Math.floor(h / 54)).fill(0).map((_, i) => (
      <path key={i} d={`M ${x + 40} ${y + 70 + i * 54} L ${x + w - 40} ${y + 72 + i * 54}`} stroke="#C9AE7C" strokeWidth={3} />
    ))}
  </g>
);

// Wooden canal gate (sluice board).
export const CanalGate: React.FC<{x: number; y: number; lift: number; s?: number}> = ({x, y, lift, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-150} width={26} height={190} fill={palette.wood} stroke={INK} strokeWidth={5} />
    <rect x={64} y={-150} width={26} height={190} fill={palette.wood} stroke={INK} strokeWidth={5} />
    <rect x={-70} y={-110 - lift * 110} width={140} height={130} fill="#8A5E3A" stroke={INK} strokeWidth={6} />
    {[-80, -50, -20].map((yy) => (
      <path key={yy} d={`M -70 ${yy - lift * 110} L 70 ${yy - lift * 110}`} stroke={palette.woodDark} strokeWidth={4} />
    ))}
    <rect x={-100} y={-160} width={200} height={22} fill={palette.woodDark} stroke={INK} strokeWidth={5} />
  </g>
);

// Cross-section through a funnel shaft: terraced cobble-lined cone from the surface down to the gallery roof.
export const FunnelSection: React.FC<{cx: number; surfaceY: number; topW: number; botW: number; bottomY: number; steps?: number; seed?: string; air?: string}> = ({
  cx,
  surfaceY,
  topW,
  botW,
  bottomY,
  steps = 5,
  seed = "fs",
  air = "#BFE6F5",
}) => {
  const L: [number, number][] = [];
  const R: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const w = topW + (botW - topW) * t;
    const y = surfaceY + (bottomY - surfaceY) * t;
    if (i > 0) {
      const wPrev = topW + (botW - topW) * ((i - 1) / steps);
      L.push([cx - wPrev, y]);
      R.push([cx + wPrev, y]);
    }
    L.push([cx - w, y]);
    R.push([cx + w, y]);
  }
  const poly = [...L, ...R.reverse()].map((p, i) => `${i ? "L" : "M"} ${p[0]} ${p[1]}`).join(" ") + " Z";
  const cobs: React.ReactNode[] = [];
  for (let i = 1; i <= steps; i++) {
    const t0 = (i - 1) / steps;
    const t1 = i / steps;
    const w0 = topW + (botW - topW) * t0;
    const w1 = topW + (botW - topW) * t1;
    const y0 = surfaceY + (bottomY - surfaceY) * t0;
    const y1 = surfaceY + (bottomY - surfaceY) * t1;
    for (const d of [-1, 1]) {
      // riser wall cobbles
      const n = Math.max(2, Math.round((y1 - y0) / 26));
      for (let k = 0; k < n; k++) cobs.push(<Cobble key={`${i}${d}r${k}`} x={cx + d * (w0 + 6)} y={y0 + 14 + k * ((y1 - y0 - 10) / n)} r={14} seed={`${seed}${i}${d}r${k}`} sw={3} />);
      // tread cobbles
      const m = Math.max(1, Math.round((w0 - w1) / 30));
      for (let k = 0; k < m; k++) cobs.push(<Cobble key={`${i}${d}t${k}`} x={cx + d * (w1 + 14 + k * ((w0 - w1) / m))} y={y1 - 6} r={13} seed={`${seed}${i}${d}t${k}`} sw={3} />);
    }
  }
  return (
    <g>
      <defs>
        <linearGradient id={`${seed}-air`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={air} />
          <stop offset="1" stopColor="#3A2A20" />
        </linearGradient>
      </defs>
      <path d={poly} fill={`url(#${seed}-air)`} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {cobs}
    </g>
  );
};
