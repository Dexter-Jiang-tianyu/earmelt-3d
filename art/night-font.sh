#!/bin/sh
set -eu
subset="$(mktemp)"
trap 'rm -f "$subset"' EXIT
cat dist/ten/index.html dist/ten/*.js dist/ten/*.css > "$subset"
pyftsubset /usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc --font-number=2 --text-file="$subset" --flavor=woff --output-file=dist/ten/night.woff --layout-features='*' --name-IDs='*'
