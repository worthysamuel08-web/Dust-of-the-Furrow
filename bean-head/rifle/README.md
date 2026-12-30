# The fluted-chamber film ("Why Engineers Carved Scratches Inside This Rifle Barrel")
Script is the owner's, used word for word. It explains a well-known piece of engineering history; the model is schematic, not to scale, and carries no dimensions.
Points looser than the record, for the video description: the grooves are visible to the eye, not microscopic; the gas floats the front part of the case, which still touches the walls between the grooves; pressure is per square inch.
- Owner's rule (30 Dec 2026): show only what is being narrated; no character on screen unless a moment needs one.
- `chamber.js` cutaway steel and brass case (swelling, fire inside, arrows), `lab.js` the test lab and pressure dial, `cast.js` characters. The rifle is named on screen from the start (owner's request).
- `scene4.js` the greased round, the sand and the grinding paste (starts at 27.2 s).
- `flutes.js` the chamber wall with 12 really displaced grooves that can be cut and lit one by one; `scene5.js` polishing, the red cross, the carving and the look down the chamber (starts at 36.1 s).
- `scene6.js` the gas, the floating shell and the way back out to the soldier (starts at 44.6 s, 14.1 s long; ends on Scene 1's first camera so the Short loops).
- `war.js` the battlefield opening (owner's request: a soldier firing the named rifle, then push onto it), built at 29.4 times life size around the chamber so the camera flies in without a cut. It adds 1.2 s before the first word, so scenes start at 0, 10.0 and 18.5 s.
- `gun.js` the rifle that opens the film: solid and realistic first, then a scan line turns it see-through (owner's request: start with a clear view of the inside, scratches included) and `makeFlutes`, the 12 glowing grooves.
- Preview: `FILM=rifle SCENE=1 node bean-head/rail-fire/render.mjs <frames> 1080 24 0/3`, sound `mix1.sh <voice.wav> <out.wav>`, then `music.sh <mix> <voice> <scene start> <out>`. Scene starts: 0, 8.8, 17.3 s.
- Narration: `../chips/voice/own_voice.py`, then `voice.py` (owner's own voice; recordings are never committed).
- Seven looks: instanced shells, bolts and arrows; scanned PBR concrete and plate; clear-coated brass; mirrored floor; bloom on fire and lamps; light shafts; grade in `../chips/stage.js`.
- Whole film: `clock.json` (58.7 s), sound `mix-film.sh`, frames `FILM=rifle node bean-head/rail-fire/film.mjs <dir> 2160 24`, join `rail-fire/assemble.py`. YouTube text: `DESCRIPTION-CREDITS.txt`.
