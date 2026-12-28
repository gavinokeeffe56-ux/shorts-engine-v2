import React from "react";
import {AbsoluteFill, interpolate, random, useCurrentFrame} from "remotion";
import {Character, blinkAt, breathe, walkPose} from "../../components/Character";
import {Glow, Vignette} from "../../components/Finish";
import {Candle} from "../../components/Victorian";
import {Galleon} from "../../components/Sea";
import {
  BURGHER_W,
  CRAFTSMAN,
  DT,
  GiltFrame,
  HISTORIAN,
  MACKAY,
  MERCHANT_D,
  MERCHANT_D2,
  MERCHANT_D3,
  PaperSlip,
  Pamphlet,
  PrintingPress,
  SELLER,
  SINGER,
  SWEEP,
  Tankard,
  TavernRoom,
  Tulip,
  Windmill,
  WinterSky,
} from "../../components/Dutch";
import {INK, fonts, palette} from "../../style/theme";
import {Cam, H, Svg, W, clamp, easeOut, lerp, type SceneProps} from "../armada/kit";

// ---------- 13. A candlelit tavern sale: the auctioneer calls, the benches sit with folded arms; nobody bids ----------
export const EmptyAuction: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const raise = Math.sin(f / 9) * 0.5 + 0.5;
  return (
    <AbsoluteFill style={{background: DT.tavernDark}}>
      <Cam dur={dur} from={1.06} to={1.16} dy={-20} origin="50% 40%">
        <Svg>
          <TavernRoom w={W} h={H} floorY={1100} frame={f} slate={false} hearthX={900} />
          {/* auctioneer at a lectern */}
          <Character x={420} y={980} scale={1.05} outfit={SELLER} expression="shocked" talk={raise * 0.7} blink={blinkAt(f, 2)} pose={{armFrontUpper: 120 + raise * 30, armFrontLower: -20, bob: breathe(f)}} />
          <rect x={300} y={820} width={240} height={180} fill={DT.wood} stroke={INK} strokeWidth={6} />
          <path d="M 280 820 L 560 820 L 540 790 L 300 790 Z" fill={DT.woodDark} stroke={INK} strokeWidth={6} />
          <Tulip x={520} y={790} s={0.4} droop={0.25} />
          {/* benches of bidders, backs to us, arms folded */}
          {[0, 1].map((row) =>
            [0, 1, 2, 3].map((i) => {
              const o = [MERCHANT_D, MERCHANT_D2, MERCHANT_D3, BURGHER_W][(i + row) % 4];
              return (
                <Character
                  key={`${row}-${i}`}
                  x={140 + i * 260 + row * 60}
                  y={1380 + row * 230}
                  scale={1.0 + row * 0.15}
                  facing={i % 2 ? -1 : 1}
                  outfit={o}
                  expression="smug"
                  blink={blinkAt(f, i * 5 + row)}
                  pose={{armFrontUpper: 70, armFrontLower: 100, armBackUpper: 60, armBackLower: 110, bob: breathe(f, i * 7)}}
                />
              );
            }),
          )}
          <rect x={0} y={1440} width={W} height={60} fill={DT.woodDark} stroke={INK} strokeWidth={5} />
          <Candle x={600} y={820} frame={f} s={0.9} />
          <Candle x={140} y={760} frame={f + 7} s={0.8} />
        </Svg>
        <Glow x={600} y={700} r={360} color="#FFC870" intensity={0.5} />
        <Glow x={900} y={900} r={420} color="#FF9A40" intensity={0.4} />
      </Cam>
      <Vignette strength={0.65} />
    </AbsoluteFill>
  );
};

