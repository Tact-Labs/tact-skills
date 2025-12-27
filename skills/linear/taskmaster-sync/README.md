# Linear + Task Master Sync

Synchronizes Task Master tasks with Linear issues.

## Setup

1. **Linear plugin** - See [Linear setup](../README.md)
2. **Task Master** - See [Task Master setup](../../../docs/taskmaster-setup.md)
3. **(Optional) Defaults** - See [TACT config](../../../docs/tact-config.md)

## Codex Prompts

Codex supports `/prompts:<name>`. To reuse the Claude command files as prompts, copy
the command files into `$CODEX_HOME/prompts` (default: `~/.codex/prompts`):

```bash
mkdir -p "${CODEX_HOME:-$HOME/.codex}/prompts"
cp -r path/to/tact-skills/skills/linear/taskmaster-sync/commands/. \
  "${CODEX_HOME:-$HOME/.codex}/prompts/"
```

You can then run:

```
/prompts:sync
/prompts:sync-task
/prompts:start-task
/prompts:fetch-backlog-todo
/prompts:fetch-backlog-todo-assigned
/prompts:pull-backlog-todo
/prompts:pull-backlog-todo-assigned
```

## Commands

| Command | Description |
|---------|-------------|
| `/start-task <id>` | Mark task in-progress and sync to Linear |
| `/complete-task <id>` | Mark task done and sync to Linear |
| `/review-task <id>` | Mark task for review and sync to Linear |
| `/cancel-task <id>` | Cancel task and sync to Linear |
| `/fetch-backlog-todo` | List backlog/todo issues in Linear (preview) |
| `/fetch-backlog-todo-assigned` | List backlog/todo issues assigned to you (preview) |
| `/pull-backlog-todo` | Create Task Master tasks from Linear backlog/todo issues |
| `/pull-backlog-todo-assigned` | Create Task Master tasks from Linear backlog/todo issues assigned to you |
| `/sync` | Sync all tasks to Linear |
| `/sync-task <id>` | Sync a specific task to Linear |
| `/check-connection` | Verify Linear connection |

## How It Works

1. When you change a task status, the skill updates the corresponding Linear issue
2. If no Linear issue exists, one is created with the configured label/tag (default: "TACT")
3. The Linear issue ID is stored in the task metadata for future syncs

## Status Mapping

| Task Master | Linear |
|-------------|--------|
| pending | Backlog |
| in-progress | In Progress |
| review | In Review |
| done | Done |
| cancelled | Canceled |

See [status-mapping.md](../../../docs/status-mapping.md) for details.
