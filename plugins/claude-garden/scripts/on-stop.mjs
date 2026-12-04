#!/usr/bin/env node
import { ensureDir, appendEvent, parsePayload, readStdin } from './_hook-lib.mjs';

ensureDir();

function main(input) {
  const j = parsePayload(input);
  appendEvent({
    type: 'stop',
    session: j.session_id || 'unknown',
    ts: new Date().toISOString(),
  });
}

readStdin(main);