// ---------- 14. The sweep from the legend, as a sepia sketch on a page; a red X slashes across him ----------
export const SweepCrossOut: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const cx = beats.cross ?? Math.round(dur * 0.6);
  const a = interpolate(f, [cx - 6, cx], [0, 1], clamp);
  const b = interpolate(f, [cx, cx + 6], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: "#2A2018"}}>
      <Cam dur={dur} from={1.02} to={1.1} shake={b > 0 && b < 1 ? 6 : 0}>
        <Svg>
          <rect x={0} y={0} width={W} height={H} fill="#E8D6AE" />
          {new Array(30).fill(0).map((_, i) => (
            <circle key={i} cx={random(`p${i}`) * W} cy={random(`q${i}`) * H} r={30 + random(`r${i}`) * 80} fill="#C9AE7C" opacity={0.18} />
          ))}
          <g opacity={0.85} style={{filter: "sepia(1)"}}>
            <Character x={540} y={1180} scale={1.5} outfit={{...SWEEP, coat: "#8A6A4A", hatColor: "#6A4A2A", skin: "#E8D6AE", hair: "#6A4A2A"}} expression="happy" holding="brush" frame={f} pose={{armFrontUpper: 150, armFrontLower: 0, bob: breathe(f)}} />
          </g>
          <path d={`M 220 400 L ${220 + 640 * a} ${400 + 820 * a}`} stroke={palette.crimson} strokeWidth={40} strokeLinecap="round" />
          {b > 0 && <path d={`M 860 400 L ${860 - 640 * b} ${400 + 820 * b}`} stroke={palette.crimson} strokeWidth={40} strokeLinecap="round" />}
        </Svg>
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 15. The real buyers: merchants in black (ruffs and a falling collar) and a master craftsman, paper slips in hand ----------
export const MerchantsGuild: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const cast = [MERCHANT_D2, MERCHANT_D, CRAFTSMAN, MERCHANT_D3];
  return (
    <AbsoluteFill style={{background: "#3A2A1E"}}>
      <Cam dur={dur} from={1.12} to={1.02} dx={-30} origin="50% 50%">
        <Svg>
          <rect x={0} y={0} width={W} height={H} fill="#6A5240" />
          {/* checkerboard floor and a leaded window, Dutch-interior style */}
          <rect x={0} y={1120} width={W} height={840} fill="#E8E0D0" />
          {new Array(8).fill(0).map((_, r) =>
            new Array(8).fill(0).map((__, c) =>
              (r + c) % 2 ? <rect key={`${r}-${c}`} x={c * 140 - r * 20} y={1120 + r * 110} width={140} height={110} fill="#2A2622" opacity={0.85} /> : null,
            ),
          )}
          <rect x={620} y={160} width={340} height={600} fill="#BFD0DA" stroke={INK} strokeWidth={8} />
          {new Array(6).fill(0).map((_, i) => (
            <path key={i} d={`M 620 ${160 + i * 100} L 960 ${260 + i * 100} M 960 ${160 + i * 100} L 620 ${260 + i * 100}`} stroke="#6A7A86" strokeWidth={3} />
          ))}
          <rect x={80} y={240} width={360} height={260} fill="#2A3A2A" stroke={DT.gilt} strokeWidth={14} />
          <path d="M 120 460 Q 200 360 260 420 Q 320 340 400 460 Z" fill="#4A6A4A" />
          {cast.map((o, i) => (
            <g key={i}>
              <Character x={170 + i * 250} y={1320 + (i % 2) * 40} scale={1.05} facing={i < 2 ? 1 : -1} outfit={o} expression={i === 2 ? "smug" : "happy"} blink={blinkAt(f, i * 6)} pose={{armFrontUpper: 80, armFrontLower: 30, bob: breathe(f, i * 5), headTilt: Math.sin(f / 10 + i) * 4}} />
              <PaperSlip x={170 + i * 250 + (i < 2 ? 80 : -80)} y={1320 + (i % 2) * 40 - 240} s={0.6} rot={(i % 2 ? 8 : -8) + Math.sin(f / 8 + i) * 3} />
            </g>
          ))}
          {/* craftsman's leather apron */}
          <path d="M 680 1080 L 740 1080 L 760 1220 L 660 1220 Z" fill="#8A5A34" stroke={INK} strokeWidth={4} />
        </Svg>
        <Glow x={790} y={420} r={520} color="#F6F0D8" intensity={0.45} />
      </Cam>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};

