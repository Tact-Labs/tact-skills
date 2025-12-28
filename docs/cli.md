# `tact` CLI

`@tact/skills` ships a small installer CLI (`tact`) for installing this repo’s skills into:

- **Claude Code** projects (repo-local `.claude/skills` + `.claude/commands`)
- **Codex CLI** (global `$CODEX_HOME/skills`, optional `$CODEX_HOME/prompts`)

## Install

```bash
npm i -g @tact/skills
# or run without installing:
npx @tact/skills --help
```

## Quick Examples

Claude Code (from your project root):

```bash
tact init
tact add linear-taskmaster-sync --as taskmaster-sync
tact add linear-speckit-sync --as speckit-sync
```

Codex (global, default `$CODEX_HOME` is `~/.codex`):

```bash
tact init --agent codex
tact add linear-taskmaster-sync --agent codex
tact add linear-speckit-sync --agent codex

# optional: also install namespaced prompts into $CODEX_HOME/prompts
tact add linear-taskmaster-sync --agent codex --prompts
tact add linear-speckit-sync --agent codex --prompts
```

## Skill IDs

Skill IDs are derived from the directory structure under `skills/`:

- `linear-taskmaster-sync` (agents: `claude`, `codex`)
- `linear-speckit-sync` (agents: `claude`, `codex`)
- `jira-taskmaster-sync` (agents: `claude`)
- `jira-speckit-sync` (agents: `claude`)
- `asana-taskmaster-sync` (agents: `claude`)
- `asana-speckit-sync` (agents: `claude`)

You can also pass a path-like alias (it normalizes to the same ID):

- `linear/taskmaster-sync` → `linear-taskmaster-sync`

To see what your installed package ships:

```bash
tact list
tact info linear-taskmaster-sync
```

## Command Reference

`tact --help`:

```
Usage:
  tact <command> [options]

Commands:
  init             Prepare install targets (claude project or codex home)
  add <skill>      Install a skill into the selected agent target
  list             List skills shipped in @tact/skills
  info <skill>     Show details for a skill

Global options:
  --agent <claude|codex>    Target agent (default: claude)
  --json                    JSON output (where supported)
  --quiet                   Only print errors
  --dry-run                 Print actions without writing
  --yes                     Never prompt (requires --overwrite)
  --overwrite <policy>      prompt|skip|replace
  --help                    Show help
  --version                 Print version

add options:
  --as <name>                    Install name (default: <skill-id>)
  --project-dir <dir>            Project root (default: .)
  --codex-home <dir>             Codex home (default: $CODEX_HOME or ~/.codex)
  --commands / --no-commands     Copy Claude command files
  --prompts / --no-prompts       Copy Codex prompts (default: off)

init options:
  --project-dir <dir>            Project root (default: .)
  --codex-home <dir>             Codex home (default: $CODEX_HOME or ~/.codex)
  --tact-config / --no-tact-config  Create .tact/config.toml (prompted; default: on for claude)
  --force                        Allow overwriting existing config
```

### `tact init`

- `--agent=claude` (default):
  - ensures `<project-dir>/.claude/skills/` and `<project-dir>/.claude/commands/`
  - creates `<project-dir>/.tact/config.toml` via prompts (use `--no-tact-config` to skip)
    - if the file exists, it errors unless `--force` is set
- `--agent=codex`:
  - ensures `<codex-home>/skills/`
  - with `--tact-config`, creates `<project-dir>/.tact/config.toml` via prompts

### `tact add <skill-id>`

- `--agent=claude` (default):
  - installs `skills/<pm>/<adapter>/skills/` → `<project-dir>/.claude/skills/<install-name>/`
  - installs `skills/<pm>/<adapter>/commands/` → `<project-dir>/.claude/commands/<install-name>/` (default: on)
- `--agent=codex`:
  - installs `skills/<pm>/<adapter>/skills/` → `<codex-home>/skills/<install-name>/`
  - with `--prompts`, copies each `commands/*.md` into `<codex-home>/prompts/` as:
    - `<install-name>--<filename>.md`

Notes:

- `--commands` is a Claude concept; it is ignored for `--agent=codex`.
- Only `linear-*` skills support `--agent=codex` in this repo.

### Overwrite and Exit Codes

- Overwrite policy: `--overwrite prompt|skip|replace` (defaults to `prompt` on a TTY, otherwise `skip`)
  - `--yes` requires an explicit `--overwrite ...`
- Exit codes:
  - `0` success
  - `2` invalid args / unknown skill / invalid overwrite config
  - `3` refused overwrite (prompt declined) or config overwrite refused
