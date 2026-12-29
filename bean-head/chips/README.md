# The chip bag film ("The 'Half-Empty' Bag That Saved a Snack Empire")
Script is the owner's. `stage.js` renderer and finishing pass, `bag.js` foil bags and chips, `kitchen.js` set of Scene 1, `cast.js` characters.
- Props: `python3 ../golf/real/fetch.py`. Preview: `FILM=chips SCENE=1 node bean-head/rail-fire/render.mjs <frames> 540 24 0/3`, sound `mix1.sh <out.wav>`.
- Narration: `voice/say.py` (Charon). `voice/takes/` holds scenes 2, 3, 4; scenes 1 and 5 use a stand-in until the daily limit resets.
- The seven looks: chips, rollers, rivets, potatoes and shelf stock are instanced; scanned PBR surfaces; clear coat on foil and enamel; mirrored floor; neon, lamps and gas gun bloom; sunbeams; grade in `stage.js`.
- Scene 2: `scene2.js` with `store.js` (packing table, poster wall, split shelves), sound `mix2.sh`. `voice2.mp3` is the Charon take, 1.12 times faster.
- Scene 3: `scene3.js` with `road.js` (yard, cliff road, bumps the trucks really drive over) and `truck.js` (truck with a cutaway window), sound `mix3.sh`, `voice3.mp3` (Charon, 1.12 times faster). Breaking chips: `pieces()` in `bag.js`.
- Scene 4: `scene4.js` in the store with `gas.js` (nitrogen bubbles, stale-air ribbons), sound `mix4.sh`, `voice4.mp3` (Charon, 1.12 times faster). The take still says "trapped oxygen"; `voice/say.py` holds the new lines for Scenes 4 and 5, to be recorded when the daily limit resets.
- Scene 5: `scene5.js` in the store, then `earth.js`, sound `mix5.sh <out.wav> [voice file]`. `temp-voice5.mp3` is a stand-in (Piper), to be replaced by Charon and retimed.
- Earth pictures (git-ignored, in `../golf/real/ph/earth/`): `npm pack three-globe`, then copy `example/img/{earth-blue-marble.jpg,earth-topology.png,earth-water.png}` and `example/clouds/clouds.png` there. The globe picture is NASA Blue Marble.
