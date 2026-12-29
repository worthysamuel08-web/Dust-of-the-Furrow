#!/usr/bin/env bash
# bean-head/stairs/mix2.sh <voice.wav> <out.wav>   Scene 2. Row = file, volume, start (ms), fade-in (s), length (s). The voice recording stays out of this public repository.
rows=("swoosh 0.45 100 0.1 0.7" "swoosh 0.4 1050 0.1 0.7" "cheer 0.1 1900 0.2 0.8" "boom 0.5 2470 0.005 0.9" "thud 0.3 2620 0.005 0.4" "thud 0.28 2850 0.005 0.4" "stomp 0.25 3050 0.005 0.5" "chime 0.3 3450 0.1 1.6" "swoosh 0.25 3700 0.1 0.7" "swoosh 0.22 5450 0.05 0.6" "crowd-gasp 0.16 4500 0.05 0.9" "torch 0.08 2900 0.4 9.2" "swoosh 0.4 9720 0.05 0.6" "run 0.12 9850 0.1 2.1" "laugh 0.3 11250 0.03 0.9")
D=12.2; source "$(dirname "$0")/mix.sh"
