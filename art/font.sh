#!/bin/sh
set -eu
subset="$(mktemp)"
trap 'rm -f "$subset"' EXIT
cat dist/index.html dist/game.js dist/cases.js dist/menu.js dist/audio.js dist/depth.js dist/clinic.js dist/clinic-ui.js dist/challenge.js dist/challenge.css dist/map.js dist/campaign.js dist/campaign.css dist/carve.js > "$subset"
pyftsubset /usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc --font-number=2 --text-file="$subset" --flavor=woff --output-file=dist/dream.woff --layout-features='*' --name-IDs='*'
