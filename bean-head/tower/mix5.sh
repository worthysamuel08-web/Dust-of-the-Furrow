#!/usr/bin/env bash
# bean-head/tower/mix5.sh <voice.wav> <out.wav>   Scene 5. Row = file, volume, start (ms), fade-in (s), length (s).
rows=("storm 0.16 0 0.1 1.8" "strain 0.36 0 0.05 0.8" "bonk 0.36 580 0.005 0.2" "slab 0.32 580 0.005 0.25" "bonk 0.34 750 0.005 0.2" "slab 0.32 835 0.005 0.25" "bonk 0.36 920 0.005 0.2" "slab 0.32 1005 0.005 0.25" "bonk 0.34 1090 0.005 0.2" "crash 0.26 1000 0.02 0.9" "shatter 0.2 1330 0.005 0.35" "swoosh 0.34 1780 0.05 0.6" "wind 0.3 1900 0.4 2.9" "storm 0.2 2300 0.6 2.5" "boom 0.26 3380 0.01 0.8" "swoosh 0.36 4600 0.05 0.5" "crowd 0.3 4880 0.1 3.7" "rain 0.16 4880 0.1 3.7" "thunder 0.34 5480 0.02 1.8" "crowd-gasp 0.24 6000 0.05 1.0" "creak 0.36 6900 0.05 1.6" "thunder 0.34 7330 0.02 1.25")
D=8.6; source "$(dirname "$0")/mix.sh"
