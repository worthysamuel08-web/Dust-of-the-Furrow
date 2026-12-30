#!/usr/bin/env bash
# bean-head/rifle/mix1.sh <voice.wav> <out.wav>   Scene 1. Row = file, volume, start (ms), fade-in (s), length (s). The voice recording stays out of this public repository.
rows=("shells 0.34 2300 0.05 1.5" "hiss 0.22 400 0.08 0.6" "chime 0.24 720 0.01 0.4" "swoosh 0.42 920 0.05 0.7" "creak 0.16 1300 0.02 0.3" "chime 0.34 1500 0.01 0.6" "slab 0.42 2190 0.005 0.4" "swoosh 0.28 2150 0.03 0.5" "swoosh 0.3 2720 0.04 0.6" "creak 0.18 3000 0.1 0.75" "boom 0.5 3740 0.005 0.8" "crack 0.5 3790 0.005 0.7" "hiss 0.2 3900 0.05 1.3" "swoosh 0.32 5150 0.04 0.7" "hiss 0.16 5600 0.2 1.4" "strain 0.22 6600 0.1 1.9" "stretch 0.26 7000 0.05 1.05" "slab 0.42 8020 0.005 0.4" "thud 0.34 8040 0.005 0.5")
for i in 0 1 2 3 4 5 6 7 8 9 10 11 12 22 23 24 25 26; do rows+=("shot 0.13 $((i*100)) 0.002 0.28"); done
D=8.8; source "$(dirname "$0")/mix.sh"
