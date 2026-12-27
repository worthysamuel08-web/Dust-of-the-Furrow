# bash clip.sh <scene> <frames dir> <work dir> <out.mp4>: finishing pass, full HD, sound
set -e; python3 finish.py $1 $2 $3; python3 sound.py $1 $3/s.wav
ffmpeg -v error -y -framerate 12 -i $3/f%04d.png -i $3/s.wav -vf "scale=1080:1920:flags=lanczos,unsharp=5:5:.5,format=yuv420p" -r 24 -c:v libx264 -crf 17 -preset medium -af loudnorm=I=-16:TP=-1.5 -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart $4
