#!/bin/bash
# Copies the RoboCore board twin (its web/ folder) into the site as the playground app, and makes
# "?demo" in the address start the built-in demo board straight away. Run from the project folder.
set -e
SRC="$HOME/RoboCoreProjects/RoboCore_Board_Twin/web"
DST="public/play/board-twin/app"
rm -rf "$DST"; mkdir -p "$DST"
rsync -a --exclude '.DS_Store' "$SRC/" "$DST/"
python3 - "$DST/index.html" <<'PY'
import sys
p = sys.argv[1]; s = open(p).read()
hook = """  <script type="module">
    // portfolio playground: "?demo" in the address presses Run demo once the page is ready
    if (new URLSearchParams(location.search).has('demo')) addEventListener('load', () => setTimeout(() => document.querySelector('#btnDemo')?.click(), 300));
  </script>
"""
assert '</head>' in s
open(p, 'w').write(s.replace('</head>', hook + '</head>', 1))
PY
echo "copied $(find "$DST" -type f | wc -l | tr -d ' ') files, $(du -sh "$DST" | cut -f1)"
