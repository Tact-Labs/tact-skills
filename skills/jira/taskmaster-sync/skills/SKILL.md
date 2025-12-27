---
name: jira-taskmaster-sync
description: Syncs Task Master tasks to Jira workspace and supports backlog/To Do preview + pull into Task Master. Use this skill when (1) starting work on a Task Master task (transition to "In Progress"), (2) completing a Task Master task (transition to "Done"), (3) syncing all tasks to Jira, (4) fetching backlog/To Do issues to preview what would map to Task Master "pending", (5) pulling backlog/To Do issues into Task Master as new tasks, or (6) checking Jira connection. This skill ensures all Task Master task status changes are reflected in Jira via workflow transitions.
---

# Task Master to Jira Sync

This skill synchronizes Task Master tasks (`.taskmaster/tasks/tasks.json`) with a Jira workspace using workflow transitions.

## Prerequisites

A Jira MCP plugin must be connected. Two options are available:

### Option 1: Claude Code Plugin (Recommended)

```
/plugin
```
Search for **"atlassian"** and install the Atlassian plugin.

### Option 2: mcp-atlassian (Manual)

Verify connection by listing projects:
```bash
mcp-cli call atlassian/jira_get_all_projects '{}'
```

If this fails, the user needs to configure the Jira MCP server. See `skills/jira/README.md` for setup instructions.

## Optional: `.tact/config.toml`

If `./.tact/config.toml` exists, load it (TOML) and apply defaults per `references/tact-config.md`:
- `tact.tag` (default `"TACT"`) for the Jira label
- `tact.assign_to_self` (default `false`) to prefer assigning new issues to the current user (if supported by the Jira MCP tool)
- `jira.project_key` / `jira.issue_type` defaults for new issues

If the config file exists but is invalid, stop and surface a clear validation error pointing at `./.tact/config.toml`.

## Key Difference: Jira Transitions

Unlike Linear which allows direct status updates, **Jira uses workflow transitions**. This means:

1. You cannot set an issue to any arbitrary status directly
2. You must query available transitions from the current state
3. You execute a transition by name or ID to change status

### Getting Available Transitions

Before changing status, always get available transitions:
```bash
mcp-cli call atlassian/jira_get_transitions '{"issue_key": "PROJ-123"}'
```

This returns only the transitions valid from the current issue state.

## Status Mapping

Task Master statuses map to Jira transitions as follows:

| Task Master | Jira Transition | Target Status |
|-------------|-----------------|---------------|
| pending     | (initial state) | To Do / Open  |
| in-progress | "Start Progress" or "In Progress" | In Progress |
| review      | "Submit for Review" or "In Review" | In Review |
| done        | "Done" or "Resolve" | Done |
| deferred    | "Defer" or back to "To Do" | To Do |
| cancelled   | "Cancel" or "Won't Do" | Cancelled |

**Important:** Transition names vary by project workflow. Always fetch available transitions first using `jira_get_transitions`.

See `references/status-mapping.md` for details on handling edge cases.

## Core Workflows

### 1. Verify Jira Connection

Before any sync operation, verify the connection:
```bash
mcp-cli call atlassian/jira_get_all_projects '{}'
```

If this returns projects, the connection is active. Store the project key for subsequent operations.

### 2. Get Available Transitions

Fetch the available transitions for an issue:
```bash
mcp-cli call atlassian/jira_get_transitions '{"issue_key": "PROJ-123"}'
```

This returns transitions like:
```json
[
  {"id": "11", "name": "Start Progress", "to": {"name": "In Progress"}},
  {"id": "21", "name": "Done", "to": {"name": "Done"}}
]
```

### 3. Sync a Single Task

When a task status changes:

