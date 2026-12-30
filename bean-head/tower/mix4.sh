#!/usr/bin/env bash
# bean-head/tower/mix4.sh <voice.wav> <out.wav>   Scene 4. Row = file, volume, start (ms), fade-in (s), length (s).
rows=("crickets 0.12 0 0.1 2.4" "pencil 0.3 1000 0.05 1.3" "crowd-gasp 0.14 2400 0.02 0.7" "swoosh 0.3 2820 0.04 0.6" "wind 0.28 3150 0.15 1.5" "chime 0.2 3420 0.01 0.8" "thunder 0.32 4620 0.05 2.2" "blizzard 0.26 4850 0.3 3.9" "boom 0.3 6100 0.005 0.7" "boom 0.3 6400 0.005 0.7" "creak 0.32 6150 0.05 1.2" "swoosh 0.24 7320 0.05 0.5" "boom 0.36 7420 0.005 0.8" "creak 0.42 7450 0.02 1.3" "metal-snap 0.2 8250 0.005 0.5")
D=8.9; source "$(dirname "$0")/mix.sh"
