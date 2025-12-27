Start Task and Sync to Jira

Arguments: $ARGUMENTS (task ID)

Mark a Task Master task as in-progress AND transition the corresponding Jira issue.

## Steps

0. **Optional `.tact` config**:
   - If `./.tact/config.toml` exists, load it and apply defaults.
   - If invalid, stop and report a clear error pointing at `./.tact/config.toml`.

1. **Set task status in Task Master**:
```bash
task-master set-status --id=$ARGUMENTS --status=in-progress
```

2. **Verify Jira connection**:
```bash
mcp-cli call atlassian/jira_get_all_projects '{}'
```
If not connected, warn but continue (Task Master status was already changed).

3. **Read updated task** from `.taskmaster/tasks/tasks.json`

4. **Determine Jira project key** (only needed if creating a new issue):
   - If the task already has `jiraKey`, use it.
   - Else, if any other tasks have `jiraKey`, infer the project key from `<KEY>-<num>`.
   - Else, ask the user which Jira project key to use (e.g., `PROJ`).

5. **Ensure Jira issue exists**:
   - If task has no `jiraKey`: create an issue with label `<tag>`:
```bash
mcp-cli call atlassian/jira_create_issue - <<'EOF'
{
  "project_key": "PROJ",
  "summary": "<task.title>",
  "description": "<task.description + optional details>",
  "issue_type": "Task",
  "labels": ["<tag>"]
}
EOF
```
   - Store `jiraIssueId` and `jiraKey` back into the task.

6. **Transition Jira issue to "In Progress"**:
   - Get current issue status:
```bash
mcp-cli call atlassian/jira_get_issue '{"issue_key": "<task.jiraKey>"}'
```
   - If already "In Progress" (case-insensitive), skip.
   - Else, fetch transitions and execute the best match:
```bash
mcp-cli call atlassian/jira_get_transitions '{"issue_key": "<task.jiraKey>"}'
mcp-cli call atlassian/jira_transition_issue - <<'EOF'
{
  "issue_key": "<task.jiraKey>",
  "transition": "<transition-id-or-name>"
}
EOF
```
   - Selection rule: prefer a transition whose `to.name` is "In Progress"; fallback to transition name matching "progress"/"start".
   - If no suitable transition exists, report available transitions and warn that manual workflow changes may be required.

7. **Save updated tasks** back to `.taskmaster/tasks/tasks.json`

8. **Report**:
   - "Task $ARGUMENTS marked as in-progress"
   - "Synced to Jira: <jiraKey> (In Progress)"
