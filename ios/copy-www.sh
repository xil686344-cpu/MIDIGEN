#!/bin/sh
# Prepara cartella www per Xcode: sh ios/copy-www.sh poi trascina ios/www in Xcode (Create folder references).
set -e
cd "$(dirname "$0")"
mkdir -p www
cp ../index.html www/
cp ../manifest.json www/ 2>/dev/null || true
cp ../icon.svg www/ 2>/dev/null || true
echo "ios/www pronta"
