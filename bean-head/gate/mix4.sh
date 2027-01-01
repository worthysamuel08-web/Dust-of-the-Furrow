#!/usr/bin/env bash
# bean-head/gate/mix4.sh <voice.wav> <out.wav>   Scene 4. Row = file, volume, start (ms), fade-in (s), length (s). The voice recording stays out of this public repository.
rows=("underwater 0.45 0 0.01 1.2" "run 0.22 0 0.01 1.1" "crowd-gasp 0.26 20 0.01 0.9" "boom 0.50 320 0.005 1.5" "splash 0.50 330 0.01 0.9" "thunder 0.30 380 0.02 1.2" "pour 0.34 1150 0.15 2.2" "splash 0.34 1900 0.02 0.8" "swoosh 0.26 2420 0.08 0.6" "lapping 0.16 2900 0.3 2.2" "swoosh 0.26 3820 0.08 0.5" "cheer 0.28 4000 0.1 1.2" "swoosh 0.22 5060 0.1 0.5" "chime 0.15 5300 0.01 1.0" "swoosh 0.22 7700 0.1 0.5" "chime 0.15 7950 0.01 1.0" "cheer 0.14 9150 0.15 0.68" "chime 0.15 9250 0.01 0.58")
D=9.8333; source "$(dirname "$0")/mix.sh"
