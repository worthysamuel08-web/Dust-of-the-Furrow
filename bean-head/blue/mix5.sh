#!/usr/bin/env bash
# bean-head/blue/mix5.sh <voice.wav> <out.wav>   Scene 5. Row = file, volume, start (ms), fade-in (s), length (s)
rows=("train 0.22 0 0.1 5.9" "thud 0.3 120 0.01 0.4" "chime 0.35 1250 0.02 1.4" "swoosh 0.45 2950 0.05 0.6" "scan 0.18 3300 0.02 0.8" "chime 0.25 4950 0.02 0.9" "puff 0.3 5900 0.02 0.4" "drip 0.3 6000 0.05 2" "brush 0.45 6050 0.02 0.8" "laugh 0.18 6750 0.05 1.1" "brush 0.4 7100 0.02 0.8" "swoosh 0.5 8000 0.05 0.6" "swoosh 0.4 8350 0.05 0.6" "cheer 0.35 8250 0.15 1.9" "swoosh 0.5 9550 0.05 0.6" "brush 0.5 9800 0.05 0.45")
D=10.25; source "$(dirname "$0")/mix.sh"
