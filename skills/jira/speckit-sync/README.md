# Jira + Speckit Sync

Synchronizes Speckit tasks with Jira issues.

## Setup

1. **Jira plugin** - See [Jira setup](../README.md)
2. **Speckit tasks** - See [Task tooling setup](../../../docs/taskmaster-setup.md)
3. **(Optional) Defaults** - See [TACT config](../../../docs/tact-config.md)

## Commands

| Command | Description |
|---------|-------------|
| `/start-task <id>` | Mark task in-progress and sync to Jira |
| `/complete-task <id>` | Mark task done and sync to Jira |
| `/review-task <id>` | Mark task for review and sync to Jira |
| `/cancel-task <id>` | Cancel task and sync to Jira |
| `/fetch-backlog-todo` | List backlog/todo issues in Jira (preview) |
| `/fetch-backlog-todo-assigned` | List backlog/todo issues assigned to you (preview) |
| `/pull-backlog-todo` | Create Speckit tasks from Jira backlog/todo issues |
| `/pull-backlog-todo-assigned` | Create Speckit tasks from Jira backlog/todo issues assigned to you |
| `/sync` | Sync all Speckit tasks to Jira |
| `/sync-task <id>` | Sync a specific task to Jira |

## How It Works

1. When you change a task status, the skill transitions the corresponding Jira issue
2. If no Jira issue exists, one is created with the configured label/tag
3. The Jira issue ID is stored in the task metadata for future syncs

## Status Mapping

| Speckit | Jira |
|---------|------|
| pending | To Do |
| in-progress | In Progress |
| review | In Review |
| done | Done |
| cancelled | Cancelled |

See [status-mapping.md](../../../docs/status-mapping.md) for details.
