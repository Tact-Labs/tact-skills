# Status Mapping Reference

## Task Master to Jira Transition Mapping

### Key Concept: Jira Workflow Transitions

Unlike Linear which allows direct status updates, Jira uses **workflow transitions**. This means:

1. Status changes require executing a valid transition
2. Available transitions depend on the current status
3. Transition names vary by project and workflow configuration

### Primary Mappings

| Task Master Status | Jira Transition (Typical) | Target Jira Status |
|--------------------|---------------------------|-------------------|
| `pending`          | (initial state)           | To Do / Open      |
| `in-progress`      | "Start Progress"          | In Progress       |
| `done`             | "Done" or "Resolve"       | Done / Resolved   |
| `review`           | "Submit for Review"       | In Review         |
| `deferred`         | "Defer" or "Reopen"       | To Do / Open      |
| `cancelled`        | "Cancel" or "Won't Do"    | Cancelled / Won't Do |

### Common Jira Workflow States

Standard Jira Software projects typically have:
- **To Do** (initial/unstarted)
- **In Progress** (started)
- **In Review** (optional, some workflows)
- **Done** (completed)

### Finding Available Transitions

Always fetch transitions before attempting a status change:

```bash
mcp-cli call atlassian/jira_get_transitions '{"issue_key": "PROJ-123"}'
```

Response structure:
```json
{
  "transitions": [
    {"id": "11", "name": "Start Progress", "to": {"name": "In Progress", "id": "3"}},
    {"id": "21", "name": "Done", "to": {"name": "Done", "id": "10001"}},
    {"id": "31", "name": "Won't Do", "to": {"name": "Won't Do", "id": "10002"}}
  ]
}
```

### Transition Resolution Algorithm

1. Get available transitions for the issue
2. Find transition whose target matches desired status:
   - For `in-progress`: look for transitions to "In Progress" status
   - For `done`: look for transitions to "Done" or "Resolved" status
   - For `cancelled`: look for transitions to "Cancelled" or "Won't Do" status
3. If no direct transition exists, report available options to user

### Edge Cases

**No direct transition available:**
- Some workflows require intermediate states
- Example: Cannot go from "To Do" directly to "Done"
- Solution: Execute multiple transitions (To Do -> In Progress -> Done)

**Custom workflow states:**
- Workflows may use custom state names like "Awaiting QA" or "Code Review"
- Map based on transition target status name, case-insensitive
- Fall back to fuzzy matching if exact match fails

**Workflow without "In Review":**
- Map `review` to "In Progress" as fallback
- Add a comment noting the task is in review state

**Workflow without "Cancelled":**
- Try "Won't Do" or "Won't Fix" transitions
- If unavailable, move to "Done" with resolution "Won't Do"

### Priority Mapping

Task Master priorities can optionally map to Jira:

| Task Master Priority | Jira Priority |
|---------------------|---------------|
| high                | High (2)      |
| medium              | Medium (3)    |
| low                 | Low (4)       |

Note: Priority requires the priority field schema. Only set if explicitly present in the task.

### Issue Type Mapping

Default issue type for new tasks: **Task**

For subtasks:
- Use **Sub-task** issue type
- Requires parent issue key

```bash
mcp-cli call atlassian/jira_create_issue '{
  "project_key": "PROJ",
  "summary": "Subtask title",
  "issue_type": "Sub-task",
  "parent_key": "PROJ-42"
}'
```

### JQL Queries for Finding Synced Tasks

Find all TACT-synced issues:
```
labels = "TACT" ORDER BY updated DESC
```

Find synced issues by status:
```
labels = "TACT" AND status = "In Progress"
```
