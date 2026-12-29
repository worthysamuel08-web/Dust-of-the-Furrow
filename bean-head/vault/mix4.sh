#!/usr/bin/env bash
# bean-head/vault/mix4.sh <voice.wav> <out.wav>   Scene 4. Row = file, volume, start (ms), fade-in (s), length (s). The voice recording stays out of this public repository.
rows=("knock 0.13 500 0.01 0.25" "knock 0.13 830 0.01 0.25" "knock 0.13 1160 0.01 0.25" "swoosh 0.45 2520 0.05 0.6" "coin 0.4 2750 0.02 1.6" "swoosh 0.4 4400 0.05 0.6" "thunder 0.35 4760 0.02 1.6" "gears 0.25 5940 0.4 2.0" "tick 0.3 6440 0.2 1.6" "crowd-gasp 0.45 7580 0.02 0.7" "thunder 0.4 7640 0.02 1.8" "knock 0.5 8240 0.01 0.4" "run 0.5 8220 0.03 1.4" "swoosh 0.45 8290 0.03 0.6" "gears 0.2 8940 0.3 0.95" "tick 0.35 8940 0.2 0.95")
D=9.9; source "$(dirname "$0")/mix.sh"
