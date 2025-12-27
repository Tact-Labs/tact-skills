Sync Task Master to Linear

Sync all Task Master tasks to the connected Linear workspace with TACT label.

## Optional `.tact` Config

If `./.tact/config.toml` exists, load it and apply defaults:
- `tag = tact.tag ?? "TACT"`
- `team = linear.team ?? (prompt or infer)`
- `project = linear.project ?? null`

If the config exists but is invalid, stop and report a clear error pointing at `./.tact/config.toml`.

## Prerequisites Check

First verify Linear connection:
```bash
mcp-cli call plugin_linear_linear/list_teams '{}'
```

If no teams returned, inform user: "Linear workspace not connected. Please configure the Linear MCP plugin."

## Sync Workflow

1. **Get team name** from the list_teams response

2. **Get workflow states**:
```bash
mcp-cli call plugin_linear_linear/list_issue_statuses '{"team": "<team-name>"}'
```

3. **Ensure TACT label exists**:
```bash
mcp-cli call plugin_linear_linear/list_issue_labels '{"name": "<tag>"}'
```
If not found:
```bash
mcp-cli call plugin_linear_linear/create_issue_label '{"name": "<tag>", "color": "#6366F1", "description": "Task synced from Task Master via TACT"}'
```

4. **Read tasks** from `.taskmaster/tasks/tasks.json`

5. **For each task in master.tasks**:
   - Map status: pending->Backlog, in-progress->In Progress, done->Done, review->In Review, cancelled->Canceled
   - If task has no `linearIssueId`: create issue with title, description+details, TACT label, and mapped state
   - If task has `linearIssueId`: update issue state only
   - Store returned `linearIssueId` and `linearIdentifier` in task

6. **Save updated tasks** back to `.taskmaster/tasks/tasks.json`

7. **Report summary**: Created X, Updated Y, Total Z tasks synced
