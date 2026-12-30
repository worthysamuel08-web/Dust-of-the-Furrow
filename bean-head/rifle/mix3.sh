#!/usr/bin/env bash
# bean-head/rifle/mix3.sh <voice.wav> <out.wav>   Scene 3. Row = file, volume, start (ms), fade-in (s), length (s). The voice recording stays out of this public repository.
rows=("swoosh 0.26 40 0.04 0.5" "strain 0.34 600 0.05 1.0" "slab 0.42 1420 0.005 0.4" "stretch 0.16 1700 0.05 0.45" "chime 0.3 2900 0.01 0.5" "swoosh 0.3 3330 0.04 0.6" "alarm 0.1 3850 0.1 1.5" "swoosh 0.26 5400 0.04 0.5" "stretch 0.28 5500 0.03 0.75" "strain 0.3 5500 0.05 1.6" "crack 0.5 6210 0.005 0.6" "hiss 0.5 6230 0.03 1.0" "crack 0.4 6620 0.005 0.5" "boom 0.9 7190 0.002 1.3" "crack 0.5 7200 0.005 0.6" "blast 0.75 7190 0.002 1.45" "shells 0.5 7550 0.05 1.1" "hiss 0.2 7700 0.1 0.95")
D=8.7; source "$(dirname "$0")/mix.sh"