// ---------- 16. Tavern by firelight: a handshake over tankards; prices on the slate; only paper slips, no flowers ----------
export const TavernDeal: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const sh = beats.shake ?? Math.round(dur * 0.5);
  const shakeT = interpolate(f, [sh - 8, sh], [0, 1], clamp);
  const pump = f > sh ? Math.sin((f - sh) / 2.5) * 10 : 0;
  return (
    <AbsoluteFill style={{background: DT.tavernDark}}>
      <Cam dur={dur} from={1.04} to={1.14} dx={20} origin="50% 55%">
        <Svg>
          <TavernRoom w={W} h={H} floorY={1080} frame={f} />
          <Character x={300} y={1340} scale={1.15} outfit={MERCHANT_D2} expression="happy" blink={blinkAt(f, 3)} pose={{armFrontUpper: 40 + shakeT * 45 + pump * 0.3, armFrontLower: 10, bob: breathe(f)}} />
          <Character x={780} y={1340} scale={1.15} facing={-1} outfit={SELLER} expression="smug" blink={blinkAt(f, 9)} pose={{armFrontUpper: 40 + shakeT * 45 - pump * 0.3, armFrontLower: 10, bob: breathe(f, 6)}} />
          {/* table */}
          <rect x={140} y={1180} width={800} height={46} fill={DT.wood} stroke={INK} strokeWidth={6} />
          <rect x={180} y={1226} width={40} height={240} fill={DT.woodDark} stroke={INK} strokeWidth={5} />
          <rect x={860} y={1226} width={40} height={240} fill={DT.woodDark} stroke={INK} strokeWidth={5} />
          <Tankard x={260} y={1180} s={0.9} />
          <Tankard x={830} y={1180} s={0.9} rot={4} />
          <PaperSlip x={540} y={1150} s={1} rot={-6} />
          <PaperSlip x={600} y={1162} s={0.8} rot={10} />
          <Candle x={440} y={1180} frame={f} s={0.8} />
          {/* hands meeting */}
          {shakeT > 0.6 && <circle cx={540} cy={1340 - 1.15 * 250 + pump} r={20} fill="#F3D3B2" stroke={INK} strokeWidth={5} />}
        </Svg>
        <Glow x={860} y={900} r={460} color="#FF9A40" intensity={0.45} />
        <Glow x={440} y={1060} r={260} color="#FFD27A" intensity={0.45} />
      </Cam>
      <Vignette strength={0.6} />
    </AbsoluteFill>
  );
};

