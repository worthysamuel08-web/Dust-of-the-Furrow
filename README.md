# Video Studio — Three.js + Remotion

## Short: "TRUE STORY: The Lake That Killed a Village in One Night" (Lake Nyos, vertical, 48.6 s)

Built to the brief: 14 scenes, narration word for word (dramatic, fast), Scene 1 text "TRUE STORY: A lake killed **1,746** people",
captions in the middle at mid size, the listed sound for every scene, and Scene 14 cutting straight back to Scene 1 (loop).
Care note honoured: no bodies on screen; a fallen lamp, empty paths and lights going out stand for the people.
```bash
npm run render:nyos     # → out/the-lake-that-killed-a-village.mp4
npm run audio:nyos      # rebuild narration + sounds (scripts/build-nyos-audio.py)
```
Code: `src/shorts/nyos/` (`beats.tsx` one component per scene, `props.tsx` lake/hills/huts/cows/lantern/cutaway).

**Voice:** ElevenLabs "Adrian – Cinematic History Storyteller" (eleven_v4, with delivery tags), pauses tightened and
1.15x tempo with formants preserved → 50.7 s. The old Piper track is kept as `public/nyos/voice-piper.mp3`.
Note: `npm run audio:nyos` regenerates the Piper voice (and its timing); to put an external voice back on, run
`npm run retime -- nyos path/to/voice.mp3` — it measures every word and re-times scenes, captions and sounds to it.

## Skit: "Bro Went Dark" — two-character dialogue (vertical, 21 s)

No narrator: two meme-style stick guys talk, each with his own voice (Piper `en_US-ryan-high` and `en_US-joe-medium`,
pitched up), mouths driven by the audio, a cut on every line, the line on screen like the meme format.
```bash
npm run render:browentdark      # → out/bro-went-dark.mp4
npm run audio:browentdark       # rebuild after editing the lines in scripts/build-browentdark-audio.py
```
Code: `src/shorts/browentdark/Guy.tsx` (character: mouths, lids, brows, arms) and `BroWentDark.tsx` (shots per line in `SHOTS`).

## Short: "The Girl Who Fell From the Sky" — Juliane Koepcke (vertical, 60 s)

Juliane Koepcke, 17, sole survivor of LANSA Flight 508 (Christmas Eve 1971): she fell about 3 km strapped to her
row of seats and walked out of the Amazon after 11 days by following water downstream, as her father taught her.
Desire-hook structure (stakes → question → head fake → re-hook → payoff → loop): the opening frame shows the fall with
"SHE FELL **3 KM** / AND LIVED." on screen, and the last frame fades back into it so the Short loops.

```bash
npm run render:juliane          # 1080x1920 → out/the-girl-who-fell-from-the-sky.mp4
npm run audio:juliane           # rebuild voice, word timings, music + SFX (script lives in scripts/build-juliane-audio.py)
```
Studio: **Juliane → Juliane**; **Juliane-CastSheet** shows Juliane, her mother, her father and the two local men.
Code: `src/shorts/juliane/` (`beats.tsx` scenes, `props.tsx` plane/seat row/jungle/hut, `cast.ts` looks) and the
shared player `src/shorts/common/ShortPlayer.tsx` (beat sequencing + word-by-word captions) for future shorts.
The stickman rig (`src/shorts/airpocket/Harrison.tsx`) now takes a `look` (hair, beard, glasses, hat, dress, sandal) and leg IK (`footL`/`footR`).

## Short: "Air Pocket" — Harrison's three days under the sea (vertical, 63 s)

A YouTube-Shorts-style explainer (1080x1920, 30 fps) about Harrison Okene, the ship's cook who survived
about 60 hours in an air bubble inside a capsized tug at 30 m (off Nigeria, May 2013). Stickman look from the
reference sheet: round white head, messy hair, stubble beard, white T-shirt, navy shorts.

```bash
npm run render:airpocket        # 1080x1920 → out/air-pocket.mp4 (≈2 min on 4 cores, no GPU needed: pure SVG)
npm run render:airpocket:540p   # quick preview
npm run audio:airpocket         # rebuild voice, word timings, music + sound effects after editing the script
```
Studio: **Air-Pocket → AirPocket** (props: `captions`, `audio`); **Harrison-PoseSheet** shows the character's poses.

| Path | Purpose |
|---|---|
| `scripts/build-airpocket-audio.py` | The narration script (16 beats), Piper voice `en_US-ryan-high`, faster-whisper word timings, synthesised music/SFX → `public/airpocket/`, `src/shorts/airpocket/timing.json` |
| `src/shorts/airpocket/Harrison.tsx` | The stickman rig: expressions, IK arms (hand targets), praying, flashlight, shiver, sweat |
| `src/shorts/airpocket/kit.tsx` | Boat, diver, flooded upside-down room, water, light beams, darkness, comic text, labels |
| `src/shorts/airpocket/beats.tsx` | The 16 scenes; every action is keyed to a measured word time `w(i)` |
| `src/shorts/airpocket/AirPocket.tsx` | Sequencing, word-by-word captions, sound mix |

