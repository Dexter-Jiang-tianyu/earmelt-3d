#!/bin/sh
set -eu
subset="$(mktemp)"
trap 'rm -f "$subset"' EXIT
cat dist/close/index.html dist/close/*.js dist/close/*.css > "$subset"
pyftsubset /usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc --font-number=2 --text-file="$subset" --flavor=woff --output-file=dist/close/visit.woff --layout-features='*' --name-IDs='*'
