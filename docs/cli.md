# `tact` CLI (Spec)

This repo intentionally contains **only markdown files** (skills, commands, docs). This document specifies the UX and command surface for a future installer CLI shipped via the `@tact/skills` npm package (see Task Master task #27).

## Goals

- Make installing TACT skills repeatable for:
  - **Claude Code** projects (repo-local `.claude/` directories)
  - **Codex CLI** (global `$CODEX_HOME` skills, optional prompts)
- Provide a small, predictable command surface: `init`, `add`, `list`, `info`.
- Support both interactive and non-interactive usage with safe defaults.

## Non-goals

- Managing MCP server configuration (each PM tool README remains the source of truth).
- Managing Task Master installation/configuration (covered in `docs/taskmaster-setup.md`).
- Updating or syncing tasks in PM tools (done by the skills themselves).

## Terminology

- **Skill**: a directory under `skills/<pm>/<adapter>/` (e.g. `skills/linear/taskmaster-sync/`).
- **Skill assets**:
  - `skills/` subdir: the skill definition (`SKILL.md` + references)
  - `commands/` subdir: Claude Code command markdown files
- **Agent**:
  - `claude`: installs into the current project’s `.claude/`
  - `codex`: installs into `$CODEX_HOME` (default `~/.codex`)

## Skill IDs

The CLI exposes skills via stable IDs (used by `tact add`, `tact info`):

- `linear-taskmaster-sync` → `skills/linear/taskmaster-sync/`
- `jira-taskmaster-sync` → `skills/jira/taskmaster-sync/`
- `asana-taskmaster-sync` → `skills/asana/taskmaster-sync/`

The CLI may also accept a path-like alias (`linear/taskmaster-sync`) that resolves to the same ID.

## Install Targets

### Claude Code

Given `--project-dir <dir>` (default: `.`):

- Skill definition files:
  - source: `<pkg>/skills/<pm>/<adapter>/skills/`
  - dest: `<dir>/.claude/skills/<install-name>/`
- Claude command files:
  - source: `<pkg>/skills/<pm>/<adapter>/commands/`
  - dest: `<dir>/.claude/commands/<install-name>/`

Default `<install-name>` is the stable skill ID (e.g. `linear-taskmaster-sync`).

### Codex CLI

Given `--codex-home <dir>` (default: `${CODEX_HOME:-$HOME/.codex}`):

- Skill definition files:
  - source: `<pkg>/skills/<pm>/<adapter>/skills/`
  - dest: `<codex-home>/skills/<install-name>/`

Prompts are optional (Codex does not require them):

- Prompt files (optional):
  - source: `<pkg>/skills/<pm>/<adapter>/commands/*.md`
  - dest: `<codex-home>/prompts/<prompt-name>.md`

Because Codex prompts are typically flat, the default `<prompt-name>` MUST be namespaced to avoid collisions:

- default: `<install-name>--<command-filename>` (e.g. `linear-taskmaster-sync--sync-task.md`)

## Global Flags and Conventions

- `--agent <claude|codex>`: default `claude`
- `--json`: machine-readable output (where supported)
- `--quiet`: suppress non-error output
- `--dry-run`: show what would change, write nothing
- `--yes`: never prompt; requires explicit overwrite policy (see below)

### Overwrite Policy

Any command that writes files supports:

- `--overwrite <prompt|skip|replace>` (default: `prompt` when interactive)

Rules:

- If `--yes` is set, `--overwrite` MUST be provided.
- In non-interactive mode (not a TTY), default overwrite behavior is `skip` unless `--overwrite` is explicitly set.
- `replace` replaces files but does not delete extra files that exist only in the destination directory.

## Commands

## Help Text (Expected Output)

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
```

`tact add --help` should include:

```
Usage:
  tact add <skill-id> [options]

Options:
  --as <name>                    Install name (default: <skill-id>)
  --project-dir <dir>            Project root (default: .)
  --codex-home <dir>             Codex home (default: $CODEX_HOME or ~/.codex)
  --commands / --no-commands     Copy Claude command files (default: on for claude)
  --prompts / --no-prompts       Copy Codex prompts (default: off)
  --overwrite <prompt|skip|replace>
```

### `tact init`

Prepare a project (Claude) or global environment (Codex) for installing skills.

#### Synopsis

```bash
tact init [--agent claude|codex] [--project-dir <dir>] [--codex-home <dir>]
          [--with-tact-config] [--force] [--dry-run] [--yes --overwrite ...]
```

#### Behavior

- `--agent=claude`:
  - Ensure `<project-dir>/.claude/skills/` exists
  - Ensure `<project-dir>/.claude/commands/` exists
- `--agent=codex`:
  - Ensure `<codex-home>/skills/` exists
  - Ensure `<codex-home>/prompts/` exists only if `--with-prompts-dir` is requested (optional future flag)
- `--with-tact-config`:
  - Write `<project-dir>/.tact/config.toml` based on `docs/examples/tact-config.toml`
  - If the file exists, require `--force` (and `--overwrite` semantics apply)

#### Output

- Prints a short summary of created/changed paths.
- Suggests next steps:
  - `tact add <skill>`
  - PM tool setup docs (e.g. `skills/linear/README.md`)

### `tact add`

Install one skill into a project (Claude) or into `$CODEX_HOME` (Codex).

#### Synopsis

```bash
tact add <skill-id> [--agent claude|codex]
                    [--as <install-name>]
                    [--project-dir <dir>] [--codex-home <dir>]
                    [--commands|--no-commands]
                    [--prompts|--no-prompts]
                    [--overwrite prompt|skip|replace]
                    [--dry-run] [--yes]
```

#### Defaults

- `--agent=claude`
- `--as` defaults to `<skill-id>`
- `--commands`:
  - for `claude`: default `--commands`
  - for `codex`: default `--no-commands` (commands are a Claude concept)
- `--prompts`:
  - for `codex`: default `--no-prompts`

#### Behavior

1. Resolve `<skill-id>` to a package directory `skills/<pm>/<adapter>/`.
2. Ensure target directories exist (same as `tact init`).
3. Copy the `skills/` subtree into the correct destination.
4. If enabled:
   - Claude: copy `commands/` subtree into `.claude/commands/<install-name>/`
   - Codex: copy each `commands/*.md` into `<codex-home>/prompts/` using the namespaced prompt filename convention.

#### Examples

```bash
# Claude: install Linear + Task Master sync into this repo
tact init
tact add linear-taskmaster-sync

# Claude: install but name it "taskmaster-sync" (matches existing docs)
tact add linear-taskmaster-sync --as taskmaster-sync

# Codex: install the skill globally (no prompts)
tact add linear-taskmaster-sync --agent codex

# Codex: install prompts too (namespaced to avoid collisions)
tact add linear-taskmaster-sync --agent codex --prompts --overwrite replace --yes
```

### `tact list`

List available skills shipped in the package.

#### Synopsis

```bash
tact list [--agent claude|codex] [--json]
```

#### Behavior

- Displays skills with:
  - ID
  - PM tool
  - adapter (e.g. `taskmaster-sync`)
  - supported agents

Expected initial list contents (based on this repo’s current support matrix):

- `linear-taskmaster-sync` (agents: `claude`, `codex`)
- `jira-taskmaster-sync` (agents: `claude`)
- `asana-taskmaster-sync` (agents: `claude`)

### `tact info`

Show details for a single skill.

#### Synopsis

```bash
tact info <skill-id> [--json]
```

#### Behavior

- Prints:
  - resolved package path
  - what would be installed for `claude` and `codex`
  - pointers to required setup docs (e.g. `skills/<pm>/README.md`)

## Exit Codes

- `0`: success
- `1`: generic error (I/O, unexpected)
- `2`: usage / invalid arguments / unknown skill id
- `3`: refused to overwrite (conflict without overwrite policy)
