/**
 * Re-edit of "Ranking The Funniest Chicken Scream" (the user's own Short).
 * - Clips rearranged so the countdown builds to the loudest, longest scream (measured):
 *   #5 eye drops (kept first: "I got this" is the hook) → #4 mom & baby → #3 bike bucket → #2 water slide → #1 pool flip.
 * - The escalating tree gag (chicken → rainbow bird → rhino → lion → Godzilla) stays in order between clips.
 * - The old burned-in ranking list and watermark are softened in the prepared source (feathered patches only),
 *   and redrawn here: the list fills one row per clip in the NEW order, and the handle is @TYCLIPS.
 * - Colour grade baked into public/chicken/source.mp4 (contrast, saturation, warmth, sharpening, 1080p).
 * - Smooth transitions: 0.2 s zoom-blur crossfades with a whoosh; audio crossfades on every cut.
 * - Funny sounds synthesised in scripts/build-chicken-sfx.py, placed on the action.
 */
import "@fontsource/inter/700.css";
import "@fontsource/inter/800.css";
import "@fontsource/inter/900.css";
import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Easing, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";

export const CHICKEN_FPS = 30;
const OV = 6; // transition overlap in frames (0.2 s)

type Sfx = { file: string; at: number; vol?: number }; // at = seconds into the segment
type Seg = { name: string; from: number; to: number; sfx: Sfx[] }; // source seconds

const SEGMENTS: Seg[] = [
  // #5 — eye drops: "I got this", the drop lands at 1.85 s, scream, "bruh" as it cuts away
  { name: "eye drops", from: 0.0, to: 2.5, sfx: [{ file: "pop", at: 1.82, vol: 0.5 }, { file: "bruh", at: 2.38, vol: 0.85 }] },
  { name: "tree: chicken", from: 2.5, to: 3.07, sfx: [{ file: "cluck", at: 0.05, vol: 0.6 }] },
  // #4 — mom & baby: the spit lands at 0.9 s
  { name: "mom & baby", from: 13.1, to: 14.7, sfx: [{ file: "splat", at: 0.86, vol: 0.85 }, { file: "boing", at: 1.2, vol: 0.45 }] },
  { name: "tree: rainbow bird", from: 6.83, to: 7.67, sfx: [{ file: "warble", at: 0.05, vol: 0.5 }] },
  // #3 — bike bucket: hits at 1.37 s and 2.27 s
  { name: "bike bucket", from: 15.83, to: 18.53, sfx: [{ file: "whistle_down", at: 0.7, vol: 0.35 }, { file: "bonk", at: 1.35, vol: 0.85 }, { file: "boing", at: 2.25, vol: 0.6 }] },
  { name: "tree: rhino", from: 12.13, to: 13.1, sfx: [{ file: "grunt", at: 0.1, vol: 0.55 }] },
  // #2 — water slide: the floor drops away at 2.63 s
  { name: "water slide", from: 3.07, to: 6.83, sfx: [{ file: "scratch", at: 2.3, vol: 0.45 }, { file: "whistle_down", at: 2.58, vol: 0.5 }, { file: "whoosh", at: 2.62, vol: 0.6 }] },
  { name: "tree: lion", from: 14.7, to: 15.83, sfx: [{ file: "roar", at: 0.22, vol: 0.6 }] },
  // #1 — pool flip: first belly flop at 1.3 s, the big flip-flop at 4.03 s (loudest scream in the video)
  { name: "pool flip", from: 7.67, to: 12.13, sfx: [{ file: "slap", at: 1.3, vol: 0.8 }, { file: "whistle_down", at: 3.25, vol: 0.5 }, { file: "slap", at: 4.0, vol: 0.9 }, { file: "boom", at: 4.05, vol: 0.75 }] },
  { name: "tree: Godzilla", from: 18.53, to: 19.38, sfx: [{ file: "giant_roar", at: 0.05, vol: 0.8 }] },
];

