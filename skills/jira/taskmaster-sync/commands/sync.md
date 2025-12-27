Sync Task Master to Jira

Sync all Task Master tasks to the connected Jira workspace (label `TACT`) using workflow transitions.

## Optional `.tact` Config

If `./.tact/config.toml` exists, load it and apply defaults:
- `tag = tact.tag ?? "TACT"`
- `project_key = jira.project_key ?? (prompt or infer)`
- `issue_type = jira.issue_type ?? "Task"`

If the config exists but is invalid, stop and report a clear error pointing at `./.tact/config.toml`.

## Prerequisites Check

First verify Jira connection:
```bash
mcp-cli call atlassian/jira_get_all_projects '{}'
```

If no projects returned, inform user: "Jira workspace not connected. Please configure the Jira MCP plugin."

## Sync Workflow

1. **Select a Jira project key** for new issues:
   - If any tasks already have `jiraKey`, infer the project key from `<KEY>-<num>`.
   - Else ask the user which project key to use (e.g., `PROJ`).

2. **Read tasks** from `.taskmaster/tasks/tasks.json`

3. **For each task in `master.tasks`**:
   - If task has no `jiraKey`:
     - Create a Jira issue (type "Task" or "Sub-task" when parent is known), with label `<tag>`.
     - Store returned `jiraIssueId` and `jiraKey` in the task.
   - Determine target Jira status from Task Master status (see `/sync-task` mapping).
   - Get current Jira status via:
```bash
mcp-cli call atlassian/jira_get_issue '{"issue_key": "<task.jiraKey>"}'
```
   - If already matches target, skip.
   - Else fetch transitions and execute best match:
```bash
mcp-cli call atlassian/jira_get_transitions '{"issue_key": "<task.jiraKey>"}'
mcp-cli call atlassian/jira_transition_issue '{"issue_key": "<task.jiraKey>", "transition": "<transition-id-or-name>"}'
```
   - If direct transition is unavailable, attempt a short multi-step path (max 2 transitions) and otherwise record as skipped with available options.

4. **Save updated tasks** back to `.taskmaster/tasks/tasks.json`

5. **Report summary**: Created X, Transitioned Y, Skipped Z, Total N processed.
