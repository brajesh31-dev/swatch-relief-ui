#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
chrome="${CHROME:-$(command -v google-chrome || command -v chromium)}"
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
"$chrome" --headless --disable-gpu --no-sandbox --allow-file-access-from-files --force-prefers-reduced-motion --virtual-time-budget=3000 --user-data-dir="$tmp/browser" --dump-dom "file://$PWD/test/browser.html" >"$tmp/output" 2>"$tmp/chrome"
grep -q 'data-result="pass"' "$tmp/output" || { cat "$tmp/output"; exit 1; }
echo 'Swatch workbench browser verification passed'
