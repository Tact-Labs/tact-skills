# Jira + Task Master Sync

Synchronizes Task Master tasks with Jira issues using workflow transitions.

## Setup

1. **Jira plugin** - See [Jira setup](../README.md)
2. **Task Master** - See [Task Master setup](../../../docs/taskmaster-setup.md)
3. **(Optional) Defaults** - See [TACT config](../../../docs/tact-config.md)

## Commands

| Command | Description |
|---------|-------------|
| `/start-task <id>` | Mark task in-progress and transition Jira issue |
| `/complete-task <id>` | Mark task done and transition Jira issue |
| `/review-task <id>` | Mark task for review and transition Jira issue |
| `/cancel-task <id>` | Cancel task and transition Jira issue |
| `/fetch-backlog-todo` | List backlog/To Do issues in Jira (preview) |
| `/fetch-backlog-todo-assigned` | List backlog/To Do issues assigned to you (preview) |
| `/pull-backlog-todo` | Create Task Master tasks from Jira backlog/To Do issues |
| `/pull-backlog-todo-assigned` | Create Task Master tasks from Jira backlog/To Do issues assigned to you |
| `/sync` | Sync all tasks to Jira |
| `/sync-task <id>` | Sync a specific task to Jira |
| `/check-connection` | Verify Jira connection |

## How It Works

1. When you change a task status, the skill transitions the corresponding Jira issue
2. If no Jira issue exists, one is created with the configured label/tag (default: "TACT")
3. The Jira issue key is stored in the task metadata for future syncs

## Key Difference: Transitions

Unlike Linear, Jira uses **workflow transitions** to change status. This means:
- Status changes must follow valid workflow paths
- Available transitions depend on current issue state
- The skill automatically fetches and executes the correct transition

## Status Mapping

| Task Master | Jira Transition | Target Status |
|-------------|-----------------|---------------|
| pending | (initial) | To Do |
| in-progress | "Start Progress" | In Progress |
| review | "Submit for Review" | In Review |
| done | "Done" | Done |
| cancelled | "Cancel" | Cancelled |

**Note:** Transition names vary by project workflow. The skill fetches available transitions automatically.

See [status-mapping.md](skills/references/status-mapping.md) for details.

## Task Metadata

Synced tasks store Jira identifiers:
```json
{
  "id": "1",
  "jiraIssueId": "10042",
  "jiraKey": "PROJ-42"
}
```
