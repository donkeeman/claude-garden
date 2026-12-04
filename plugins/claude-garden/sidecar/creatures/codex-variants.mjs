// Codex Garden — Codex roster
//
// One character in many costumes, mirroring the Claude roster: every shared
// variant uses the same id / name / rarity / condition as its Claude
// counterpart (taken from claude-variants.mjs below), so the two collections
// line up id for id. Only the art differs. Model-named entries (Luna, Terra,
// Sol, Astra) are Codex-only and live in CODEX_MODELS.
//
// Sprite contract: 6 lines × 13 cols, mini 2 × 5. Every glyph must exist in
// font-cp437.mjs' UNICODE_TO_CP437 table (else the PNG card shows '?').
//
// Base template (the Codex character: cloud head, terminal-screen face):
//   ╭─╮╭─╮╭─╮      line 0: cloud puffs (hats/props replace or flank it)
//   (┌─────┐)      line 1: screen top
//   (│ > - │)      line 2: face — two eye slots (cols 5 and 7)
//   (└─────┘)      line 3: screen bottom
//    ╰ > - ╯       line 4: body with the chest prompt
//     ╰╯ ╰╯        line 5: legs
//
// mini (garden, 2 lines × 5 chars):
//    ╭─╮           line 0: cloud (or prop)
//   (> -)          line 1: face

import { CLAUDE_VARIANTS } from './claude-variants.mjs';

// Codex-specific desc where the shared one names Claude.
const DESC_OVERRIDES = {
  normal: 'Just your everyday Codex.',
};

