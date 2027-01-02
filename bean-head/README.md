# Bean-head 2.5D test still

A separate look from the black-silhouette film: flat characters in an inked 3D world, 1080x1920.

    node bean-head/render-still.mjs out/bean-head-still.png

- `vendor/rick.js`: the characters, copied **unmodified** from the Ricks Clips Style Kit (MIT, see `vendor/LICENSE`). Do not redraw them; choose outfits, faces and poses through its options.
- `scene.js`: the set, lights, camera and cast. `textures.js`: painted textures. `post.js`: ink lines, then blur.
- Needs `npm install` and Playwright with Chromium.

**New films follow [`PRODUCTION-SPEC.md`](PRODUCTION-SPEC.md)**: script timing, characters, camera, titles, sound and captions.

## Rail Fire, Scene 1 (animated)

    node bean-head/rail-fire/render.mjs <frames folder> 540 24 0/1     # preview frames; use 1080 for full size
    node bean-head/rail-fire/render.mjs <folder> 540 24 1.2,5.6,8.5    # single moments, in seconds

`rail-fire/scene1.js` holds the set, cast, camera keys and beats. Beats (`B`) and captions (`WORDS`) are word times measured from a temporary voice: re-measure them when the final voice is recorded.

Scenes 2 to 5 use the same renderer: put `SCENE=2` (or 3, 4, 5) in front of the command, then `mix2.sh` (or 3, 4, 5) for the sound. `farm.js` is the old track and handcar, `props.js` the shared props. `yard.js` is the shared set, `stage.js` the lights, sky, camera and captions, `train.js` the engine.

## The finished film
`python clock.py` (needs numpy) fits every scene to the final voices and writes `clock.json`. Then, from the repo root, `node bean-head/rail-fire/film.mjs <outDir> 1080 30` renders the whole film, and `python bean-head/rail-fire/mix-film.py <out.wav>` makes the sound with every effect moved to film time. `python bean-head/rail-fire/assemble.py <outDir> <out.wav> <film.mp4>` joins them.

## Keeping the picture sharp
The floodgate film's characters were sharp but its backgrounds were soft. Every new film follows these rules:
- **Nothing painted may be stretched.** Ground, walls and anything a character stands near use `fineTex(4, …)`, wide land `fineTex(2, …)` (`chips/kitchen.js`). `skyTex({ land: false })` is fine by default.
- **Hard edges in shaders.** Painted water, foam and light shapes cut with `fwidth`, not a wide `smoothstep` (see `cut()` in `gate/scene4.js`).
- **Clean shadows.** `shadow.mapSize` 4096 and `shadow.radius` about 1.2; no wide soft shadows.
- **Finished frames are 1080 wide.** From that width up, `chips/stage.js` turns on its sharp settings (light sharpening, less haze, finer characters). Smaller test frames look softer.
- **30 frames a second** for new films (`render.mjs` default). The floodgate film and everything before it are 24: pass 24 for those. Scene lengths must be whole frames.
- **Glow only from real lights.** `chips/stage.js` blurs only meshes with a strong emissive (above .8) or `userData.glow`: lamps, lit windows, sparks. No glow on walls, clouds or faces.
- **No fog or haze**, and no surface blown out to pure white. Light beams (`shaft`) stay faint and never cross a face.
- **One strong sun, low cool fill.** About sun 3.7, lavender hemisphere light .72, environment .36, so shadows on the ground are clear.
- **Warm and cool sides.** `cast()` tints each flat character warm on the sun side and lavender on the other; pass `side: -1` to `makeStage` when the sun comes from the right.
- **Check at real size.** Crop a 1:1 piece of sky, ground, wall and water from every scene before the full render; a shrunken contact sheet hides blur.
- **Upload the enlarged copy** from `upload-copy.sh`, made from the finished 1080p film.
