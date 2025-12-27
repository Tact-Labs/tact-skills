---
name: linear-taskmaster-sync
description: Syncs Task Master tasks to Linear workspace and supports backlog/todo preview + pull into Task Master. Use this skill when (1) starting work on a Task Master task (automatically sync to Linear "In Progress"), (2) completing a Task Master task (sync to Linear "Done"), (3) syncing all tasks to Linear, (4) fetching backlog/todo issues to preview what would map to Task Master "pending", (5) pulling backlog/todo issues into Task Master as new tasks, or (6) checking Linear workspace connection. This skill ensures all Task Master task status changes are reflected in Linear with the "TACT" label.
---

# Task Master to Linear Sync

This skill synchronizes Task Master tasks (`.taskmaster/tasks/tasks.json`) with a Linear workspace.

## Prerequisites

The Linear MCP plugin must be connected. Verify connection by listing teams:
```bash
mcp-cli call linear/list_teams '{}'
```

If this fails, the user needs to configure the Linear plugin.

## Optional: `.tact/config.toml`

If `./.tact/config.toml` exists, load it (TOML) and apply defaults per `references/tact-config.md`:
- `tact.tag` (default `"TACT"`) for the Linear label
- `tact.assign_to_self` (default `false`) to set `assignee: "me"` on create
- `linear.team` / `linear.project` defaults for new issues

If the config file exists but is invalid, stop and surface a clear validation error pointing at `./.tact/config.toml`.

## Codex Usage Examples

Use the skill name directly or describe the task:

- `$linear-taskmaster-sync sync all tasks to Linear`
- `$linear-taskmaster-sync sync task 12`
- "Check the Linear connection for Task Master sync"

## Status Mapping

Task Master statuses map to Linear states as follows:

| Task Master | Linear State |
|-------------|--------------|
| pending     | Backlog      |
| in-progress | In Progress  |
| done        | Done         |
| review      | In Review    |
| deferred    | Backlog      |
| cancelled   | Canceled     |

See `references/status-mapping.md` for details on handling edge cases.

## Core Workflows

### 1. Verify Linear Connection

Before any sync operation, verify the connection:
```bash
mcp-cli call linear/list_teams '{}'
```

If this returns teams, the connection is active. Store the team name for subsequent operations.

### 2. Ensure TACT Label Exists

Resolve the label name from config: `tag = tact.tag ?? "TACT"`.

Check if the label exists:
```bash
mcp-cli call linear/list_issue_labels '{"name": "<tag>"}'
```

If not found, create it:
```bash
mcp-cli call linear/create_issue_label '{"name": "<tag>", "color": "#6366F1", "description": "Task synced from Task Master via TACT"}'
```

### 3. Get Available Statuses

Fetch the team's workflow states to ensure correct state mapping:
```bash
mcp-cli call linear/list_issue_statuses '{"team": "<team-name>"}'
```

### 4. Sync a Single Task

When a task status changes:

1. Read the task from `.taskmaster/tasks/tasks.json`
2. Check if the task already has a Linear issue (stored in task metadata as `linearIssueId`)
3. If no Linear issue exists, create one:
```bash
mcp-cli call linear/create_issue '{"title": "<task-title>", "description": "<task-description>", "team": "<team>", "labels": ["<tag>"], "state": "<mapped-state>", "project": "<optional-linear-project>", "assignee": "<optional-assignee>"}'
```
4. If Linear issue exists, update it:
```bash
mcp-cli call linear/update_issue '{"id": "<linear-issue-id>", "state": "<mapped-state>"}'
```
5. Store the Linear issue ID back in the task's metadata

### 5. Sync All Tasks

To sync all tasks from Task Master to Linear:

1. Read all tasks from `.taskmaster/tasks/tasks.json`
2. For each task without a `linearIssueId`, create a Linear issue
3. For each task with a `linearIssueId`, update the Linear issue state

## Task Metadata Extension

When syncing, store the Linear issue ID in the task object:
```json
{
  "id": "1",
  "title": "Task Title",
  "status": "in-progress",
  "linearIssueId": "abc-123-def",
  "linearIdentifier": "TEAM-42"
}
```

## Automatic Sync Triggers

This skill should be invoked automatically when:
- `/tm:to-in-progress` is called - sync task to "In Progress"
- `/tm:to-done` is called - sync task to "Done"
- `/tm:to-pending` is called - sync task to "Backlog"
- `/tm:to-review` is called - sync task to "In Review"
- `/tm:to-cancelled` is called - sync task to "Canceled"

## Manual Sync Command

To sync all tasks manually, read `.taskmaster/tasks/tasks.json` and sync each task.

See `references/sync-workflow.md` for the complete step-by-step workflow.

## Backlog/To Do Fetch (Preview)

Use the `/fetch-backlog-todo` and `/fetch-backlog-todo-assigned` commands to list Linear issues in backlog/todo states and return a Task Master status preview (without modifying `.taskmaster/tasks/tasks.json`).

- Resolve `filters.linear.backlog_states` (default: `["Backlog", "Todo"]`) and map to state IDs via `linear/list_issue_statuses`.
- If no configured state names match, fall back to Linear state types `backlog` and `unstarted`.
- List issues per state with pagination via `linear/list_issues`, optionally filtering `assignee: "me"` for assigned-only mode.
- For returned items, map backlog/todo states to `taskMasterPreviewStatus = "pending"`.

## Backlog/To Do Pull (Create Task Master Tasks)

Use `/pull-backlog-todo` and `/pull-backlog-todo-assigned` to create Task Master tasks from existing Linear backlog/todo issues.

- De-duplicate by `linearIssueId` and `linearIdentifier` already present in `.taskmaster/tasks/tasks.json`.
- Created Task Master tasks must store `linearIssueId` and `linearIdentifier` so future `/sync` and status-change commands update the existing Linear issue (rather than creating a new one).
- Respect `.tact/config.toml` defaults for team/project/backlog state selection; assigned-only mode uses `assignee: "me"`.
