#!/bin/bash
# uso: bash src/release.sh 1.9.5 205   (desde mapa-podesta)
set -e;V=$1;B=$2;cd "$(dirname "$0")/.."
sed -i "s/const VER='[0-9.]*'/const VER='$V'/" src/cup_pwa.js
python3 src/inline.py
sed -i -E "s/v[0-9]+\.[0-9]+\.[0-9]+ \(b[0-9]+\)/v$V (b$B)/" src/onlinecup.src.html
echo "{\"v\":\"$V\"}" > cup-version.json
sed -i -E "s/cup-v[0-9.]+'/cup-v$V'/" cup-sw.js
NODE_PATH=/tmp/mini/node_modules node src/build.js "$(pwd)"
