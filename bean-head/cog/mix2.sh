#!/usr/bin/env bash
# bean-head/cog/mix2.sh <voice.wav> <out.wav>   Scene 2. Row = file, volume, start (ms), fade-in (s), length (s). The voice recording stays out of this public repository.
rows=("steam 0.07 0 0.1 1.6" "swoosh 0.22 750 0.08 0.5" "chime 0.12 1250 0.01 0.6" "swoosh 0.22 1800 0.08 0.4" "steam 0.06 2600 0.1 1.6" "creak 0.12 4250 0.05 0.4" "clank 0.45 4850 0.005 0.5" "ratchet 0.22 6100 0.02 0.7" "steam 0.22 6650 0.02 1.5" "train 0.34 6900 0.3 6.8" "boom 0.12 6950 0.02 0.9" "swoosh 0.26 7350 0.08 0.5" "whistle 0.09 8250 0.03 0.45" "swoosh 0.28 8650 0.08 0.5" "steam 0.16 9900 0.05 1.4" "swoosh 0.24 10900 0.08 0.5" "chime 0.20 11400 0.01 1.3" "swoosh 0.24 12250 0.08 0.5" "whistle 0.08 13250 0.03 0.45")
D=13.7083; source "$(dirname "$0")/mix.sh"
