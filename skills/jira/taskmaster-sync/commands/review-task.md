Review Task and Sync to Jira

Arguments: $ARGUMENTS (task ID)

Mark a Task Master task as review AND transition the corresponding Jira issue.

## Steps

0. **Optional `.tact` config**:
   - If `./.tact/config.toml` exists, load it and apply defaults.
   - If invalid, stop and report a clear error pointing at `./.tact/config.toml`.

1. **Set task status in Task Master**:
```bash
task-master set-status --id=$ARGUMENTS --status=review
```

2. **Verify Jira connection**:
```bash
mcp-cli call atlassian/jira_get_all_projects '{}'
```
If not connected, warn but continue.

3. **Read updated task** from `.taskmaster/tasks/tasks.json`

4. **Ensure Jira issue exists** (create if missing, store `jiraIssueId` and `jiraKey`)
   - Use the same project-key selection rules as `/start-task`.

5. **Transition Jira issue to review**:
   - Preferred target status: "In Review"
   - Fallback target status: "In Progress" (if workflow has no review state)
   - Get current status via `jira_get_issue`; if already in target, skip.
   - Fetch transitions via `jira_get_transitions` and pick a best match:
     - Prefer `to.name` == "In Review"
     - Else match transition name containing "review"
     - Else fall back to `to.name` == "In Progress"
   - Execute with `jira_transition_issue`.

6. **If falling back (no review transition found)**:
   - Add a Jira comment noting the Task Master status:
```bash
mcp-cli call atlassian/jira_add_comment - <<'EOF'
{
  "issue_key": "<task.jiraKey>",
  "comment": "Task Master status set to review; no Jira 'In Review' transition found, left in closest state."
}
EOF
```

7. **Save updated tasks** back to `.taskmaster/tasks/tasks.json`

8. **Report**:
   - "Task $ARGUMENTS marked as review"
   - "Synced to Jira: <jiraKey> (<target-status>)"
