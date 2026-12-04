# Claude Garden

Idle collection game sidecar for your coding agent. Collect creatures as you code.

Two editions ship from this repo, sharing one engine:

| Edition | Host | Collect | State |
|---------|------|---------|-------|
| **Claude Garden** | Claude Code | 49 Claude variants | `~/.claude/claude-garden` |
| **Codex Garden** | OpenAI Codex | 14 Codex variants (WIP) | `~/.codex/codex-garden` |

Collections are per-host — a Codex session grows its own garden, and both
sidecars can run side by side.

## How it works

The garden runs as a terminal sidecar alongside your agent. Every time the
agent uses a tool, there's a chance a creature spawns. Collect them, discover
rare ones, and upgrade your facilities.

### Game mechanics

- **Tool calls** earn coins and have a 55% chance to spawn a creature
- **6 rarity tiers** (Common → Mythic), with conditional spawns gated on time
  of day, streaks of failures, and coin milestones
- **4 upgradeable facilities**: GPU (coins/tool), RAM (garden slots), Cooling
  (rare multiplier), Antenna (max rarity)
- **Duplicates** give bonus coins based on rarity
- **Tool failures** cost you coins

### Controls

| Key | Action |
|-----|--------|
| `Space` | Collect everything in the garden |
| `Tab` | Switch screen (Garden → Collection → Upgrades) |
| `1-4` | Upgrade facility |
| `Arrow keys` | Navigate collection |
| `Enter` | View detail |
| `Esc` | Back |
| `Ctrl+C` | Quit sidecar |

## Installation

### Claude Code

```
/plugin marketplace add donkeeman/claude-garden
/plugin install claude-garden@donkeeman-claude-garden
```

Manual:

```bash
git clone https://github.com/donkeeman/claude-garden ~/.claude/plugins/marketplaces/donkeeman-claude-garden
```

then `/plugin install claude-garden@donkeeman-claude-garden`.

### Codex

```bash
codex plugin marketplace add donkeeman/claude-garden
codex plugin install codex-garden
```

Codex requires hooks to be enabled and trusted:

```toml
# ~/.codex/config.toml
[features]
codex_hooks = true
```

then run `/hooks` in the CLI to review and trust the plugin's hooks. Codex
tracks trust by hook hash, so re-review after a plugin update.

The sidecar auto-launches in a new terminal window when a session starts.
Supported on macOS (Terminal, iTerm2), Windows (cmd, PowerShell, Git Bash),
and Linux (gnome-terminal, xterm, x-terminal-emulator).

## Structure

```
claude-garden/                       # Marketplace root
├── .claude-plugin/
│   └── marketplace.json             # Claude Code marketplace metadata
├── .agents/plugins/
│   └── marketplace.json             # Codex marketplace catalog  (generated)
├── plugins/
│   ├── claude-garden/               # Plugin root — source of truth
│   │   ├── .claude-plugin/plugin.json
│   │   ├── hooks/hooks.json         # Claude Code hook bindings
│   │   ├── scripts/
│   │   │   ├── _hook-lib.mjs        # Shared stdin/event plumbing
│   │   │   ├── on-session-start.mjs # Starts sidecar + logs session
│   │   │   ├── on-post-tool.mjs     # Logs tool use events
│   │   │   ├── on-post-tool-fail.mjs# Logs tool failures
│   │   │   └── on-stop.mjs          # Logs session end
│   │   ├── sidecar/
│   │   │   ├── index.mjs            # Main loop (JSONL watcher + keyboard)
│   │   │   ├── host.mjs             # Host profiles (claude | codex)
│   │   │   ├── game.mjs             # Game state machine
│   │   │   ├── renderer.mjs         # ANSI terminal renderer
│   │   │   ├── claudes.mjs          # Rarity tables + roster selection
│   │   │   ├── creatures/
│   │   │   │   ├── claude-variants.mjs  # 49 Claude variants
│   │   │   │   └── codex-variants.mjs   # Codex variants (shared ids + models)
│   │   │   └── facilities.mjs       # Upgrade system definitions
│   │   └── start.sh                 # Sidecar entry point
│   └── codex-garden/                # Codex plugin  (generated — do not edit)
├── tools/
│   ├── sync-codex-plugin.mjs        # Regenerates the Codex plugin
│   └── validate-sprites.mjs         # Enforces the sprite contract
└── README.md
```

## Development

The sidecar is host-agnostic. `sidecar/host.mjs` resolves the active host from
a `--host=` flag passed by the hook commands, and everything else — data
directory, roster, palette, wording — follows from that profile.

```bash
# Regenerate the Codex plugin after changing plugins/claude-garden/
node tools/sync-codex-plugin.mjs

# Fail if the generated tree has drifted
node tools/sync-codex-plugin.mjs --check

# Check every sprite: 6x13 sprite, 2x5 mini, unique ids, CP437-safe glyphs
node tools/validate-sprites.mjs
```

Adding a host means adding a profile to `host.mjs` and a roster file under
`sidecar/creatures/`. Adding a creature means editing a roster file and
re-running the validator.

## Requirements

- Node.js (for sidecar and hook scripts)
- A terminal that supports Unicode box-drawing characters and ANSI colors
- Codex only: `codex_hooks` enabled, hooks trusted via `/hooks`

## License

MIT
