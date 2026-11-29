/**
 * The 14 scenes of "TRUE STORY: The Lake That Killed a Village in One Night" (Lake Nyos, Cameroon, 1986),
 * one per scene of the brief. Care note from the brief: no bodies or suffering on screen —
 * empty paths, a fallen lamp and lights going out stand for the people.
 * Captions sit in the middle of the frame (y ≈ 1110–1300), so key action stays above or below that band.
 */
import React from "react";
import { Easing } from "remotion";
import { Harrison, INK, type HarrisonPose } from "../airpocket/Harrison";
import { Arrow, Burst, ComicText, Darkness, H, Label, W, lerp, pop, ramp, rnd, shake, waveD, waveLine } from "../airpocket/kit";
import type { BeatComp } from "../common/ShortPlayer";
import { Cow, Cutaway, Hills, Hut, LAND, Lantern, Mist, Moon, Sky, Stall, Sun, VILLAGE, Village } from "./props";

const Cam: React.FC<{ zoom?: number; cx?: number; cy?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({
  zoom = 1, cx = W / 2, cy = H / 2, dx = 0, dy = 0, children,
}) => <g transform={`translate(${cx + dx} ${cy + dy}) scale(${zoom}) translate(${-cx} ${-cy})`}>{children}</g>;

// ---------------------------------------------------------------- SCENE 1
// "In one night, a lake killed 1,746 people… and nobody saw it coming."
// Calm, beautiful lake at night, hills around it, a faint strange mist rising, a small village below.
const S01: BeatComp = ({ t, dur }) => (
  <Cam zoom={lerp(1, 1.08, ramp(t, 0, dur, Easing.inOut(Easing.sin)))} cy={900}>
    <Sky id="s01" kind="night" stars={1} />
    <Moon x={880} y={470} r={50} />
    <Hills kind="night" lakeY={860} t={t} />
    <ellipse cx={540} cy={860} rx={60} ry={10} fill="#FFF3C4" opacity={0.35} />
    <Mist t={t} y={850} opacity={0.4} rise={160} />
    <Village kind="night" lights={[1, 0.9, 1, 0.8, 1, 0.9]} />
  </Cam>
);

// ---------------------------------------------------------------- SCENE 2
// "It was 1986, in Cameroon. A busy market day. Everyone went to bed early."
// Happy village market in daytime, people selling fruit and cloth, cows nearby.
const LOOKS: HarrisonPose["look"][] = [
  { hair: "bun", hairColor: "#141414", beard: false, outfit: "dress", dress: "#F2A93B", feet: "bare" },
  { hair: "short", hairColor: "#141414", beard: true, outfit: "tee", shirt: "#4BA3E8", shorts: "#3B3B3B", feet: "shoes" },
  { hair: "long", hairColor: "#141414", beard: false, outfit: "dress", dress: "#6DBE5A", feet: "bare" },
  { hair: "short", hairColor: "#141414", beard: false, hat: "straw", outfit: "tee", shirt: "#E9E2CF", shorts: "#6B5A3A", feet: "bare" },
  { hair: "bun", hairColor: "#141414", beard: false, outfit: "dress", dress: "#9A5BC6", feet: "bare" },
];
const S02: BeatComp = ({ t, w, frame }) => {
  const label = pop(t, w(2) - 0.1);
  const evening = ramp(t, w(9) - 0.1, w(13) + 0.3);
  return (
    <Cam zoom={lerp(1.04, 1, ramp(t, 0, 1.2))}>
      <Sky id="s02" kind="day" />
      <Sun x={850} y={260} r={70} />
      <Hills kind="day" lakeY={640} t={t} />
      <rect x={-300} y={760} width={W + 600} height={H} fill={LAND.day[2]} />
      {/* huts behind the market */}
      {[[130, 900, 0.6], [930, 890, 0.62], [560, 860, 0.5]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y})`}><Hut scale={s} /></g>)}
      <rect x={-300} y={1000} width={W + 600} height={H} fill="#C9A86B" />
      <g transform="translate(270 1090)"><Stall goods="fruit" awning="#E0453A" /></g>
      <g transform="translate(800 1090)"><Stall goods="cloth" awning="#2F86B8" /></g>
      {/* traders and shoppers (feet on the market ground, above the caption band) */}
      {[[120, 1090, 0.42, 0], [430, 1095, 0.44, 1], [560, 1100, 0.4, 2], [670, 1092, 0.43, 3], [960, 1095, 0.42, 4]].map(([x, y, s, k], i) => (
        <Harrison key={i} x={x} y={y + Math.sin(t * 3 + i) * 2} scale={s}
          pose={{ look: LOOKS[k], expression: "smile", turn: i % 2 ? 0.5 : -0.5, lookX: i % 2 ? 1 : -1, blink: (t + i) % 3 < 0.1 ? 1 : 0,
            handR: i === 1 ? { x: 160, y: -330 + Math.sin(t * 5) * 30 } : undefined, frame }} />
      ))}
      {/* cows nearby, in the grass below */}
      <g transform="translate(260 1640) scale(1.15)"><Cow t={t} /></g>
      <g transform="translate(780 1720) scale(-1.05 1.05)"><Cow t={t + 1} color="#E9E2CF" /></g>
      <Label text="CAMEROON · 1986" x={540} y={420} k={label} size={60} color="#FFFFFF" />
      {/* evening falls: everyone goes to bed early */}
      <rect x={-300} y={-300} width={W + 600} height={H + 600} fill="#2B2F5E" opacity={evening * 0.6} />
    </Cam>
  );
};

// ---------------------------------------------------------------- SCENE 3
// "Then, at 9:30 at night… a strange boom." Village at night, dim lights, a big BOOM from the hills.
const S03: BeatComp = ({ t, w }) => {
  const boom = w(7) - 0.05;
  const sh = shake(t, boom, 22, 0.7);
  const k = pop(t, boom, 0.3);
  const ring = t > boom ? (t - boom) * 900 : 0;
  return (
    <Cam dx={sh.x} dy={sh.y}>
      <Sky id="s03" kind="night" stars={0.8} />
      <Hills kind="night" lakeY={780} t={t} />
      <Village kind="night" lights={[0.45, 0.4, 0.5, 0.35, 0.45, 0.4]} />
      <Label text="9:30 PM" x={540} y={330} k={pop(t, w(2) - 0.1)} size={70} color="#FFFFFF" />
      {t > boom && <circle cx={540} cy={640} r={ring} fill="none" stroke="#FFE9B0" strokeWidth={10} opacity={Math.max(0, 1 - (t - boom) / 0.9)} />}
      <Burst x={540} y={620} r={230} k={k} fill="#FFE9B0" />
      <ComicText text="BOOM" x={540} y={620} size={170} k={k} rot={-6} />
    </Cam>
  );
};

// ---------------------------------------------------------------- SCENE 4
// "People and animals fell to the ground." Dark street, a lamp knocked over, cows lying in the grass, no people visible.
const S04: BeatComp = ({ t }) => (
  <Cam zoom={lerp(1.02, 1.08, ramp(t, 0, 2.2))} cy={1200}>
    <Sky id="s04" kind="night" stars={0.5} />
    <Hills kind="night" lakeY={560} lake={false} />
    <rect x={-300} y={700} width={W + 600} height={H} fill="#1C3326" />
    <g transform="translate(330 1040) scale(1.2)"><Cow lying /></g>
    <g transform="translate(800 980) scale(-1 1)"><Cow lying color="#CFC6B2" /></g>
    {/* the street, with the lamp knocked over */}
    <path d="M-300 1380 Q540 1320 1380 1390 L1380 2300 L-300 2300 Z" fill="#2E2A24" />
    <g transform="translate(540 1620) scale(1.5)"><Lantern fallen lit={0.35 + 0.15 * Math.sin(t * 9)} /></g>
    <path d="M600 1640 q80 10 150 -4" stroke="#D9A55A" strokeWidth={12} opacity={0.45} fill="none" strokeLinecap="round" />
    <Darkness id="s04-d" opacity={0.55} cx={540} cy={1500} r={900} />
  </Cam>
);

// ---------------------------------------------------------------- SCENE 5
// "The next morning, the village was silent." Same village at sunrise, totally still, empty paths, birds gone.
const S05: BeatComp = ({ t, dur }) => (
  <Cam zoom={lerp(1, 1.04, ramp(t, 0, dur))} cy={1200}>
    <Sky id="s05" kind="sunrise" />
    <Sun x={300} y={520} r={80} color="#FFC870" />
    <Hills kind="sunrise" lakeY={780} t={0} />
    <Village kind="sunrise" lights={[0, 0, 0, 0, 0, 0]} />
    <Mist t={0.5} y={1380} opacity={0.22} rise={30} x0={40} x1={1040} />
  </Cam>
);

// ---------------------------------------------------------------- SCENE 6
// "No fire. No flood. No wounds. So what happened?" Three icons crossed out with a red X, a big question mark.
const Fire: React.FC = () => (
  <g>
    <path d="M0 110 C-90 110 -110 30 -70 -30 C-60 10 -30 20 -30 20 C-50 -40 -20 -100 30 -130 C20 -80 60 -60 80 -20 C110 40 80 110 0 110 Z" fill="#F2731F" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M0 100 C-40 100 -50 50 -20 20 C-10 50 20 40 20 10 C50 40 50 100 0 100 Z" fill="#FFD36B" />
  </g>
);
const Flood: React.FC = () => (
  <g>
    <path d="M0 -130 C40 -60 80 -10 80 40 C80 90 44 120 0 120 C-44 120 -80 90 -80 40 C-80 -10 -40 -60 0 -130 Z" fill="#4BA3E8" stroke={INK} strokeWidth={9} />
    <path d="M-40 40 Q-40 80 -10 90" stroke="#CFEFFF" strokeWidth={10} fill="none" strokeLinecap="round" />
  </g>
);
const Bandage: React.FC = () => (
  <g transform="rotate(-35)">
    <rect x={-130} y={-42} width={260} height={84} rx={40} fill="#E9C79A" stroke={INK} strokeWidth={9} />
    <rect x={-44} y={-42} width={88} height={84} fill="#F6E2C2" stroke={INK} strokeWidth={6} />
    {[-24, 0, 24].map((x) => [-18, 18].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r={4} fill="#B98A5A" />))}
  </g>
);
const XMark: React.FC<{ k: number }> = ({ k }) => (
  <g transform={`scale(${k})`} opacity={k > 0 ? 1 : 0}>
    <path d="M-120 -120 L120 120 M120 -120 L-120 120" stroke={INK} strokeWidth={50} strokeLinecap="round" />
    <path d="M-120 -120 L120 120 M120 -120 L-120 120" stroke="#E0453A" strokeWidth={32} strokeLinecap="round" />
  </g>
);
const S06: BeatComp = ({ t, w }) => {
  const icons = [{ C: Fire, at: w(0), x: w(1) }, { C: Flood, at: w(2), x: w(3) }, { C: Bandage, at: w(4), x: w(5) }];
  const q = pop(t, w(6) - 0.05, 0.4);
  return (
    <g>
      <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#F6EEDC" />
      {icons.map(({ C, at, x }, i) => (
        <g key={i} transform={`translate(${200 + i * 340} 560) scale(${pop(t, at - 0.08, 0.3) * 0.95})`}>
          <circle r={150} fill="#FFFFFF" stroke={INK} strokeWidth={9} />
          <C />
          <XMark k={pop(t, x - 0.05, 0.25)} />
        </g>
      ))}
      <ComicText text="?" x={540} y={1560} size={420} k={q} rot={8} fill="#FFFFFF" />
    </g>
  );
};

// ---------------------------------------------------------------- SCENE 7
// "The killer was hiding… in the lake." Close-up of the calm lake surface, dark and still, ominous.
const S07: BeatComp = ({ t, dur }) => (
  <Cam zoom={lerp(1, 1.12, ramp(t, 0, dur, Easing.in(Easing.quad)))} cy={1000}>
    <rect x={-300} y={-300} width={W + 600} height={H + 600} fill="#070D1A" />
    <path d="M-300 520 Q200 420 540 470 Q900 420 1380 520 L1380 600 L-300 600 Z" fill="#0F1A2B" stroke={INK} strokeWidth={6} />
    <defs>
      <linearGradient id="s07w" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#10283F" />
        <stop offset="1" stopColor="#03070F" />
      </linearGradient>
    </defs>
    <rect x={-300} y={560} width={W + 600} height={H} fill="url(#s07w)" />
    {/* moon reflection, barely trembling */}
    {Array.from({ length: 7 }, (_, i) => (
      <ellipse key={i} cx={680 + Math.sin(t * 0.8 + i) * 6} cy={700 + i * 46} rx={90 - i * 9} ry={6} fill="#FFF3C4" opacity={0.28 - i * 0.03} />
    ))}
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={waveLine(820 + i * 180, 3, 260, t * 0.4 + i, -200, W + 200)} stroke="#2A4A6E" strokeWidth={4} fill="none" opacity={0.6} />)}
    <Mist t={t} y={600} opacity={0.18} rise={60} x0={0} x1={1080} />
    <Darkness id="s07-d" opacity={0.5} cx={540} cy={900} r={900} />
  </Cam>
);

// ---------------------------------------------------------------- SCENE 8
// "Under the lake sits a sleeping volcano. It leaks gas into the water." Cutaway: glowing volcano underneath, bubbles rising.
const S08: BeatComp = ({ t, w }) => {
  const reveal = ramp(t, 0, 0.6);
  return (
    <Cam zoom={lerp(1.1, 1, reveal)} cy={900}>
      <Cutaway t={t} fizz={ramp(t, w(8), w(12) + 0.3) * 0.7 + 0.2} magma={ramp(t, w(4), w(6) + 0.2)} />
      <Label text="SLEEPING VOLCANO" x={560} y={1790} k={pop(t, w(5) - 0.1)} size={56} color="#FFD36B" />
      <Label text="GAS" x={850} y={300} k={pop(t, w(9) - 0.1)} size={64} color="#E6FAFF" />
      <Arrow x1={820} y1={350} x2={640} y2={700} k={pop(t, w(9) - 0.1)} color="#E6FAFF" />
    </Cam>
  );
};

// ---------------------------------------------------------------- SCENE 9
// "Like a soda bottle, filling up with fizz… for hundreds of years." Giant soda bottle shaped like the lake, full of bubbles, a calendar flipping.
const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
const S09: BeatComp = ({ t, w, dur }) => {
  const fill = ramp(t, 0, dur);
  const cal = pop(t, w(7) - 0.2);
  const page = Math.floor(Math.max(0, t - (w(7) - 0.2)) * 14);
  return (
    <g>
      <rect x={-100} y={-100} width={W + 200} height={H + 200} fill="#13263A" />
      {/* the bottle: a soda bottle whose body is the lake's bowl */}
      <g transform="translate(540 0)">
        <path d="M-60 170 L60 170 L60 300 Q60 360 120 400 Q330 470 360 640 Q390 900 200 1020 Q0 1080 -200 1020 Q-390 900 -360 640 Q-330 470 -120 400 Q-60 360 -60 300 Z"
          fill="rgba(170,225,240,0.25)" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <rect x={-74} y={120} width={148} height={60} rx={10} fill="#E0453A" stroke={INK} strokeWidth={8} />
        <clipPath id="bottle"><path d="M-60 170 L60 170 L60 300 Q60 360 120 400 Q330 470 360 640 Q390 900 200 1020 Q0 1080 -200 1020 Q-390 900 -360 640 Q-330 470 -120 400 Q-60 360 -60 300 Z" /></clipPath>
        <g clipPath="url(#bottle)">
          <rect x={-400} y={440} width={800} height={700} fill="#1F5E8A" />
          <path d={waveD(450, 6, 160, t * 3, -400, 400, 1100)} fill="#2F86B8" />
          {Array.from({ length: Math.round(20 + 90 * fill) }, (_, i) => {
            const life = 3;
            const age = (t * (0.6 + rnd(i) * 0.6) + rnd(i + 4) * life) % life;
            return <circle key={i} cx={-320 + rnd(i + 9) * 640} cy={1040 - age * 200 - rnd(i + 2) * 300} r={4 + rnd(i + 6) * 9} fill="rgba(235,250,255,0.4)" stroke="#E6FAFF" strokeWidth={2.5} />;
          })}
        </g>
        <path d="M-300 600 Q-320 760 -260 880" stroke="#FFFFFF" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.5} />
        <rect x={-150} y={640} width={300} height={110} rx={14} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
        <text x={0} y={697} textAnchor="middle" dominantBaseline="central" fontFamily="Inter" fontWeight={900} fontSize={58} fill="#1F5E8A">LAKE</text>
      </g>
      {/* calendar flipping */}
      <g transform={`translate(540 1600) scale(${cal})`}>
        <rect x={-170} y={-150} width={340} height={300} rx={26} fill="#FFFFFF" stroke={INK} strokeWidth={10} />
        <rect x={-170} y={-150} width={340} height={80} rx={26} fill="#E0453A" stroke={INK} strokeWidth={10} />
        <rect x={-160} y={-90} width={320} height={22} fill="#E0453A" />
        <text y={40} textAnchor="middle" dominantBaseline="central" fontFamily="Inter" fontWeight={900} fontSize={110} fill={INK}>{MONTHS[page % 12]}</text>
        <rect x={-160} y={-62} width={320} height={200} fill="#FFFFFF" opacity={(t * 14) % 1 < 0.35 ? 0.6 : 0} />
        {[-110, 110].map((x) => <rect key={x} x={x - 12} y={-176} width={24} height={56} rx={12} fill="#6B7480" stroke={INK} strokeWidth={6} />)}
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- SCENE 10
// "Then one night… the bottle popped." The lake bursting with a huge gas fountain, a white mist cloud rising.
const S10: BeatComp = ({ t, w }) => {
  const popAt = w(5) - 0.05;
  const k = ramp(t, popAt, popAt + 0.7, Easing.out(Easing.cubic));
  const cloud = ramp(t, popAt + 0.2, popAt + 2.0, Easing.out(Easing.quad));
  const sh = shake(t, popAt, 26, 0.8);
  return (
    <Cam dx={sh.x} dy={sh.y} zoom={lerp(1, 0.95, k)} cy={900}>
      <Sky id="s10" kind="night" stars={0.9} />
      <Moon x={860} y={420} r={48} />
      <Hills kind="night" lakeY={880} t={t} />
      {k > 0 && (
        <g>
          {/* a wide burst of gas and water out of the whole lake, rising into a billowing white cloud */}
          <path d={`M${300 - k * 40} 885 Q${380} ${880 - k * 260} ${400 + k * 10} ${880 - k * 560} L${680 - k * 10} ${880 - k * 560} Q${700} ${880 - k * 260} ${780 + k * 40} 885 Z`}
            fill="#EEF4FF" stroke={INK} strokeWidth={6} opacity={0.92} />
          {Array.from({ length: 14 }, (_, i) => {
            const a = (i / 14) * Math.PI * 2;
            const rx = 140 + 200 * cloud;
            const ry = 60 + 110 * cloud;
            return <circle key={i} cx={540 + Math.cos(a) * rx} cy={880 - k * 600 + Math.sin(a) * ry} r={(80 + 70 * cloud) * k} fill="#EEF4FF" opacity={0.9 - cloud * 0.2} stroke={INK} strokeWidth={4} />;
          })}
          <circle cx={540} cy={880 - k * 600} r={(130 + 120 * cloud) * k} fill="#EEF4FF" opacity={0.95} />
          {Array.from({ length: 16 }, (_, i) => {
            const a = -Math.PI + (i / 15) * Math.PI;
            return <circle key={`d${i}`} cx={540 + Math.cos(a) * 470 * k} cy={880 + Math.sin(a) * 240 * k} r={10} fill="#BFE6FF" opacity={1 - k * 0.7} />;
          })}
        </g>
      )}
      <Mist t={t} y={860} opacity={0.4 + cloud * 0.4} rise={200} />
    </Cam>
  );
};

// ---------------------------------------------------------------- SCENE 11
// "The gas poured out. It's heavier than air, so it rolled down into the villages." Thick mist flowing down the hills like a river toward sleeping huts.
const S11: BeatComp = ({ t, w, dur }) => {
  const flow = ramp(t, 0.2, dur - 0.3, Easing.inOut(Easing.quad));
  const river = "M540 600 C520 760 380 860 360 1000 C340 1160 520 1260 540 1400 C560 1520 480 1600 500 1760";
  return (
    <Cam zoom={lerp(1, 1.05, flow)} cy={1100}>
      <Sky id="s11" kind="night" stars={0.8} />
      <Hills kind="night" lakeY={600} t={t} />
      <rect x={-300} y={860} width={W + 600} height={H} fill={LAND.night[2]} />
      <path d="M-300 900 Q200 820 380 900 Q560 980 760 890 Q980 820 1380 900 L1380 1300 L-300 1300 Z" fill={LAND.night[1]} stroke={INK} strokeWidth={6} />
      <Village kind="night" lights={[0.4, 0.4, 0.4, 0.4, 0.4, 0.4]} />
      {/* the mist river */}
      {[150, 110, 70].map((sw, i) => (
        <path key={i} d={river} stroke="#EEF4FF" strokeWidth={sw} fill="none" strokeLinecap="round" pathLength={1}
          strokeDasharray="1 1" strokeDashoffset={1 - flow} opacity={0.18 + i * 0.12} />
      ))}
      {Array.from({ length: 14 }, (_, i) => {
        const p = (flow - i * 0.05);
        if (p <= 0) return null;
        const y = 600 + Math.min(1, p) * 1150;
        return <ellipse key={i} cx={440 + Math.sin(i * 1.7 + t) * 90} cy={y} rx={130} ry={40} fill="#EEF4FF" opacity={0.15} />;
      })}
      <Label text="CO₂ — HEAVIER THAN AIR" x={540} y={420} k={pop(t, w(5) - 0.1)} size={50} color="#EEF4FF" />
    </Cam>
  );
};

// ---------------------------------------------------------------- SCENE 12
// "People breathed it… and had no air left." Mist covering the village at night, dim lights going out one by one.
export const S12_OFF = [0.35, 0.75, 1.15, 1.55, 1.95, 2.3]; // seconds into the scene when each window goes dark
const S12: BeatComp = ({ t }) => {
  const order = [1, 3, 0, 2, 5, 4];
  const lights = VILLAGE.map((_, i) => (t < S12_OFF[order.indexOf(i)] ? 0.7 : 0));
  return (
    <Cam zoom={1.08} cy={1300}>
      <Sky id="s12" kind="night" stars={0.4} />
      <Hills kind="night" lakeY={760} lake={false} />
      <Village kind="night" lights={lights} />
      {/* mist blanket over the huts */}
      {[0, 1, 2].map((i) => (
        <path key={i} d={waveD(1260 + i * 160, 26, 380, t * 0.5 + i, -300, W + 300, 1900 + i * 100)} fill="#EEF4FF" opacity={0.2 + i * 0.05} />
      ))}
      <Darkness id="s12-d" opacity={0.35} cx={540} cy={1500} r={1000} />
    </Cam>
  );
};

// ---------------------------------------------------------------- SCENE 13
// "Today, pipes slowly let the gas out, so it can't happen again." Floating pipe in the middle of the lake shooting a gentle fountain, daytime, hopeful.
const S13: BeatComp = ({ t, w }) => {
  const label = pop(t, w(2) - 0.1);
  return (
    <Cam zoom={lerp(1.06, 1, ramp(t, 0, 1.5))} cy={900}>
      <Sky id="s13" kind="day" />
      <Sun x={850} y={250} r={70} />
      <g transform="translate(540 1000) scale(1.5) translate(-540 -760)"><Hills kind="day" lakeY={760} t={t} /></g>
      <rect x={-300} y={1500} width={W + 600} height={H} fill={LAND.day[1]} />
      <path d="M-300 1500 Q540 1460 1380 1510" stroke={INK} strokeWidth={6} fill="none" />
      {/* raft + pipe + fountain */}
      <g transform="translate(540 990)">
        {Array.from({ length: 22 }, (_, i) => {
          const life = 1.4;
          const age = (t + rnd(i) * life) % life;
          const a = -Math.PI / 2 + (rnd(i + 5) - 0.5) * 0.7;
          const v = 520;
          const x = Math.cos(a) * v * age;
          const y = -170 + Math.sin(a) * v * age + 380 * age * age;
          return <circle key={i} cx={x} cy={y} r={7 + rnd(i + 3) * 6} fill="#DDF4FF" stroke="#7FC7E8" strokeWidth={2} opacity={1 - age / life} />;
        })}
        <path d="M-18 -170 Q0 -360 18 -170" fill="#DDF4FF" stroke="#7FC7E8" strokeWidth={4} opacity={0.8} />
        <rect x={-12} y={-170} width={24} height={150} fill="#9AA6AF" stroke={INK} strokeWidth={5} />
        <path d="M-110 -20 L110 -20 L90 10 L-90 10 Z" fill="#E0E5E8" stroke={INK} strokeWidth={6} />
        {[-80, -30, 20, 70].map((x) => <ellipse key={x} cx={x} cy={14} rx={22} ry={10} fill="#F2A93B" stroke={INK} strokeWidth={4} />)}
      </g>
      <Label text="DEGASSING PIPE" x={540} y={440} k={label} size={56} color="#FFFFFF" />
    </Cam>
  );
};

// ---------------------------------------------------------------- SCENE 14
// "And from the shore, it still looks… so calm." The same peaceful lake at sunset, perfectly still. Then CUT straight back to Scene 1.
const S14: BeatComp = ({ t, dur }) => (
  <Cam zoom={lerp(1, 1.06, ramp(t, 0, dur, Easing.inOut(Easing.sin)))} cy={900}>
    <Sky id="s14" kind="sunset" />
    <Sun x={540} y={560} r={80} color="#FFB36B" />
    <Hills kind="sunset" lakeY={860} t={0} />
    <ellipse cx={540} cy={862} rx={70} ry={9} fill="#FFD9A8" opacity={0.6} />
    <rect x={-300} y={1000} width={W + 600} height={H} fill={LAND.sunset[2]} />
    <path d="M-300 1000 Q540 960 1380 1010 L1380 1100 L-300 1100 Z" fill={LAND.sunset[1]} />
  </Cam>
);

export const BEATS: Record<string, BeatComp> = {
  s01: S01, s02: S02, s03: S03, s04: S04, s05: S05, s06: S06, s07: S07,
  s08: S08, s09: S09, s10: S10, s11: S11, s12: S12, s13: S13, s14: S14,
};
