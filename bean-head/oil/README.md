# The storm-oil film ("pouring oil on troubled waters")
Script is the owner's, used word for word; its scene list is followed except for the red force arrows (the owner dislikes arrows). Flat kit characters in realistic 3D sets. Captain Vance and Blackwood are made up; Franklin's pond experiment at Clapham Common is real.
- `ocean.js` moving sea (waves, foam, oil patch), `storm.js` sky, lightning, rain, spray, `ship.js` scanned ships, lanterns, barrels, oil stream, `cast.js` hats and coats drawn over the untouched kit characters. Models: `python3 ../golf/real/fetch.py`.
- Preview: `FILM=oil SCENE=1 node bean-head/rail-fire/render.mjs <frames> 1080 24 0/3` (parts 0-2); sound `mix1.sh <voice.wav> <out.wav>`, then `music.sh <mix> <voice> <scene start> <out>`.
- Narration: `../chips/voice/own_voice.py`, then `voice.py` (the owner's own voice; recordings are never committed). Blackwood's line: `cast_voice.py`.
- Scene 2's voice: Blackwood's line is lifted 2.5 dB with +5 dB at 3.2 kHz before mixing, so "feeds gold" stays clear over the storm.
- Shots are joined with glide.js (whip pan + dissolve + motion blur), never hard cuts; keep a new composition about every 2 s. Barrels lying down need barrel(scene, { lying: true }) so OIL reads the right way up.
- Scene 3's voice (4.4-6 s) is lifted 2 dB with +4 dB at 3.2 kHz so "crests curled" stays clear. breaker.js: the giant wave (wall, curl, slam, stone).
