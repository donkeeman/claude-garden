#!/usr/bin/env node
// Sprite contract validator.
//
// Every roster entry must satisfy:
//   sprite : exactly 6 rows, each exactly 13 columns
//   mini   : exactly 2 rows, each exactly 5 columns
//   ids    : unique within the roster
//   glyphs : renderable by the CP437 card font (else the PNG card shows '?')
//
// Run: node tools/validate-sprites.mjs

import { ROSTERS } from '../plugins/claude-garden/sidecar/claudes.mjs';
import { UNICODE_TO_CP437 } from '../plugins/claude-garden/sidecar/font-cp437.mjs';

const SPRITE_ROWS = 6;
const SPRITE_COLS = 13;
const MINI_ROWS = 2;
const MINI_COLS = 5;

function cols(str) {
  return [...str].length;
}

function unmappedGlyphs(str) {
  const bad = [];
  for (const ch of str) {
    const cp = ch.codePointAt(0);
    if (cp >= 0x20 && cp <= 0x7e) continue;
    if (UNICODE_TO_CP437[cp] === undefined) bad.push(ch);
  }
  return bad;
}

let errors = 0;
let checked = 0;

for (const [rosterId, roster] of Object.entries(ROSTERS)) {
  const seen = new Set();

  for (const c of roster) {
    checked++;
    const where = `${rosterId}/${c.id}`;

    if (seen.has(c.id)) {
      console.error(`${where}: duplicate id`);
      errors++;
    }
    seen.add(c.id);

    if (!Array.isArray(c.sprite) || c.sprite.length !== SPRITE_ROWS) {
      console.error(`${where}: sprite must have ${SPRITE_ROWS} rows, got ${c.sprite?.length}`);
      errors++;
    } else {
      c.sprite.forEach((line, i) => {
        if (cols(line) !== SPRITE_COLS) {
          console.error(`${where}: sprite row ${i} is ${cols(line)} cols, expected ${SPRITE_COLS} — "${line}"`);
          errors++;
        }
      });
    }

    if (!Array.isArray(c.mini) || c.mini.length !== MINI_ROWS) {
      console.error(`${where}: mini must have ${MINI_ROWS} rows, got ${c.mini?.length}`);
      errors++;
    } else {
      c.mini.forEach((line, i) => {
        if (cols(line) !== MINI_COLS) {
          console.error(`${where}: mini row ${i} is ${cols(line)} cols, expected ${MINI_COLS} — "${line}"`);
          errors++;
        }
      });
    }

    const bad = [...new Set(unmappedGlyphs([...(c.sprite || []), ...(c.mini || [])].join('')))];
    if (bad.length) {
      console.error(`${where}: glyphs missing from CP437 card font: ${bad.join(' ')}`);
      errors++;
    }
  }

  const byRarity = {};
  for (const c of roster) byRarity[c.rarity] = (byRarity[c.rarity] || 0) + 1;
  const spread = Object.keys(byRarity).sort().map(r => `${r}:${byRarity[r]}`).join(' ');
  console.log(`${rosterId}: ${roster.length} entries (${spread})`);
}

if (errors) {
  console.error(`\n${errors} problem(s) across ${checked} entries.`);
  process.exit(1);
}
console.log(`\nOK — ${checked} entries pass the sprite contract.`);
