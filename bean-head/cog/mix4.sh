#!/usr/bin/env bash
# bean-head/cog/mix4.sh <voice.wav> <out.wav>   Scene 4. Row = file, volume, start (ms), fade-in (s), length (s). The voice recording stays out of this public repository.
rows=("screech 0.10 0 0.1 1.0" "swoosh 0.24 1950 0.1 0.6" "chime 0.10 2380 0.01 0.8" "screech 0.12 3050 0.1 1.2" "screech 0.11 4250 0.1 1.2" "swoosh 0.28 5720 0.1 0.6" "screech 0.09 6250 0.1 1.0" "swoosh 0.26 7350 0.1 0.6" "chime 0.12 7650 0.01 0.8" "ratchet 0.10 8100 0.05 0.8" "ratchet 0.14 9850 0.05 0.9" "clank 0.52 11010 0.005 0.6" "chime 0.16 11060 0.01 1.0" "ratchet 0.22 11250 0.03 0.8" "ratchet 0.2 12100 0.03 0.8" "puff 0.2 12800 0.01 0.4" "swoosh 0.28 13300 0.08 0.5" "ratchet 0.34 13560 0.01 0.6" "clank 0.2 14200 0.005 0.2")
D=14.4167; source "$(dirname "$0")/mix.sh"
