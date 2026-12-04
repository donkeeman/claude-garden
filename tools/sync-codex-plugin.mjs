#!/usr/bin/env node
// Generate plugins/codex-garden/ from plugins/claude-garden/.
//
// The sidecar engine is host-agnostic (see sidecar/host.mjs), so the Codex
// plugin is the same scripts + sidecar with a Codex manifest and a Codex hook
// map bolted on. Codex installs a plugin by its own directory, so the tree has
// to be self-contained rather than reaching across into the sibling plugin.
//
//   node tools/sync-codex-plugin.mjs           # write
//   node tools/sync-codex-plugin.mjs --check   # verify, non-zero on drift
//
// Anything under plugins/codex-garden/ is generated. Edit the Claude plugin
// (or this file) and re-run.

import {
  readFileSync, writeFileSync, readdirSync, statSync,
  mkdirSync, rmSync, existsSync,
} from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'plugins', 'claude-garden');
const DEST = join(ROOT, 'plugins', 'codex-garden');
const MARKETPLACE = join(ROOT, '.agents', 'plugins', 'marketplace.json');

const CHECK = process.argv.includes('--check');
const COPY = ['scripts', 'sidecar', 'start.sh'];

const REPO_URL = 'https://github.com/donkeeman/claude-garden';
const version = JSON.parse(
  readFileSync(join(SRC, '.claude-plugin', 'plugin.json'), 'utf-8')
).version;

const GENERATED = new Map(); // repo-relative path → contents

function put(absPath, contents) {
  GENERATED.set(relative(ROOT, absPath).split('\\').join('/'), contents);
}

// ── Copied files ────────────────────────────────────────────────
function walk(abs, out = []) {
  if (statSync(abs).isDirectory()) {
    for (const entry of readdirSync(abs).sort()) walk(join(abs, entry), out);
  } else {
    out.push(abs);
  }
  return out;
}

for (const entry of COPY) {
  for (const file of walk(join(SRC, entry))) {
    put(join(DEST, relative(SRC, file)), readFileSync(file));
  }
}

// ── Codex plugin manifest ───────────────────────────────────────
put(join(DEST, '.codex-plugin', 'plugin.json'), json({
  name: 'codex-garden',
  version,
  description: 'Collect GPTs while coding — idle collection game sidecar for Codex',
  author: { name: 'donkeeman' },
  homepage: REPO_URL,
  repository: REPO_URL,
  license: 'MIT',
  keywords: ['game', 'sidecar', 'collection', 'gpt'],
  hooks: './hooks/hooks.json',
  interface: {
    displayName: 'Codex Garden',
    shortDescription: 'An idle GPT collection game that grows while Codex works',
    longDescription:
      'Codex Garden runs as a terminal sidecar next to Codex. Every tool call earns coins '
      + 'and may bring in a GPT in one of its many costumes, across six rarity tiers. Collect them, chase the rare '
      + 'ones, and upgrade your facilities.',
    developerName: 'donkeeman',
    category: 'Productivity',
    websiteURL: REPO_URL,
  },
}));

// ── Codex hook map ──────────────────────────────────────────────
//
// Differences from the Claude Code map:
//   * ${PLUGIN_ROOT} is Codex's canonical plugin-root variable.
//   * --host=codex selects the data dir, roster and palette.
//   * Codex has no PostToolUseFailure event, so on-post-tool.mjs classifies
//     failures itself from tool_response (see scripts/_hook-lib.mjs).
const hookCmd = (script, statusMessage) => ({
  type: 'command',
  command: `node "\${PLUGIN_ROOT}/scripts/${script}" --host=codex`,
  ...(statusMessage ? { statusMessage } : {}),
});

put(join(DEST, 'hooks', 'hooks.json'), json({
  hooks: {
    SessionStart: [
      {
        matcher: 'startup|resume|clear|compact',
        hooks: [hookCmd('on-session-start.mjs', 'Opening Codex Garden')],
      },
    ],
    PostToolUse: [
      { matcher: '.*', hooks: [hookCmd('on-post-tool.mjs')] },
    ],
    Stop: [
      { hooks: [hookCmd('on-stop.mjs')] },
    ],
  },
}));

// ── Codex marketplace catalog ───────────────────────────────────
put(MARKETPLACE, json({
  name: 'donkeeman-codex-garden',
  interface: {
    displayName: 'Codex Garden',
    shortDescription: 'Idle GPT collection game sidecar for Codex',
  },
  plugins: [
    {
      name: 'codex-garden',
      source: { source: 'local', path: './plugins/codex-garden' },
      policy: { installation: 'AVAILABLE', authentication: 'ON_INSTALL' },
      category: 'Productivity',
    },
  ],
}));

function json(obj) {
  return Buffer.from(JSON.stringify(obj, null, 2) + '\n', 'utf-8');
}

// ── Write or check ──────────────────────────────────────────────
if (CHECK) {
  const problems = [];

  for (const [rel, contents] of GENERATED) {
    const abs = join(ROOT, rel);
    if (!existsSync(abs)) { problems.push(`missing: ${rel}`); continue; }
    if (!readFileSync(abs).equals(contents)) problems.push(`stale:   ${rel}`);
  }

  if (existsSync(DEST)) {
    for (const file of walk(DEST)) {
      const rel = relative(ROOT, file).split('\\').join('/');
      if (!GENERATED.has(rel)) problems.push(`orphan:  ${rel}`);
    }
  }

  if (problems.length) {
    console.error(problems.join('\n'));
    console.error('\nRun: node tools/sync-codex-plugin.mjs');
    process.exit(1);
  }
  console.log(`codex-garden is in sync (${GENERATED.size} files, v${version}).`);
} else {
  // Drop the generated tree first so removed source files don't linger.
  rmSync(DEST, { recursive: true, force: true });
  for (const [rel, contents] of GENERATED) {
    const abs = join(ROOT, rel);
    mkdirSync(dirname(abs), { recursive: true });
    writeFileSync(abs, contents);
  }
  console.log(`Wrote codex-garden (${GENERATED.size} files, v${version}).`);
}
