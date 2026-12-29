#!/usr/bin/env bash
# bean-head/stairs/mix5.sh <voice.wav> <out.wav>   Scene 5. Row = file, volume, start (ms), fade-in (s), length (s). The voice recording stays out of this public repository.
rows=("swoosh 0.35 50 0.05 0.8" "chime 0.16 600 0.02 0.9" "swoosh 0.22 1800 0.03 0.4" "clash 0.36 2110 0.002 0.5" "clash 0.3 2850 0.002 0.5" "clash 0.36 3610 0.002 0.5" "knock 0.35 3570 0.005 0.3" "swoosh 0.25 4500 0.05 0.5" "swoosh 0.3 5640 0.05 0.7" "chime 0.28 6290 0.01 0.9" "swoosh 0.4 6600 0.03 0.4" "bonk 0.45 6850 0.005 0.4" "swoosh 0.3 7220 0.05 0.5" "march 0.14 7700 0.1 1.8" "bonk 0.26 9900 0.005 0.3" "thud 0.3 10050 0.005 0.4" "bonk 0.24 10200 0.005 0.3" "slab 0.4 10480 0.005 0.6" "cheer 0.28 10500 0.1 0.9" "chime 0.3 10650 0.01 0.75")
D=11.4; source "$(dirname "$0")/mix.sh"
