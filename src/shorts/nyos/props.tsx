/** Props for "The Lake That Killed a Village in One Night" (Lake Nyos, 1986) — same flat ink style as the other shorts. */
import React from "react";
import { INK } from "../airpocket/Harrison";
import { H, W, rnd, waveLine } from "../airpocket/kit";

// ---------- sky ----------
export type SkyKind = "night" | "day" | "sunrise" | "sunset" | "dusk";
const SKIES: Record<SkyKind, [string, string]> = {
  night: ["#060B1C", "#1B2A4E"],
  dusk: ["#2B2F5E", "#C9706A"],
  day: ["#58A9E6", "#CFEBFA"],
  sunrise: ["#7FA6D6", "#F7C98B"],
  sunset: ["#3B3A72", "#F29A5C"],
};
export const Sky: React.FC<{ id: string; kind: SkyKind; stars?: number }> = ({ id, kind, stars = 0 }) => (
  <g>
    <defs>
      <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={SKIES[kind][0]} />
        <stop offset="1" stopColor={SKIES[kind][1]} />
      </linearGradient>
    </defs>
    <rect x={-300} y={-300} width={W + 600} height={H + 600} fill={`url(#${id}-sky)`} />
    {stars > 0 && Array.from({ length: 60 }, (_, i) => (
      <circle key={i} cx={rnd(i) * W} cy={rnd(i + 9) * 700} r={1.5 + rnd(i + 3) * 2.5} fill="#FFFFFF" opacity={stars * (0.4 + 0.6 * rnd(i + 5))} />
    ))}
  </g>
);
export const Moon: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 60 }) => (
  <g>
    <circle cx={x} cy={y} r={r * 2.2} fill="#FFF7D6" opacity={0.08} />
    <circle cx={x} cy={y} r={r} fill="#FFF3C4" stroke={INK} strokeWidth={6} />
    <circle cx={x - r * 0.3} cy={y - r * 0.1} r={r * 0.16} fill="#EADFAE" />
    <circle cx={x + r * 0.25} cy={y + r * 0.3} r={r * 0.1} fill="#EADFAE" />
  </g>
);
export const Sun: React.FC<{ x: number; y: number; r?: number; color?: string }> = ({ x, y, r = 90, color = "#FFD36B" }) => (
  <g>
    <circle cx={x} cy={y} r={r * 1.8} fill={color} opacity={0.18} />
    <circle cx={x} cy={y} r={r} fill={color} stroke={INK} strokeWidth={6} />
  </g>
);

// ---------- hills + crater lake ----------
/** Palette per time of day: [far hills, near hills, grass, lake, lake highlight] */
export const LAND: Record<SkyKind, [string, string, string, string, string]> = {
  night: ["#141E35", "#1B2A3F", "#1F3A2E", "#0E2240", "#6F8FC6"],
  dusk: ["#3D3E62", "#3E4D4A", "#3F6B45", "#2D4F7A", "#F2B38B"],
  day: ["#6FA07A", "#4F8A4F", "#69A84F", "#2F86B8", "#CFEFFF"],
  sunrise: ["#8C8FA6", "#5E7E5A", "#7AA95A", "#4A8FBF", "#FBE2B5"],
  sunset: ["#4C4374", "#3F5848", "#4E7A47", "#36507E", "#F7B27A"],
};
/** Two rounded ridges with the lake held between them (lake surface centre at y=lakeY). */
export const Hills: React.FC<{ kind: SkyKind; lakeY?: number; t?: number; lake?: boolean }> = ({ kind, lakeY = 760, t = 0, lake = true }) => {
  const [far, near, , water, hi] = LAND[kind];
  return (
    <g>
      <path d={`M-200 ${lakeY - 40} Q100 ${lakeY - 380} 380 ${lakeY - 260} Q600 ${lakeY - 420} 820 ${lakeY - 280} Q1050 ${lakeY - 360} 1280 ${lakeY - 120} L1280 ${lakeY + 200} L-200 ${lakeY + 200} Z`}
        fill={far} stroke={INK} strokeWidth={6} />
      {lake && (
        <g>
          <ellipse cx={540} cy={lakeY} rx={430} ry={70} fill={water} stroke={INK} strokeWidth={6} />
          <path d={waveLine(lakeY - 10, 2, 140, t, 200, 880)} stroke={hi} strokeWidth={4} fill="none" opacity={0.6} />
          <path d={waveLine(lakeY + 18, 2, 160, t * 0.8, 260, 820)} stroke={hi} strokeWidth={3} fill="none" opacity={0.4} />
        </g>
      )}
      {/* the crater rim in front of the lake */}
      <path d={`M-200 ${lakeY + 40} Q200 ${lakeY - 20} 380 ${lakeY + 50} Q540 ${lakeY + 90} 700 ${lakeY + 50} Q880 ${lakeY - 20} 1280 ${lakeY + 30} L1280 ${lakeY + 400} L-200 ${lakeY + 400} Z`}
        fill={near} stroke={INK} strokeWidth={6} />
    </g>
  );
};

