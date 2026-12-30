#!/usr/bin/env bash
# bean-head/rifle/mix1.sh <voice.wav> <out.wav>   Scene 1. Row = file, volume, start (ms), fade-in (s), length (s). The voice recording stays out of this public repository.
rows=("shells 0.34 250 0.05 3.4" "swoosh 0.3 2720 0.04 0.6" "creak 0.18 3000 0.1 0.75" "boom 0.5 3740 0.005 0.8" "crack 0.5 3790 0.005 0.7" "hiss 0.2 3900 0.05 1.3" "swoosh 0.32 5150 0.04 0.7" "hiss 0.16 5600 0.2 1.4" "strain 0.22 6600 0.1 1.9" "stretch 0.26 7000 0.05 1.05" "slab 0.42 8020 0.005 0.4" "thud 0.34 8040 0.005 0.5")
for i in $(seq 0 26); do rows+=("shot 0.13 $((i*100)) 0.002 0.28"); done
D=8.8; source "$(dirname "$0")/mix.sh"
