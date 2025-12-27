Complete Task and Sync to Jira

Arguments: $ARGUMENTS (task ID)

Mark a Task Master task as done AND transition the corresponding Jira issue.

## Steps

0. **Optional `.tact` config**:
   - If `./.tact/config.toml` exists, load it and apply defaults.
   - If invalid, stop and report a clear error pointing at `./.tact/config.toml`.

1. **Set task status in Task Master**:
```bash
task-master set-status --id=$ARGUMENTS --status=done
```

2. **Verify Jira connection**:
```bash
mcp-cli call atlassian/jira_get_all_projects '{}'
```
If not connected, warn but continue.

3. **Read updated task** from `.taskmaster/tasks/tasks.json`

4. **Ensure Jira issue exists** (create if missing, store `jiraIssueId` and `jiraKey`)
   - Use the same project-key selection rules as `/start-task`.

5. **Transition Jira issue to "Done"**:
   - Get current status via `jira_get_issue`; if already "Done"/"Resolved" (case-insensitive), skip.
   - Fetch transitions via `jira_get_transitions`.
   - Prefer a transition whose `to.name` is "Done" (or "Resolved"); fallback to transition name matching "done"/"resolve".
   - If direct transition is unavailable, attempt a 2-step path:
     1) transition to "In Progress" (or equivalent), then
     2) transition to "Done".
   - Execute transitions with `jira_transition_issue`.
   - If no safe path exists, report available transitions and skip without failing the entire command.

6. **Save updated tasks** back to `.taskmaster/tasks/tasks.json`

7. **Report**:
   - "Task $ARGUMENTS marked as done"
   - "Synced to Jira: <jiraKey> (Done)"