1. Read the task from `.taskmaster/tasks/tasks.json`
2. Check if the task already has a Jira issue (stored in task metadata as `jiraIssueId` and `jiraKey`)
3. If no Jira issue exists, create one:
```bash
mcp-cli call atlassian/jira_create_issue '{"project_key": "PROJ", "summary": "<task-title>", "description": "<task-description>", "issue_type": "Task"}'
```
4. If Jira issue exists, get available transitions and execute the appropriate one:
```bash
mcp-cli call atlassian/jira_get_transitions '{"issue_key": "<jira-key>"}'
mcp-cli call atlassian/jira_transition_issue '{"issue_key": "<jira-key>", "transition": "<transition-name-or-id>"}'
```
5. Store the Jira issue ID and key back in the task's metadata

### 4. Sync All Tasks

To sync all tasks from Task Master to Jira:

1. Read all tasks from `.taskmaster/tasks/tasks.json`
2. For each task without a `jiraIssueId`, create a Jira issue
3. For each task with a `jiraIssueId`:
   - Get available transitions with `jira_get_transitions`
   - Find the transition matching the desired status
   - Execute the transition with `jira_transition_issue`

## Task Metadata Extension

When syncing, store the Jira issue ID and key in the task object:
```json
{
  "id": "1",
  "title": "Task Title",
  "status": "in-progress",
  "jiraIssueId": "10042",
  "jiraKey": "PROJ-42"
}
```

**Note:** Jira uses two identifiers:
- `jiraIssueId`: The internal numeric ID (e.g., "10042")
- `jiraKey`: The human-readable key (e.g., "PROJ-42")

Store both for flexibility, but prefer `jiraKey` for API calls as it's more readable.

## Automatic Sync Triggers

This skill should be invoked automatically when:
- `/start-task <id>` is called - mark task in-progress and transition Jira issue
- `/complete-task <id>` is called - mark task done and transition Jira issue
- `/review-task <id>` is called - mark task review and transition Jira issue
- `/cancel-task <id>` is called - mark task cancelled and transition Jira issue
- `/sync` or `/sync-task <id>` is called - sync Jira to current Task Master status

## Manual Sync Command

To sync all tasks manually, read `.taskmaster/tasks/tasks.json` and sync each task using the transition workflow.

See `references/sync-workflow.md` for the complete step-by-step workflow.

## Backlog/To Do Fetch (Preview)

Use the `/fetch-backlog-todo` and `/fetch-backlog-todo-assigned` commands to list Jira issues that are in backlog/To Do and return a Task Master status preview (without modifying `.taskmaster/tasks/tasks.json`).

- Default JQL uses `statusCategory = "To Do"` (optionally overridden via `filters.jira.todo_statuses`).
- Assigned-only mode adds `assignee = currentUser()`.
- Map To Do category issues to `taskMasterPreviewStatus = "pending"`.

## Backlog/To Do Pull (Create Task Master Tasks)

Use `/pull-backlog-todo` and `/pull-backlog-todo-assigned` to create Task Master tasks from existing Jira backlog/To Do issues.

- De-duplicate by `jiraKey` and `jiraIssueId` already present in `.taskmaster/tasks/tasks.json`.
- Created Task Master tasks must store `jiraKey` and `jiraIssueId` so future `/sync` and status-change commands transition the existing Jira issue (rather than creating a new one).
- Respect `.tact/config.toml` defaults for JQL selection; assigned-only mode adds `assignee = currentUser()`.

## Handling Transition Errors

If a transition is not available from the current state:

1. Log a warning with the current state and requested transition
2. Query available transitions to show the user their options
3. The user may need to:
   - Transition through an intermediate state first
   - Use a different workflow path
   - Check project workflow configuration in Jira

Example error handling:
```
Warning: Cannot transition PROJ-42 to "Done" from current state "To Do".
Available transitions: Start Progress, Won't Do
Suggestion: First transition to "In Progress", then to "Done".
```

## MCP Tool Reference

### Read Operations
- `jira_get_all_projects` - List all accessible projects
- `jira_get_issue` - Get issue details by key
- `jira_search` - Search issues using JQL
- `jira_get_transitions` - Get available transitions for an issue

### Write Operations
- `jira_create_issue` - Create a new issue
- `jira_update_issue` - Update issue fields
- `jira_transition_issue` - Change issue status via transition
- `jira_add_comment` - Add a comment to an issue
