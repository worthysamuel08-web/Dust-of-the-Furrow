#!/usr/bin/env bash
# bean-head/tower/mix2.sh <voice.wav> <out.wav>   Scene 2. Row = file, volume, start (ms), fade-in (s), length (s).
rows=("city 0.14 0 0.1 4.9" "creak 0.4 0 0.02 1.2" "crowd-gasp 0.2 250 0.03 0.9" "swoosh 0.3 1350 0.08 0.6" "boom 0.3 2700 0.005 0.6" "slab 0.4 2700 0.005 0.5" "boom 0.26 2940 0.005 0.6" "slab 0.36 2940 0.005 0.5" "boom 0.26 3180 0.005 0.6" "slab 0.36 3180 0.005 0.5" "boom 0.3 3420 0.005 0.8" "slab 0.4 3420 0.005 0.5" "chime 0.16 3780 0.01 0.8" "swoosh 0.3 4750 0.05 0.6" "swoosh 0.22 5360 0.05 0.5" "swoosh 0.32 5960 0.03 0.5" "slab 0.4 6460 0.005 0.5" "slab 0.26 6660 0.005 0.3" "slab 0.24 6760 0.005 0.3" "slab 0.22 6860 0.005 0.3" "slab 0.24 6960 0.005 0.4" "swoosh 0.26 7450 0.05 0.6" "chime 0.24 8000 0.01 0.85")
D=8.9; source "$(dirname "$0")/mix.sh"
