# Asana + Task Master Sync

Synchronizes Task Master tasks with Asana tasks.

## Setup

1. **Asana plugin** - See [Asana setup](../README.md)
2. **Task Master** - See [Task Master setup](../../../docs/taskmaster-setup.md)

## Commands

| Command | Description |
|---------|-------------|
| `/start-task <id>` | Mark task in-progress and sync to Asana |
| `/complete-task <id>` | Mark task done and sync to Asana |
| `/review-task <id>` | Mark task for review and sync to Asana |
| `/cancel-task <id>` | Cancel task and sync to Asana |
| `/sync` | Sync all tasks to Asana |
| `/sync-task <id>` | Sync a specific task to Asana |
| `/check-connection` | Verify Asana connection |

## How It Works

1. When you change a task status, the skill updates the corresponding Asana task
2. If no Asana task exists, one is created with the "TACT" tag
3. The Asana task GID is stored in the task metadata for future syncs
4. Tasks are moved between sections based on status
5. The `completed` field is set appropriately for done/cancelled tasks

## Status Mapping

| Task Master | Asana Section | Completed |
|-------------|---------------|-----------|
| pending | To Do | false |
| in-progress | In Progress | false |
| review | Review | false |
| done | Complete | true |
| cancelled | (current) | true |

**Note**: Asana uses sections + a separate completed field, unlike Linear's workflow states.

See [status-mapping.md](skills/references/status-mapping.md) for details.

## Key Differences from Linear Sync

- **Sections vs States**: Asana uses sections within projects, not workflow states
- **Completed Field**: Separate boolean from section placement
- **Tags vs Labels**: Asana uses workspace-level tags
- **GIDs**: Asana uses long numeric GIDs instead of UUIDs
