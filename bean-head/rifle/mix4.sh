#!/usr/bin/env bash
# bean-head/rifle/mix4.sh <voice.wav> <out.wav>   Scene 4. Row = file, volume, start (ms), fade-in (s), length (s). The voice recording stays out of this public repository.
rows=("swoosh 0.24 0 0.03 0.4" "pour 0.55 180 0.08 1.3" "stretch 0.12 700 0.05 0.7" "swoosh 0.32 1450 0.04 0.5" "thud 0.3 1880 0.005 0.3" "swoosh 0.36 2120 0.05 0.8" "chime 0.34 2720 0.01 0.45" "wind 0.7 3050 0.3 3.1" "gravel 0.4 3650 0.15 1.9" "puff 0.3 3650 0.02 0.5" "swoosh 0.3 5950 0.05 0.6" "gravel 0.55 6450 0.04 2.2" "strain 0.34 6400 0.08 2.0" "creak 0.34 6560 0.01 0.35" "creak 0.32 6950 0.01 0.35" "creak 0.34 7350 0.01 0.35" "slab 0.4 6900 0.005 0.4" "alarm 0.14 7400 0.1 1.3" "crack 0.34 8150 0.005 0.5" "boom 0.42 8160 0.005 0.7")
D=8.9; source "$(dirname "$0")/mix.sh"
