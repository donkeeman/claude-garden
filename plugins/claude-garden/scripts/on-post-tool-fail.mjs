#!/usr/bin/env node
import { ensureDir, appendEvent, parsePayload, readStdin } from './_hook-lib.mjs';

ensureDir();

function main(input) {
  const j = parsePayload(input);
  appendEvent({
    type: 'post_tool_fail',
    tool: j.tool_name || 'unknown',
    session: j.session_id || 'unknown',
    ts: new Date().toISOString(),
  });
}

readStdin(main);
