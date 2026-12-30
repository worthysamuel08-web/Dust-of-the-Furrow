#!/usr/bin/env bash
# bean-head/rifle/mix6.sh <voice.wav> <out.wav>   Scene 6. Row = file, volume, start (ms), fade-in (s), length (s). The voice recording stays out of this public repository.
rows=("slab 0.3 60 0.005 0.3" "blast 0.5 890 0.005 1.0" "boom 0.5 900 0.005 0.9" "swoosh 0.34 950 0.02 0.5" "hiss 0.34 1900 0.15 1.4" "swoosh 0.36 2150 0.06 0.8" "hiss 0.3 3200 0.1 1.5" "swoosh 0.28 4250 0.06 0.7" "chime 0.3 5000 0.01 0.6" "hiss 0.26 5900 0.2 1.4" "swoosh 0.34 6050 0.08 0.9" "wind 0.2 5900 0.4 2.6" "ratchet 0.2 8330 0.01 0.15" "chime 0.34 8420 0.01 0.6" "swoosh 0.32 8420 0.03 0.5" "swoosh 0.42 9200 0.05 0.8" "shells 0.36 8950 0.02 0.8" "boom 0.45 9950 0.01 1.1" "boom 0.42 10450 0.01 1.1" "boom 0.4 11000 0.01 1.1" "shells 0.3 10300 0.1 1.6" "slab 0.4 10800 0.005 0.3" "cheer 0.22 11300 0.2 1.2")
for i in $(seq 0 23); do rows+=("shot 0.27 $((10050+i*100)) 0.002 0.3"); done
D=12.5; source "$(dirname "$0")/mix.sh"
