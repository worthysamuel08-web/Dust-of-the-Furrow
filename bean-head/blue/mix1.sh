#!/usr/bin/env bash
# bean-head/blue/mix1.sh <voice.wav> <out.wav>   Scene 1. Row = file, volume, start (ms), fade-in (s), length (s). The voice recording stays out of this public repository.
rows=("drip 0.35 0 0.05 11.9" "brush 0.7 50 0.02 0.8" "brush 0.6 870 0.02 0.8" "brush 0.5 1740 0.02 0.8" "brush 0.4 2610 0.02 0.8" "swoosh 0.35 3300 0.05 0.6" "thud 0.35 3700 0.01 0.6" "swoosh 0.4 5300 0.05 0.6" "run 0.6 5400 0.05 1.9" "brush 0.6 5500 0.02 0.8" "brush 0.6 5900 0.02 0.8" "brush 0.5 6300 0.02 0.8" "swoosh 0.35 7150 0.05 0.6" "laugh 0.6 7300 0.03 1.6" "laugh 0.4 8700 0.05 1.6" "puff 0.6 10250 0.02 1.2")
D=11.9; source "$(dirname "$0")/mix.sh"
