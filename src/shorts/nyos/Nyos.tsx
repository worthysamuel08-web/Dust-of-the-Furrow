/**
 * TRUE STORY: The Lake That Killed a Village in One Night — Lake Nyos, Cameroon, 21 August 1986.
 * 14 scenes from the brief; dramatic, fast narration; captions in the middle at mid size;
 * the last scene cuts straight back into Scene 1 so the Short loops.
 *
 * Timing: src/shorts/nyos/timing.json (scripts/build-nyos-audio.py).
 */
import React from "react";
import { Audio } from "@remotion/media";
import { Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { SHORT_FPS, Sfx, ShortPlayer, beatOf, wordAt, type Timing } from "../common/ShortPlayer";
import { BEATS, S12_OFF } from "./beats";
import TIMING_JSON from "./timing.json";

const TIMING = TIMING_JSON as Timing;
export const NYOS_FPS = SHORT_FPS;
export const NYOS_DURATION = Math.ceil(TIMING.total * SHORT_FPS);
const b = (id: string) => beatOf(TIMING, id);
const at = (id: string, i: number) => wordAt(TIMING, id, i);
const len = (id: string) => b(id).end - b(id).start;
const S: React.FC<{ file: string; t: number; vol?: number; dur?: number }> = (p) => <Sfx dir="nyos" {...p} />;

/** Scene 1 on-screen text: TRUE STORY: A lake killed 1,746 people ("1,746" in red). Visible from the very first frame. */
const Title: React.FC = () => {
  const t = useCurrentFrame() / SHORT_FPS;
  const end = b("s01").end;
  if (t >= end) return null;
  const out = interpolate(t, [end - 0.25, end], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s: React.CSSProperties = {
    fontFamily: "Inter", fontWeight: 900, fontSize: 92, lineHeight: 1.08, letterSpacing: -1.5, color: "#fff",
    WebkitTextStroke: "16px #111", paintOrder: "stroke fill", textShadow: "0 10px 0 rgba(0,0,0,0.35)",
  };
  return (
    <div style={{ position: "absolute", top: 130, left: 40, right: 40, textAlign: "center", opacity: out }}>
      <div style={{ ...s, fontSize: 64, color: "#FFD23F" }}>TRUE STORY:</div>
      <div style={s}>A lake killed <span style={{ color: "#FF3B30" }}>1,746</span> people</div>
    </div>
  );
};

const Soundtrack: React.FC = () => {
  const clicks = S12_OFF.map((s) => b("s12").start + s);
  return (
    <>
      <Audio src={staticFile("nyos/voice.mp3")} volume={1} />
      {/* 1 low eerie hum */}
      <S file="hum" t={0} vol={0.55} dur={len("s01")} />
      {/* 2 market chatter, light music (the music carries on quietly into the night and cuts out at Scene 4) */}
      <S file="chatter" t={b("s02").start} vol={0.4} dur={len("s02")} />
      <Sequence from={Math.round(b("s02").start * SHORT_FPS)} durationInFrames={Math.round((b("s04").start - b("s02").start) * SHORT_FPS)} layout="none">
        <Audio src={staticFile("nyos/market_music.mp3")} volume={(f) => interpolate(f / SHORT_FPS, [0, len("s02") - 0.3, len("s02") + 0.2], [0.45, 0.45, 0.15], { extrapolateRight: "clamp" })} />
      </Sequence>
      {/* 3 distant deep boom */}
      <S file="boom" t={at("s03", 7) - 0.05} vol={0.65} />
      {/* 4 music cuts out (the sequence above ends exactly here) */}
      {/* 5 silence, faint wind */}
      <S file="wind_soft" t={b("s05").start} vol={0.4} dur={len("s05")} />
      {/* 6 three stamp sounds */}
      {[1, 3, 5].map((i) => (
        <React.Fragment key={i}>
          <S file="stamp" t={at("s06", i) - 0.05} vol={0.65} />
          <S file="stamp_snap" t={at("s06", i) - 0.05} vol={0.5} />
        </React.Fragment>
      ))}
      {/* 7 deep drone */}
      <S file="drone" t={b("s07").start} vol={0.7} dur={len("s07")} />
      {/* 8 bubbling */}
      <S file="bubbling" t={b("s08").start} vol={0.6} dur={len("s08")} />
      {/* 9 fizz */}
      <S file="fizz" t={b("s09").start} vol={0.55} dur={len("s09")} />
      {/* 10 big POP, then whoosh */}
      <S file="pop" t={at("s10", 5) - 0.05} vol={0.65} />
      <S file="whoosh" t={at("s10", 5) + 0.2} vol={0.7} />
      {/* 11 low rushing wind */}
      <S file="wind_rush" t={b("s11").start} vol={0.55} dur={len("s11")} />
      {/* 12 lights clicking off, soft piano */}
      {clicks.map((c, i) => <S key={i} file="click" t={c} vol={0.6} />)}
      <S file="piano" t={b("s12").start} vol={0.55} dur={len("s12")} />
      {/* 13 gentle fountain, hopeful music */}
      <S file="fountain" t={b("s13").start} vol={0.35} dur={len("s13")} />
      <S file="hopeful" t={b("s13").start} vol={0.5} dur={len("s13")} />
      {/* 14 eerie hum, then cut straight back to Scene 1 */}
      <S file="hum" t={b("s14").start} vol={0.5} dur={len("s14")} />
    </>
  );
};

export const Nyos: React.FC<{ captions?: boolean; audio?: boolean }> = ({ captions = true, audio = true }) => (
  <ShortPlayer timing={TIMING} beats={BEATS} captions={captions} captionTop={1110} captionSize={84} overlay={<Title />} soundtrack={audio ? <Soundtrack /> : null} />
);
