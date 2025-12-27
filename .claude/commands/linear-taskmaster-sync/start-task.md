Start Task and Sync to Linear

Arguments: $ARGUMENTS (task ID)

Mark a Task Master task as in-progress AND sync to Linear "In Progress".

## Steps

0. **Optional `.tact` config**:
   - If `./.tact/config.toml` exists, load it and apply defaults.
   - If invalid, stop and report a clear error pointing at `./.tact/config.toml`.

1. **Set task status in Task Master**:
```bash
task-master set-status --id=$ARGUMENTS --status=in-progress
```

2. **Verify Linear connection**:
```bash
mcp-cli call plugin_linear_linear/list_teams '{}'
```
If not connected, warn but continue (Task Master status was already changed).

3. **Read updated task** from `.taskmaster/tasks/tasks.json`

4. **Ensure label exists** (create if missing):
   - Resolve `tag = tact.tag ?? "TACT"`
   - Ensure `<tag>` label exists in Linear

5. **Sync to Linear**:
   - If task has no `linearIssueId`: create issue with state "In Progress"
   - If task has `linearIssueId`: update issue state to "In Progress"

6. **Update task** with `linearIssueId` and `linearIdentifier`

7. **Report**:
   - "Task $ARGUMENTS marked as in-progress"
   - "Synced to Linear: <identifier> (In Progress)"
