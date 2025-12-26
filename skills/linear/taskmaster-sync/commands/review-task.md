Review Task and Sync to Linear

Arguments: $ARGUMENTS (task ID)

Mark a Task Master task as review AND sync to Linear "In Review".

## Steps

1. **Set task status in Task Master**:
```bash
task-master set-status --id=$ARGUMENTS --status=review
```

2. **Verify Linear connection**:
```bash
mcp-cli call plugin_linear_linear/list_teams '{}'
```
If not connected, warn but continue.

3. **Read updated task** from `.taskmaster/tasks/tasks.json`

4. **Sync to Linear**:
   - If task has no `linearIssueId`: create issue with state "In Review"
   - If task has `linearIssueId`: update issue state to "In Review"
   - If team has no "In Review" state, use "In Progress" as fallback

5. **Update task** with `linearIssueId` and `linearIdentifier` if new

6. **Report**:
   - "Task $ARGUMENTS marked as review"
   - "Synced to Linear: <identifier> (In Review)"
