# Asana + Task Master Sync

Synchronizes Task Master tasks with Asana tasks.

## Setup

1. **Asana plugin** - See [Asana setup](../README.md)
2. **Task Master** - See [Task Master setup](../../../docs/taskmaster-setup.md)
3. **(Optional) Defaults** - See [TACT config](../../../docs/tact-config.md)

## Commands

| Command | Description |
|---------|-------------|
| `/start-task <id>` | Mark task in-progress and sync to Asana |
| `/complete-task <id>` | Mark task done and sync to Asana |
| `/review-task <id>` | Mark task for review and sync to Asana |
| `/cancel-task <id>` | Cancel task and sync to Asana |
| `/fetch-backlog-todo` | List backlog/To Do tasks in Asana (preview) |
| `/fetch-backlog-todo-assigned` | List backlog/To Do tasks assigned to you (preview) |
| `/pull-backlog-todo` | Create Task Master tasks from Asana backlog/To Do tasks |
| `/pull-backlog-todo-assigned` | Create Task Master tasks from Asana backlog/To Do tasks assigned to you |
| `/sync` | Sync all tasks to Asana |
| `/sync-task <id>` | Sync a specific task to Asana |
| `/check-connection` | Verify Asana connection |

## How It Works

1. When you change a task status, the skill updates the corresponding Asana task
2. If no Asana task exists, one is created with the configured tag (default: "TACT", if supported)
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

See [status-mapping.md](../../../docs/status-mapping.md) for details.

## Key Differences from Linear Sync

- **Sections vs States**: Asana uses sections within projects, not workflow states
- **Completed Field**: Separate boolean from section placement
- **Tags vs Labels**: Asana uses workspace-level tags
- **GIDs**: Asana uses long numeric GIDs instead of UUIDs

## Known Limitations

### Section Assignment Not Supported

The current Asana MCP plugin does not support assigning tasks to specific sections:

- `asana_create_task` - no `section` parameter in schema
- `asana_update_task` - only updates name, notes, assignee, completed, due dates (no section)

**Impact**: Tasks are created in the project's default section regardless of status. The `completed` flag is set correctly, but section-based organization is not possible.

**Workaround**: Manually move tasks to the correct section in Asana UI after sync.

### Tags Not Supported

The Asana MCP plugin does not include tools for creating or assigning tags. The "TACT" tag functionality is not currently implementable.
