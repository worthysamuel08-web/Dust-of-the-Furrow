#!/usr/bin/env bash
# bean-head/blue/mix3.sh <voice.wav> <out.wav>   Scene 3. Row = file, volume, start (ms), fade-in (s), length (s)
rows=("train 0.75 0 0.2 8.9" "whistle 0.6 150 0.03 1.2" "swoosh 0.5 1250 0.05 0.6" "heart 0.8 4900 0.3 3.3" "puff 0.4 5920 0.02 0.4" "swoosh 0.45 6000 0.05 0.6" "screech 0.55 7850 0.05 1.0" "crowd-gasp 0.4 8300 0.02 0.55" "thud 0.6 8290 0.01 0.55")
D=8.9; source "$(dirname "$0")/mix.sh"
