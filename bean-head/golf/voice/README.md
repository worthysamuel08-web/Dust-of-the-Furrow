# Final voices
Narrator: Charon (Google AI Studio, recorded by the channel owner). Rich man: Harry, the man: Callum (ElevenLabs, `eleven_v4`). The "says the rich man" tags were cut.
- `charon`, `boss1`, `man1`: raw takes. `full.mp3`: the assembled track. `lines.json`: start and end of every line.
- Rebuild from this folder: `python build.py 44.62` (ffmpeg and faster-whisper), which also checks every line. Then `python ../clock.py`.
- Whole film, from the repo root with `FILM=golf`: `node bean-head/rail-fire/film.mjs <frames> 1080 30 0/4` (parts 0-3), `python bean-head/golf/mix-film.py <out.wav>`, `python bean-head/rail-fire/assemble.py <frames> <out.wav> <out.mp4>`.
- Check the Google AI Studio and ElevenLabs plans' rules on commercial use and credit before posting.
