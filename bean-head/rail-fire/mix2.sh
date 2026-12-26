#!/usr/bin/env bash
# bean-head/rail-fire/mix2.sh <out.wav>   Scene 2: voice on top, effects on the beats of scene2.js. Row = file, volume, start (ms), fade-in (s), length (s)
set -euo pipefail; out=$(realpath -m "$1"); cd "$(dirname "$0")"
rows=("rewind 0.35 0 0.02 0.5" "wind 0.3 0 0.2 7.4" "chime 1.6 1080 0.01 1.4" "blizzard 0.55 2480 0.25 1.9" "teeth 0.5 2860 0.05 0.55" "ice-crackle 1.3 2800 0.05 0.85" "metal-snap 0.42 3560 0.01 0.8" "can-drop 0.4 3880 0.01 0.6" "ignite 0.5 4360 0.02 0.9" "campfire 0.13 4400 0.2 3.1" "train 0.32 5450 0.9 2.1" "whistle 0.55 6780 0.03 0.75")
in=(-i temp-voice2.mp3); f=""; m=""; i=1
for r in "${rows[@]}"; do read -r n v d a l <<<"$r"; in+=(-i "sfx/$n.mp3"); f+="[$i]atrim=0:$l,volume=$v,afade=t=in:d=$a,adelay=$d:all=1[x$i];"; m+="[x$i]"; i=$((i+1)); done
ffmpeg -v error -y "${in[@]}" -filter_complex "$f$m amix=inputs=$((i-1)):normalize=0[fx0];[0]aformat=channel_layouts=stereo,asplit=2[v][k];[fx0][k]sidechaincompress=threshold=0.04:ratio=3:attack=15:release=180[fx];[v][fx]amix=inputs=2:duration=longest:normalize=0,atrim=0:7.5,afade=t=out:st=7.35:d=0.15,loudnorm=I=-14:TP=-2,aresample=48000[o]" -map "[o]" "$out"
