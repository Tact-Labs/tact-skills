---
name: asana-taskmaster-sync
description: Syncs Task Master tasks to Asana workspace and supports backlog/To Do preview + pull into Task Master. Use this skill when (1) starting work on a Task Master task, (2) completing a Task Master task, (3) syncing all tasks to Asana, (4) fetching backlog/To Do tasks to preview what would map to Task Master "pending", (5) pulling backlog/To Do tasks into Task Master as new tasks, or (6) checking Asana workspace connection. This skill ensures all Task Master task status changes are reflected in Asana with the "TACT" tag.
---

# Task Master to Asana Sync

This skill synchronizes Task Master tasks (`.taskmaster/tasks/tasks.json`) with an Asana workspace.

## Prerequisites

The Asana MCP plugin must be connected. Verify connection by listing workspaces:
```bash
mcp-cli call asana/list_workspaces '{}'
```

If this fails, the user needs to configure the Asana plugin. See `skills/asana/README.md` for setup instructions.

## Optional: `.tact/config.toml`

If `./.tact/config.toml` exists, load it (TOML) and apply defaults per `references/tact-config.md`:
- `tact.tag` (default `"TACT"`) for the Asana tag name (if tag tools are available)
- `tact.assign_to_self` (default `false`) to prefer assigning new tasks to the current user (if supported)
- `asana.workspace` / `asana.project` defaults to avoid prompts
- `status_map.asana` section name overrides

If the config file exists but is invalid, stop and surface a clear validation error pointing at `./.tact/config.toml`.

## Understanding Asana's Model

Asana uses a different model than Linear:
- **Sections**: Tasks belong to sections within a project (e.g., "To Do", "In Progress", "Done")
- **Completed field**: Independent boolean field indicating task completion
- **Task GID**: Unique identifier for each Asana task (stored as `asanaTaskGid`)
- **Tags**: Labels applied to tasks (we use "TACT" tag for synced tasks)

## Status Mapping

Task Master statuses map to Asana sections and completion state:

| Task Master | Asana Section | Completed |
|-------------|---------------|-----------|
| pending     | To Do         | false     |
| in-progress | In Progress   | false     |
| review      | Review        | false     |
| done        | Complete      | true      |
| deferred    | To Do         | false     |
| cancelled   | (archived)    | true      |

**Note**: Section names vary by project. Adapt to the user's project structure.

See `references/status-mapping.md` for details on handling edge cases.

## Core Workflows

### 1. Verify Asana Connection

Before any sync operation, verify the connection:
```bash
mcp-cli call asana/list_workspaces '{}'
```

If this returns workspaces, the connection is active. Store the workspace GID for subsequent operations.

### 2. Get Project Information

Identify the target project for syncing:
```bash
mcp-cli call asana/list_projects '{"workspace": "<workspace-gid>"}'
```

Store the project GID for task operations.

### 3. Get Project Sections

Fetch the project's sections to map statuses correctly:
```bash
mcp-cli call asana/list_sections '{"project": "<project-gid>"}'
```

Create a mapping from section names to GIDs:
```
To Do -> section-gid-1
In Progress -> section-gid-2
Review -> section-gid-3
Complete -> section-gid-4
```

### 4. Ensure TACT Tag Exists

Check if the "TACT" tag exists in the workspace:
```bash
mcp-cli call asana/search_tags '{"workspace": "<workspace-gid>", "query": "TACT"}'
```

If not found, create it:
```bash
mcp-cli call asana/create_tag '{"workspace": "<workspace-gid>", "name": "TACT", "color": "dark-purple"}'
```

### 5. Sync a Single Task

When a task status changes:

1. Read the task from `.taskmaster/tasks/tasks.json`
2. Check if the task already has an Asana task (stored in task metadata as `asanaTaskGid`)
3. If no Asana task exists, create one:
```bash
mcp-cli call asana/create_task - <<'EOF'
{
  "workspace": "<workspace-gid>",
  "projects": ["<project-gid>"],
  "name": "<task-title>",
  "notes": "<task-description>",
  "tags": ["<tact-tag-gid>"]
}
EOF
```
4. Move the task to the appropriate section:
```bash
mcp-cli call asana/add_task_to_section '{"task": "<task-gid>", "section": "<target-section-gid>"}'
```
5. If marking as done, also set completed:
```bash
mcp-cli call asana/update_task '{"task": "<task-gid>", "completed": true}'
```
6. If Asana task exists, update it:
```bash
mcp-cli call asana/update_task '{"task": "<asana-task-gid>", "completed": <true|false>}'
```
And move to the correct section if needed.
7. Store the Asana task GID back in the task's metadata

### 6. Sync All Tasks

To sync all tasks from Task Master to Asana:

1. Read all tasks from `.taskmaster/tasks/tasks.json`
2. For each task without an `asanaTaskGid`, create an Asana task
3. For each task with an `asanaTaskGid`, update the Asana task state/section
4. Handle section moves and completion status appropriately

## Task Metadata Extension

When syncing, store the Asana task GID in the task object:
```json
{
  "id": "1",
  "title": "Task Title",
  "status": "in-progress",
  "asanaTaskGid": "1234567890123456",
  "asanaProjectGid": "9876543210987654"
}
```

## Automatic Sync Triggers

This skill should be invoked automatically when:
- `/tm:to-in-progress` is called - sync task to "In Progress" section
- `/tm:to-done` is called - sync task to "Complete" section, mark completed
- `/tm:to-pending` is called - sync task to "To Do" section
- `/tm:to-review` is called - sync task to "Review" section
- `/tm:to-cancelled` is called - mark completed and optionally archive

## Manual Sync Command

To sync all tasks manually, read `.taskmaster/tasks/tasks.json` and sync each task.

See `references/sync-workflow.md` for the complete step-by-step workflow.

## Key Differences from Linear

1. **Sections vs States**: Asana uses sections within a project, not workflow states
2. **Completed Field**: Separate from section - a task can be in any section and be marked complete
3. **Task GIDs**: Asana uses long numeric GIDs, not UUIDs
4. **Tags vs Labels**: Asana uses tags (workspace-level) rather than labels
5. **No Sub-issues**: Asana uses subtasks, which are different from Linear's sub-issues

## Backlog/To Do Fetch (Preview)

Use the `/fetch-backlog-todo` and `/fetch-backlog-todo-assigned` commands to list Asana tasks in "To Do"/backlog sections (and not completed) and return a Task Master status preview (without modifying `.taskmaster/tasks/tasks.json`).

- Resolve `filters.asana.todo_sections` (default: `["To Do", "Backlog"]`) and map to section GIDs via `asana/list_sections`.
- Fetch tasks per section with pagination (tool availability varies by MCP server).
- Map tasks in these sections to `taskMasterPreviewStatus = "pending"`.

## Backlog/To Do Pull (Create Task Master Tasks)

Use `/pull-backlog-todo` and `/pull-backlog-todo-assigned` to create Task Master tasks from existing Asana backlog/To Do tasks.

- De-duplicate by `asanaTaskGid` already present in `.taskmaster/tasks/tasks.json`.
- Created Task Master tasks must store `asanaTaskGid` (and `asanaProjectGid`) so future `/sync` and status-change commands update the existing Asana task (rather than creating a new one).
- Respect `.tact/config.toml` defaults for workspace/project/section selection; assigned-only mode filters to tasks assigned to the current user.
