#!/usr/bin/env bash
# bean-head/blue/mix2.sh <voice.wav> <out.wav>   Scene 2. Row = file, volume, start (ms), fade-in (s), length (s)
rows=("drip 0.3 0 0.05 10.9" "brush 0.35 100 0.02 0.8" "swoosh 0.4 150 0.05 0.6" "swoosh 0.3 1900 0.05 0.6" "coin 0.3 4400 0.01 0.6" "coin 0.25 5200 0.01 0.6" "coin 0.25 6000 0.01 0.6" "coin 0.3 7000 0.01 0.6" "coins 0.7 8150 0.02 1.6" "coins 0.5 8900 0.05 1.4" "swoosh 0.45 9350 0.05 0.5" "thud 0.7 9760 0.01 0.9" "cheer 0.35 9800 0.1 1.1")
D=10.9; source "$(dirname "$0")/mix.sh"
