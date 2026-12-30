#!/usr/bin/env bash
# bean-head/rifle/mix5.sh <voice.wav> <out.wav>   Scene 5. Row = file, volume, start (ms), fade-in (s), length (s). The voice recording stays out of this public repository.
rows=("hiss 0.26 100 0.08 1.3" "ratchet 0.12 150 0.08 1.0" "chime 0.34 1000 0.01 0.6" "swoosh 0.32 2050 0.03 0.4" "boom 0.5 2230 0.005 0.7" "slab 0.45 2240 0.005 0.4" "swoosh 0.26 2800 0.04 0.4" "creak 0.36 3110 0.01 0.42" "hiss 0.3 3110 0.01 0.4" "creak 0.36 3560 0.01 0.32" "hiss 0.3 3560 0.01 0.3" "creak 0.36 3900 0.01 0.26" "hiss 0.3 3900 0.01 0.25" "creak 0.36 4170 0.01 0.22" "creak 0.36 4400 0.01 0.2" "hiss 0.3 4170 0.01 0.6" "creak 0.38 4610 0.01 0.2" "shells 0.2 3700 0.05 1.3" "swoosh 0.4 4820 0.05 0.6" "thud 0.4 5270 0.005 0.4" "swoosh 0.34 6450 0.04 0.6" "chime 0.42 7020 0.01 0.8" "boom 0.34 7030 0.01 0.9")
for i in 0 1 2 3 4 5 6 7 8 9 10 11; do rows+=("ratchet 0.2 $((5400+i*60)) 0.002 0.05"); done
D=8.5; source "$(dirname "$0")/mix.sh"
