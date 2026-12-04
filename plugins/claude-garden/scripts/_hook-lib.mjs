// Shared plumbing for the hook scripts.
//
// Claude Code and Codex both deliver hook payloads as JSON on stdin and both
// export CLAUDE_PLUGIN_ROOT, so the scripts are identical across hosts — the
// only difference is the `--host=` flag the hooks.json command passes in.

import { mkdirSync, appendFileSync } from 'node:fs';
import { join } from 'node:path';
import { HOST } from '../sidecar/host.mjs';

export { HOST };

export const EVENT_DIR = HOST.dataDir;

export function ensureDir() {
  mkdirSync(EVENT_DIR, { recursive: true });
}

export function appendEvent(event) {
  appendFileSync(join(EVENT_DIR, 'events.jsonl'), JSON.stringify(event) + '\n');
}

export function parsePayload(input) {
  try {
    return JSON.parse(input);
  } catch {
    return {};
  }
}

/**
 * Did this PostToolUse payload describe a failed call?
 *
 * Claude Code fires a dedicated PostToolUseFailure hook, so it never needs
 * this. Codex has no such event — the failure has to be read back out of
 * `tool_response`, whose shape is tool-specific. Be conservative: only report
 * a failure on an unambiguous signal, because a false positive costs the
 * player coins.
 */
export function looksLikeFailure(payload) {
  const r = payload?.tool_response;
  if (r === undefined || r === null) return false;

  if (typeof r === 'object') {
    if (r.is_error === true || r.isError === true) return true;
    if (r.success === false) return true;
    if (r.status === 'error' || r.status === 'failed') return true;
    if (typeof r.error === 'string' && r.error.length > 0) return true;
    if (r.error && typeof r.error === 'object') return true;
    const code = r.exit_code ?? r.exitCode;
    if (typeof code === 'number' && code !== 0) return true;
    return false;
  }

  if (typeof r === 'string') {
    // Codex's shell tool folds the failure into its model-facing text.
    return /^\s*(error|command failed|exit code [1-9])/i.test(r);
  }

  return false;
}

/**
 * Read stdin, then hand the text to `main`.
 *
 * The hosts don't always close stdin promptly, so fall back to a timer and
 * proceed with whatever arrived. Guarded so `main` runs exactly once.
 */
export function readStdin(main, timeoutMs = 500) {
  let input = '';
  let handled = false;
  const run = () => {
    if (handled) return;
    handled = true;
    main(input);
  };
  process.stdin.setEncoding('utf-8');
  process.stdin.on('data', c => { input += c; });
  process.stdin.on('end', run);
  setTimeout(run, timeoutMs);
}
