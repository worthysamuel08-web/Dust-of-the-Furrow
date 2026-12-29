#!/usr/bin/env bash
# bean-head/vault/mix2.sh <voice.wav> <out.wav>   Scene 2. Row = file, volume, start (ms), fade-in (s), length (s). The voice recording stays out of this public repository.
rows=("gears 0.22 0 0.1 3.1" "swoosh 0.45 120 0.05 0.6" "swoosh 0.4 1950 0.05 0.6" "swoosh 0.35 2600 0.05 0.5" "boom 0.75 3170 0.005 1.6" "weld 0.5 3220 0.04 1.55" "ratchet 0.25 4780 0.03 0.6" "knock 0.45 5200 0.01 0.3" "knock 0.45 5770 0.01 0.3" "knock 0.45 6340 0.01 0.3" "knock 0.4 6910 0.01 0.3" "swoosh 0.4 7550 0.05 0.6" "cheer 0.32 7800 0.1 2.7" "brush 0.3 8150 0.03 0.8" "brush 0.3 8700 0.03 0.8" "swoosh 0.4 9150 0.05 0.6" "tick 0.35 9500 0.1 1.0")
D=10.5; source "$(dirname "$0")/mix.sh"
