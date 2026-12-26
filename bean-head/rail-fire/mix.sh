#!/usr/bin/env bash
# bean-head/rail-fire/mix.sh <out.wav>   Voice on top, real sound effects placed on the beats of scene1.js.
set -euo pipefail; out=$(realpath -m "$1"); cd "$(dirname "$0")"
s(){ echo "[$1]volume=$2,adelay=$3:all=1[$4];"; }
FX="$(s 1 0.3 0 a)$(s 2 0.55 0 b)$(s 4 0.22 2190 d)$(s 5 1.2 3560 e)$(s 6 1.0 4440 f)$(s 7 0.25 4960 g)[3]asplit=2[p][q];[p]volume=2.2,atrim=0:1.2,adelay=2030:all=1[c1];[q]volume=1.1,atrim=1.2:1.8,asetpts=PTS-STARTPTS,adelay=4920:all=1[c2];[8]volume=0.15,afade=t=in:d=0.25,adelay=4600:all=1[h];"
ffmpeg -v error -y -i temp-voice.mp3 -i sfx/wind.mp3 -i sfx/pour.mp3 -i sfx/snow-steps.mp3 -i sfx/can-drop.mp3 -i sfx/match.mp3 -i sfx/ignite.mp3 -i sfx/swoosh.mp3 -i sfx/campfire.mp3 -filter_complex \
"$FX[a][b][c1][c2][d][e][f][g][h]amix=inputs=9:normalize=0[fx0];[0]aformat=channel_layouts=stereo,volume=1.7:enable='between(t,5.25,6.6)',alimiter=limit=0.8:level=0,asplit=2[v][k];[fx0][k]sidechaincompress=threshold=0.04:ratio=3:attack=15:release=180[fx];[v][fx]amix=inputs=2:duration=longest:normalize=0,atrim=0:9.7,afade=t=out:st=9.5:d=0.2,loudnorm=I=-14:TP=-2,aresample=48000[o]" -map "[o]" "$out"
