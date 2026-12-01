---
name: "cartoon-documentary-videos"
description: "Write and produce animated 2D cartoon documentary videos (Paper Billions style) on any topic — finance, war, ancient humans, animals, science — script, characters, voice, edit, render in code."
---

# Cartoon Documentary Videos

Turn any title or topic into a finished, fully animated 2D cartoon documentary: an engaging, fact-checked script; characters, sets and props drawn **in code** (no image generators); a voiceover; camera work, transitions, text cards, sound design; and a rendered MP4.

The look: Cyanide-&-Happiness-meets-editorial-cartoon. Big round heads, dot eyes, bean bodies, stick limbs, thick dark outlines, flat colours with soft lamp lighting, dark vignettes, a handwritten font, and a calm documentary narrator interrupted by short deadpan character skits.

Works for every niche. The user brings a title or topic (and optionally a length, audience, narrator voice). If they give only a title, everything else is your call.

---

## 0. The rules that are never broken

1. **Every script is written from scratch and is unique.** No two scripts from this skill may share wording — not even if two people ask for the exact same title on the same day. Follow Section 3 ("The uniqueness system") on every single script. The example lines in this skill show *shapes*, never words to reuse.
2. **Fact-check every claim** against named, reliable sources found by searching *before* writing. Facts about the present (who holds a role, prices, latest numbers) are always searched. If a fact can't be confirmed, cut it or say plainly that it's disputed. Put "Figures as of [date], from [sources]" in the description.
3. **YouTube-safe by design** (monetisation + community guidelines):
   - Real people appear only as simple caricatures with a name label. **Never invent quotes for real people.** Real quotes are short, exact and attributed. Invented skit lines go to unnamed or generic characters ("a banker", "a soldier", "a cave kid").
   - No gore, no graphic injury. War, crime and predation are implied: smoke, a dropped helmet, a cut away, an empty chair.
   - No brand logos, copyrighted characters or real artwork. Use generic shapes and plain names ("COLA" on the bottle, an apple with a crown for a tech giant).
   - No hate, harassment or medical/financial "advice". Present facts and both sides. Stay neutral on politics.
   - Make the value original: your own script, your own drawings, your own analysis.
4. **Numbers in narration are written the way the narrator says them** ("eighteen ninety-nine", "four hundred billion dollars", "nine one one"). On-screen text uses digits.
5. **No like-and-subscribe line inside the video.** Go straight from the cold open into the story. Asking for likes early makes viewers drop off, and people who enjoy the video subscribe anyway. Put the call to action in the description as a question for the comments. Add an in-video line only if the user asks for one.

---

## 1. Workflow (do it all, end to end)

1. **Setup** (Section 9): install pycairo and the fonts, and write `engine.py` from Section 10 into the working folder.
2. **Research** the topic hard: 8–20 searches, named sources, exact numbers and dates. For any story with a "latest" part, search for the latest.
3. **Creative fingerprint** (Section 3): roll it and write it at the top of your working notes.
4. **Write the script** (Sections 2–4) in production format (Section 4). Then run the uniqueness check and the fact check.
5. **Voice** (Section 7): narrator plus character voices. Get the audio into the workspace and measure its timing.
6. **Plan the edit**: for each script beat, a scene, a shot list, on-screen events keyed to narration times, and transitions (Section 6).
7. **Build the scenes in code** with the engine (Section 5). Render stills and contact sheets, look at them, fix them.
8. **Render**: chapters in parallel for long videos, concatenate, mix the music, SFX and voices, and mux to MP4.
9. **QA** (Section 8), then deliver: the MP4, the script, a title, a description with chapters and sources, and a thumbnail idea.

If the user only wants the script, stop after step 4. If they only want a short test, keep the same pipeline with 3–5 scenes.

---

## 2. How to write the script (any niche)

### 2.1 The measurable house style
- **Pace:** 150–165 spoken words per minute. A 15-minute video is about 2,300 words.
- **Short sentences:** the average is about 8 words and the median about 7. Mix in fragments. Use a long sentence only to build up before a short punch.
- **Chapters:** 6–9 named chapters of 1.5–3 minutes each. The chapter names become the YouTube chapters.
- **Skits:** a 2–4 line character skit every 20–40 seconds.
- **Text cards:** a black card with the narrator's line typed on screen every 30–60 seconds, on the lines that hit hardest.
- **Plain English** a 12-year-old follows. Explain every technical word the first time it appears, in a few words, with a picture-able comparison.

### 2.2 The spine (adapt the order to the story; never fill it in mechanically)
1. **Cold open, 20–45 s.** Drop the viewer into the most surprising true moment. Pair a concrete scene or shocking fact with the thing that doesn't add up (the contradiction), then ask the one question the video answers.
2. **Mini-skit** that turns the shock into a laugh or a gasp.
3. **Stamp the time and place** and start the story at its real beginning.
4. **Backstory:** who these people (or animals, or empires) are and what they wanted.
5. **Mechanism chapters:** how it actually works, one idea per chapter, each with a comparison to everyday life.
6. **The turn:** the moment the obvious explanation collapses and the real one appears.
7. **Where it stands now / who it touches:** connect it to the viewer's life, money, body, history or future.
8. **The answer plus a callback:** answer the title question in one or two sentences, return to the cold-open image changed, and end on one line that lingers. No "thanks for watching".

### 2.3 The engagement tools (use them; invent your own wording every time)
- **Contradiction hooks:** state the fact, then the reason it shouldn't be possible.
- **Human-scale numbers:** every big number gets converted into something the viewer can feel. Per hour, per person, per heartbeat; the price of a familiar object; how many football fields, buses or lifetimes. Do the math and check it.
- **Everyday comparisons:** explain a hard mechanism with a familiar situation (a kitchen, a classroom, a parking lot, a group chat). Pick comparison worlds that fit the audience, and never reuse the same one twice in a video.
- **Open loops:** plant a detail and promise it will come back. Pay it off later with a twist. Keep at least one loop open at all times until the last chapter.
- **The turn line:** each new beat starts with a short line that pivots. Write a new one every time; never use a stock phrase (Section 3.3).
- **Clock or calendar spine** for event stories: tell the climax by timestamps or dates. Each beat starts with the time.
- **Second person, sparingly:** "If you've ever…", "Picture your…". Once or twice per chapter at most.
- **Specific over general:** names, places, dates and exact figures. The more specific, the more unique and the more trusted.
- **Fairness beat:** give the strongest point of the other side at least once. It builds trust and keeps the video safe.
- **Skits restate the point as a joke.** Deadpan, 2–4 lines, a recognisable everyday reaction ("Wait, how much?"). A skit never introduces a new fact the narrator hasn't stated, and never puts invented words in a real person's mouth.

### 2.4 Niche adaptation (examples of what changes; keep the spine)
| Niche | Typical cold open | Skit cast | Human-scale moves | Signature visuals |
|---|---|---|---|---|
| Finance / business | a number that broke a record | traders, a clerk, a confused saver | per hour, per person, prices of everyday things | trading floors, offices, documents, chart boards |
| War / military history | the night before, one soldier's moment | generic soldiers, a radio operator, a cook | distances in walking days, ages of soldiers | trenches, maps with arrows, tents, rain, searchlights (no gore) |
| Ancient humans / prehistory | a find in the ground, then "who left it" | a cave family, an elder, a curious kid | generations, "if all history were one day" | fires, caves, mammoths, footprints, a scientist's lab in the present |
| Animals / nature | an animal doing something impossible | the animals' inner voices, a ranger | speed vs a car, weight vs a fridge | sunsets, savanna, ocean layers, burrows |
| Science / space | an everyday thing that is secretly strange | lab coat scientists, a skeptic friend | scale jumps (grain of sand to planet) | labs, diagrams on chalkboards, planets |
| True crime (non-graphic) | the ordinary morning before | detectives, a clerk, a neighbour | timelines by the minute | offices, evidence boards, rainy streets |

---

## 3. The uniqueness system (mandatory for every script)

Two people may type the same title. Their scripts must still share **no sentences, no hooks and no comparison set**. Enforce this with all four layers below.

