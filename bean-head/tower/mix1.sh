#!/usr/bin/env bash
# bean-head/tower/mix1.sh <voice.wav> <out.wav>   Scene 1. Row = file, volume, start (ms), fade-in (s), length (s). The voice recording stays out of this public repository.
rows=("city 0.16 0 0.1 9.3" "slab 0.3 60 0.005 0.5" "slab 0.26 420 0.005 0.4" "slab 0.24 760 0.005 0.4" "slab 0.22 1080 0.005 0.4" "slab 0.2 1380 0.005 0.4" "slab 0.18 1660 0.005 0.4" "slab 0.16 1920 0.005 0.4" "boom 0.3 2130 0.005 0.8" "swoosh 0.3 2560 0.05 0.6" "creak 0.16 3000 0.1 1.0" "bonk 0.45 4060 0.005 0.4" "boom 0.28 4070 0.005 0.6" "weld 0.22 5200 0.05 0.75" "swoosh 0.35 5880 0.03 0.6" "swoosh 0.3 6100 0.03 0.6" "crash 0.2 6350 0.05 1.1" "creak 0.2 6500 0.1 0.9" "crash 0.38 7700 0.02 1.3" "crowd-gasp 0.22 7950 0.03 1.1" "creak 0.18 8450 0.1 0.8")
D=9.3; source "$(dirname "$0")/mix.sh"
