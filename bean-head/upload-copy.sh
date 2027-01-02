#!/usr/bin/env bash
# bean-head/upload-copy.sh <film-1080.mp4> <out.mp4>   Makes the copy to upload: the finished 1080p film enlarged to 1440x2560 at a high bitrate, so the site's own compression has more to work with. No re-render; takes about the length of the film or two.
set -euo pipefail
ffmpeg -v error -y -i "$1" -vf "scale=1440:2560:flags=lanczos,unsharp=3:3:0.35:3:3:0" -c:v libx264 -preset fast -crf 17 -maxrate 50M -bufsize 60M -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a copy -movflags +faststart "$2"
