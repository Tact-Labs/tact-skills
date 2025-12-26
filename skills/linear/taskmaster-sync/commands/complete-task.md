Complete Task and Sync to Linear

Arguments: $ARGUMENTS (task ID)

Mark a Task Master task as done AND sync to Linear "Done".

## Steps

1. **Set task status in Task Master**:
```bash
task-master set-status --id=$ARGUMENTS --status=done
```

2. **Verify Linear connection**:
```bash
mcp-cli call plugin_linear_linear/list_teams '{}'
```
If not connected, warn but continue.

3. **Read updated task** from `.taskmaster/tasks/tasks.json`

4. **Sync to Linear**:
   - If task has no `linearIssueId`: create issue with state "Done"
   - If task has `linearIssueId`: update issue state to "Done"

5. **Update task** with `linearIssueId` and `linearIdentifier` if new

6. **Report**:
   - "Task $ARGUMENTS marked as done"
   - "Synced to Linear: <identifier> (Done)"