// ---------- 17. The seller holds out a bill; the buyer folds his arms and turns away; the court's doors swing shut ----------
export const RefusePay: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const tn = beats.turn ?? Math.round(dur * 0.3);
  const dr = beats.doors ?? Math.round(dur * 0.7);
  const turned = f > tn;
  const shut = interpolate(f, [dr - 4, dr + 10], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: DT.skyTop}}>
      <Cam dur={dur} from={1.04} to={1.12} origin="50% 45%">
        <Svg>
          <WinterSky w={W} h={H} id="rp" />
          {/* court building */}
          <rect x={160} y={300} width={760} height={900} fill={DT.stone} stroke={INK} strokeWidth={8} />
          <path d="M 120 310 L 540 120 L 960 310 Z" fill="#D2C6AC" stroke={INK} strokeWidth={8} />
          <circle cx={540} cy={240} r={44} fill={DT.gilt} stroke={INK} strokeWidth={6} />
          {[220, 360, 680, 820].map((cx) => (
            <rect key={cx} x={cx - 26} y={360} width={52} height={820} fill="#EFE7D4" stroke={INK} strokeWidth={6} />
          ))}
          {/* doorway and doors */}
          <rect x={430} y={760} width={220} height={440} fill="#1A1410" stroke={INK} strokeWidth={6} />
          <g>
            <rect x={430} y={760} width={110 * Math.max(0.08, shut)} height={440} fill="#5A3A22" stroke={INK} strokeWidth={6} />
            <rect x={650 - 110 * Math.max(0.08, shut)} y={760} width={110 * Math.max(0.08, shut)} height={440} fill="#5A3A22" stroke={INK} strokeWidth={6} />
          </g>
          <rect x={0} y={1200} width={W} height={760} fill="#BFB8A8" stroke={INK} strokeWidth={6} />
          <Character x={330} y={1440} scale={1.2} outfit={SELLER} expression={turned ? "angry" : "neutral"} blink={blinkAt(f, 3)} pose={{armFrontUpper: 95, armFrontLower: 0, bob: breathe(f)}} talk={turned ? Math.abs(Math.sin(f / 3)) * 0.5 : 0} />
          <PaperSlip x={330 + 1.2 * 130} y={1440 - 1.2 * 260} s={0.9} rot={-4} />
          <Character
            x={760}
            y={1440}
            scale={1.2}
            facing={turned ? 1 : -1}
            outfit={MERCHANT_D}
            expression="smug"
            blink={blinkAt(f, 8)}
            pose={turned ? {...walkPose(f, 0.6), armFrontUpper: 70, armFrontLower: 100, armBackUpper: 60, armBackLower: 110} : {armFrontUpper: 70, armFrontLower: 100, armBackUpper: 60, armBackLower: 110, bob: breathe(f, 4)}}
          />
        </Svg>
      </Cam>
      <Vignette strength={0.45} />
    </AbsoluteFill>
  );
};

// ---------- 18. A records ledger flips through nearly blank pages; the historian raises an eyebrow ----------
export const BankruptLedger: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const flip = (f / 5) % 1;
  const page = Math.floor(f / 5);
  return (
    <AbsoluteFill style={{background: "#2A201A"}}>
      <Cam dur={dur} from={1.02} to={1.1} dy={-10}>
        <Svg>
          <rect x={0} y={0} width={W} height={H} fill="#3A2E24" />
          <rect x={0} y={1180} width={W} height={800} fill="#5A3A22" stroke={INK} strokeWidth={6} />
          <Character x={890} y={1180} scale={0.95} facing={-1} outfit={HISTORIAN} expression="thinking" blink={blinkAt(f, 4)} pose={{bob: breathe(f), headTilt: -8}} />
          {/* raised brow mark */}
          
          <g transform="translate(400 900) scale(0.88)">
            <rect x={-380} y={-300} width={760} height={560} rx={10} fill="#6A2E22" stroke={INK} strokeWidth={8} />
            <path d="M -360 -280 L -10 -270 L -10 240 L -360 230 Z" fill="#F1E3C2" stroke={INK} strokeWidth={6} />
            <path d="M 10 -270 L 360 -280 L 360 230 L 10 240 Z" fill="#F1E3C2" stroke={INK} strokeWidth={6} />
            <text x={-185} y={-210} textAnchor="middle" fontFamily={fonts.label} fontSize={36} fontWeight={900} fill={palette.inkBrown}>
              BANKRUPTCIES
            </text>
            <path d="M -320 -180 L -50 -180" stroke={palette.inkBrown} strokeWidth={4} />
            {page % 5 === 2 && <path d="M -300 -140 q 30 -8 60 0 q 30 8 60 0" stroke={palette.inkBrown} strokeWidth={4} fill="none" />}
            {new Array(9).fill(0).map((_, i) => (
              <path key={i} d={`M 40 ${-220 + i * 48} L 330 ${-220 + i * 48}`} stroke="#D9C9A2" strokeWidth={3} />
            ))}
            {new Array(9).fill(0).map((_, i) => (
              <path key={`l${i}`} d={`M -330 ${-120 + i * 40} L -40 ${-120 + i * 40}`} stroke="#D9C9A2" strokeWidth={3} />
            ))}
            {/* turning page */}
            <path d={`M 10 -270 Q ${10 + 350 * Math.cos(flip * Math.PI)} -300 ${10 + 350 * Math.cos(flip * Math.PI)} -275 L ${10 + 350 * Math.cos(flip * Math.PI)} 235 L 10 240 Z`} fill="#F6EAD0" stroke={INK} strokeWidth={5} />
          </g>
        </Svg>
        <Glow x={460} y={880} r={560} color="#FFE9A8" intensity={0.35} />
      </Cam>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};