/** Faint mist wisps drifting up from a line. */
export const Mist: React.FC<{ t: number; y: number; x0?: number; x1?: number; opacity?: number; rise?: number; seed?: number }> = ({
  t, y, x0 = 160, x1 = 920, opacity = 0.35, rise = 120, seed = 0,
}) => (
  <g opacity={opacity}>
    {Array.from({ length: 9 }, (_, i) => {
      const life = 4;
      const age = (t + rnd(i + seed) * life) % life;
      const x = x0 + rnd(i + seed + 20) * (x1 - x0) + Math.sin(age + i) * 20;
      return <ellipse key={i} cx={x} cy={y - age * (rise / life)} rx={60 + age * 15} ry={16 + age * 3} fill="#EAF2FF" opacity={Math.sin((age / life) * Math.PI)} />;
    })}
  </g>
);

// ---------- village ----------
/** Round mud hut with a thatched cone roof; origin = ground centre. */
export const Hut: React.FC<{ scale?: number; lit?: number; night?: boolean; door?: boolean }> = ({ scale = 1, lit = 0, night = false, door = true }) => (
  <g transform={`scale(${scale})`}>
    <path d="M-110 0 L-110 -130 Q0 -150 110 -130 L110 0 Q0 14 -110 0 Z" fill={night ? "#5B3D2A" : "#A8693F"} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-150 -120 L0 -300 L150 -120 Q0 -100 -150 -120 Z" fill={night ? "#6E5A36" : "#CFA65C"} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-120 + i * 48} -122 L${-50 + i * 20} -250`} stroke={night ? "#57472A" : "#A8873F"} strokeWidth={5} />)}
    {door && <path d="M-30 0 L-30 -80 Q0 -100 30 -80 L30 0 Z" fill="#2B1C12" stroke={INK} strokeWidth={5} />}
    <rect x={50} y={-96} width={36} height={30} rx={4} fill={lit > 0 ? `rgba(255,200,110,${0.25 + 0.75 * lit})` : "#2B1C12"} stroke={INK} strokeWidth={5} />
    {lit > 0 && <circle cx={68} cy={-81} r={60} fill="#FFC56E" opacity={0.12 * lit} />}
  </g>
);

/** Market stall: wooden table under a cloth awning, with fruit or cloth. */
export const Stall: React.FC<{ goods: "fruit" | "cloth"; awning?: string }> = ({ goods, awning = "#E0453A" }) => (
  <g>
    <path d="M-150 -230 L150 -230 L170 -180 L-170 -180 Z" fill={awning} stroke={INK} strokeWidth={6} />
    {[-110, -40, 30, 100].map((x) => <path key={x} d={`M${x} -180 q18 22 36 0`} fill={awning} stroke={INK} strokeWidth={5} />)}
    <path d="M-140 -180 L-140 0 M140 -180 L140 0" stroke="#5A3E2B" strokeWidth={12} />
    <rect x={-160} y={-70} width={320} height={24} fill="#8B6A48" stroke={INK} strokeWidth={6} />
    <path d="M-150 -46 L-150 0 M150 -46 L150 0" stroke="#5A3E2B" strokeWidth={10} />
    {goods === "fruit"
      ? [[-110, "#F2A93B"], [-75, "#E0453A"], [-40, "#F2C230"], [-5, "#6DBE5A"], [30, "#F2A93B"], [65, "#E0453A"], [100, "#F2C230"], [-92, "#6DBE5A"], [-22, "#F2A93B"], [48, "#6DBE5A"], [83, "#F2A93B"]]
        .map(([x, c], i) => <circle key={i} cx={x as number} cy={i > 6 ? -110 : -88} r={20} fill={c as string} stroke={INK} strokeWidth={4} />)
      : [["#2F86B8", "#F2C230"], ["#E0453A", "#FFFFFF"], ["#6DBE5A", "#E0453A"], ["#9A5BC6", "#F2C230"]].map(([a, b], i) => (
        <g key={i} transform={`translate(${-120 + i * 62} -150)`}>
          <rect width={52} height={80} fill={a} stroke={INK} strokeWidth={4} />
          {[10, 30, 50].map((y) => <rect key={y} x={0} y={y} width={52} height={8} fill={b} />)}
        </g>
      ))}
  </g>
);

