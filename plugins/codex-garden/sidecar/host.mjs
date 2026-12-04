// Garden — host profile resolution
//
// The same sidecar engine ships to two agent hosts:
//   claude → Claude Code   (~/.claude/claude-garden)
//   codex  → OpenAI Codex  (~/.codex/codex-garden)
//
// The host is passed explicitly on the command line (`--host=codex`) by the
// hook scripts and the sidecar launcher, so nothing has to be guessed from
// the environment. GARDEN_HOST is honoured as a manual override for testing.

import { join } from 'node:path';
import { homedir } from 'node:os';

const PROFILES = {
  claude: {
    id: 'claude',
    // Branding
    appName: 'Claude Code',
    gardenName: 'Claude Garden',
    edition: 'Claude Code Edition',
    creature: 'Claude',
    creaturePlural: 'Claudes',
    // Storage
    dataDir: join(homedir(), '.claude', 'claude-garden'),
    // Packaging
    pluginName: 'claude-garden',
    manifestDir: '.claude-plugin',
    installCmd: 'claude plugin add claude-garden',
    // Claude Code has a dedicated PostToolUseFailure hook event
    failureEvent: true,
    // Palette (ANSI 256)
    accent: '\x1b[38;5;208m',       // orange
    accentBright: '\x1b[38;5;214m',
    accentDim: '\x1b[38;5;172m',
  },
  codex: {
    id: 'codex',
    appName: 'Codex',
    gardenName: 'Codex Garden',
    edition: 'Codex Edition',
    creature: 'GPT',
    creaturePlural: 'GPTs',
    dataDir: join(homedir(), '.codex', 'codex-garden'),
    pluginName: 'codex-garden',
    manifestDir: '.codex-plugin',
    installCmd: 'codex plugin add codex-garden',
    // Codex has no failure event — PostToolUse carries the tool_response
    failureEvent: false,
    accent: '\x1b[38;5;43m',        // teal — OpenAI green
    accentBright: '\x1b[38;5;49m',
    accentDim: '\x1b[38;5;29m',
  },
};

function resolveHostId() {
  const flag = process.argv.find(a => a.startsWith('--host='));
  const raw = flag ? flag.slice('--host='.length) : process.env.GARDEN_HOST;
  const id = (raw || 'claude').trim().toLowerCase();
  return PROFILES[id] ? id : 'claude';
}

export const HOST = PROFILES[resolveHostId()];
export const HOST_IDS = Object.keys(PROFILES);
export function getHostProfile(id) {
  return PROFILES[id] || null;
}