---

## The Dust of the Furrow — Scene 1: "The Soil of 1320"

**House style:** black-silhouette characters, stylised sets, depth of field, letterbox, multi-shot editing. See `docs/style-guide.md`; the test bench is **Dev → StyleTest-Silhouette**.

A villein wakes at dawn in his cottage (English manor, c. 1320). 15 s, 30 fps.
2D cartoon stickman composited into a stylised 3D interior.

### Preview
```bash
npm run dev
```
Open http://localhost:3000 and pick **Dust-of-the-Furrow → Scene1-SoilOf1320**
(or the `-720p` variant, which is smoother on an older PC). Scrub the timeline;
every frame is deterministic.
**Dev → Character-RigPreview** shows the stickman alone, cycling poses/expressions.

### Render
```bash
npm run render:scene1          # 1920x1080 → out/scene1-soil-of-1320.mp4
npm run render:scene1:720p     # 1280x720, about 2x faster
npm run still:scene1           # single frame (300) → out/scene1-frame300.png
```
On an older Windows PC: render the 720p version first. If the 3D layer is black or
the render fails with a WebGL error, add `-- --gl=swangle` (software rendering: slow but always works),
e.g. `npm run render:scene1:720p -- --gl=swangle`. With a decent GPU, add `-- --concurrency=2` to speed up.

### The full film (all 56 scenes, 11 minutes, with audio)
**Dust-of-the-Furrow → Documentary** (1080p) / **Documentary-720p**. Single scenes: the **Scene**
composition with props `{"scene": 25}`.

```bash
scripts/render-film.sh Documentary-720p 6      # renders in 6 resumable chunks, joins them → out/Documentary-720p.mp4
scripts/render-film.sh Documentary 6 --gl=angle --concurrency=4   # 1080p on a PC with a GPU
```

How it is built:
- `scripts/build-audio.py` speaks every narration from `docs/storyboard.md` with the Piper neural voice
  (`en_GB-northern_english_male-medium`), normalises it, and writes `public/audio/narration/sNN.mp3`;
  it synthesises the music bed and ambience (`public/audio/music`, `public/audio/sfx`), and writes each scene's
  real length to `src/film/narration-timing.json`. Re-run it after editing narration.
- Scenes 3–56 are **data** (`src/film/specs/*.ts`): set, time of day, cast, actions, expressions, props, shots,
  graphics and sound for each scene. `src/film/generic/` turns them into pictures: cast (`cast.ts`),
  actions (`actions.ts`), expressions, automatic multi-shot camera, graphics (`overlays.tsx`), animals and dressing.
- Sets: cottage (`environments/cottage`), village, fields, road, modern pasture (`environments/outdoor`),
  church, manor-court hall, ox-house and a graphic stage (`environments/interiors`).
- Full film defaults: voice-over on, subtitles off (`--props='{"showNarration":true}'` to burn them in).

