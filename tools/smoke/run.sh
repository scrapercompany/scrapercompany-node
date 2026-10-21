#!/usr/bin/env bash
# Build and pack the npm package, install the tarball into a throwaway project and run the smoke
# test against tools/fake_api.py over real HTTP. Usage: tools/smoke/run.sh
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
WORK="$(mktemp -d)"
trap 'kill "${SERVER_PID:-}" 2>/dev/null || true; rm -rf "$WORK"' EXIT

echo "== build typescript"
(cd "$ROOT/typescript" && npm run build --silent && rm -f ./*.tgz && npm pack --silent >/dev/null)
mkdir -p "$WORK/node" && cd "$WORK/node"
npm init -y >/dev/null
npm install --silent "$ROOT"/typescript/scrapercompany-*.tgz

echo "== start fake API"
python3 "$ROOT/tools/fake_api.py" >"$WORK/port" &
SERVER_PID=$!
disown
for _ in $(seq 1 50); do [ -s "$WORK/port" ] && break; sleep 0.1; done
export SMOKE_BASE_URL="http://127.0.0.1:$(cat "$WORK/port")"

cp "$ROOT/tools/smoke/smoke.mjs" "$WORK/node/smoke.mjs"
(cd "$WORK/node" && node smoke.mjs)
