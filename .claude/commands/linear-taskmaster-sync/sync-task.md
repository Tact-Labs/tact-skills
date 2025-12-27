Sync Single Task to Linear

Arguments: $ARGUMENTS (task ID, e.g., "1" or "1.2")

Sync a specific Task Master task to Linear.

## Steps

0. **Optional `.tact` config**:
   - If `./.tact/config.toml` exists, load it and apply defaults.
   - If invalid, stop and report a clear error pointing at `./.tact/config.toml`.

1. **Verify Linear connection**:
```bash
mcp-cli call plugin_linear_linear/list_teams '{}'
```

2. **Read task** from `.taskmaster/tasks/tasks.json` with ID $ARGUMENTS

3. **Get workflow states**:
```bash
mcp-cli call plugin_linear_linear/list_issue_statuses '{"team": "<team-name>"}'
```

4. **Map task status to Linear state**:
   - pending -> Backlog
   - in-progress -> In Progress
   - done -> Done
   - review -> In Review
   - deferred -> Backlog
   - cancelled -> Canceled

5. **Sync to Linear**:
   - If no `linearIssueId`: create issue with configured label/tag (default: "TACT"); include `assignee: "me"` when `tact.assign_to_self = true`; include `project` when configured
   - If has `linearIssueId`: update issue state

6. **Update task** in tasks.json with `linearIssueId` and `linearIdentifier`

7. **Report**: "Task $ARGUMENTS synced to Linear as <identifier>"
