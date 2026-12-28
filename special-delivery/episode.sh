#!/bin/bash
# episode.sh <work dir with e1..e4.mp4 and cel1..cel4.wav> <out.mp4> : joins the four scenes and their sound
W=$1
ffmpeg -v error -y -i $W/e1.mp4 -i $W/e2.mp4 -i $W/e3.mp4 -i $W/e4.mp4 -i $W/cel1.wav -i $W/cel2.wav -i $W/cel3.wav -i $W/cel4.wav -filter_complex "[0:v][1:v][2:v][3:v]concat=n=4:v=1[v];[4]asplit[p][q];[p]atrim=0:10.6,asetpts=N/SR/TB,afade=t=out:st=10.55:d=0.05[x];[q]atrim=12:15.983333,asetpts=N/SR/TB,afade=t=in:d=0.05[y];[5]apad,atrim=0:8.416667[b];[6]apad,atrim=0:14[c];[7]apad,atrim=0:12.708333[d];[x][y][b][c][d]concat=n=5:v=0:a=1,loudnorm=I=-14:TP=-1.5[s]" -map "[v]" -map "[s]" -c:v libx264 -preset fast -crf 21 -pix_fmt yuv420p -ar 48000 -c:a aac -b:a 192k -movflags +faststart $2
