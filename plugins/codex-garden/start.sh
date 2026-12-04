#!/bin/bash
# Sidecar entry point. Accepts the same --host=<claude|codex> flag the hook
# scripts use and forwards it to the sidecar.
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

HOST="claude"
for arg in "$@"; do
  case "$arg" in
    --host=*) HOST="${arg#--host=}" ;;
  esac
done

case "$HOST" in
  codex) DATA_DIR="$HOME/.codex/codex-garden" ;;
  *)     DATA_DIR="$HOME/.claude/claude-garden" ;;
esac

mkdir -p "$DATA_DIR"
LOG_FILE="$DATA_DIR/sidecar.log"

node "$SCRIPT_DIR/sidecar/index.mjs" "$@" 2>"$LOG_FILE"
EXIT_CODE=$?

if [ $EXIT_CODE -ne 0 ]; then
  echo ""
  echo "Sidecar crashed (exit: $EXIT_CODE)"
  echo "Log: $LOG_FILE"
  cat "$LOG_FILE" 2>/dev/null
  echo ""
  echo "Press any key to close..."
  read -n 1
fi