### 3.1 Roll a creative fingerprint first
Make a seed from the title, the current date and time, and a random number (`python3 -c "import random,time;print(random.randrange(10**9))"`). Use it to choose:
- **Entry point** (one of): a single person's moment; an object; a number; a place at a precise time; an ending first, then rewind; a mistake; a question asked by an ordinary person; the opposing side's view; a "day in the life"; a map; a letter or document; a sound.
- **Point-of-view lens:** the insider, the outsider, the victim or loser, the skeptic, the future looking back, the money, the object itself.
- **Structure variant:** chronological; reverse chronology; two timelines that meet; countdown; "five clues"; "myth vs record"; a three-act investigation.
- **Comparison worlds** (pick 3 that fit the audience and were not used in your last video): kitchens, sports, school, traffic, weddings, farming, video games, a group chat, a market, the gym, the post office, a family dinner, a road trip, a garden, a hospital waiting room, music bands, the weather, a phone battery…
- **Skit cast flavour:** dry office workers; nosy neighbours; a kid asking questions; animals' inner voices; time-travelling tourist; tired night-shift staff.
- **Ending type:** callback image; ironic echo of an early quote; open question that is still unresolved; "the number nobody puts on a thumbnail"; a quiet human detail.
- **Chapter-title style:** object names; time stamps; short phrases; questions.

Write the fingerprint in your notes and obey it. If the same user asks for the same topic again, re-roll and also change the entry point and the lens.

### 3.2 Write from the research, not from memory
Build each paragraph around specifics found in this video's research: names, dates, places, quotes, numbers. Generic sentences ("It changed everything") are what make scripts look alike. Aim for at least 4 concrete facts per minute.

### 3.3 Banned phrases (never use, in any form)
Generic AI and YouTube filler: "Let's dive in", "buckle up", "in a world where", "little did they know", "but here's the thing", "the rest is history", "game-changer", "it's not just X, it's Y", "fast forward to", "spoiler alert", "you won't believe", "this is where things get interesting", "the answer may surprise you", "what happened next", "stay tuned", "without further ado".

Also never copy the reference channel's signature lines, such as "hold that thought", "here's the strange part", "case closed? not quite", "which brings us to you", "the long answer starts", "nights included". Invent your own pivots each time. No sentence in the script is ever fixed or reused.

### 3.4 Self-check before you hand it over
- **Portable-sentence test:** any sentence that could sit unchanged in a different video on a different topic gets rewritten with a specific detail.
- **Opener variety:** no two chapters start with the same word or the same sentence shape. No more than two sentences in a row start with the same word, except on purpose for rhythm.
- **Comparison audit:** each comparison is used once; none comes from the examples in this skill.
- **Hook audit:** write 3 different cold opens and keep the strongest. Never keep the first one by default.

---

## 4. Script production format

Write the script in this format so the edit can be built straight from it:

```
TITLE: <title>                       FINGERPRINT: <seed + choices>
VOICES: NARRATOR=<voice>, <CHAR_A>=<voice>, ...

## CHAPTER 1 — <chapter name>                  [CARD: chapter title yes/no]
[SCENE 1.1 | <place, era, time of day> | mood: <warm/tense/...> | shots: wide → close on <x> → reaction]
NARRATOR: <spoken text, numbers as words>
  >> ON: tag "$400B" @ "four hundred billion"     (event keyed to a word)
  >> ON: calendar 1886→1959 during this line
SKIT — <GENERIC CHARACTER>: "<line>"
SKIT — <GENERIC CHARACTER>: "<line>"
CARD: "<the narrator line to type on black>"
[SCENE 1.2 | ...]   >> TRANSITION: zoom into the tag / whip / hard cut on beat
```