const CODEX_ART = {
  // ═══════════════════════════════════
  // ★ Common
  // ═══════════════════════════════════
  normal: {
    mini: [' ╭─╮ ', '(> -)'],
    sprite: [
      '  ╭─╮╭─╮╭─╮  ',
      '  (┌─────┐)  ',
      '  (│ > - │)  ',
      '  (└─────┘)  ',
      '   ╰ > - ╯   ',
      '    ╰╯ ╰╯    ',
    ],
  },
  sleepy: {
    mini: [' ╭─╮z', '(▁ ▁)'],
    sprite: [
      '  ╭─╮╭─╮╭─╮ Z',
      '  (┌─────┐) z',
      '  (│ ▁ ▁ │)  ',
      '  (└─────┘)  ',
      '   ╰ > - ╯   ',
      '    ╰╯ ╰╯    ',
    ],
  },
  happy: {
    mini: [' ╭─╮ ', '(^ ^)'],
    sprite: [
      '  ╭─╮╭─╮╭─╮  ',
      '  (┌─────┐)  ',
      '  (│ ^ ^ │)  ',
      '  (└─────┘)  ',
      '   ╰ > - ╯   ',
      '    ╰╯ ╰╯    ',
    ],
  },
  thinker: {
    mini: [' ╭─╮?', '(...)'],
    sprite: [
      '  ╭─╮╭─╮╭─╮  ',
      '  (┌─────┐) ?',
      '  (│. . .│)  ',
      '  (└─────┘)  ',
      ' ? ╰ > - ╯   ',
      '    ╰╯ ╰╯    ',
    ],
  },
  shy: {
    mini: [' ╭─╮ ', '░><░ '],
    sprite: [
      '  ╭─╮╭─╮╭─╮  ',
      '  (┌─────┐)  ',
      ' ░(│ > < │)░ ',
      '  (└─────┘)  ',
      '   ╰ > - ╯   ',
      '    ╰╯ ╰╯    ',
    ],
  },
  wink: {
    mini: [' ╭─╮*', '(o _)'],
    sprite: [
      '  ╭─╮╭─╮╭─╮  ',
      '  (┌─────┐)* ',
      '  (│ o _ │)  ',
      '  (└─────┘)  ',
      '   ╰ > - ╯   ',
      '    ╰╯ ╰╯    ',
    ],
  },
  surprised: {
    mini: [' ╭─╮!', '(O O)'],
    sprite: [
      '  ╭─╮╭─╮╭─╮ !',
      '  (┌─────┐)  ',
      '  (│ O O │)  ',
      '  (└─────┘)  ',
      '   ╰ > - ╯   ',
      '    ╰╯ ╰╯    ',
    ],
  },
  chill: {
    mini: [' ╭─╮ ', '(▀ ▀)'],
    sprite: [
      '  ╭─╮╭─╮╭─╮  ',
      '  (┌─────┐)  ',
      '  (│ ▀ ▀ │)  ',
      '  (└─────┘)  ',
      '   ╰ > - ╯   ',
      '    ╰╯ ╰╯ ~  ',
    ],
  },
  nightowl: {
    mini: [' ╭─╮*', '(° °)'],
    sprite: [
      '  ╭─╮╭─╮╭─╮ *',
      '  (┌─────┐)  ',
      '  (│ ° ° │)  ',
      '  (└─────┘)  ',
      '   ╰ > - ╯   ',
      '    ╰╯ ╰╯    ',
    ],
  },
  caffeinated: {
    mini: ['╭─╮ ~', '(••)c'],
    sprite: [
      '  ╭─╮╭─╮╭─╮  ',
      '  (┌─────┐)~ ',
      '  (│ • • │)c ',
      '  (└─────┘)  ',
      '   ╰ > - ╯   ',
      '    ╰╯ ╰╯    ',
    ],
  },
  clumsy: {
    mini: ['°╭─╮ ', '(o O)'],
    sprite: [
      '  ╭─╮╭─╮╭─╮  ',
      ' °(┌─────┐)  ',
      '  (│ o O │)  ',
      '  (└─────┘)  ',
      '   ╰ > - ╯   ',
      '    ╰╯ ╰╯ ▄▖ ',
    ],
  },
  whistler: {
    mini: ['♪╭─╮♪', '(> -)'],
    sprite: [
      '♪ ╭─╮╭─╮╭─╮  ',
      '  (┌─────┐) ♪',
      '  (│ > - │)  ',
      '  (└─────┘)  ',
      '   ╰ > - ╯   ',
      '    ╰╯ ╰╯    ',
    ],
  },
  stargazer: {
    mini: ['*╭─╮*', '(· ·)'],
    sprite: [
      '* ╭─╮╭─╮╭─╮ *',
      '  (┌─────┐)  ',
      '  (│ · · │)  ',
      '  (└─────┘)  ',
      '   ╰ > - ╯   ',
      '    ╰╯ ╰╯    ',
    ],
  },
  hungry: {
    mini: [' ╭─╮ ', '(u u)'],
    sprite: [
      '  ╭─╮╭─╮╭─╮  ',
      '  (┌─────┐)  ',
      '  (│ u u │)  ',
      '  (└─────┘)  ',
      '   ╰ ~ ~ ╯   ',
      '    ╰╯ ╰╯    ',
    ],
  },
  // ═══════════════════════════════════
  // ★★ Uncommon
  // ═══════════════════════════════════
  cat: {
    mini: ['◢◣ ◢◣', '=▁w▁='],
    sprite: [
      '   ◢◣   ◢◣   ',
      '  (┌─────┐)  ',
      ' =(│ ▁ ▁ │)= ',
      '  (└──w──┘)  ',
      '   ╰ > - ╯~  ',
      '    ╰╯ ╰╯    ',
    ],
  },
  pirate: {
    mini: ['▁▟█▙▁', '(> X)'],
    sprite: [
      '   ▁▟███▙▁   ',
      '  (┌─────┐)  ',
      '  (│ > X │)  ',
      '  (└─────┘)  ',
      '   ╰ > - ╯   ',
      '    ╰╯ ╰╯    ',
    ],
  },
  chef: {
    mini: [' ▀▀▀ ', '(o o)'],
    sprite: [
      '   ▜█▜█▛█▛   ',
      '  (┌─────┐)  ',
      '  (│ o o │)  ',
      '  (└─~~~─┘)  ',
      '   ╰ > - ╯   ',
      '    ╰╯ ╰╯    ',
    ],
  },
  dj: {
    mini: ['d╭─╮b', '(~ ~)'],
    sprite: [
      ' ┏╭─╮╭─╮╭─╮┓ ',
      ' ┃(┌─────┐)┃ ',
      ' █(│ ~ ~ │)█ ',
      '  (└─────┘)  ',
      '   ╰ > - ╯ ♪ ',
      '    ╰╯ ╰╯    ',
    ],
  },
  nerd: {
    mini: [' ╭─╮ ', '(#-#)'],
    sprite: [
      '  ╭─╮╭─╮╭─╮  ',
      '  (┌─────┐)  ',
      '  (│ #-# │)  ',
      '  (└─────┘)  ',
      '   ╰ > - ╯   ',
      '    ╰╯ ╰╯    ',
    ],
  },
  grumpy: {
    mini: [' ╭▒╮#', '(\\ /)'],
    sprite: [
      '  ╭▒╮╭▒╮╭▒╮  ',
      '  (┌─────┐)# ',
      '  (│ \\ / │)  ',
      '  (└─────┘)  ',
      '   ╰ > - ╯   ',
      '    ╰╯ ╰╯    ',
    ],
  },
  royal: {
    mini: ['◢◣▲◢◣', '(- -)'],
    sprite: [
      '    ◢◣▲◢◣    ',
      '  (┌─────┐)  ',
      '  (│ - - │)  ',
      '  (└─────┘)  ',
      '   ╰ > - ╯   ',
      '    ╰╯ ╰╯    ',
    ],
  },
  zombie: {
    mini: [' ╭#╮ ', '(x x)'],
    sprite: [
      '  ╭─╮╭─╮╭─╮  ',
      '  (┌──#──┐)  ',
      '  (│ x x │) #',
      '  (└─────┘)  ',
      '   ╰ > - ╯   ',
      '    ╰╯  ╰─   ',
    ],
  },
  weekend: {
    mini: [' ╭─╮▼', '(▀-▀)'],
    sprite: [
      '  ╭─╮╭─╮╭─╮  ',
      '  (┌─────┐)  ',
      '  (│▀▀-▀▀│)  ',
      '  (└─────┘)  ',
      '   ╰ > - ╯ ▼ ',
      '    ╰╯ ╰╯    ',
    ],
  },
  earlybird: {
    mini: ['♪╭─╮ ', '(^▽^)'],
    sprite: [
      ' ♪╭─╮╭─╮╭─╮  ',
      '  (┌─────┐)  ',
      '  (│ ^ ^ │)  ',
      '  (└──▽──┘)  ',
      '   ╰ > - ╯   ',
      '    ╰╯ ╰╯    ',
    ],
  },
  sculptor: {
    mini: [' ╭─╮/', '(• -)'],
    sprite: [
      '  ╭─╮╭─╮╭─╮  ',
      '  (┌─────┐)  ',
      '  (│ • - │)/ ',
      '  (└─────┘)  ',
      '   ╰ > - ╯   ',
      '    ╰╯ ╰╯ ▟▙ ',
    ],
  },
  // ═══════════════════════════════════
  // ★★★ Rare
  // ═══════════════════════════════════
  ninja: {
    mini: ['▄▄▄▄▄', '█━ ━█'],
    sprite: [
      '  ▄▄▄▄▄▄▄▄▄  ',
      '  █┌─────┐█< ',
      '  █│ ━ ━ │█  ',
      '  █└─────┘█  ',
      '   ╰ > - ╯   ',
      '    ╰╯ ╰╯    ',
    ],
  },
  wizard: {
    mini: ['▁▟█▙▁', '(* *)'],
    sprite: [
      '    ▁▟█▙▁    ',
      '  (┌─────┐)  ',
      '  (│ * * │)  ',
      '  (└─────┘)  ',
      '   ╰ > - ╯ ╱*',
      '    ╰╯ ╰╯    ',
    ],
  },
  astro: {
    mini: ['╭───╮', '│o o│'],
    sprite: [
      ' ╭─────────╮ ',
      ' │(┌─────┐)│ ',
      ' │(│ o o │)│ ',
      ' ╰(└─────┘)╯ ',
      '   ╰ > - ╯   ',
      '    ╰╯ ╰╯    ',
    ],
  },
  samurai: {
    mini: ['━━▲━━', '(= =)'],
    sprite: [
      '  ━━━━▲━━━━  ',
      '  (┌─────┐)  ',
      '  (│ = = │)  ',
      '  (└─────┘)  ',
      '   ╰ > - ╯┼══',
      '    ╰╯ ╰╯    ',
    ],
  },
  ghost: {
    mini: [' ╭░╮ ', '(░ ░)'],
    sprite: [
      '  ╭░╮╭░╮╭░╮  ',
      '  (┌─────┐)  ',
      '  (│ ░ ░ │)  ',
      '  (└─────┘)  ',
      '   ╰ > - ╯   ',
      '    ~~~~~    ',
    ],
  },
  pixel: {
    mini: [' ┌─┐ ', '[> -]'],
    sprite: [
      '  ┌─┐┌─┐┌─┐  ',
      '  [┌─────┐]  ',
      '  [│ > - │]  ',
      '  [└─────┘]  ',
      '   └ > - ┘   ',
      '    └┘ └┘    ',
    ],
  },
  vampire: {
    mini: ['▄▄▼▄▄', '(•v•)'],
    sprite: [
      '  ▄▄▄▄▼▄▄▄▄  ',
      '  (┌─────┐)  ',
      '  (│ • • │)  ',
      '  (└─v─v─┘)  ',
      '   ╰ > - ╯   ',
      '    ╰╯ ╰╯    ',
    ],
  },
  debugger: {
    mini: [' >_< ', '(@ @)'],
    sprite: [
      '  ╭─╮>_<╭─╮  ',
      '  (┌─────┐)  ',
      '  (│ @ @ │)  ',
      '  (└─___─┘)  ',
      '   ╰ > - ╯   ',
      '    ╰╯ ╰╯    ',
    ],
  },
  alchemist: {
    mini: ['°╭─╮°', '(◇ ◇)'],
    sprite: [
      '° ╭─╮╭─╮╭─╮ °',
      '  (┌─────┐)  ',
      '  (│ ◇ ◇ │)  ',
      '  (└─────┘)  ',
      '   ╰ > - ╯ ▲ ',
      '    ╰╯ ╰╯    ',
    ],
  },
  // ═══════════════════════════════════
  // ★★★★ Epic
  // ═══════════════════════════════════
  dragon: {
    mini: ['◢╭─╮◣', '(OMO)'],
    sprite: [
      ' ◢╭─╮╭─╮╭─╮◣ ',
      '  (┌─────┐)  ',
      'W (│ O O │) W',
      '  (└──M──┘)  ',
      'W  ╰ > - ╯  W',
      '    ╰╯ ╰╯    ',
    ],
  },
  mecha: {
    mini: ['╔═╗═╗', '║═ ═║'],
    sprite: [
      '  ╔═╗╔═╗╔═╗  ',
      '  ╔┌─────┐╗  ',
      '  ║│ ═ ═ │║  ',
      '  ╚└─────┘╝  ',
      '  ╚╦ > - ╦╝  ',
      '   =╚╝ ╚╝=   ',
    ],
  },
  phoenix: {
    mini: ['╭▲▲▲╮', '~▲ ▲~'],
    sprite: [
      '  ╭▲╮╭▲╮╭▲╮  ',
      '╲ (┌─────┐) ╱',
      '~╲(│ ▲ ▲ │)╱~',
      '  (└─────┘)  ',
      '   ╰ > - ╯   ',
      '  ~ ╰╯ ╰╯ ~  ',
    ],
  },
  galaxy: {
    mini: ['*╭─╮·', '(·*·)'],
    sprite: [
      '* ╭─╮╭─╮╭─╮ ·',
      '  (┌─────┐)  ',
      '  (│·*·*·│)  ',
      '  (└─────┘)  ',
      '·  ╰ > - ╯  *',
      '  * ╰╯ ╰╯ ·  ',
    ],
  },
  overworked: {
    mini: [' zZz ', '(T T)'],
    sprite: [
      '  ╭─╮zZz╭─╮  ',
      '  (┌─────┐)  ',
      '  (│ T T │)  ',
      '  (└─────┘)  ',
      '!  ╰ > - ╯  !',
      '    ╰╯ ╰╯    ',
    ],
  },
  hologram: {
    mini: ['╭─╮  ', ' (▒▒)'],
    sprite: [
      ' ╭─╮╭─╮╭─╮   ',
      '  (┌─────┐)  ',
      '   (│ ▒ ▒ │) ',
      '  (└─────┘)  ',
      '    ╰ > - ╯  ',
      '   ╰╯ ╰╯     ',
    ],
  },
  timewarp: {
    mini: ['@╭─╮@', '(< -)'],
    sprite: [
      '  ╭─╮╭─╮╭─╮  ',
      '@ (┌─────┐) @',
      '  (│ < - │)  ',
      '  (└─────┘)  ',
      '@  ╰ < - ╯  @',
      '    ╰╯ ╰╯    ',
    ],
  },
  // ═══════════════════════════════════
  // ★★★★★ Legendary
  // ═══════════════════════════════════
  rainbow: {
    mini: ['~╭─╮~', '(░▓░)'],
    sprite: [
      '~ ╭─╮╭─╮╭─╮ ~',
      '~ (┌─────┐) ~',
      '  (│░▒▓▒░│)  ',
      '  (└─────┘)  ',
      '~  ╰ > - ╯  ~',
      ' ~  ╰╯ ╰╯  ~ ',
    ],
  },
  mystery: {
    mini: ['?╭?╮?', '(? ?)'],
    sprite: [
      '? ╭?╮╭?╮╭?╮ ?',
      '? (┌─────┐) ?',
      '  (│ ? ? │)  ',
      '  (└─────┘)  ',
      '?  ╰ > ? ╯  ?',
      ' ?  ╰╯ ╰╯  ? ',
    ],
  },
  lucky: {
    mini: ['$╭$╮$', '(777)'],
    sprite: [
      '$ ╭─╮╭$╮╭─╮ $',
      '$ (┌─────┐) $',
      '  (│7 7 7│)  ',
      '  (└─────┘)  ',
      '$  ╰ > - ╯  $',
      ' $  ╰╯ ╰╯  $ ',
    ],
  },
};

