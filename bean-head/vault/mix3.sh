#!/usr/bin/env bash
# bean-head/vault/mix3.sh <voice.wav> <out.wav>   Scene 3. Row = file, volume, start (ms), fade-in (s), length (s). The voice recording stays out of this public repository.
rows=("rain 0.35 0 0.05 9.85" "thunder 0.6 60 0.01 1.7" "swoosh 0.35 1700 0.05 0.6" "thunder 0.55 1720 0.01 2.2" "thunder 0.35 3100 0.02 1.6" "swoosh 0.35 3550 0.05 0.6" "ratchet 0.35 4880 0.03 0.8" "ratchet 0.35 5450 0.03 0.8" "ratchet 0.3 6000 0.03 0.5" "gears 0.18 4880 0.05 1.6" "swoosh 0.45 6600 0.05 0.6" "swoosh 0.25 6900 0.05 0.5" "latch 0.4 7280 0.02 0.5" "knock 0.6 7510 0.01 0.4" "swoosh 0.35 8000 0.05 0.5" "puff 0.5 8600 0.02 0.6" "thunder 0.4 8950 0.02 0.9")
D=9.85; source "$(dirname "$0")/mix.sh"