/** Where each segment sits on the output timeline (frames), overlapping by OV for the transitions. */
const LAYOUT = (() => {
  let cursor = 0;
  return SEGMENTS.map((s) => {
    const len = Math.round((s.to - s.from) * CHICKEN_FPS);
    const start = cursor;
    cursor = start + len - OV;
    return { ...s, start, len };
  });
})();
export const CHICKEN_DURATION = LAYOUT[LAYOUT.length - 1].start + LAYOUT[LAYOUT.length - 1].len;

const Clip: React.FC<{ seg: (typeof LAYOUT)[number]; first: boolean; last: boolean }> = ({ seg, first, last }) => {
  const f = useCurrentFrame();
  // incoming: fade + settle from a slight zoom-blur; outgoing: push in a little while the next one fades over it
  const inK = first ? 1 : interpolate(f, [0, OV], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const outK = last ? 0 : interpolate(f, [seg.len - OV, seg.len], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.cubic) });
  const scale = (1 + (1 - inK) * 0.08) * (1 + outK * 0.06);
  const blur = (1 - inK) * 10 + outK * 6;
  const vol = (fr: number) =>
    Math.min(first ? 1 : interpolate(fr, [0, OV], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
      last ? 1 : interpolate(fr, [seg.len - OV, seg.len], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  return (
    <AbsoluteFill style={{ opacity: inK, transform: `scale(${scale})`, filter: blur > 0.05 ? `blur(${blur}px)` : undefined }}>
      <OffthreadVideo src={staticFile("chicken/source.mp4")} trimBefore={Math.round(seg.from * CHICKEN_FPS)} trimAfter={Math.round(seg.to * CHICKEN_FPS)}
        volume={vol} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- TYCLIPS identity (nothing from the original's look)
const BRAND = { yellow: "#FFD43B", magenta: "#E6297B", purpleTop: "#1B0B3A", purpleBot: "#5A1470", ink: "#14061F" };

/** New heading: covers the original black title bar (y 0–318) completely. */
const Header: React.FC = () => {
  const f = useCurrentFrame();
  const wob = Math.sin(f / 9) * 1.2;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 322, overflow: "hidden",
      background: `linear-gradient(180deg, ${BRAND.purpleTop} 0%, ${BRAND.purpleBot} 100%)`, borderBottom: `8px solid ${BRAND.yellow}` }}>
      {/* diagonal stripes for texture */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.08, background: "repeating-linear-gradient(120deg, #fff 0 18px, transparent 18px 52px)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", transform: `rotate(${-1.5 + wob * 0.3}deg)` }}>
        <span style={{ display: "inline-block", fontFamily: "Inter", fontWeight: 900, fontSize: 40, letterSpacing: 8, color: "#fff",
          background: BRAND.magenta, padding: "6px 22px 8px", borderRadius: 14, border: `4px solid ${BRAND.ink}`, transform: "translateY(-12px)" }}>RANKED</span>
        <div style={{ fontFamily: "Inter", fontWeight: 900, fontStyle: "italic", fontSize: 92, lineHeight: 1, letterSpacing: -2, color: BRAND.yellow,
          WebkitTextStroke: `14px ${BRAND.ink}`, paintOrder: "stroke fill", textShadow: `0 8px 0 ${BRAND.magenta}` }}>
          CHICKEN SCREAMS
        </div>
      </div>
    </div>
  );
};

/** Rank rows (1 at the top) over the softened old list; medal colours for 1–3. */
const ROWS = [
  { y: 652, badge: "linear-gradient(160deg,#FFE680,#E0A800)" },
  { y: 840, badge: "linear-gradient(160deg,#F2F4F7,#A9B1BC)" },
  { y: 1025, badge: "linear-gradient(160deg,#F2B07A,#B5652B)" },
  { y: 1212, badge: "linear-gradient(160deg,#B58CFF,#6A35D9)" },
  { y: 1400, badge: "linear-gradient(160deg,#B58CFF,#6A35D9)" },
];
const CLIP_STARTS = LAYOUT.filter((_, i) => i % 2 === 0).map((s) => s.start); // the five ranked clips, in play order

/** The ranking list: medal badges always shown; the "LV k" pill pops in on row 6-k when the k-th clip starts. */
const RankingList: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      {ROWS.map((row, r) => {
        const k = 5 - r; // row r (0 = rank 1) holds the k-th clip played
        const at = CLIP_STARTS[k - 1];
        const shown = f >= at;
        const pop = shown ? interpolate(f - at, [0, 5, 8], [0.4, 1.15, 1], { extrapolateRight: "clamp" }) : 1;
        const live = shown && f < at + LAYOUT[(k - 1) * 2].len; // this clip is playing now
        return (
          <div key={r} style={{ position: "absolute", left: 30, top: row.y, transform: "translateY(-50%)", display: "flex", alignItems: "center", gap: 12 }}>
            {/* round medal badge with the rank */}
            <div style={{ width: 92, height: 92, borderRadius: 46, background: row.badge, border: `6px solid ${BRAND.ink}`, display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: live ? `0 0 0 6px ${BRAND.yellow}, 0 6px 0 rgba(0,0,0,0.35)` : "0 6px 0 rgba(0,0,0,0.35)" }}>
              <span style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 52, color: BRAND.ink, lineHeight: 1 }}>{r + 1}</span>
            </div>
            {/* the level pill (a "???" placeholder until its clip plays) */}
            <div style={{ height: 62, minWidth: 150, padding: "0 20px", borderRadius: 31, display: "flex", alignItems: "center", justifyContent: "center",
              background: shown ? BRAND.magenta : "rgba(20,6,31,0.72)", border: `5px solid ${BRAND.ink}`, transform: `scale(${pop})`, transformOrigin: "left center" }}>
              <span style={{ fontFamily: "Inter", fontWeight: 900, fontSize: 36, letterSpacing: 1, color: shown ? "#fff" : "rgba(255,255,255,0.55)" }}>
                {shown ? `LV ${k}` : "???"}
              </span>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/** Channel handle (covers the softened old watermark). */
const Handle: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 1652, transform: "translateY(-50%)", display: "flex", justifyContent: "center" }}>
    <div style={{ padding: "10px 30px 12px", borderRadius: 40, background: "rgba(20,6,31,0.8)", border: `4px solid ${BRAND.yellow}`,
      fontFamily: "Inter", fontWeight: 900, fontSize: 42, letterSpacing: 2, color: "#fff" }}>
      @TYCLIPS
    </div>
  </div>
);

