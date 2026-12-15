#!/bin/sh
set -eu
subset="$(mktemp)"
trap 'rm -f "$subset"' EXIT
cat dist/layers/index.html dist/layers/*.js dist/layers/*.css > "$subset"
pyftsubset /usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc --font-number=2 --text-file="$subset" --flavor=woff --output-file=dist/layers/layers.woff --layout-features='*' --name-IDs='*'
