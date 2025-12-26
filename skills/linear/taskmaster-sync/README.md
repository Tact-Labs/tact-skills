# Linear + Task Master Sync

Synchronizes Task Master tasks with Linear issues.

## Setup

1. **Linear plugin** - See [Linear setup](../README.md)
2. **Task Master** - See [Task Master setup](../../../docs/taskmaster-setup.md)

## Commands

| Command | Description |
|---------|-------------|
| `/start-task <id>` | Mark task in-progress and sync to Linear |
| `/complete-task <id>` | Mark task done and sync to Linear |
| `/review-task <id>` | Mark task for review and sync to Linear |
| `/cancel-task <id>` | Cancel task and sync to Linear |
| `/sync` | Sync all tasks to Linear |
| `/sync-task <id>` | Sync a specific task to Linear |
| `/check-connection` | Verify Linear connection |

## How It Works

1. When you change a task status, the skill updates the corresponding Linear issue
2. If no Linear issue exists, one is created with the "TACT" label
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