### Scene 2 — "Three Promises" (12 s)
Walter sits on the foot of the bed. As the narrator promises the day ahead ("you'll reap another
man's harvest, be summoned to his court, and see what happens to a neighbour who said no"), three
hand-inked vellum cards land beside him, each with a low drum hit; his eyes flick to each card before
his head follows, his brow knits on "no", and the scene cuts to black.
```bash
npm run render:scene2          # 1920x1080 → out/scene2-three-promises.mp4
npm run render:scene2:720p     # 1280x720
```
Preview: **Dust-of-the-Furrow → Scene2-ThreePromises** in `npm run dev`.

### The whole film so far
**Dust-of-the-Furrow → Documentary** plays every finished scene in order (currently Scenes 1–2, 27 s).
```bash
npm run render:film            # 1920x1080 → out/the-dust-of-the-furrow.mp4
npm run render:film:720p
```
To add a scene: build it in `src/scenes/sceneN/`, add its narration to `src/film/narration.ts`, and
append one entry to `src/film/scenes.ts`; the Documentary picks it up automatically.

**Narration subtitles.** Until the voice-over is recorded, Scene 2 and the Documentary show the
narration as subtitles (timed from `src/film/narration.ts`) so pacing can be judged. For a clean
render: `npm run render:film -- --props='{"showNarration":false}'` (or toggle it in the Studio's props panel).
Scene cues (e.g. Scene 2's cards) are derived from the same word timings, so when the real VO is recorded
only `narration.ts` changes and the animation follows.

The full 56-scene storyboard is in `docs/storyboard.md` (validate with `python3 docs/check-storyboard.py`).

### Where things live
| Path | Purpose |
|---|---|
| `src/scenes/scene1/timeline.ts` | **All timing**: camera keys, sunrise, body + face keyframes, blinks, IK reaches |
| `src/scenes/scene1/Scene1.tsx` | Assembles the 3D world, character, title card, vignette, fade |
| `src/scenes/scene2/` | Scene 2: `timeline.ts` (cues from narration, poses, camera), `Scene2.tsx`, `PromiseCards.tsx` (SVG cards) |
| `src/film/` | `scenes.ts` (running order), `Documentary.tsx` (whole film), `narration.ts` (script + timing), `NarrationSubtitles.tsx` |
| `public/sfx/drum-hit.wav` | Synthesised drum hit used in Scene 2 |
| `src/characters/stickman/` | Reusable 2D character: `silhouette/` (**house look**: `SilhouetteStickman`, white-on-black face, rim light), `rig.ts` (pose type, presets, IK, blink), `shapes2d.tsx` (flat drawing primitives); `Stickman.tsx`/`Face.tsx` = the original ink look |
| `src/style/` | House-style finishing: `CinematicFX.tsx` (depth of field + bloom), `Frame.tsx` (letterbox, vignette, grain, glow titles) |
| `src/engine/shots.ts` | Multi-shot camera lists, face-the-camera yaw, head position for focus |
| `src/environments/cottage/` | Reusable cottage set: `layout.ts` (dimensions), `Structure.tsx` (frame, walls, roof, cruck), `Furnishings.tsx`, `Lighting.tsx`, `materials.ts` |
| `src/engine/` | Shared: deterministic keyframing/easing (`animation.ts`), `CameraRig.tsx`, seeded procedural textures (`textures.ts`) |
| `src/dev/RigPreview.tsx` | Character test bench |

### Animating the character
A pose is plain numbers (degrees), so poses interpolate:
```ts
import { buildTrack, animate, ease } from "./engine/animation";
import { LYING_ON_BACK, reachArm, blink } from "./characters/stickman";

const track = buildTrack(LYING_ON_BACK, [
  { frame: 0 },
  { frame: 40, set: { torso: 0, head: -10, face: { eyeOpenL: 0.7, eyeOpenR: 0.7 } }, ease: ease.heavy },
]);
const pose = animate(frame, track);          // every key only lists what changes
pose.armNear = reachArm(pose.torso, pose.armNear, [0.2, 0.3], weight); // IK hand target
```
Controls: `rootX/rootY/rootRot`, `torso`, `head`, `headTurn` (-1..1 fake 3/4 turn), `breath`,
`armFar/armNear {shoulder, elbow, wrist}`, `legFar/legNear {hip, knee, ankle}`, and `face`
(`eyeOpenL/R`, `lookX/Y`, `browRaiseL/R`, `browTiltL/R`, `mouthSmile`, `mouthOpen`, `mouthWidth`).
`<Stickman light tint>` lets the flat character match the scene's lighting; `yaw` turns its drawing plane towards the camera.

### Performance choices (older GPUs)
Lambert materials only, one shadow-casting light (1024² map), the light beam and dust are additive
fakes (no volumetrics), `dpr=1`, low-poly geometry. The house style adds two post-processing passes
(depth of field + bloom), which roughly doubles render time; for fast previews use the `-720p`
compositions.

---

## General template notes

3D animation (Three.js via react-three-fiber) + captions, audio and MP4 rendering (Remotion).

## Commands
```bash
npm run dev        # open Remotion Studio (live preview + timeline) at http://localhost:3000
npm run render     # render composition "Main" to out/video.mp4
npm run still      # render one frame to out/thumbnail.png
npm run typecheck
```

## Layout
| File | What it does |
|---|---|
| `src/Root.tsx` | Registers compositions (size, fps, duration) |
| `src/Main.tsx` | Stacks the layers: 3D canvas, captions, audio |
| `src/Scene.tsx` | The Three.js scene (meshes, lights, materials) |
| `src/Captions.tsx` | Word-by-word highlighted captions from `public/captions.json` |
| `public/` | Your assets: audio, captions, textures, 3D models (`staticFile("name")`) |
| `remotion.config.ts` | Render settings (image format, WebGL renderer, concurrency) |

## Rules for 3D in Remotion
- Animate only with `useCurrentFrame()` / `interpolate()` / `spring()`. **Don't** use r3f's `useFrame()` or `THREE.Clock` — frames render out of order.
- Use `<ThreeCanvas>` from `@remotion/three`, not r3f's `<Canvas>`.
- Load GLTF models with drei's `useGLTF(staticFile("model.glb"))`.

## Captions
`public/captions.json` is an array of `{ text, startMs, endMs, timestampMs, confidence }`
(Remotion's `Caption` type). Put a leading space on every word except the first.
Generate them from speech with `@remotion/install-whisper-cpp`, or convert an `.srt` file with `parseSrt()` from `@remotion/captions`.

## Audio
Drop an mp3/wav in `public/` and set `audioFile` in `src/Root.tsx` (or use `<Audio>` from `@remotion/media` anywhere, wrapped in `<Sequence from={...}>` to offset it).

## Render troubleshooting
- Black 3D output on a server without GPU: `npx remotion render Main out/video.mp4 --gl=swangle`
- Render faster on a machine with a GPU: raise `Config.setConcurrency()` in `remotion.config.ts`.
