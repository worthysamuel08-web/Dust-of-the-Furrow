#!/usr/bin/env bash
# bean-head/blue/mix4.sh <voice.wav> <out.wav>   Scene 4. Row = file, volume, start (ms), fade-in (s), length (s)
rows=("train 0.28 0 0.05 4.2" "heart 0.3 0 0.2 3.1" "whistle 0.8 2950 0.02 1.3" "screech 0.8 3300 0.03 1.0" "crowd-gasp 0.45 4000 0.02 0.7" "thud 0.9 4230 0.01 0.4" "drip 0.6 4550 0.05 0.7" "chime 0.5 5000 0.02 1.6" "train 0.3 5200 0.4 4.2" "swoosh 0.4 6350 0.05 0.6" "swoosh 0.4 7900 0.05 0.6" "cheer 0.2 8500 0.1 0.9")
D=9.4; source "$(dirname "$0")/mix.sh"
