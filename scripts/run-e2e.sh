#!/bin/sh
set -eu

cd "$(dirname "$0")/.."

npm run build
PORT=3012 npm run start > /tmp/palette-e2e.log 2>&1 &
E2E_PID=$!
trap 'kill "$E2E_PID" 2>/dev/null || true' EXIT INT TERM
sleep 3
npx playwright test --config=playwright.config.ts "$@"
