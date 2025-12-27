Cancel Task and Sync to Linear

Arguments: $ARGUMENTS (task ID)

Mark a Task Master task as cancelled AND sync to Linear "Canceled".

## Steps

0. **Optional `.tact` config**:
   - If `./.tact/config.toml` exists, load it and apply defaults.
   - If invalid, stop and report a clear error pointing at `./.tact/config.toml`.

1. **Set task status in Task Master**:
```bash
task-master set-status --id=$ARGUMENTS --status=cancelled
```

2. **Verify Linear connection**:
```bash
mcp-cli call plugin_linear_linear/list_teams '{}'
```
If not connected, warn but continue.

3. **Read updated task** from `.taskmaster/tasks/tasks.json`

4. **Sync to Linear**:
   - If task has no `linearIssueId`: create issue with state "Canceled" and configured label/tag (default: "TACT"); include `assignee: "me"` when `tact.assign_to_self = true`; include `project` when configured
   - If task has `linearIssueId`: update issue state to "Canceled"

5. **Update task** with `linearIssueId` and `linearIdentifier` if new

6. **Report**:
   - "Task $ARGUMENTS marked as cancelled"
   - "Synced to Linear: <identifier> (Canceled)"
