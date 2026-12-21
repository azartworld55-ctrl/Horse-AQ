#!/usr/bin/env bash
# Converts source audio files into OGG Vorbis for Bedrock.
# Usage: tools/convert_sounds.sh <src_dir> <out_dir>
# Needs ffmpeg (in GitHub Actions use: sudo apt-get install -y ffmpeg).
set -euo pipefail
SRC="${1:?source dir}"
OUT="${2:?output dir}"
mkdir -p "$OUT"
shopt -s nullglob nocaseglob
for f in "$SRC"/*.{wav,mp3,flac,m4a,ogg}; do
  name="$(basename "${f%.*}").ogg"
  ffmpeg -y -loglevel error -i "$f" -c:a libvorbis -q:a 5 -ac 1 -ar 44100 "$OUT/$name"
  echo "ogg: $OUT/$name"
done
