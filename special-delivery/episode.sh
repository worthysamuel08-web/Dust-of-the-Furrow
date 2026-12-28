#!/bin/bash
# episode.sh <work dir with e1..e4.mp4 and mix.wav (from voice/place.py)> <out.mp4> : joins the four scenes and the sound
W=$1
ffmpeg -v error -y -i $W/e1.mp4 -i $W/e2.mp4 -i $W/e3.mp4 -i $W/e4.mp4 -i $W/mix.wav -filter_complex "[0:v][1:v][2:v][3:v]concat=n=4:v=1[v];[4]loudnorm=I=-14:TP=-1.5[s]" -map "[v]" -map "[s]" -c:v libx264 -preset fast -crf 20 -pix_fmt yuv420p -ar 48000 -c:a aac -b:a 192k -movflags +faststart -shortest $2
