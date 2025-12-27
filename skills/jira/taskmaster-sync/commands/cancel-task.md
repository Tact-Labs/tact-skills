Cancel Task and Sync to Jira

Arguments: $ARGUMENTS (task ID)

Mark a Task Master task as cancelled AND transition the corresponding Jira issue.

## Steps

0. **Optional `.tact` config**:
   - If `./.tact/config.toml` exists, load it and apply defaults.
   - If invalid, stop and report a clear error pointing at `./.tact/config.toml`.

1. **Set task status in Task Master**:
```bash
task-master set-status --id=$ARGUMENTS --status=cancelled
```

2. **Verify Jira connection**:
```bash
mcp-cli call atlassian/jira_get_all_projects '{}'
```
If not connected, warn but continue.

3. **Read updated task** from `.taskmaster/tasks/tasks.json`

4. **Ensure Jira issue exists** (create if missing, store `jiraIssueId` and `jiraKey`)
   - Use the same project-key selection rules as `/start-task`.

5. **Transition Jira issue to "Cancelled" / "Won't Do"**:
   - Get current status via `jira_get_issue`; if already cancelled-ish, skip.
   - Fetch transitions via `jira_get_transitions`.
   - Prefer a transition whose `to.name` matches "Cancelled" or "Won't Do".
   - Fallback: transition name matching "cancel", "won't do", "won't fix".
   - Execute with `jira_transition_issue`.
   - If unavailable, report available transitions and skip without failing the entire command.

6. **Save updated tasks** back to `.taskmaster/tasks/tasks.json`

7. **Report**:
   - "Task $ARGUMENTS marked as cancelled"
   - "Synced to Jira: <jiraKey> (Cancelled)"
