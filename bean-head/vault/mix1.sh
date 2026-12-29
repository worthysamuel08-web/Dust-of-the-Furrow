#!/usr/bin/env bash
# bean-head/vault/mix1.sh <voice.wav> <out.wav>   Scene 1. Row = file, volume, start (ms), fade-in (s), length (s). The voice recording stays out of this public repository.
rows=("creak 0.3 0 0.05 2.4" "boom 0.8 2400 0.005 1.9" "thud 0.6 2410 0.01 0.6" "ratchet 0.25 2550 0.03 1.0" "swoosh 0.4 3150 0.05 0.6" "gears 0.25 3200 0.4 4.0" "tick 0.3 3300 0.3 3.6" "swoosh 0.35 5800 0.05 0.6" "swoosh 0.4 6600 0.05 0.6" "crowd-gasp 0.4 6900 0.03 1.4" "puff 0.6 8980 0.02 0.8" "swoosh 0.35 9000 0.05 0.6" "gears 0.1 7000 0.3 4.1")
D=11.1; source "$(dirname "$0")/mix.sh"