// ---------- 19. Amsterdam harbour in bright daylight: tall ships unloading, cranes swinging, flags snapping ----------
export const BusyHarbour: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const swing = Math.sin(f / 18) * 14;
  return (
    <AbsoluteFill style={{background: "#9FC3E0"}}>
      <Cam dur={dur} from={1.04} to={1.14} dx={-50} origin="50% 50%">
        <Svg>
          <WinterSky w={W} h={H} id="bh" top="#7FB0DA" low="#E8F0F4" />
          {[0, 1, 2].map((i) => (
            <ellipse key={i} cx={((f * 1.2 + i * 420) % 1500) - 200} cy={260 + i * 90} rx={170} ry={46} fill="#FFFFFF" opacity={0.85} />
          ))}
          {/* skyline of gables */}
          {new Array(9).fill(0).map((_, i) => (
            <path key={i} d={`M ${i * 130} 860 L ${i * 130} ${700 - (i % 3) * 40} L ${i * 130 + 65} ${640 - (i % 3) * 40} L ${i * 130 + 130} ${700 - (i % 3) * 40} L ${i * 130 + 130} 860 Z`} fill={i % 2 ? DT.brickDark : "#7A4A3A"} stroke={INK} strokeWidth={4} />
          ))}
          <path d="M 860 860 L 860 560 L 900 500 L 940 560 L 940 860 Z" fill="#8A7A6A" stroke={INK} strokeWidth={5} />
          <rect x={0} y={860} width={W} height={1100} fill="#4A7A9A" />
          {new Array(10).fill(0).map((_, i) => (
            <path key={i} d={`M ${((i * 160 + f * 2) % 1240) - 120} ${920 + (i % 4) * 90} q 40 -10 80 0`} stroke="#CFE4F0" strokeWidth={5} fill="none" opacity={0.7} />
          ))}
          <Galleon x={300} y={1040} scale={0.9} frame={f} spanish={false} flag="none" plain dim={0} billow={0.2} />
          <Galleon x={820} y={1120} scale={1.05} frame={f + 30} seed={2} spanish={false} flag="none" plain dim={0} billow={0.1} />
          {/* quay with barrels and bales */}
          <rect x={0} y={1300} width={W} height={660} fill="#8A7A6A" stroke={INK} strokeWidth={6} />
          {/* crane */}
          <g transform="translate(560 1300)">
            <rect x={-30} y={-420} width={60} height={420} fill={DT.wood} stroke={INK} strokeWidth={6} />
            <g transform={`rotate(${swing} 0 -400)`}>
              <rect x={-20} y={-420} width={320} height={34} fill={DT.woodDark} stroke={INK} strokeWidth={6} />
              <path d="M 290 -390 L 290 -200" stroke={INK} strokeWidth={4} />
              <rect x={250} y={-200} width={80} height={70} fill="#C9A45E" stroke={INK} strokeWidth={5} />
            </g>
          </g>
          {[120, 220, 820, 920].map((bx, i) => (
            <g key={bx}>
              <ellipse cx={bx} cy={1400} rx={46} ry={60} fill={DT.wood} stroke={INK} strokeWidth={5} />
              <path d={`M ${bx - 44} 1380 L ${bx + 44} 1380 M ${bx - 44} 1420 L ${bx + 44} 1420`} stroke={INK} strokeWidth={4} />
              {i % 2 === 0 && <rect x={bx - 40} y={1300} width={80} height={46} fill="#D9C094" stroke={INK} strokeWidth={4} />}
            </g>
          ))}
          <Character x={400} y={1560} scale={0.95} outfit={CRAFTSMAN} expression="determined" pose={walkPose(f, 1.2)} />
          <Character x={700} y={1600} scale={0.95} facing={-1} outfit={MERCHANT_D2} expression="happy" pose={walkPose(f, 1.0, 5)} />
        </Svg>
        <Glow x={800} y={300} r={600} color="#FFF4D0" intensity={0.4} />
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};

