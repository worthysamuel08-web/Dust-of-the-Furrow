# The bank vault film ("Why Bank Vaults Leave Their Gears Exposed")
Script is the owner's, used word for word. The 1885 locksmith, the rival and the heist are made up, so the description must call it a made-up story; glass relocker plates are real.
- `door.js` both vault doors (meshing gear train, `lid` = the rival's iron plate, `dead` = red deadbolts, `glint` = light sliding over the glass), `room.js` the basement, `thieves.js` masked gang, lightning, storm window and moonlight, `cast.js` characters. Props: `python3 ../golf/real/fetch.py`.
- Preview: `FILM=vault SCENE=1 node bean-head/rail-fire/render.mjs <frames> 540 24 0/3`, sound `mix1.sh <voice.wav> <out.wav>`, then `music.sh <mix> <voice> <scene start> <out> [music filter]`. Scene starts: 0, 11.1, 21.6, 31.45, 41.35 s.
- Narration: `../chips/voice/own_voice.py`, then `voice.py` (owner's own voice; recordings are never committed). The rival's line: `cast_voice.py` (Google Algenib).
- The seven looks: gears, bolts, rivets and deposit boxes are instanced; scanned PBR plate, marble and wood; clear-coated brass; mirrored checker floor; lamp and weld bloom; light shafts; grade in `../chips/stage.js`.
- Whole film: `mix-film.sh` for the sound, `FILM=vault node ../rail-fire/film.mjs` for the frames (`clock.json`), `../rail-fire/assemble.py` to join. YouTube text: `DESCRIPTION-CREDITS.txt`.