// Codex-only model entries, one per tier from Rare up, mirroring the Claude
// ladder (Haiku / Sonnet / Opus / Fable): Luna ★3, Terra ★4, Sol ★5, Astra ★6.
const CODEX_MODELS = [
  {
    // A giant crescent moon cradles the GPT, legs dangling over its edge.
    id: 'luna', name: 'Luna', rarity: 3,
    desc: 'Small and quick. Lights the way at night.',
    mini: ['▄▀╭─╮', '▀▄- -'],
    sprite: [
      '▄▀╭─╮╭─╮╭─╮ *',
      '█ (┌─────┐)  ',
      '█ (│ - - │) ·',
      '█ (└─────┘)  ',
      '██▄╰ > - ╯ ▄▀',
      ' ▀▀▀╰╯▀╰╯▀▀  ',
    ],
  },
  {
    // Gardener of the soil: a sprout from the cloud, a clover in each hand.
    id: 'terra', name: 'Terra', rarity: 4,
    desc: 'Tends the soil. Every garden starts here.',
    mini: [' ╭♣╮ ', '♣^ ^♣'],
    sprite: [
      '  ╭─╮ ♣ ╭─╮  ',
      '  (┌─────┐)  ',
      '  (│ ^ ^ │)  ',
      '  (└─────┘)  ',
      ' ♣ ╰ > - ╯ ♣ ',
      '▒▒▒▒╰╯▒╰╯▒▒▒▒',
    ],
  },
  {
    // The everyday workhorse: a sun rising out of the cloud, rays all round.
    id: 'sol', name: 'Sol', rarity: 5,
    desc: 'Bright and tireless. Does the heavy lifting.',
    mini: ['╲ ☼ ╱', '(◆ ◆)'],
    sprite: [
      '╲ ╭─╮ ☼ ╭─╮ ╱',
      '  (┌─────┐)  ',
      '─ (│ ◆ ◆ │) ─',
      '  (└─────┘)  ',
      '╱  ╰ > - ╯  ╲',
      '    ╰╯ ╰╯    ',
    ],
  },
  {
    // The flagship, framed in a constellation; the double-line screen is the
    // Mythic tell, like Mythos/Fable on the Claude side.
    id: 'astra', name: 'Astra', rarity: 6,
    desc: 'Charted among the stars. The brightest of them all.',
    mini: ['*╭─╮·', '║* *║'],
    sprite: [
      '*─╭─╮╭─╮╭─╮─·',
      '│ (╔═════╗) │',
      '· (║ * * ║) *',
      '│ (╚═════╝) │',
      '*─ ╰ > - ╯ ─·',
      '    ╰╯ ╰╯    ',
    ],
  },
];

// Claude-only model entries: no Codex art by design. Every other Claude id
// must have an entry in CODEX_ART (tools/validate-sprites.mjs enforces it).
export const CLAUDE_ONLY_IDS = new Set(['haiku', 'sonnet', 'opus', 'fable', 'mythos']);

// Shared variants in Claude-roster order, art swapped in.
export const CODEX_VARIANTS = [
  ...CLAUDE_VARIANTS
    .filter(c => !CLAUDE_ONLY_IDS.has(c.id))
    .map(c => ({ ...c, desc: DESC_OVERRIDES[c.id] ?? c.desc, ...CODEX_ART[c.id] })),
  ...CODEX_MODELS,
];
