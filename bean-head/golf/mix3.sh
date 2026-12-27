#!/usr/bin/env bash
# bean-head/golf/mix3.sh <out.wav>   Scene 3: voice on top, effects on the beats of scene3.js. Row = file, volume, start (ms), fade-in (s), length (s)
set -euo pipefail; out=$(realpath -m "$1"); cd "$(dirname "$0")"
rows=("birds 0.25 0 0.05 5.6" "can-drop 0.25 1190 0.01 0.5" "swoosh 0.25 2900 0.03 0.4" "stomp 0.5 4030 0.005 0.4" "creak 0.3 4080 0.01 0.6" "swoosh 0.45 5520 0.03 0.4" "drive 1 5710 0.002 0.6" "wind 0.35 5850 0.2 2.5" "chime 0.8 6250 0.01 0.9" "boing 0.25 7610 0.01 0.6" "fall 0.35 8380 0.01 0.48" "stomp 0.8 8850 0.003 0.5" "boing 0.25 9020 0.01 0.5")
in=(-i temp-voice3.mp3); f=""; m=""; i=1
for r in "${rows[@]}"; do read -r n v d a l <<<"$r"; in+=(-i "sfx/$n.mp3"); f+="[$i]aformat=channel_layouts=stereo,atrim=0:$l,volume=$v,afade=t=in:d=$a,adelay=$d:all=1[x$i];"; m+="[x$i]"; i=$((i+1)); done
ffmpeg -v error -y "${in[@]}" -filter_complex "$f$m amix=inputs=$((i-1)):normalize=0[fx0];[0]aformat=channel_layouts=stereo,asplit=2[v][k];[fx0][k]sidechaincompress=threshold=0.03:ratio=4:attack=15:release=160[fx];[v][fx]amix=inputs=2:duration=longest:normalize=0,atrim=0:9.7,afade=t=out:st=9.6:d=0.1,loudnorm=I=-14:TP=-2,aresample=48000[o]" -map "[o]" "$out"
