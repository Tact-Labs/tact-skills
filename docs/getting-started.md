# Getting Started with TACT Skills

This guide explains how to install TACT skills into your project.

## CLI installer (recommended)

The easiest way to install skills is via the `tact` CLI shipped in `@tact/skills`.

```bash
npm i -g @tact/skills
# or:
npx @tact/skills --help
```

### Claude Code (project-local)

```bash
# from your project root
tact init
tact add linear-taskmaster-sync --as taskmaster-sync
tact add linear-speckit-sync --as speckit-sync
```

`tact init` prompts for `.tact/config.toml` defaults (use `--no-tact-config` to skip).

### Codex CLI (global)

Codex installs into `$CODEX_HOME` (default: `~/.codex`). Only the `linear-*` skills support `--agent=codex` in this repo.

```bash
tact init --agent codex
tact add linear-taskmaster-sync --agent codex
tact add linear-speckit-sync --agent codex

# optionally mirror command markdown files into Codex prompts
tact add linear-taskmaster-sync --agent codex --prompts
tact add linear-speckit-sync --agent codex --prompts
```

See `docs/cli.md` for a complete command reference.

## Manual installation (advanced)

## Claude Code

### Step 1: Create the Claude folders

If your project doesn't have a `.claude/skills/` and `.claude/commands/` directory, create them:

```bash
mkdir -p .claude/skills .claude/commands
```

### Step 2: Copy the skill and commands

Copy the desired skill from the TACT Skills repository to your project:

```bash
# Example: install Linear + Task Master sync skill
mkdir -p .claude/skills/taskmaster-sync .claude/commands/taskmaster-sync
cp -r path/to/tact-skills/skills/linear/taskmaster-sync/skills/. .claude/skills/taskmaster-sync/
cp -r path/to/tact-skills/skills/linear/taskmaster-sync/commands/. .claude/commands/taskmaster-sync/
```

Your project structure should now look like:

```
.claude
├── commands
│   └── taskmaster-sync
│       ├── cancel-task.md
│       ├── check-connection.md
│       ├── complete-task.md
│       ├── fetch-backlog-todo-assigned.md
│       ├── fetch-backlog-todo.md
│       ├── pull-backlog-todo-assigned.md
│       ├── pull-backlog-todo.md
│       ├── review-task.md
│       ├── start-task.md
│       ├── sync.md
│       └── sync-task.md
└── skills
    └── taskmaster-sync
        ├── references
        │   ├── status-mapping.md
        │   └── sync-workflow.md
        └── SKILL.md
```

### Step 3: Configure dependencies

Each skill has its own setup requirements. See the README in the skill folder for:
- PM tool setup (e.g., [Linear setup](../skills/linear/README.md))
- Spec-driven development tool setup (e.g., Task Master)

### Step 3.5: (Optional) Add `.tact` config defaults

To avoid repeated prompts (team/project selection, label/tag name, assign-to-self), add:

- `./.tact/config.toml` (see `docs/tact-config.md`)

### Step 4: Start using

Once configured, the slash commands are available in Claude Code. See the skill's README for available commands and usage.

## Codex

### Step 1: Use the Codex global skills location

Codex CLI loads skills from `$CODEX_HOME/skills` (default: `~/.codex/skills`) only.
Repo-local `.codex/skills` is ignored by the Codex CLI.

### Step 2: Copy the skill definition

Copy the `skills/` directory from the desired TACT skill into Codex:

```bash
# Example: install Linear + Task Master sync skill (global)
mkdir -p "${CODEX_HOME:-$HOME/.codex}/skills/linear-taskmaster-sync"
cp -r path/to/tact-skills/skills/linear/taskmaster-sync/skills/. \
  "${CODEX_HOME:-$HOME/.codex}/skills/linear-taskmaster-sync/"
```

For Jira or Asana, swap the source path and target folder name:
`jira-taskmaster-sync` or `asana-taskmaster-sync`.

### Step 3: (Optional) Add Codex prompts

Codex supports `/prompts:<name>` for reusable command-style workflows. To mirror the
Claude command files, copy them into `$CODEX_HOME/prompts` (default: `~/.codex/prompts`):

```bash
mkdir -p "${CODEX_HOME:-$HOME/.codex}/prompts"
cp -r path/to/tact-skills/skills/linear/taskmaster-sync/commands/. \
  "${CODEX_HOME:-$HOME/.codex}/prompts/"
```

This lets you run:

```
/prompts:sync
/prompts:sync-task
/prompts:start-task
/prompts:fetch-backlog-todo
/prompts:fetch-backlog-todo-assigned
/prompts:pull-backlog-todo
/prompts:pull-backlog-todo-assigned
```

### Step 4: Configure MCP servers

Codex does not have a plugin marketplace, so MCP servers must be configured in
`$CODEX_HOME/config.toml` (default: `~/.codex/config.toml`). See the Linear README
for Codex setup commands. Jira and Asana are Claude Code-only for now.

### Step 5: Start using

Restart Codex so it picks up the new skill and MCP server configuration.

### (Optional) Add `.tact` config defaults

Codex/Claude commands can read `./.tact/config.toml` from your project to apply defaults.
See `docs/tact-config.md`.
