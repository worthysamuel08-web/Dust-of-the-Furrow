# The blue tunnel film ("Why the World's First Subway Had to Be Painted Blue")
Script is the owner's, used word for word at their request. No record was found of a real tunnel painted blue, so the description must call it a made-up story.
- `tube.js` tunnel set and spreading paint, `cast.js` characters, renderer and finishing pass from `../chips/stage.js`. Props: `python3 ../golf/real/fetch.py`.
- Preview: `FILM=blue SCENE=1 node bean-head/rail-fire/render.mjs <frames> 540 24 0/3`, sound `mix1.sh <voice.wav> <out.wav>`.
- Narration: `../chips/voice/own_voice.py`, then `voice.py <out.wav> <takes>` (owner's own voice; recordings are never committed).
- The seven looks: barrels, sleepers and bolts are instanced; scanned PBR brick, setts and iron; clear coat on wet paint; mirrored wet floor; lantern bloom; daylight shafts; grade in `stage.js`.
- Scene 2: `scene2.js` with `yard.js` (two tunnel mouths in one brick front, gold, falling banner), sound `mix2.sh`. The rival's line: `cast_voice.py` (Google Fenrir).
- Scene 3: `scene3.js` with `train.js` (electric locomotive with a cab, dials and headlight), sound `mix3.sh`. `makeTube({bend})` gives a curving line.
- Music: `music.sh` lays one running track (`sfx/music.mp3`) under each scene and dips it under the voice. Scene starts: 0, 11.9, 22.8 s.
- Scene 4: `scene4.js` (starts at 31.7 s), sound `mix4.sh`. Its music filter fades out from 3.3 to 4.0 s and returns at 5.0 s: `volume='if(lt(t,3.3),0.55,if(lt(t,4.0),0.55*(1-(t-3.3)/0.7),if(lt(t,5.0),0,min(1.1,(t-5.0)*5))))':eval=frame`
- Scene 5: `scene5.js` (starts at 41.1 s), sound `mix5.sh`, music filter `volume=0.75`. The split screen draws the bare tunnel, stashes it, then draws the blue one (`finish(null, t)` and the `over` hook). `U.grid`/`U.gz` = the grid of light.
- `clock.json`: scene starts for `../rail-fire/film.mjs` (scene time runs 1:1).
- Whole film: `mix-film.sh` for the sound, `FILM=blue node ../rail-fire/film.mjs` for the frames, `../rail-fire/assemble.py` to join. YouTube text: `DESCRIPTION-CREDITS.txt`.
