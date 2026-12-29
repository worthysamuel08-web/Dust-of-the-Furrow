#!/usr/bin/env bash
# bean-head/stairs/mix3.sh <voice.wav> <out.wav>   Scene 3. Row = file, volume, start (ms), fade-in (s), length (s). The voice recording stays out of this public repository.
rows=("march 0.18 0 0.2 1.5" "slab 0.45 180 0.005 0.5" "slab 0.45 820 0.005 0.5" "boom 0.6 1540 0.005 1.0" "creak 0.2 1600 0.05 0.8" "cheer 0.12 1700 0.1 0.9" "swoosh 0.3 2300 0.05 0.5" "boom 0.24 2710 0.005 0.6" "march 0.14 2100 0.2 2.6" "swoosh 0.35 4700 0.05 0.5" "torch 0.12 4800 0.3 5.0" "march 0.32 4850 0.15 2.9" "cheer 0.1 5200 0.3 2.6" "swoosh 0.35 7600 0.05 0.6" "clash 0.3 8180 0.005 0.8" "chime 0.28 8800 0.02 1.0")
D=9.9; source "$(dirname "$0")/mix.sh"