Then add: a title (35–55 characters; a news hook or contradiction plus curiosity, no clickbait that the video doesn't pay off), a description (two summary paragraphs, a question for the comments, chapter timestamps, "Figures as of…, from reporting by…"), and one thumbnail idea (one character, one object, one big number or word).

---

## 5. Visual style bible (how every frame is built)

### 5.1 Characters (`person()` in the engine)
- **Proportions:** the head is about 45% of the height. Small dot eyes, a small line mouth, a bean body and stick limbs, all with a thick ink outline (about 5 px at 1080p).
- **Identity comes from 1–2 features only:** hair shape and colour, glasses or sunglasses, beard, hat, outfit colour.
  - Real people get a lower-third name label the first time they appear.
  - Keep each character's look identical every time they return. Define them once in a `CAST` dict.
- **Costumes for any era:** `hat='helmet'` (soldiers), `robe=` (ancient people, monks, Romans), `style='wild'` + `beard='full'` (prehistoric), `tophat`, `crown`, `cowboy`, `hardhat`, `beret`, `hood`, `headband`. Add new hats or props as small functions in the same style.
- **Animals:** `animal()` gives dog, cat, wolf, lion, bear, horse, deer, cow, elephant and mammoth in the same style. For birds, fish, reptiles and insects, write a new function that follows the same rules: round head, dot eye, flat colour, ink outline, simple stick or blob limbs.
- **Always alive:**
  - They bob and tilt automatically.
  - Mouths move only while their voice line plays: `mouth=talking(tg, (start, end))`.
  - They blink: `blink=blinking(tg, seed)`.
  - They gesture on key words: raise an arm, point, nod or shake the head with `headrot`.
  - They walk in with `walk=1`.
  - They show mood with `mood='worried'|'happy'|'angry'|'shocked'`.

### 5.2 Sets
- **One fully lit set per story beat**, built in depth layers:
  - background `cam(c, 0.6–0.8)`: sky, walls, distant city, mountains
  - main layer `cam(c, 1.0)`: floor, furniture, characters, props
  - foreground `cam(c, 1.1–1.2)`: the counter edge, a character's shoulder, sandbags
  - Draw background rectangles bigger than the screen (for example `-400…W+400`) so camera moves never show an empty edge.
- **Lighting makes it look expensive.** Use mostly dim or night scenes with one warm light source (lamp, fire, neon, monitor) using `glow()`, plus `vignette()` and the film grain, which the engine adds automatically.
- **Mood colours:**
  - navy/charcoal: secrets, government, night
  - deep red: crisis, crash, danger
  - warm amber: homes, diners, the past
  - olive/khaki: war
  - earthy browns with firelight: prehistory
  - golden hour: nature
  - green glow: money/tech
- **Props carry the information:**
  - calendars for the year, wall clocks for the hour
  - documents with a highlighter swipe
  - pop-in tags for key numbers, stamps for verdicts
  - newspapers, maps with pins, coins, crates
  - charts drawn inside the scene (on a board, TV or wall), not on blank paper
- **Reuse sets** when the story returns somewhere, with small changes (a new date, a new whiteboard line). This gives continuity and saves time.
- **Ambient motion in every scene (1–3 of):** dust in light beams, steam, smoke, rain, snow, fire, flickering lamps, a passing car or bird, blinking window lights.

### 5.3 Text and graphics
- **Black text cards:** the narrator's line typed in sync, white handwritten font (Caveat), with an optional yellow second line for the punch. Use them for the hardest-hitting lines, and as breathers between scenes.
- **Chapter title cards:** a centred title on black for 1–1.5 s at each chapter start.
- **Lower labels:** "PLACE, YEAR" when a scene opens, and names of real people. Fade in over 0.5 s and out after about 2.5 s.
- **Pop-in tags and stamps** land exactly on the spoken word, with a pop or thud sound and a small camera shake.

---

## 6. Editing rules (camera, cuts, transitions)

- **Shots:** each scene has a shot list `[(t0, t1, (cx,cy,zoom) from, (cx,cy,zoom) to, easing)]`.
  - Each new entry is a hard cut to a new framing.
  - Typical grammar: establishing wide shot, then a push-in on the important object, then a closer shot of whoever talks, then a reaction shot.
  - Change framing every 1.5–4 s. In skits, cut on each speaker (over-the-shoulder style).
- **Every shot moves:** a slow pan and/or a 4–10% zoom with `smooth`. Never a frozen frame. Faster moves are for tension.
- **Depth:** the background moves slower than the foreground via the `cam(c, depth)` layers.
- **Shake:** add `(t, amplitude)` to `SHAKES` on impacts. 5–10 px for tags and pops, 20–30 px for stamps, crashes and explosions (implied).
- **Transitions:** most cuts are hard cuts that land on the voice beat or a sound effect. About once per chapter, use a motivated one:
  - **zoom-through:** `exit='zoom'` plus `zoom_shot()`. The camera dives into an object (a tag, a coin slot, a map pin, a window) and dissolves to black or a card.
  - **whip pan:** `exit='whip'` plus `whip_shot()`. A fast blurred sideways slam into the next place, with a whoosh.
  - **fade from black:** `enter='fade'`, after cards.
- **Cards** sit between scenes as breathers. A tiny slow zoom (1.00 → 1.06) keeps them alive.
- **Sync:** every visual event is keyed to a narration timestamp, never guessed.

---

## 7. Voice and sound

- **Narrator:** one calm, clear documentary voice with warm, steady pacing. Use the user's choice, or pick one from the TTS tool's library (for example search "documentary narrator").
  - **Character voices** are different from the narrator and from each other, one per skit role, kept the same all video.
- **Generating:**
  - Make the narration one chapter at a time, so each audio file maps to known script lines.
  - Keep the exact same voice and model for every chunk.
  - If the user is present, play them a short sample and confirm the voice before generating the rest.
  - Make one file per skit line.
- **Getting audio into the workspace:**
  - Try downloading the TTS result URL with curl.
  - If the sandbox network blocks it, open the URL in a browser tool, `fetch()` it in page JavaScript, convert it to base64, and return it. Large results are saved to a file the shell can read. Decode with Python, padding small files with filler so the output is saved to a file instead of flooding the context.
- **Timing:**
  - Measure each file with `ffprobe`.
  - Find sentence boundaries with `ffmpeg -af silencedetect=noise=-35dB:d=0.18 -f null -` and map them to script sentences.
  - Inside a sentence, place word events by character proportion.
  - Build the master timeline: narration chunks with small gaps, and skit lines inserted where the script puts them (shift the following narration).
  - Optionally speed narration by 1.03–1.08× with `atempo` if it drags.
- **Music and SFX:**
  - `build_bed(duration, events, path, mood=..., seed=..., bpm=...)` synthesises an original ambient bed plus SFX (pop, ding, thud, tick, whoosh).
  - Change the mood, seed and bpm per video so no two beds are the same.
  - Put SFX on tags, stamps, coins, cuts and whips.
  - Mix in ffmpeg: voices at 1.0, bed at about 0.5, then `alimiter`.

---

## 8. Rendering and QA

- **Stills first:** render stills at 6–12 moments with `stills()`, make a contact sheet with PIL, and look at it. Fix:
  - text overflowing tags or signs
  - characters cut awkwardly or covered by props
  - labels covering faces
  - empty screen edges during camera moves
  - glyphs the font lacks (draw stars and icons as shapes, not unicode)
- **Render:** `render(scenes, END, out, t_from, t_to)`.
  - It runs at roughly 3× real time per CPU core at 1080p30.
  - For anything over about 1 minute, render each chapter in its own background process (`nproc` at a time) and join them with the ffmpeg concat demuxer.
  - Long renders run in the background; check on them before replying.
- **Mux:** `ffmpeg -i video.mp4 -i final_audio.wav -c:v copy -c:a aac -b:a 192k -shortest out.mp4`.
- **Final QA:** extract frames at every transition and at 6+ random points, and check that mouths move only while each speaker talks. Check facts against your source notes one last time.
- **Deliver:** the MP4 file, the script, the title, the description with chapters and sources, and the thumbnail idea. Say in one line anything that had to be simplified.

---

## 9. Setup

```bash
pip install --break-system-packages -q pycairo numpy pillow
mkdir -p ~/.fonts
curl -sSL -o ~/.fonts/Caveat.ttf "https://raw.githubusercontent.com/google/fonts/main/ofl/caveat/Caveat%5Bwght%5D.ttf"
curl -sSL -o ~/.fonts/PatrickHand.ttf "https://raw.githubusercontent.com/google/fonts/main/ofl/patrickhand/PatrickHand-Regular.ttf"
fc-cache -f; fc-list | grep -i caveat     # must list Caveat
which ffmpeg ffprobe                      # install ffmpeg if missing
```
Then get the engine: if `engine.py` ships next to this SKILL.md, copy it into the working folder; otherwise write the code in Section 10 to `engine.py` exactly as given. `examples/multi_niche_demo.py` shows a WWII, prehistoric and wildlife scene with a whip pan, zoom-through and text card. In each project, write a `video.py` that does `from engine import *`, defines `CAST`, the scene draw functions, the `Scene(...)` list with shot lists, `E.SHAKES`, and calls `stills()` / `render()` / `build_bed()`.

### Minimal scene example (pattern only; build every scene fresh for the story)
```python
import engine as E
from engine import *

def office(c, t, tg):
    cam(c, 0.7)                                    # background layer
    vgrad(c, -400, -300, W + 800, H + 600, rgb('#2a3b5c'), rgb('#141c30'))
    city_windows(c, 1200, 120, 520, 360, seed=2)
    cam(c, 1.0)                                    # main layer
    c.rectangle(-400, 700, W + 800, 600); fill(c, rgb('#2c2a3a'))
    glow(c, 900, 500, 600, rgb('#ffcf87'), 0.25)
    person(c, 900, 1000, 1.25, jacket='#1f2433', tie='#c8312c', glasses=True,
           mouth=talking(tg, (3.1, 4.0)), blink=blinking(tg, 0.7))
    label_tag(c, 1150, 420, '$1', back((tg - 2.4) / 0.45))
    dust(c, tg, 500, 150, 900, 500)
    lower_label(c, 'NEW YORK, 1929', ease(t / 0.5) * (1 - smooth((t - 2.5) / 0.4)))
    screen(c); vignette(c, 0.75)

scenes = [Scene('office', 0, 5, office,
                [(0, 2.2, (960, 540, 1.1), (1000, 530, 1.16), smooth),          # wide
                 (2.2, 4.4, (1120, 440, 1.8), (1140, 430, 1.9), smooth),        # push on tag
                 zoom_shot(4.4, 5.0, (1150, 420, 1.9))], exit='zoom')]
E.SHAKES[:] = [(2.4, 7)]
```

---

## 10. The engine (write to `engine.py` verbatim)

```python
"""
cartoon-doc engine — draws Paper-Billions-style 2D cartoon documentary frames in code.
Requires: pycairo, numpy, ffmpeg.   pip install --break-system-packages pycairo numpy
Fonts: Caveat (+ Patrick Hand) in ~/.fonts  (see SKILL.md setup).

A video = a list of Scene objects. Each scene has a draw(c, t, tg) function that
calls cam(c, depth) before each depth layer, plus a SHOT LIST that drives the camera.
"""
import cairo, math, subprocess, numpy as np

W, H, FPS = 1920, 1080, 30
INK = (0.09, 0.08, 0.08)

# ------------------------------------------------------------------ math / easing
def clamp(x): return max(0.0, min(1.0, x))
def ease(x): x = clamp(x); return 1 - (1 - x) ** 3                 # ease-out
def ease_in(x): x = clamp(x); return x ** 3
def smooth(x): x = clamp(x); return x * x * (3 - 2 * x)
def back(x):                                                         # pop with overshoot
    x = clamp(x); k = 1.9; return 1 + (k + 1) * (x - 1) ** 3 + k * (x - 1) ** 2
def lerp(a, b, k): return a + (b - a) * k
def rgb(h): h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))

# ------------------------------------------------------------------ camera
TNOW = 0.0
CAM = [W / 2, H / 2, 1.0, 0.0, 0.0]          # cx, cy, zoom, shake-x, shake-y

def cam(c, d=1.0):
    """Apply the virtual camera with parallax depth d. bg 0.6-0.8, main 1.0, foreground 1.1-1.2."""
    cx, cy, z, sx, sy = CAM
    zd = 1 + (z - 1) * d
    c.identity_matrix()
    c.translate(W / 2 + sx * d, H / 2 + sy * d); c.scale(zd, zd)
    c.translate(-(W / 2 + (cx - W / 2) * d), -(H / 2 + (cy - H / 2) * d))

def screen(c): c.identity_matrix()                   # for labels / vignette

# ------------------------------------------------------------------ drawing primitives
def rr(c, x, y, w, h, r):
    c.new_sub_path()
    c.arc(x + w - r, y + r, r, -math.pi / 2, 0); c.arc(x + w - r, y + h - r, r, 0, math.pi / 2)
    c.arc(x + r, y + h - r, r, math.pi / 2, math.pi); c.arc(x + r, y + r, r, math.pi, 1.5 * math.pi)
    c.close_path()

def fs(c, col, lw=5, a=1.0):                          # fill + ink outline (THE house look)
    c.set_source_rgba(*col, a); c.fill_preserve()
    c.set_source_rgba(*INK, a); c.set_line_width(lw); c.stroke()

def fill(c, col, a=1.0): c.set_source_rgba(*col, a); c.fill()

def line(c, x0, y0, x1, y1, lw=5, col=INK, a=1.0):
    c.move_to(x0, y0); c.line_to(x1, y1); c.set_source_rgba(*col, a); c.set_line_width(lw); c.stroke()

def poly(c, pts):
    c.move_to(*pts[0])
    for p in pts[1:]: c.line_to(*p)
    c.close_path()

def glow(c, cx, cy, r, col, a=0.6):                   # soft light pool
    g = cairo.RadialGradient(cx, cy, 0, cx, cy, r)
    g.add_color_stop_rgba(0, *col, a); g.add_color_stop_rgba(1, *col, 0)
    c.set_source(g); c.arc(cx, cy, r, 0, 2 * math.pi); c.fill()

def vgrad(c, x, y, w, h, top, bot):
    g = cairo.LinearGradient(0, y, 0, y + h)
    g.add_color_stop_rgb(0, *top); g.add_color_stop_rgb(1, *bot)
    c.set_source(g); c.rectangle(x, y, w, h); c.fill()

def text(c, s, x, y, size, col=(1, 1, 1), font='Caveat', align='c', bold=True, a=1.0):
    c.select_font_face(font, cairo.FONT_SLANT_NORMAL,
                       cairo.FONT_WEIGHT_BOLD if bold else cairo.FONT_WEIGHT_NORMAL)
    c.set_font_size(size)
    e = c.text_extents(s)
    if align == 'c': x -= e.x_advance / 2
    elif align == 'r': x -= e.x_advance
    c.move_to(x, y); c.set_source_rgba(*col, a); c.show_text(s)
    return e.x_advance

def text_width(c, s, size, font='Caveat'):
    c.select_font_face(font, cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD); c.set_font_size(size)
    return c.text_extents(s).x_advance

def star(c, x, y, r_out, r_in, n=5):
    pts = []
    for k in range(n * 2):
        a = -math.pi / 2 + k * math.pi / n; r = r_out if k % 2 == 0 else r_in
        pts.append((x + math.cos(a) * r, y + math.sin(a) * r))
    poly(c, pts)

def vignette(c, strength=0.75):
    g = cairo.RadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 1.05)
    g.add_color_stop_rgba(0, 0, 0, 0, 0); g.add_color_stop_rgba(1, 0, 0, 0, strength)
    c.set_source(g); c.paint()

_rng = np.random.default_rng(7)
_n = _rng.integers(0, 255, (H, W), dtype=np.uint8)
_g = np.zeros((H, W, 4), dtype=np.uint8); _g[..., 0] = _g[..., 1] = _g[..., 2] = _n; _g[..., 3] = 255
GRAIN = cairo.ImageSurface.create_for_data(_g, cairo.FORMAT_ARGB32, W, H)

# ------------------------------------------------------------------ characters
def talking(t, span):
    """mouth openness while a voice line plays; span=(start,end) in the same clock as t"""
    if span and span[0] <= t <= span[1]:
        return 0.55 + 0.45 * math.sin(t * 31) * math.sin(t * 13 + 1)
    return 0.0

def blinking(t, seed): return ((t + seed) % 3.7) < 0.12

def person(c, x, y, s=1.0, skin='#f2c9a0', shirt='#3b5b8c', pants='#2b2b33', hair='#2a1d16',
           style='short', hat=None, beard=None, glasses=False, sunglasses=False, mouth=0.0,
           armL=0.15, armR=-0.15, tie=None, jacket=None, robe=None, flip=False, blink=False,
           headrot=0.0, walk=0.0, prop=None, mood='neutral'):
    """
    The house character: big round head, dot eyes, bean body, stick limbs, thick ink outline.
    x,y = feet position. s=1 -> about 345 px tall.
    style: short | slick | bald | long | bob | curly | wild | bun | none
    hat:   None | cap (soda) | helmet (soldier) | tophat | crown | beret | hardhat | hood | headband | cowboy
    beard: None | stubble | full | long  (colour = hair)
    robe:  colour hex -> long robe/tunic instead of shirt+pants (ancient, medieval, monks)
    arms:  angle in radians from hanging down; + outward, - forward; ~2.6 = raised overhead
    mood:  neutral | happy | worried | angry | shocked   (changes brows/mouth)
    prop:  None | callable(c, hand_x, hand_y) drawn at the right hand
    """
    sk, sh, pa, ha = rgb(skin), rgb(shirt), rgb(pants), rgb(hair)
    c.save(); c.translate(x, y)
    if flip: c.scale(-1, 1)
    c.scale(s, s); c.set_line_cap(cairo.LINE_CAP_ROUND)
    c.save(); c.scale(1, 0.18); c.arc(0, 0, 70, 0, 2 * math.pi); c.restore(); fill(c, (0, 0, 0), 0.25)
    bob = abs(math.sin(TNOW * 2.1 + x * 0.013)) * 4 + abs(math.sin(TNOW * 9)) * 10 * walk
    c.translate(0, -bob)
    legswing = math.sin(TNOW * 9) * 0.35 * walk
    if not robe:
        for k_, dx in enumerate((-16, 16)):
            fx = dx * 1.1 + (legswing if k_ else -legswing) * 60
            line(c, dx, -70, fx, -4, 15); line(c, dx, -70, fx, -4, 8, pa)
    hands = []
    for side, ang in ((-1, armL), (1, armR)):
        sx, sy = side * 40, -178
        ex, ey = sx + side * math.sin(ang) * 86, sy + math.cos(ang) * 86
        sleeve = rgb(jacket) if jacket else (rgb(robe) if robe else sh)
        line(c, sx, sy, ex, ey, 15); line(c, sx, sy, ex, ey, 8, sleeve)
        c.arc(ex, ey, 9, 0, 2 * math.pi); fs(c, sk, 4); hands.append((ex, ey))
    if robe:
        poly(c, [(-44, -205), (44, -205), (62, -4), (-62, -4)]); fs(c, rgb(robe), 5)
        line(c, -40, -120, 40, -120, 6, (0, 0, 0), 0.25)
    else:
        c.save(); c.translate(0, -135); c.scale(1, 1.42); c.arc(0, 0, 50, 0, 2 * math.pi); c.restore()
        fs(c, rgb(jacket) if jacket else sh, 5)
        if jacket: poly(c, [(-16, -200), (0, -150), (16, -200)]); fs(c, sh, 3)
        if tie: poly(c, [(-6, -196), (6, -196), (8, -140), (0, -128), (-8, -140)]); fs(c, rgb(tie), 3)
    # ---- head group (tilts / nods / shakes)
    hy = -270
    tilt = headrot + 0.035 * math.sin(TNOW * 1.3 + x * 0.007) + (0.05 * math.sin(TNOW * 8) if mouth > 0.08 else 0)
    c.save(); c.translate(0, hy - 40); c.rotate(tilt); c.translate(0, -(hy - 40))
    if style == 'long':   # hair behind head
        rr(c, -82, hy - 40, 164, 150, 40); fs(c, ha, 5)
    if style == 'wild':
        for k in range(14):
            a = math.pi * (0.9 + k / 13 * 1.2)
            c.arc(math.cos(a) * 70, hy + math.sin(a) * 70, 26, 0, 2 * math.pi); fs(c, ha, 4)
    c.arc(0, hy, 74, 0, 2 * math.pi); fs(c, sk, 5)
    if beard:
        if beard == 'stubble':
            c.arc(0, hy + 8, 62, 0.15 * math.pi, 0.85 * math.pi); c.set_source_rgba(*ha, 0.35); c.set_line_width(22); c.stroke()
        else:
            ln = 60 if beard == 'full' else 120
            c.move_to(-68, hy + 6); c.curve_to(-64, hy + 30 + ln, 64, hy + 30 + ln, 68, hy + 6)
            c.curve_to(40, hy + 62, -40, hy + 62, -68, hy + 6); c.close_path(); fs(c, ha, 4)
    if style == 'short':
        c.arc(0, hy, 74, math.pi * 1.05, math.pi * 1.95); c.close_path(); fs(c, ha, 5)
    elif style == 'slick':
        c.move_to(-74, hy - 4); c.curve_to(-70, hy - 95, 70, hy - 95, 74, hy - 4)
        c.curve_to(40, hy - 40, -20, hy - 55, -74, hy - 4); c.close_path(); fs(c, ha, 5)
    elif style == 'bald':
        for sd in (-1, 1):
            c.move_to(sd * 72, hy - 10); c.curve_to(sd * 86, hy - 40, sd * 60, hy - 52, sd * 52, hy - 46)
            c.curve_to(sd * 62, hy - 30, sd * 66, hy - 18, sd * 72, hy - 10); c.close_path(); fs(c, ha, 3)
    elif style in ('bob', 'long'):
        c.arc(0, hy, 76, math.pi * 1.0, math.pi * 2.0); c.close_path(); fs(c, ha, 5)
        if style == 'bob':
            rr(c, -82, hy - 20, 26, 90, 12); fs(c, ha, 4); rr(c, 56, hy - 20, 26, 90, 12); fs(c, ha, 4)
    elif style == 'curly':
        for k in range(9):
            a = math.pi * (1.0 + k / 8); c.arc(math.cos(a) * 66, hy + math.sin(a) * 66, 22, 0, 2 * math.pi); fs(c, ha, 4)
    elif style == 'bun':
        c.arc(0, hy - 82, 30, 0, 2 * math.pi); fs(c, ha, 4)
        c.arc(0, hy, 74, math.pi * 1.05, math.pi * 1.95); c.close_path(); fs(c, ha, 5)
    elif style == 'wild':
        c.arc(0, hy, 74, math.pi * 1.1, math.pi * 1.9); c.close_path(); fs(c, ha, 4)
    # eyes / brows / mouth
    for dx in (-25, 25):
        if blink: line(c, dx - 7, hy - 2, dx + 7, hy - 2, 4)
        else: c.arc(dx, hy - 2, 6.5, 0, 2 * math.pi); fill(c, INK)
    if mood in ('worried', 'angry'):
        k = 1 if mood == 'angry' else -1
        for dx in (-25, 25):
            sgn = 1 if dx < 0 else -1
            line(c, dx - 12, hy - 24 - 6 * k * sgn * -1, dx + 12, hy - 24 + 6 * k * sgn * -1, 4)
    if glasses:
        c.set_source_rgb(*INK); c.set_line_width(4)
        for dx in (-25, 25): c.arc(dx, hy - 2, 19, 0, 2 * math.pi); c.stroke()
        line(c, -6, hy - 4, 6, hy - 4, 4)
    if sunglasses:
        for dx in (-25, 25): rr(c, dx - 21, hy - 15, 42, 26, 8); fill(c, INK)
        line(c, -6, hy - 6, 6, hy - 6, 4)
    if mouth > 0.08 or mood == 'shocked':
        mo = max(mouth, 0.8 if mood == 'shocked' else 0)
        c.save(); c.translate(0, hy + 34); c.scale(1, 0.35 + 0.65 * mo); c.arc(0, 0, 13, 0, 2 * math.pi); c.restore()
        fs(c, rgb('#6b1f1f'), 4)
    elif mood == 'happy':
        c.arc(0, hy + 22, 18, 0.1 * math.pi, 0.9 * math.pi); c.close_path(); fs(c, rgb('#6b1f1f'), 4)
    elif mood in ('worried', 'angry'):
        c.arc(0, hy + 44, 13, 1.2 * math.pi, 1.8 * math.pi); c.set_source_rgb(*INK); c.set_line_width(4); c.stroke()
    else:
        c.arc(0, hy + 26, 13, 0.25 * math.pi, 0.75 * math.pi); c.set_source_rgb(*INK); c.set_line_width(4); c.stroke()
    # hats
    if hat == 'cap':
        poly(c, [(-60, hy - 36), (60, hy - 36), (46, hy - 82), (-46, hy - 82)]); fs(c, (0.97, 0.97, 0.95), 5)
        c.rectangle(-60, hy - 48, 120, 10); fill(c, rgb('#c8312c'))
    elif hat == 'helmet':
        c.arc(0, hy - 18, 82, math.pi, 2 * math.pi); c.close_path(); fs(c, rgb('#556b3a'), 5)
        rr(c, -96, hy - 26, 192, 16, 8); fs(c, rgb('#4a5d33'), 4)
    elif hat == 'tophat':
        rr(c, -48, hy - 170, 96, 110, 6); fs(c, rgb('#1d1d22'), 5); rr(c, -80, hy - 70, 160, 18, 8); fs(c, rgb('#1d1d22'), 5)
    elif hat == 'crown':
        poly(c, [(-56, hy - 50), (-56, hy - 110), (-28, hy - 80), (0, hy - 120), (28, hy - 80), (56, hy - 110), (56, hy - 50)])
        fs(c, rgb('#e3b341'), 5)
    elif hat == 'beret':
        c.save(); c.translate(-10, hy - 62); c.scale(1.2, 0.5); c.arc(0, 0, 66, 0, 2 * math.pi); c.restore(); fs(c, rgb('#7a1f2b'), 5)
    elif hat == 'hardhat':
        c.arc(0, hy - 20, 78, math.pi, 2 * math.pi); c.close_path(); fs(c, rgb('#f2b632'), 5); rr(c, -92, hy - 28, 184, 14, 7); fs(c, rgb('#e0a21f'), 4)
    elif hat == 'cowboy':
        c.save(); c.translate(0, hy - 58); c.scale(1, 0.28); c.arc(0, 0, 120, 0, 2 * math.pi); c.restore(); fs(c, rgb('#8a5a2b'), 5)
        rr(c, -50, hy - 125, 100, 70, 22); fs(c, rgb('#8a5a2b'), 5)
    elif hat == 'hood':
        c.arc(0, hy, 90, math.pi * 0.85, math.pi * 2.15); c.set_source_rgb(*(rgb(robe) if robe else sh)); c.set_line_width(30); c.stroke()
    elif hat == 'headband':
        rr(c, -76, hy - 44, 152, 18, 8); fs(c, rgb('#c8312c'), 4)
    c.restore()                                   # end head group
    if prop: prop(c, *hands[1])
    c.restore()

def animal(c, x, y, s=1.0, kind='dog', col='#b07a46', col2=None, mouth=0.0, flip=False, walk=0.0, blink=False):
    """
    House-style quadruped. kind: dog | cat | horse | deer | bear | elephant | mammoth | wolf | lion | cow
    Same rules as people: round head, dot eye, ink outline, flat colour. x,y = ground under body centre.
    For birds/fish/reptiles build new shapes with the same rules (see SKILL.md).
    """
    b, b2 = rgb(col), rgb(col2 or col)
    big = kind in ('elephant', 'mammoth', 'horse', 'bear', 'cow')
    L = 1.5 if big else 1.0
    c.save(); c.translate(x, y)
    if flip: c.scale(-1, 1)
    c.scale(s, s)
    c.save(); c.scale(1, 0.16); c.arc(0, 0, 150 * L, 0, 2 * math.pi); c.restore(); fill(c, (0, 0, 0), 0.25)
    bob = abs(math.sin(TNOW * 2.0 + x * 0.01)) * 3 + abs(math.sin(TNOW * 8)) * 8 * walk
    c.translate(0, -bob)
    legh = 90 * L if kind not in ('horse', 'deer') else 150
    bodyy = -legh - 45 * L
    for k, lx in enumerate((-80 * L, -50 * L, 55 * L, 85 * L)):
        sw = math.sin(TNOW * 8 + k * 1.7) * 18 * walk
        line(c, lx, bodyy + 30, lx + sw, -4, 30 * (1.4 if big else 1)); line(c, lx, bodyy + 30, lx + sw, -4, 20 * (1.4 if big else 1), b2)
    if kind in ('dog', 'wolf', 'cat', 'lion', 'horse', 'cow', 'deer', 'bear'):
        ta = math.sin(TNOW * 4) * 0.3
        line(c, -110 * L, bodyy, -110 * L - math.cos(ta) * 70, bodyy - 40 + math.sin(ta) * 30, 14)
        line(c, -110 * L, bodyy, -110 * L - math.cos(ta) * 70, bodyy - 40 + math.sin(ta) * 30, 7, b)
    c.save(); c.translate(0, bodyy); c.scale(1.7 * L, 0.85 * L); c.arc(0, 0, 75, 0, 2 * math.pi); c.restore(); fs(c, b, 5)
    if kind == 'mammoth':
        for k in range(8):
            line(c, -100 + k * 28, bodyy - 30, -110 + k * 28, bodyy + 60, 6, (0, 0, 0), 0.18)
    hx, hy = 125 * L, bodyy - 55 * L
    hr = 52 * L
    if kind in ('horse', 'deer'): hx, hy = 150, bodyy - 110; line(c, 90, bodyy - 20, hx - 10, hy + 20, 40); line(c, 90, bodyy - 20, hx - 10, hy + 20, 30, b)
    if kind in ('elephant', 'mammoth'):
        c.move_to(hx + 30, hy + 10); c.curve_to(hx + 80, hy + 40, hx + 70, hy + 130, hx + 50, hy + 170)
        c.set_source_rgb(*INK); c.set_line_width(34); c.stroke()
        c.move_to(hx + 30, hy + 10); c.curve_to(hx + 80, hy + 40, hx + 70, hy + 130, hx + 50, hy + 170)
        c.set_source_rgb(*b); c.set_line_width(24); c.stroke()
        if kind == 'mammoth':
            c.move_to(hx + 20, hy + 40); c.curve_to(hx + 90, hy + 120, hx + 150, hy + 60, hx + 140, hy - 10)
            c.set_source_rgb(*INK); c.set_line_width(18); c.stroke()
            c.move_to(hx + 20, hy + 40); c.curve_to(hx + 90, hy + 120, hx + 150, hy + 60, hx + 140, hy - 10)
            c.set_source_rgb(0.96, 0.93, 0.85); c.set_line_width(10); c.stroke()
    if kind == 'lion':                                                     # mane behind head
        for k in range(12):
            a_ = k / 12 * 2 * math.pi; c.arc(hx + math.cos(a_) * hr, hy + math.sin(a_) * hr, hr * 0.38, 0, 2 * math.pi); fs(c, rgb('#9c5a1e'), 4)
    c.arc(hx, hy, hr, 0, 2 * math.pi); fs(c, b, 5)
    if kind in ('dog', 'wolf', 'horse', 'cow', 'deer', 'bear', 'lion'):     # snout
        c.save(); c.translate(hx + hr * 0.8, hy + hr * 0.25); c.scale(1.0, 0.75); c.arc(0, 0, hr * 0.5, 0, 2 * math.pi); c.restore(); fs(c, b2, 4)
        c.arc(hx + hr * 1.2, hy + hr * 0.1, 7, 0, 2 * math.pi); fill(c, INK)
    if kind in ('cat', 'wolf', 'dog', 'deer', 'horse', 'lion'):           # ears
        for ex in (-0.5, 0.15):
            poly(c, [(hx + ex * hr, hy - hr * 0.7), (hx + (ex + 0.25) * hr, hy - hr * 1.35), (hx + (ex + 0.5) * hr, hy - hr * 0.7)]); fs(c, b, 4)
    if kind in ('bear', 'cow'):
        for ex in (-0.6, 0.4): c.arc(hx + ex * hr, hy - hr * 0.8, hr * 0.28, 0, 2 * math.pi); fs(c, b, 4)
    if kind in ('elephant', 'mammoth'):
        c.save(); c.translate(hx - hr * 0.8, hy + 5); c.scale(0.6, 1); c.arc(0, 0, hr * 0.9, 0, 2 * math.pi); c.restore(); fs(c, b2, 4)
    if kind == 'deer':
        for ex in (-0.2, 0.3):
            line(c, hx + ex * hr, hy - hr, hx + ex * hr - 10, hy - hr - 70, 8, rgb('#8a6a3a'))
            line(c, hx + ex * hr - 6, hy - hr - 40, hx + ex * hr + 22, hy - hr - 62, 7, rgb('#8a6a3a'))
    if blink: line(c, hx + hr * 0.25, hy - hr * 0.15, hx + hr * 0.5, hy - hr * 0.15, 4)
    else: c.arc(hx + hr * 0.38, hy - hr * 0.15, 7, 0, 2 * math.pi); fill(c, INK)
    if mouth > 0.08:
        c.arc(hx + hr * 0.95, hy + hr * 0.45, 9 + 8 * mouth, 0, 2 * math.pi); fs(c, rgb('#6b1f1f'), 3)
    c.restore()

# ------------------------------------------------------------------ props & info graphics
def label_tag(c, x, y, label, k, rot=-0.12, col='#f4d35e', size=84, w=190):
    """pop-in tag for KEY NUMBERS. k = back((tg - t_pop)/0.45)"""
    if k <= 0: return
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k)
    tw = max(w, text_width(c, label, size) + 80)
    rr(c, -tw / 2, -55, tw, 110, 16); fs(c, rgb(col), 6)
    c.arc(-tw / 2 + 25, -30, 9, 0, 2 * math.pi); fs(c, (1, 1, 1), 4)
    text(c, label, 8, 26, size, INK); c.restore()

def calendar(c, x, y, top, big, s=1.0):
    c.save(); c.translate(x, y); c.scale(s, s)
    rr(c, -80, -95, 160, 190, 10); fs(c, (0.98, 0.97, 0.94), 5)
    c.rectangle(-80, -95, 160, 50); fill(c, rgb('#c8312c'))
    rr(c, -80, -95, 160, 190, 10); c.set_source_rgb(*INK); c.set_line_width(5); c.stroke()
    text(c, top, 0, -58, 34, (1, 1, 1)); text(c, big, 0, 55, 76 if len(big) <= 4 else 52, INK); c.restore()

def wall_clock(c, x, y, r, hours):
    c.arc(x, y, r, 0, 2 * math.pi); fs(c, (0.98, 0.97, 0.94), 5)
    for k in range(12):
        a = k / 12 * 2 * math.pi; line(c, x + math.cos(a) * r * 0.8, y + math.sin(a) * r * 0.8, x + math.cos(a) * r * 0.9, y + math.sin(a) * r * 0.9, 3)
    a1 = (hours % 12) / 12 * 2 * math.pi - math.pi / 2; a2 = (hours % 1) * 2 * math.pi - math.pi / 2
    line(c, x, y, x + math.cos(a1) * r * 0.5, y + math.sin(a1) * r * 0.5, 6); line(c, x, y, x + math.cos(a2) * r * 0.75, y + math.sin(a2) * r * 0.75, 4)

def coin(c, x, y, r, label, a=1.0, col='#c9c3b6'):
    c.save(); c.translate(x, y); glow(c, 0, 0, r * 2.2, rgb('#ffe9a8'), 0.35 * a)
    c.arc(0, 0, r, 0, 2 * math.pi); fs(c, rgb(col), 6, a)
    c.arc(0, 0, r * 0.8, 0, 2 * math.pi); c.set_source_rgba(*INK, 0.5 * a); c.set_line_width(3); c.stroke()
    text(c, label, 0, r * 0.3, r * (0.9 if len(label) <= 2 else 0.62), INK, a=a); c.restore()

def stamp(c, x, y, label, k, rot=-0.2, col='#d62f2f', size=150):
    """slam-in stamp. k = (tg - t_hit)/0.25. Pair with a SHAKE at t_hit."""
    if k <= 0: return
    sc = 1 + 1.6 * (1 - ease(k)); a = min(1, k * 3)
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(sc, sc)
    tw = text_width(c, label, size) + 120
    rr(c, -tw / 2, -95, tw, 190, 18); c.set_source_rgba(*rgb(col), a); c.set_line_width(14); c.stroke()
    text(c, label, 0, 52, size, rgb(col), a=a); c.restore()

def document(c, x, y, w, h, title, lines_, highlight=None, hk=0.0, rot=0.0, paper='#f3ead2'):
    """paper doc / board / newspaper. highlight=index of line to marker-swipe, hk=0..1"""
    c.save(); c.translate(x, y); c.rotate(rot)
    rr(c, -w / 2, -h / 2, w, h, 6); fs(c, rgb(paper), 5)
    text(c, title, 0, -h / 2 + 70, 54, INK)
    line(c, -w / 2 + 40, -h / 2 + 90, w / 2 - 40, -h / 2 + 90, 3)
    for i, s in enumerate(lines_):
        yy = -h / 2 + 160 + i * 75
        if highlight == i and hk > 0:
            c.rectangle(-w / 2 + 36, yy - 46, (w - 72) * hk, 60); fill(c, rgb('#f4e04d'), 0.75)
        text(c, s, -w / 2 + 50, yy, 44, INK, align='l')
    c.restore()

def bar_chart(c, x, y, w, h, values, labels, k, cols=None, title=None, fmt=str):
    """hand-drawn bars that grow with k (0..1). Put it INSIDE a scene (board, TV, wall), not on blank paper."""
    n = len(values); mx = max(values) or 1; bw = w / (n * 1.6)
    if title: text(c, title, x + w / 2, y - h - 30, 54, INK)
    line(c, x, y, x + w, y, 5); line(c, x, y, x, y - h, 5)
    for i, v in enumerate(values):
        kk = ease(k * n - i * 0.6)
        bh = h * 0.9 * v / mx * kk; bx = x + bw * 0.6 + i * bw * 1.6
        c.rectangle(bx, y - bh, bw, bh); fs(c, rgb((cols or ['#4f7cac'])[i % len(cols or ['#4f7cac'])]), 4)
        if kk > 0.95: text(c, fmt(v), bx + bw / 2, y - bh - 16, 40, INK)
        text(c, labels[i], bx + bw / 2, y + 46, 36, INK)

def lower_label(c, s, a=1.0):
    """place/date or name label, bottom-left, screen space. Fade it in ~0.5s, out after ~2.5s."""
    if a <= 0: return
    c.save(); screen(c)
    rr(c, 60, H - 140, 30 + len(s) * 22, 70, 8); c.set_source_rgba(0.06, 0.06, 0.08, 0.82 * a); c.fill()
    c.rectangle(60, H - 140, 10, 70); c.set_source_rgba(*rgb('#f4d35e'), a); c.fill()
    text(c, s, 90, H - 92, 44, (1, 1, 1), align='l', a=a); c.restore()

def typed_card(c, t, lines_, col=(1, 1, 1)):
    """BLACK TEXT CARD. lines_: [(text, t_start, t_end, y, size, colour?)] — typed in sync with the narrator."""
    c.save(); screen(c); c.set_source_rgb(0, 0, 0); c.paint(); c.restore()
    for row in lines_:
        s, t0, t1, y, size = row[:5]; colr = row[5] if len(row) > 5 else col
        if t < t0: continue
        n = int(len(s) * clamp((t - t0) / max(0.01, t1 - t0)) + 0.999)
        full = text_width(c, s, size)
        text(c, s[:n], W / 2 - full / 2, y, size, colr, align='l')

def title_card(c, t, s, t0):
    """chapter title card (centred, fades in)."""
    c.save(); screen(c); c.set_source_rgb(0, 0, 0); c.paint(); c.restore()
    k = ease((t - t0) / 0.5); text(c, s, W / 2, H / 2 + 30, 110, (1, 1, 1), a=k)

# ------------------------------------------------------------------ ambient motion (use 1-3 per scene)
def dust(c, t, x0, y0, w, h, n=40, seed=3, col=(1, 0.9, 0.7), a=0.35):
    r_ = np.random.default_rng(seed)
    px, py, sp, sz = r_.uniform(0, 1, n), r_.uniform(0, 1, n), r_.uniform(0.2, 1, n), r_.uniform(1.5, 4, n)
    for i in range(n):
        xx = x0 + ((px[i] + 0.01 * t * sp[i]) % 1) * w + 12 * math.sin(t * sp[i] + i)
        yy = y0 + ((py[i] - 0.02 * t * sp[i]) % 1) * h
        c.arc(xx, yy, sz[i], 0, 2 * math.pi); c.set_source_rgba(*col, a * (0.5 + 0.5 * math.sin(t * 2 + i))); c.fill()

def steam(c, t, x, y, k=1.0):
    for j in range(3):
        ph = (t * 0.6 + j / 3) % 1
        c.move_to(x + (j - 1) * 14, y - ph * 110)
        for q in range(1, 6): c.line_to(x + (j - 1) * 14 + 10 * math.sin(t * 3 + q + j), y - ph * 110 - q * 14)
        c.set_source_rgba(1, 1, 1, 0.35 * (1 - ph) * k); c.set_line_width(6); c.stroke()

def rain(c, t, n=160, seed=4, a=0.35):
    r_ = np.random.default_rng(seed); px, py = r_.uniform(-200, W + 200, n), r_.uniform(0, H, n)
    for i in range(n):
        yy = (py[i] + t * 1400) % (H + 100) - 50; xx = px[i] - (yy * 0.15)
        line(c, xx, yy, xx - 8, yy + 34, 2, (0.8, 0.85, 1), a)

def snow(c, t, n=120, seed=6):
    r_ = np.random.default_rng(seed); px, py, sz = r_.uniform(0, W, n), r_.uniform(0, H, n), r_.uniform(2, 6, n)
    for i in range(n):
        yy = (py[i] + t * 60 * (sz[i] / 4)) % H; xx = px[i] + 20 * math.sin(t + i)
        c.arc(xx, yy, sz[i], 0, 2 * math.pi); fill(c, (1, 1, 1), 0.7)

def fire(c, t, x, y, s=1.0):
    glow(c, x, y - 40 * s, 260 * s, rgb('#ff9a3c'), 0.45 + 0.1 * math.sin(t * 17))
    for k, (col, sc) in enumerate((('#e8492c', 1.0), ('#f59a2c', 0.7), ('#ffe08a', 0.4))):
        fl = 1 + 0.12 * math.sin(t * 13 + k * 2)
        c.move_to(x - 50 * s * sc, y); c.curve_to(x - 60 * s * sc, y - 80 * s * sc * fl, x - 5, y - 120 * s * sc * fl, x, y - 170 * s * sc * fl)
        c.curve_to(x + 5, y - 120 * s * sc * fl, x + 60 * s * sc, y - 80 * s * sc * fl, x + 50 * s * sc, y); c.close_path()
        fs(c, rgb(col), 4 if k == 0 else 0.01)

def flicker(t, seed=0): return 0.85 + 0.15 * math.sin(t * 13 + seed) * math.sin(t * 7 + seed * 2)

def city_windows(c, x, y, w, h, seed=1, col='#ffd27a', a=0.7):
    for yy in range(int(y + 30), int(y + h - 20), 50):
        for xx in range(int(x + 20), int(x + w - 30), 44):
            if (xx * 7 + yy * 3 + seed) % 5 < 2: c.rectangle(xx, yy, 18, 24); fill(c, rgb(col), a)

# ------------------------------------------------------------------ timeline / scenes / render
class Scene:
    """
    name, start, end (seconds on the final timeline)
    draw(c, t, tg)  t = time inside scene, tg = global time
    shots: [(t0, t1, (cx,cy,z) from, (cx,cy,z) to, easing)] in GLOBAL seconds. Each new entry = a hard cut.
    enter: 'cut' | 'fade' (from black)    exit: 'cut' | 'zoom' (last shot zooms in, dissolve to black) | 'whip'
    """
    def __init__(self, name, start, end, draw, shots, enter='cut', exit='cut'):
        self.name, self.start, self.end, self.draw, self.shots = name, start, end, draw, shots
        self.enter, self.exit = enter, exit

SHAKES = []          # [(t_hit, amplitude_px)] global time. 5-10 small, 20-30 big.

def camera_at(sc, tg):
    shots = sc.shots or [(sc.start, sc.end, (W / 2, H / 2, 1.0), (W / 2, H / 2, 1.04), smooth)]
    cur = shots[-1]
    for s in shots:
        if s[0] <= tg < s[1]: cur = s; break
    a, b, p0, p1, fn = cur
    k = fn((tg - a) / max(1e-6, b - a))
    cx, cy, z = (lerp(p0[i], p1[i], k) for i in range(3))
    sx = sy = 0.0
    for t0, amp in SHAKES:
        if 0 <= tg - t0 < 0.6:
            d = math.exp(-(tg - t0) / 0.14); sx += amp * d * math.sin((tg - t0) * 75); sy += amp * d * math.cos((tg - t0) * 61)
    return [cx, cy, z, sx, sy]

def _render_scene(sc, tg):
    global TNOW
    TNOW = tg; CAM[:] = camera_at(sc, tg)
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H); c = cairo.Context(surf)
    c.set_source_rgb(0, 0, 0); c.paint()
    sc.draw(c, tg - sc.start, tg); c.identity_matrix()
    return surf, c

def frame(scenes, tg, end):
    i = next((k for k, s in enumerate(scenes) if s.start <= tg < s.end), len(scenes) - 1)
    sc = scenes[i]; t = tg - sc.start
    nxt = scenes[i + 1] if i + 1 < len(scenes) else None
    prv = scenes[i - 1] if i > 0 else None
    whip_out = sc.exit == 'whip' and nxt and tg > sc.end - 0.3
    whip_in = prv is not None and prv.exit == 'whip' and t < 0.2
    if whip_out or whip_in:                    # motion-blurred whip pan across the cut
        k = 14; buf = np.zeros((H, W, 4), dtype=np.float32)
        for j in range(k):
            ts = tg + (j / k - 0.5) / FPS * 2.2
            s2 = sc if ts >= sc.start and ts < sc.end else (nxt if ts >= sc.end else prv)
            if whip_out and ts < sc.end: s2 = sc
            sub, _ = _render_scene(s2, ts); sub.flush()
            buf += np.ndarray((H, W, 4), np.uint8, sub.get_data()).astype(np.float32)
        out = (buf / k).astype(np.uint8)
        surf = cairo.ImageSurface.create_for_data(out, cairo.FORMAT_ARGB32, W, H); c = cairo.Context(surf)
    else:
        surf, c = _render_scene(sc, tg)
    if sc.enter == 'fade' and t < 0.14: c.set_source_rgba(0, 0, 0, 1 - t / 0.14); c.paint()
    if sc.exit == 'zoom' and tg > sc.end - 0.16: c.set_source_rgba(0, 0, 0, clamp((tg - (sc.end - 0.16)) / 0.16)); c.paint()
    if tg > end - 0.6: c.set_source_rgba(0, 0, 0, clamp((tg - (end - 0.6)) / 0.6)); c.paint()
    c.set_operator(cairo.OPERATOR_OVERLAY); c.set_source_surface(GRAIN, 0, 0); c.paint_with_alpha(0.06)
    c.set_operator(cairo.OPERATOR_OVER); surf.flush()
    return surf

def whip_shot(t0, t1, frm, dx=1600):
    """last shot of a scene with exit='whip': camera slams sideways."""
    return (t0, t1, frm, (frm[0] + dx, frm[1], frm[2]), ease_in)

def zoom_shot(t0, t1, target, z_end=7.5):
    """last shot of a scene with exit='zoom': camera dives into target (x,y,z_start)."""
    return (t0, t1, target, (target[0], target[1], z_end), ease_in)

def stills(scenes, end, times, path_fmt='/tmp/still_{:06.2f}.png'):
    out = []
    for ts in times:
        p = path_fmt.format(ts); frame(scenes, ts, end).write_to_png(p); out.append(p)
    return out

def render(scenes, end, out_path, t_from=0.0, t_to=None, preset='veryfast'):
    """Render [t_from, t_to) to an MP4 (no audio). Long videos: render chapters in parallel processes, then concat."""
    t_to = end if t_to is None else t_to
    p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgra', '-s', f'{W}x{H}',
                          '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', preset, '-crf', '18',
                          '-pix_fmt', 'yuv420p', out_path], stdin=subprocess.PIPE)
    for i in range(int(round(t_from * FPS)), int(round(t_to * FPS))):
        s = frame(scenes, i / FPS, end); p.stdin.write(bytes(s.get_data()))
    p.stdin.close(); p.wait()

# ------------------------------------------------------------------ sound design (synthesised, royalty-free)
SR = 44100
def _env(n, a=0.005, d=0.2): x = np.arange(n) / SR; return np.minimum(1, x / a) * np.exp(-x / d)
def sfx_pop(): n = int(0.12 * SR); x = np.arange(n) / SR; return np.sin(2 * np.pi * (900 - 3000 * x) * x) * _env(n, 0.002, 0.03) * 0.35
def sfx_ding(f=1800): n = int(0.8 * SR); x = np.arange(n) / SR; return (np.sin(2 * np.pi * f * x) + 0.5 * np.sin(2 * np.pi * f * 2.7 * x)) * _env(n, 0.002, 0.18) * 0.18
def sfx_thud():
    n = int(0.5 * SR); x = np.arange(n) / SR; r = np.random.default_rng(1)
    return (np.sin(2 * np.pi * (90 - 60 * x) * x) * 0.8 + r.normal(0, 0.3, n) * np.exp(-x / 0.03)) * _env(n, 0.002, 0.12) * 0.6
def sfx_tick(): n = int(0.03 * SR); return np.random.default_rng(2).normal(0, 1, n) * _env(n, 0.001, 0.006) * 0.12
def sfx_whoosh():
    n = int(0.45 * SR); x = np.arange(n) / SR; r = np.random.default_rng(3).normal(0, 1, n)
    k = np.sin(np.pi * x / x[-1]) ** 2; sm = np.convolve(r, np.ones(40) / 40, 'same'); return sm * k * 0.9

def music_bed(duration, chords=None, bpm=80, seed=0, mood='tense'):
    """Ambient pad + soft pulse. Change chords/bpm per video so no two beds are identical.
    mood presets: tense, warm, mystery, epic, sad."""
    presets = {'tense': [[110, 130.8, 164.8], [98, 123.5, 146.8], [87.3, 110, 130.8], [98, 123.5, 146.8]],
               'warm': [[130.8, 164.8, 196], [110, 138.6, 164.8], [116.5, 146.8, 174.6], [98, 123.5, 146.8]],
               'mystery': [[110, 130.8, 155.6], [103.8, 123.5, 155.6], [98, 116.5, 146.8], [92.5, 110, 138.6]],
               'epic': [[73.4, 110, 146.8], [65.4, 98, 130.8], [87.3, 130.8, 174.6], [82.4, 123.5, 164.8]],
               'sad': [[110, 130.8, 164.8], [87.3, 110, 130.8], [130.8, 164.8, 196], [98, 123.5, 146.8]]}
    chords = chords or presets[mood]
    r = np.random.default_rng(seed); detune = 1 + r.uniform(-0.03, 0.03)
    N = int(duration * SR); mix = np.zeros(N); seg = duration / len(chords)
    for i, ch in enumerate(chords * max(1, int(duration // (seg * len(chords))))):
        a = int(i * seg * SR); b = min(N, int((i + 1) * seg * SR) + SR)
        if a >= N: break
        x = np.arange(b - a) / SR; w = np.sin(np.pi * np.clip(x / ((b - a) / SR), 0, 1)) ** 0.6
        for f in ch: f *= detune; mix[a:b] += 0.025 * w * (np.sin(2 * np.pi * f * x) + 0.4 * np.sin(2 * np.pi * 2 * f * x + 0.3))
    beat = 60 / bpm
    for k in np.arange(0, duration, beat):
        i = int(k * SR); n = int(0.35 * SR)
        if i + n < N: mix[i:i + n] += 0.06 * np.sin(2 * np.pi * 55 * detune * np.arange(n) / SR) * _env(n, 0.004, 0.09)
    return mix

def write_wav(path, sig):
    import wave
    sig = sig / max(1e-9, np.abs(sig).max()) * 0.5
    w = wave.open(path, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((sig * 32767).astype(np.int16).tobytes()); w.close()

def build_bed(duration, events, path, mood='tense', seed=0, bpm=80):
    """events: [(time, 'pop'|'ding'|'thud'|'tick'|'whoosh', gain)] -> music+SFX wav"""
    mix = music_bed(duration, mood=mood, seed=seed, bpm=bpm)
    lib = {'pop': sfx_pop, 'ding': sfx_ding, 'thud': sfx_thud, 'tick': sfx_tick, 'whoosh': sfx_whoosh}
    for tm, kind, g in events:
        s = lib[kind](); i = int(tm * SR); n = min(len(s), len(mix) - i)
        if n > 0: mix[i:i + n] += g * s[:n]
    write_wav(path, mix)
```