#!/usr/bin/env bash
# bean-head/tower/mix3.sh <voice.wav> <out.wav>   Scene 3. Row = file, volume, start (ms), fade-in (s), length (s).
rows=("city 0.12 0 0.1 7.2" "weld 0.24 60 0.05 2.3" "coins 0.2 1500 0.05 0.95" "crowd-gasp 0.12 1800 0.05 0.7" "swoosh 0.32 2420 0.04 0.5" "slab 0.36 2720 0.005 0.4" "ratchet 0.4 2750 0.01 0.7" "coins 0.34 3450 0.03 0.95" "cheer 0.18 3500 0.08 0.95" "swoosh 0.34 4360 0.03 0.5" "swoosh 0.2 4920 0.05 0.7" "ratchet 0.16 4620 0.05 1.9" "boom 0.34 6730 0.005 0.45" "chime 0.24 6750 0.01 0.4")
for i in 0 1 2 3 4 5 6 7 8 9 10 11; do rows+=("slab 0.15 $((4520+i*170)) 0.005 0.2"); done
D=7.2; source "$(dirname "$0")/mix.sh"
