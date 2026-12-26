#!/usr/bin/env bash
# bean-head/golf/mix2.sh <out.wav>   Scene 2: voice on top, effects on the beats of scene2.js. Row = file, volume, start (ms), fade-in (s), length (s)
set -euo pipefail; out=$(realpath -m "$1"); cd "$(dirname "$0")"
rows=("chime 0.9 60 0.01 1.3" "coins 0.35 1150 0.01 0.7" "buzz 0.35 2250 0.08 1.1" "chime 0.8 3000 0.01 0.8" "ratchet 0.5 3600 0.02 0.5" "swoosh 0.3 3550 0.03 0.4" "can-drop 0.3 4250 0.01 0.8" "swoosh 0.25 5250 0.03 0.4" "chime 0.5 5720 0.01 0.6" "swoosh 0.3 6430 0.03 0.4" "bonk 0.7 6970 0.003 0.3" "bonk 0.65 7250 0.003 0.3" "bonk 0.7 7490 0.003 0.3" "bonk 0.7 7710 0.003 0.3" "bonk 0.8 7910 0.003 0.2")
in=(-i temp-voice2.mp3); f=""; m=""; i=1
for r in "${rows[@]}"; do read -r n v d a l <<<"$r"; in+=(-i "sfx/$n.mp3"); f+="[$i]aformat=channel_layouts=stereo,atrim=0:$l,volume=$v,afade=t=in:d=$a,adelay=$d:all=1[x$i];"; m+="[x$i]"; i=$((i+1)); done
ffmpeg -v error -y "${in[@]}" -filter_complex "$f$m amix=inputs=$((i-1)):normalize=0[fx0];[0]aformat=channel_layouts=stereo,asplit=2[v][k];[fx0][k]sidechaincompress=threshold=0.03:ratio=4:attack=15:release=160[fx];[v][fx]amix=inputs=2:duration=longest:normalize=0,atrim=0:8.1,afade=t=out:st=8.0:d=0.1,loudnorm=I=-14:TP=-2,aresample=48000[o]" -map "[o]" "$out"
