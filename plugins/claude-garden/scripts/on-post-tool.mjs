#!/usr/bin/env node
import { ensureDir, appendEvent, parsePayload, readStdin, looksLikeFailure, HOST } from './_hook-lib.mjs';

ensureDir();

function main(input) {
  const j = parsePayload(input);
  const tool = j.tool_name || 'unknown';
  const session = j.session_id || 'unknown';
  const ts = new Date().toISOString();

  // Claude Code routes failures to its own PostToolUseFailure hook. Codex has
  // no such event, so a failed call arrives here and has to be classified.
  const type = (!HOST.failureEvent && looksLikeFailure(j)) ? 'post_tool_fail' : 'post_tool';

  appendEvent({ type, tool, session, ts });
}

readStdin(main);
