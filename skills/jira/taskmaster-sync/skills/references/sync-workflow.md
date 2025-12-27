# Sync Workflow Reference

## Complete Sync Workflow

### Step 0: Load Optional `.tact` Config

If `./.tact/config.toml` exists:

1. Read and parse it as TOML
2. Validate types
3. Resolve defaults:
   - `tag = tact.tag ?? "TACT"` (used as Jira label)
   - `project_key = jira.project_key ?? (prompt or infer)`
   - `issue_type = jira.issue_type ?? "Task"`

If the file exists but is invalid, stop and report a clear error pointing at `./.tact/config.toml`.

### Step 1: Verify Jira Connection

```bash
mcp-cli call atlassian/jira_get_all_projects '{}'
```

Expected response includes project data. Extract and store the project key.

If no projects returned, inform user:
"Jira workspace not connected. Please configure the Jira MCP plugin. See skills/jira/README.md for setup instructions."

### Step 2: Identify Target Project

Ask user or detect the project key:
```bash
mcp-cli call atlassian/jira_get_all_projects '{}'
```

Store the project key (e.g., "PROJ") for creating new issues.

### Step 3: Ensure TACT Label Exists

Jira labels are created on-the-fly. Use the configured label name:
`tag = tact.tag ?? "TACT"`.

Check if any issues already use the label:
```bash
mcp-cli call atlassian/jira_search '{"jql": "project = PROJ AND labels = <tag>", "max_results": 1}'
```

If no issues found with TACT label, the label will be created automatically when the first issue is synced.

Note: Unlike Linear, Jira labels are created on-the-fly when assigning them to issues.

### Step 4: Read Task Master Tasks

Read the tasks file:
```
.taskmaster/tasks/tasks.json
```

Structure:
```json
{
  "master": {
    "tasks": [
      {
        "id": "1",
        "title": "Task Title",
        "description": "Task description",
        "status": "pending",
        "priority": "high",
        "jiraIssueId": null,
        "jiraKey": null
      }
    ]
  }
}
```

### Step 5: Sync Each Task

For each task:

**If `jiraIssueId` is missing or null (new task):**

```bash
mcp-cli call atlassian/jira_create_issue - <<'EOF'
{
  "project_key": "PROJ",
  "summary": "<task.title>",
  "description": "<task.description + task.details>",
  "issue_type": "Task",
  "labels": ["<tag>"]
}
EOF
```

Extract `id` and `key` from response and store in task:
- `jiraIssueId`: The numeric issue ID
- `jiraKey`: The human-readable key (e.g., "PROJ-42")

**If `jiraIssueId` exists (update existing):**

First, get available transitions:
```bash
mcp-cli call atlassian/jira_get_transitions '{"issue_key": "<task.jiraKey>"}'
```

Find the transition matching the target status, then execute:
```bash
mcp-cli call atlassian/jira_transition_issue - <<'EOF'
{
  "issue_key": "<task.jiraKey>",
  "transition": "<transition-name-or-id>"
}
EOF
```

### Step 6: Save Updated Tasks

Write the updated tasks back to `.taskmaster/tasks/tasks.json` with the new `jiraIssueId` and `jiraKey` fields.

## Single Task Sync (Status Change)

When agent changes task status via Task Master:

1. Read specific task from tasks.json
2. Determine target Jira status from Task Master status
3. If task has `jiraKey`:
   - Fetch available transitions: `jira_get_transitions`
   - Find matching transition
   - Execute transition: `jira_transition_issue`
4. If task lacks `jiraKey`:
   - Create new issue: `jira_create_issue`
   - Store returned `jiraIssueId` and `jiraKey`
5. Save task back to tasks.json

## Multi-Step Transitions

Some workflows don't allow direct transitions. Handle this gracefully:

```
Current: To Do
Target: Done
Available transitions: ["Start Progress"]

Action: Execute "Start Progress" first, then retry "Done"
```

Algorithm:
1. Get transitions from current state
2. If target transition not available:
   - Execute intermediate transition (e.g., "Start Progress")
   - Get transitions from new state
   - Execute target transition
3. Maximum 2 intermediate transitions to prevent loops

## Subtask Handling

Subtasks can be synced as Jira sub-tasks:

```bash
mcp-cli call atlassian/jira_create_issue - <<'EOF'
{
  "project_key": "PROJ",
  "summary": "<subtask.title>",
  "description": "<subtask.description>",
  "issue_type": "Sub-task",
  "parent_key": "<parent-task-jiraKey>",
  "labels": ["TACT"]
}
EOF
```

Note: The parent task must be synced first to obtain its `jiraKey`.

## Error Handling

**Jira API Error:**
- Log the error
- Retry once after 2 seconds
- If still failing, inform user and skip task

**Transition Not Available:**
- Log current state and available transitions
- Suggest alternative path to user
- Do not fail silently

**Issue Not Found (deleted in Jira):**
- Clear `jiraIssueId` and `jiraKey` from task
- Create new issue on next sync

**Label Assignment Fails:**
- Continue without label (non-critical)
- Log warning

**Rate Limiting:**
- Atlassian Cloud has rate limits
- Implement exponential backoff
- Pause between bulk operations

## Sync Summary Output

After sync, output summary:
```
Jira Sync Complete:
- Created: 3 issues
- Transitioned: 5 issues
- Skipped: 1 (transition not available)
- Total processed: 9 tasks

Issues needing attention:
- Task 4: Cannot transition PROJ-15 from "To Do" to "Done" directly
```

## Bidirectional Sync Considerations

Currently, this skill performs one-way sync (Task Master -> Jira).

For bidirectional sync, consider:
- Polling Jira for status changes
- Webhook integration (requires server setup)
- Conflict resolution when both systems have changes

This is not implemented but could be added as a future enhancement.