/** Highland cow (side view, facing right); lying = folded legs, eyes closed. Origin = ground under its middle. */
export const Cow: React.FC<{ lying?: boolean; color?: string; t?: number }> = ({ lying = false, color = "#B0703C", t = 0 }) => {
  const y = lying ? 40 : 0;
  return (
    <g transform={`translate(0 ${y})`}>
      {!lying && [-80, -50, 50, 80].map((x, i) => <path key={x} d={`M${x} -60 L${x + Math.sin(t * 2 + i) * 3} 0`} stroke={INK} strokeWidth={12} strokeLinecap="round" />)}
      {lying && <path d="M-90 -14 Q-40 0 0 -10 M30 -14 Q70 0 100 -10" stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" />}
      <path d="M-120 -110 Q-125 -150 -80 -160 Q-40 -175 0 -165 Q40 -195 70 -165 Q120 -160 125 -115 Q125 -60 90 -55 L-90 -55 Q-122 -60 -120 -110 Z" fill={color} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <ellipse cx={-30} cy={-120} rx={28} ry={20} fill="#F2E6D8" opacity={0.9} />
      <path d="M-120 -120 Q-150 -100 -145 -70" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* head */}
      <g transform={`translate(140 ${lying ? -105 : -130}) rotate(${lying ? 25 : 0})`}>
        <path d="M-30 -30 Q20 -50 50 -10 Q60 30 30 40 Q-10 40 -30 10 Z" fill={color} stroke={INK} strokeWidth={7} />
        <ellipse cx={40} cy={24} rx={22} ry={16} fill="#E9B8A0" stroke={INK} strokeWidth={5} />
        <path d="M-20 -34 Q-40 -80 -10 -90 M10 -40 Q20 -86 50 -80" stroke="#F2E6D8" strokeWidth={10} fill="none" strokeLinecap="round" />
        <path d="M-20 -34 Q-40 -80 -10 -90 M10 -40 Q20 -86 50 -80" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
        {lying ? <path d="M6 -6 q8 6 16 0" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" /> : <circle cx={14} cy={-4} r={6} fill={INK} />}
      </g>
    </g>
  );
};

/** Hurricane lantern; `fallen` lays it on its side with spilled glow out. Origin = base centre. */
export const Lantern: React.FC<{ fallen?: boolean; lit?: number }> = ({ fallen = false, lit = 1 }) => (
  <g transform={fallen ? "rotate(-82) translate(0 -10)" : ""}>
    {lit > 0 && <circle cx={0} cy={-60} r={110} fill="#FFC56E" opacity={0.18 * lit} />}
    <path d="M-34 0 L34 0 L28 -18 L-28 -18 Z" fill="#3B4250" stroke={INK} strokeWidth={5} />
    <path d="M-26 -18 Q-40 -60 -22 -100 L22 -100 Q40 -60 26 -18 Z" fill={lit > 0 ? `rgba(255,214,140,${0.4 + 0.5 * lit})` : "rgba(180,200,220,0.35)"} stroke={INK} strokeWidth={5} />
    {lit > 0 && <path d="M0 -40 Q-8 -56 0 -70 Q8 -56 0 -40 Z" fill="#FF9A3C" />}
    <path d="M-28 -100 L28 -100 L20 -118 L-20 -118 Z" fill="#3B4250" stroke={INK} strokeWidth={5} />
    <path d="M-16 -118 Q0 -150 16 -118" fill="none" stroke={INK} strokeWidth={5} />
  </g>
);

/** Village row: huts along a path, seen from slightly above. lights[i] = 0..1 window light for hut i. */
export const VILLAGE = [
  { x: 150, y: 1460, s: 0.85 }, { x: 420, y: 1420, s: 0.75 }, { x: 700, y: 1450, s: 0.82 }, { x: 960, y: 1430, s: 0.78 },
  { x: 280, y: 1700, s: 1.0 }, { x: 820, y: 1720, s: 1.05 },
];
export const Village: React.FC<{ kind: SkyKind; lights?: number[]; door?: boolean }> = ({ kind, lights = [], door = true }) => {
  const night = kind === "night";
  return (
    <g>
      {/* ground + path */}
      <rect x={-300} y={1300} width={W + 600} height={H} fill={LAND[kind][2]} />
      <path d="M380 1300 Q520 1500 460 1920 L640 1920 Q600 1500 700 1300 Z" fill={night ? "#3A3328" : "#C9A86B"} opacity={0.9} />
      {VILLAGE.map((h, i) => (
        <g key={i} transform={`translate(${h.x} ${h.y})`}><Hut scale={h.s} lit={lights[i] ?? 0} night={night} door={door} /></g>
      ))}
    </g>
  );
};

/** Lake cross-section for the science scenes: water layers, the volcano's magma below, CO2 rising. */
export const Cutaway: React.FC<{ t: number; fizz?: number; magma?: number }> = ({ t, fizz = 0.5, magma = 1 }) => (
  <g>
    <rect x={-200} y={-200} width={W + 400} height={H + 400} fill="#C9B79A" />
    {/* rock strata */}
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-200 ${1100 + i * 140} Q540 ${1060 + i * 150} 1280 ${1110 + i * 140}`} stroke="#B3A084" strokeWidth={18} fill="none" />)}
    {/* sky + ground line */}
    <rect x={-200} y={-200} width={W + 400} height={620} fill="#8FC9EA" />
    <path d="M-200 420 L120 420 Q200 360 260 420 L820 420 Q880 360 960 420 L1280 420 L1280 560 L-200 560 Z" fill="#6FA34F" stroke={INK} strokeWidth={6} />
    {/* the lake bowl (crater) */}
    <path d="M190 430 Q240 1000 540 1040 Q840 1000 890 430 Z" fill="#1F5E8A" stroke={INK} strokeWidth={8} />
    <path d="M220 560 Q270 980 540 1010 Q810 980 860 560 Z" fill="#163F63" opacity={0.85} />
    <path d="M190 432 L890 432" stroke="#BDEBFF" strokeWidth={8} />
    {/* magma below */}
    <defs>
      <radialGradient id="magma" cx="0.5" cy="0.4" r="0.6">
        <stop offset="0" stopColor="#FFD36B" />
        <stop offset="0.5" stopColor="#F2731F" />
        <stop offset="1" stopColor="#B3271E" />
      </radialGradient>
    </defs>
    <path d="M540 1040 Q500 1180 560 1300" stroke="#E0451F" strokeWidth={30} fill="none" opacity={magma} />
    <ellipse cx={560} cy={1520} rx={330} ry={200} fill="url(#magma)" stroke={INK} strokeWidth={8} opacity={magma} />
    <ellipse cx={560} cy={1520} rx={380} ry={250} fill="#F2731F" opacity={0.15 * magma * (0.7 + 0.3 * Math.sin(t * 3))} />
    {/* gas bubbles seeping up through the deep water */}
    {Array.from({ length: Math.round(8 + 26 * fizz) }, (_, i) => {
      const life = 5;
      const age = (t * 0.9 + rnd(i) * life) % life;
      const x = 360 + rnd(i + 7) * 360 + Math.sin(age * 2 + i) * 10;
      const y = 1010 - age * 90;
      return y > 600 ? <circle key={i} cx={x} cy={y} r={5 + rnd(i + 3) * 7} fill="rgba(230,250,255,0.35)" stroke="#E6FAFF" strokeWidth={3} opacity={0.9} /> : null;
    })}
  </g>
);
