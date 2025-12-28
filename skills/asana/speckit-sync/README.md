# Asana + Speckit Sync

Synchronizes Speckit tasks with Asana tasks.

## Setup

1. **Asana plugin** - See [Asana setup](../README.md)
2. **Speckit tasks** - See [Task tooling setup](../../../docs/taskmaster-setup.md)
3. **(Optional) Defaults** - See [TACT config](../../../docs/tact-config.md)

## Commands

| Command | Description |
|---------|-------------|
| `/start-task <id>` | Mark task in-progress and sync to Asana |
| `/complete-task <id>` | Mark task done and sync to Asana |
| `/review-task <id>` | Mark task for review and sync to Asana |
| `/cancel-task <id>` | Cancel task and sync to Asana |
| `/fetch-backlog-todo` | List backlog/todo tasks in Asana (preview) |
| `/fetch-backlog-todo-assigned` | List backlog/todo tasks assigned to you (preview) |
| `/pull-backlog-todo` | Create Speckit tasks from Asana backlog/todo issues |
| `/pull-backlog-todo-assigned` | Create Speckit tasks from Asana backlog/todo issues assigned to you |
| `/sync` | Sync all Speckit tasks to Asana |
| `/sync-task <id>` | Sync a specific task to Asana |

## How It Works

1. When you change a task status, the skill updates the corresponding Asana task
2. If no Asana task exists, one is created with the configured tag
3. The Asana task ID is stored in the task metadata for future syncs

## Status Mapping

| Speckit | Asana |
|---------|-------|
| pending | To Do |
| in-progress | In Progress |
| review | Review |
| done | Complete |
| cancelled | (archived) |

See [status-mapping.md](../../../docs/status-mapping.md) for details.
