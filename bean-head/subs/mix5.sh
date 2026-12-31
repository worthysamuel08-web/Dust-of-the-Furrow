#!/usr/bin/env bash
# bean-head/subs/mix5.sh <voice.wav> <out.wav>   Scene 5. Row = file, volume, start (ms), fade-in (s), length (s). The voice recording stays out of this public repository.
rows=("underwater 0.5 0 0.1 19.5" "swoosh 0.24 100 0.1 0.8" "swoosh 0.32 1800 0.05 0.6" "slab 0.5 2360 0.004 0.4" "swoosh 0.4 2650 0.15 0.9" "engine 0.13 2700 0.2 2.6" "strain 0.22 3900 0.2 1.4" "thud 0.6 5090 0.004 0.6" "swoosh 0.22 5850 0.05 0.5" "swoosh 0.26 7600 0.05 0.5" "strain 0.35 7850 0.03 0.5" "crack 0.6 8280 0.002 0.6" "boom 0.4 8300 0.003 0.8" "can-crush 0.45 8300 0.01 0.8" "swoosh 0.28 9300 0.05 0.6" "ratchet 0.2 10400 0.02 0.4" "crack 0.3 11480 0.002 0.4" "swoosh 0.28 11750 0.05 0.6" "strain 0.2 12700 0.2 1.0" "creak 0.16 13500 0.2 0.8" "swoosh 0.24 15350 0.05 0.6" "slab 0.4 17120 0.004 0.4" "engine 0.08 17200 0.3 2.3")
for i in 0 1 2 3 4 5 6 7; do rows+=("thud 0.42 $((6660+i*100)) 0.002 0.3"); done
D=19.5; source "$(dirname "$0")/mix.sh"