// ---------- 20. The empty gilt frame hangs alone on a dark wall under a spotlight ----------
export const EmptyFrame: React.FC<SceneProps> = ({dur}) => {
  const f = useCurrentFrame();
  const sway = Math.sin(f / 14) * 1.2;
  return (
    <AbsoluteFill style={{background: "#141012"}}>
      <Cam dur={dur} from={1.0} to={1.1} origin="50% 40%">
        <Svg>
          <rect x={0} y={0} width={W} height={H} fill="#2A2026" />
          <path d="M 540 0 L 980 1500 L 100 1500 Z" fill="#FFF4D0" opacity={0.08} />
          <path d="M 540 120 L 360 420 M 540 120 L 720 420" stroke={DT.giltDark} strokeWidth={5} />
          <circle cx={540} cy={120} r={14} fill={DT.gilt} stroke={INK} strokeWidth={4} />
          <g transform={`rotate(${sway} 540 120) translate(540 860) scale(0.62) translate(-540 -960)`}>
            <rect x={0} y={0} width={W} height={H} fill="#1A1416" />
            <text x={540} y={1000} textAnchor="middle" fontFamily={fonts.label} fontSize={240} fontWeight={900} fill={DT.gilt} opacity={0.75 + Math.sin(f / 6) * 0.15}>
              ?
            </text>
            <GiltFrame w={W} h={H} id="ef" />
          </g>
        </Svg>
        <Glow x={540} y={760} r={600} color="#FFE9B0" intensity={0.35} />
      </Cam>
      <Vignette strength={0.7} />
    </AbsoluteFill>
  );
};

// ---------- 21. A 1600s press prints a pamphlet with a tulip woodcut and a jester's cap; a street singer waves a song sheet ----------
export const PamphletPress: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const p0 = beats.pull ?? 4;
  const pull = Math.max(0, Math.sin(Math.max(0, f - p0) / 7));
  const lifted = interpolate(f, [p0 + 22, p0 + 36], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#2A2018"}}>
      <Cam dur={dur} from={1.04} to={1.14} dx={-20} origin="50% 45%">
        <Svg>
          <rect x={0} y={0} width={W} height={H} fill="#5A4636" />
          {/* drying sheets on a line */}
          <path d="M 0 220 Q 540 260 1080 220" stroke={INK} strokeWidth={4} fill="none" />
          {[100, 300, 500, 700, 900].map((px, i) => (
            <g key={px} transform={`translate(${px} ${236}) rotate(${Math.sin(f / 12 + i) * 3})`}>
              <rect x={-60} y={0} width={120} height={160} fill={DT.paper} stroke={INK} strokeWidth={4} />
              <path d="M -40 30 L 40 30 M -40 120 L 30 120" stroke={palette.inkBrown} strokeWidth={4} />
              <path d="M -10 100 L -10 60 M -20 60 Q -22 40 -10 34 Q 2 40 0 60 Z" stroke={palette.inkBrown} strokeWidth={3} fill="none" />
            </g>
          ))}
          <rect x={0} y={1260} width={W} height={700} fill="#3A2A1E" />
          <PrintingPress x={360} y={1300} s={1.05} pull={pull} />
          <Character x={600} y={1320} scale={1.0} facing={-1} outfit={CRAFTSMAN} expression="determined" blink={blinkAt(f, 3)} pose={{armFrontUpper: 120 + pull * 30, armFrontLower: -10, bob: breathe(f)}} />
          <Pamphlet x={360 + lifted * 120} y={940 - lifted * 260} s={0.5 + lifted * 0.6} rot={-6 + lifted * 10} />
          {/* street singer through the doorway */}
          <rect x={780} y={560} width={260} height={700} fill="#BFD0DA" stroke={INK} strokeWidth={8} />
          <Character x={910} y={1250} scale={0.85} outfit={SINGER} expression="laugh" talk={Math.abs(Math.sin(f / 4)) * 0.8} blink={blinkAt(f, 7)} pose={{armFrontUpper: 140 + Math.sin(f / 5) * 15, armFrontLower: -10, bob: breathe(f, 3)}} />
          <rect x={950 + Math.sin(f / 5) * 10} y={820} width={70} height={90} fill={DT.paper} stroke={INK} strokeWidth={4} />
        </Svg>
        <Glow x={360} y={900} r={460} color="#FFE2A0" intensity={0.35} />
      </Cam>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};

