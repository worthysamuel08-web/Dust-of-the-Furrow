#!/usr/bin/env bash
# bean-head/subs/mix2.sh <voice.wav> <out.wav>   Scene 2. Row = file, volume, start (ms), fade-in (s), length (s). The voice recording stays out of this public repository.
rows=("lapping 0.5 0 0.05 3.5" "engine 0.12 0 0.2 3.4" "swoosh 0.26 1400 0.05 0.6" "splash 0.4 3050 0.005 0.8" "underwater 0.55 3400 0.15 13.3" "swoosh 0.18 3150 0.05 0.5" "strain 0.35 4200 0.05 0.9" "boom 0.35 4680 0.005 0.7" "crack 0.35 4680 0.003 0.5" "swoosh 0.34 5880 0.05 0.6" "swoosh 0.26 7700 0.05 0.6" "slab 0.45 9120 0.005 0.4" "thud 0.4 9400 0.005 0.5" "creak 0.35 10950 0.03 0.6" "swoosh 0.3 12150 0.05 0.5" "boom 0.9 12720 0.003 1.1" "boom 0.6 12880 0.003 1.0" "strain 0.4 13000 0.03 0.9" "shells 0.5 13450 0.01 1.5" "hiss 0.3 13550 0.05 2.6" "pour 0.5 14000 0.2 2.7")
for i in 0 1 2 3 4 5 6 7 8; do rows+=("crack 0.32 $((13460+i*150)) 0.002 0.3"); done
D=16.75; source "$(dirname "$0")/mix.sh"