/** Soft vignette + a gentle warm/teal tint so the footage has its own look. */
const Look: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 55%, rgba(10,0,25,0.55) 100%)" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(255,120,60,0.06), rgba(0,140,160,0.06))", mixBlendMode: "overlay" }} />
  </AbsoluteFill>
);

export const ChickenRanking: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {LAYOUT.map((seg, i) => (
      <Sequence key={seg.name} from={seg.start} durationInFrames={seg.len} name={seg.name}>
        <Clip seg={seg} first={i === 0} last={i === LAYOUT.length - 1} />
      </Sequence>
    ))}
    <Look />
    <Header />
    <RankingList />
    <Handle />
    {/* sound effects */}
    {LAYOUT.flatMap((seg) =>
      seg.sfx.map((s, k) => (
        <Sequence key={`${seg.name}-${k}`} from={seg.start + Math.round(s.at * CHICKEN_FPS)} layout="none">
          <Audio src={staticFile(`chicken/sfx/${s.file}.wav`)} volume={s.vol ?? 0.7} />
        </Sequence>
      )),
    )}
    {/* a soft whoosh on every transition */}
    {LAYOUT.slice(1).map((seg) => (
      <Sequence key={`w-${seg.name}`} from={Math.max(0, seg.start - 3)} layout="none">
        <Audio src={staticFile("chicken/sfx/whoosh.wav")} volume={0.3} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