// ---------- 22. 1841: a young writer at a lamplit desk; a printed book thumps down; the legend's pages fly into it ----------
export const MackayDesk: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const bk = beats.book ?? Math.round(dur * 0.6);
  const book = interpolate(f, [bk - 6, bk], [0, 1], {...clamp, easing: easeOut});
  const fly = interpolate(f, [4, bk - 6], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: "#1E1812"}}>
      <Cam dur={dur} from={1.06} to={1.14} origin="45% 50%" shake={book > 0.9 && f < bk + 4 ? 5 : 0}>
        <Svg>
          <rect x={0} y={0} width={W} height={H} fill="#3A2E28" />
          {/* wallpaper stripes, gas-era study */}
          {new Array(12).fill(0).map((_, i) => (
            <rect key={i} x={i * 90} y={0} width={40} height={1150} fill="#443630" />
          ))}
          <rect x={80} y={200} width={300} height={380} fill="#24303A" stroke={DT.gilt} strokeWidth={12} />
          <circle cx={230} cy={330} r={60} fill="#E8E0C0" opacity={0.85} />
          <rect x={0} y={1150} width={W} height={800} fill="#2A1E16" />
          <Character x={420} y={1320} scale={1.2} outfit={MACKAY} expression="smug" blink={blinkAt(f, 4)} holding="quill" frame={f} pose={{armFrontUpper: 70 + Math.sin(f / 3) * 6, armFrontLower: 40, bob: breathe(f)}} />
          <rect x={80} y={1110} width={920} height={40} fill="#6A4428" stroke={INK} strokeWidth={6} />
          <rect x={120} y={1150} width={840} height={260} fill="#4E321C" stroke={INK} strokeWidth={6} />
          {/* oil lamp */}
          <g transform="translate(860 1110)">
            <rect x={-40} y={-20} width={80} height={20} fill={DT.gilt} stroke={INK} strokeWidth={4} />
            <path d="M -30 -20 Q -50 -80 0 -90 Q 50 -80 30 -20 Z" fill={DT.gilt} stroke={INK} strokeWidth={5} />
            <path d="M -26 -90 L -18 -220 L 18 -220 L 26 -90 Z" fill="#F6F0D8" opacity={0.8} stroke={INK} strokeWidth={4} />
            <path d="M 0 -110 Q -10 -140 0 -170 Q 10 -140 0 -110 Z" fill="#FFC24A" />
          </g>
          {/* legend pages flying into the book */}
          {new Array(6).fill(0).map((_, i) => {
            const t = Math.min(1, Math.max(0, fly * 1.4 - i * 0.08));
            const sx = 120 + i * 160;
            const sy = 300 + (i % 2) * 140;
            return (
              <g key={i} transform={`translate(${lerp(t, 0, 1, sx, 640)} ${lerp(t, 0, 1, sy, 1060)}) rotate(${(1 - t) * (i * 40 - 100)}) scale(${1 - t * 0.6})`} opacity={1 - t * 0.9}>
                <rect x={-60} y={-80} width={120} height={160} fill={DT.paper} stroke={DT.gilt} strokeWidth={8} />
                <Tulip x={0} y={50} s={0.28} />
              </g>
            );
          })}
          {/* the book */}
          <g transform={`translate(640 ${1110 - (1 - book) * 500}) rotate(${(1 - book) * -20})`} opacity={book}>
            <rect x={-170} y={-70} width={340} height={70} rx={6} fill="#2E3E5A" stroke={INK} strokeWidth={6} />
            <rect x={-170} y={-90} width={340} height={30} rx={6} fill="#3E4E6A" stroke={INK} strokeWidth={6} />
            <path d="M -140 -40 L 140 -40" stroke={DT.gilt} strokeWidth={6} />
            <path d="M -100 -22 L 100 -22" stroke={DT.gilt} strokeWidth={4} />
          </g>
        </Svg>
        <Glow x={860} y={950} r={480} color="#FFD27A" intensity={0.55} />
      </Cam>
      <Vignette strength={0.6} />
    </AbsoluteFill>
  );
};

