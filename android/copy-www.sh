#!/bin/sh
# Copia i file web root -> assets per l'APK offline. Lanciare prima di buildare.
# Copy root web files -> assets for offline APK. Run before building.
set -e
cd "$(dirname "$0")"
DST="app/src/main/assets/www"
mkdir -p "$DST"
cp ../index.html "$DST"/
cp ../manifest.json "$DST"/ 2>/dev/null || true
cp ../icon.svg "$DST"/ 2>/dev/null || true
echo "www copied to $DST"
