# Sync Workflow Reference

## Complete Sync Workflow

### Step 0: Load Optional `.tact` Config

If `./.tact/config.toml` exists:

1. Read and parse it as TOML
2. Validate types (e.g., `tact.assign_to_self` must be a boolean)
3. Resolve defaults:
   - `tag = tact.tag ?? "TACT"`
   - `team = linear.team ?? (prompt or infer)`
   - `project = linear.project ?? null`

If the file exists but is invalid, stop and report a clear error pointing at `./.tact/config.toml`.

### Step 1: Verify Linear Connection

```bash
mcp-cli call plugin_linear_linear/list_teams '{}'
```

Expected response includes team data. Extract and store the team name/ID.

If no teams returned, inform user:
"Linear workspace not connected. Please configure the Linear MCP plugin."

### Step 2: Cache Workflow States

Fetch and cache the team's workflow states:

```bash
mcp-cli call plugin_linear_linear/list_issue_statuses '{"team": "<team-name>"}'
```

Create a lookup map:
```
Backlog -> state-id-1
In Progress -> state-id-2
In Review -> state-id-3
Done -> state-id-4
Canceled -> state-id-5
```

### Step 3: Ensure TACT Label

Check for existing label:
```bash
mcp-cli call plugin_linear_linear/list_issue_labels '{"name": "<tag>"}'
```

If not found, create:
```bash
mcp-cli call plugin_linear_linear/create_issue_label '{"name": "<tag>", "color": "#6366F1", "description": "Task synced from Task Master via TACT"}'
```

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
        "linearIssueId": null,
        "linearIdentifier": null
      }
    ]
  }
}
```

### Step 5: Sync Each Task

For each task:

**If `linearIssueId` is missing or null (new task):**

```bash
mcp-cli call plugin_linear_linear/create_issue - <<'EOF'
{
  "title": "<task.title>",
  "description": "<task.description + task.details>",
  "team": "<team-name>",
  "labels": ["TACT"],
  "state": "<mapped-state-name>"
}
EOF
```

Extract `id` and `identifier` from response and store in task.

**If `linearIssueId` exists (update existing):**

```bash
mcp-cli call plugin_linear_linear/update_issue - <<'EOF'
{
  "id": "<task.linearIssueId>",
  "state": "<mapped-state-name>"
}
EOF
```

### Step 6: Save Updated Tasks

Write the updated tasks back to `.taskmaster/tasks/tasks.json` with the new `linearIssueId` and `linearIdentifier` fields.

## Single Task Sync (Status Change)

When agent changes task status via Task Master:

1. Read specific task from tasks.json
2. Map new status to Linear state
3. If task has `linearIssueId`:
   - Update issue state in Linear
4. If task lacks `linearIssueId`:
   - Create new issue in Linear
   - Store returned `linearIssueId` and `linearIdentifier`
5. Save task back to tasks.json

## Subtask Handling

Subtasks can be synced as sub-issues in Linear:

```bash
mcp-cli call plugin_linear_linear/create_issue - <<'EOF'
{
  "title": "<subtask.title>",
  "description": "<subtask.description>",
  "team": "<team-name>",
  "labels": ["TACT"],
  "parentId": "<parent-task-linearIssueId>"
}
EOF
```

## Error Handling

**Linear API Error:**
- Log the error
- Retry once after 2 seconds
- If still failing, inform user and skip task

**Task Not Found:**
- Create new issue (treat as new sync)

**Label Creation Fails:**
- Continue without label (non-critical)
- Log warning

## Sync Summary Output

After sync, output summary:
```
Linear Sync Complete:
- Created: 3 issues
- Updated: 5 issues
- Skipped: 0 (errors)
- Total synced: 8 tasks
```