// ---------- 23. A modern tulip field in red-and-white stripes at golden hour, a windmill, walkers; the gilt frame drops in around it ----------
export const TulipFieldEnd: React.FC<SceneProps> = ({dur, beats}) => {
  const f = useCurrentFrame();
  const fr = beats.frame ?? Math.round(dur * 0.75);
  const t = interpolate(f, [fr - 10, fr + 6], [0, 1], {...clamp, easing: easeOut});
  return (
    <AbsoluteFill style={{background: "#F2B46A"}}>
      <Cam dur={dur} from={1.16} to={1.0} dy={20} origin="50% 55%">
        <Svg>
          <WinterSky w={W} h={H} id="tf" top="#F29A5A" low="#FCE2A8" />
          <circle cx={760} cy={620} r={110} fill="#FFE9B0" />
          <Windmill x={300} y={900} s={0.9} frame={f} />
          <rect x={0} y={880} width={W} height={1080} fill="#5A8A3A" />
          {/* striped rows of tulips receding */}
          {new Array(9).fill(0).map((_, r) => {
            const y = 900 + r * r * 14 + r * 30;
            const col = r % 3 === 0 ? DT.tulipRed : r % 3 === 1 ? "#FFF6EC" : "#F2C94A";
            return <rect key={r} x={0} y={y} width={W} height={10 + r * 8} fill={col} stroke={INK} strokeWidth={2} />;
          })}
          {new Array(7).fill(0).map((_, i) => (
            <Tulip key={i} x={80 + i * 150} y={1700 + (i % 2) * 40} s={1.1} sway={Math.sin(f / 14 + i) * 0.5} />
          ))}
          <Character x={620} y={1240} scale={0.7} outfit={{coat: "#2E6A8A", coatTrim: "#1E4A6A", hair: "#3A2A1E", skin: "#F3D3B2"}} expression="happy" pose={walkPose(f, 0.8)} />
          <Character x={720} y={1250} scale={0.7} outfit={{coat: "#B83A2E", coatTrim: "#7A2018", longHair: "#C9963A", hair: "#C9963A", skin: "#F6D9BE"}} expression="happy" pose={walkPose(f, 0.8, 6)} />
          <GiltFrame w={W} h={H} t={t} id="tf" />
        </Svg>
        <Glow x={760} y={620} r={560} color="#FFE9B0" intensity={0.55} />
      </Cam>
      <Vignette strength={0.35} />
    </AbsoluteFill>
  );
};

