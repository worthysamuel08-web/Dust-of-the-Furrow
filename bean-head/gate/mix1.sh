#!/usr/bin/env bash
# bean-head/gate/mix1.sh <voice.wav> <out.wav>   Scene 1. Row = file, volume, start (ms), fade-in (s), length (s). The voice recording stays out of this public repository.
rows=("underwater 0.55 0 0.01 4.6" "thunder 0.40 0 0.01 2.6" "crowd-gasp 0.30 60 0.01 1.5" "splash 0.26 900 0.01 0.8" "swoosh 0.30 1950 0.08 0.6" "boom 0.34 2700 0.01 1.5" "splash 0.22 3500 0.01 0.8" "swoosh 0.36 4260 0.10 0.6" "puff 0.20 4600 0.02 0.8" "chime 0.14 5100 0.01 1.0" "lapping 0.16 5000 0.2 5.9" "slab 0.40 6880 0.005 0.45" "creak 0.20 7120 0.05 0.9" "boom 0.34 7780 0.01 1.2" "chime 0.12 8100 0.01 0.7" "swoosh 0.26 8640 0.06 0.5" "fall 0.18 8780 0.02 0.6" "thud 0.34 9320 0.005 0.6" "laugh 0.30 9980 0.02 0.95" "laugh 0.18 10180 0.03 0.75")
D=10.9583; source "$(dirname "$0")/mix.sh"
