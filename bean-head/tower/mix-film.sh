#!/usr/bin/env bash
# bean-head/tower/mix-film.sh <folder with s1-6.wav and m1-6.wav> <out.wav>   Whole-film sound: the six scene mixes end to end, one unbroken music track under them that dips under the voice.
set -euo pipefail; d=$(realpath "$1"); out=$(realpath -m "$2"); cd "$(dirname "$0")"; L=(9.3 8.9 7.2 8.9 8.6 12.2); E=55.1; in=(); f=""; a=""; b=""
for i in 0 1 2 3 4 5; do in+=(-i "$d/m$((i+1)).wav" -i "$d/s$((i+1)).wav"); F="aformat=channel_layouts=stereo:sample_rates=48000,apad=whole_dur=${L[$i]},atrim=0:${L[$i]}"; f+="[$((i*2))]$F[a$i];[$((i*2+1))]$F[b$i];"; a+="[a$i]"; b+="[b$i]"; done
V="afade=t=out:st=54.3:d=0.8"
G="$f${a}concat=n=6:v=0:a=1[A];${b}concat=n=6:v=0:a=1[k];[12]aformat=channel_layouts=stereo:sample_rates=48000,atrim=0:$E,volume=-11dB,equalizer=f=1800:t=q:w=.8:g=-5,$V[m];[m][k]sidechaincompress=threshold=0.03:ratio=3:attack=20:release=300[mu];[A][mu]amix=inputs=2:duration=first:normalize=0"
p=$(ffmpeg -hide_banner -y "${in[@]}" -i sfx/music.mp3 -filter_complex "$G,loudnorm=I=-14:TP=-1.5:print_format=json[o]" -map "[o]" -f null - 2>&1 | sed -n '/^{/,/^}/p'); g() { python3 -c "import json,sys; print(json.loads(sys.argv[1])[sys.argv[2]])" "$p" "$1"; }
ffmpeg -v error -y "${in[@]}" -i sfx/music.mp3 -filter_complex "$G,loudnorm=I=-14:TP=-1.5:linear=true:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset),aresample=48000[o]" -map "[o]" "$out"
