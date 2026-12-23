#!/usr/bin/env bash
# Headless smoke check on a real Linux Bedrock Dedicated Server (BDS 26.x).
#
# What it does:
#   1. Downloads/caches BDS (version from bds-runner.json, 1.26.0.2).
#   2. Boots it with packs/ installed (GameTest experiment "gtst", no client).
#   3. Saves the newest log to out/test-logs/bds_latest.log and the full run
#      to out/test-logs/bds_run.log.
#   4. Fails when the content log has a script ERROR / "error in script" or
#      when the pack was not loaded.
#
# EULA: running BDS means you accept the Minecraft End User License Agreement
# (https://www.minecraft.net/eula). Do not start this script or the
# "bds" GitHub workflow until you confirm that for yourself.
#
# GameTest limitation: forms (@minecraft/server-ui) cannot be opened without
# a real player client, so the menu logic is covered by tools/test_ui.mjs.
# This script checks that the real BDS loads the packs and runs the scripts
# without errors.
set -u

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

LOGDIR="out/test-logs"
mkdir -p "$LOGDIR"

IDLE="${BDS_IDLE:-20}"
TIMEOUT="${BDS_TIMEOUT:-180}"
PORT="${BDS_PORT:-19140}"

echo "[bds] starting BDS: idle=${IDLE}s timeout=${TIMEOUT}s port=${PORT}"
rm -f "$LOGDIR/bds_latest.log" "$LOGDIR/bds_run.log"

set +e
npx -y @bedrock-core/bds-runner run --packs packs --all --idle "$IDLE" --timeout "$TIMEOUT" --port "$PORT" > "$LOGDIR/bds_run.log" 2>&1
RUN_EXIT=$?
set -e

# Newest server log (bds-runner keeps them in .bds/logs when present, else the
# [bds] stream inside bds_run.log).
SRV_LOG=""
if [ -d .bds/logs ]; then
  SRV_LOG="$(ls -t .bds/logs/*.log 2>/dev/null | head -1 || true)"
fi
if [ -n "$SRV_LOG" ] && [ -f "$SRV_LOG" ]; then
  cp "$SRV_LOG" "$LOGDIR/bds_latest.log"
else
  cp "$LOGDIR/bds_run.log" "$LOGDIR/bds_latest.log"
fi

LOG="$LOGDIR/bds_latest.log"
echo "[bds] run exit code: $RUN_EXIT (2 = no GameTests found, expected)"
echo "[bds] log: $LOG"

FAIL=0

if grep -q "Табуны и Сёдла — Поведение" "$LOG"; then
  echo "[bds] OK: behavior pack loaded: $(grep -m1 'Табуны и Сёдла — Поведение' "$LOG" | sed 's/^.*version: /version: /; s/) @.*$//')"
else
  echo "[bds] FAIL: behavior pack was not loaded"
  FAIL=1
fi

if grep -q "Табуны и Сёдла — Ресурсы" "$LOG"; then
  echo "[bds] OK: resource pack loaded"
else
  echo "[bds] NOTE: resource pack is not listed by BDS in GameTest mode (script checks do not need the RP)"
fi

# Script errors in the content log / server output. "No tests found" and the
# gametest command itself are expected when the pack has no GameTests.
ERR_LINES="$(grep -n -E "\[ERROR\]| ERROR\]|Error in script|Script error|Failed to execute|TypeError:|ReferenceError:|SyntaxError:" "$LOG" | grep -v -E "No tests found|gametest" | head -20 || true)"
if [ -n "$ERR_LINES" ]; then
  echo "[bds] FAIL: script/server errors found:"
  echo "$ERR_LINES"
  FAIL=1
else
  echo "[bds] OK: no script errors in content log"
fi

# The mod prints a load banner 2 seconds after start (system.runTimeout 40).
if grep -q "мод v" "$LOG" && grep -q "загружен" "$LOG"; then
  echo "[bds] OK: load banner: $(grep -m1 'загружен' "$LOG" | sed 's/^.*мод/мод/')"
else
  echo "[bds] WARN: load banner not found in the captured log (chat messages may not be echoed by the server console)"
fi

if [ "$FAIL" -ne 0 ]; then
  echo "[bds] SMOKE FAILED"
  exit 1
fi
echo "[bds] SMOKE OK"
