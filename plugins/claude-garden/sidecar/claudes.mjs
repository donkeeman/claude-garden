// Garden — creature roster facade
//
// Rarity tables are shared across hosts; the roster itself is swapped based on
// the active host profile (Claude Code → Claude variants, Codex → Codex variants).
// Everything downstream keeps importing ALL_CLAUDES from here, so adding a host
// means adding a roster file — not touching the renderer or the game loop.

import { HOST } from './host.mjs';
import { CLAUDE_VARIANTS } from './creatures/claude-variants.mjs';
import { CODEX_VARIANTS } from './creatures/codex-variants.mjs';

export const RARITY_NAMES = ['', 'Common', 'Uncommon', 'Rare', 'Epic', 'Legendary', 'Mythic'];
export const RARITY_STARS = ['', '★', '★★', '★★★', '★★★★', '★★★★★', '★★★★★★'];

// ANSI colors per rarity
export const RARITY_COLORS = {
  1: '\x1b[37m',           // white
  2: '\x1b[32m',           // green
  3: '\x1b[36m',           // cyan
  4: '\x1b[35m',           // magenta
  5: '\x1b[33m',           // yellow/gold
  6: '\x1b[1;31m',         // bold red — Mythic
};

// Duplicate bonus coins per rarity
export const DUP_BONUS = [0, 2, 5, 15, 50, 200, 1000];

// Highest defined rarity (used to iterate rarity-indexed loops dynamically)
export const MAX_RARITY = 6;

export const ROSTERS = {
  claude: CLAUDE_VARIANTS,
  codex: CODEX_VARIANTS,
};

export const ALL_CLAUDES = ROSTERS[HOST.id] || CLAUDE_VARIANTS;

// Helper: get creatures by rarity
export function getClaudesByRarity(rarity) {
  return ALL_CLAUDES.filter(c => c.rarity === rarity);
}

// Helper: find creature by id
export function getClaudeById(id) {
  return ALL_CLAUDES.find(c => c.id === id);
}
