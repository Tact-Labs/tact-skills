Sync Single Task to Jira

Arguments: $ARGUMENTS (task ID, e.g., "1" or "1.2")

Sync a specific Task Master task to Jira (create issue if missing, then transition to match Task Master status).

## Steps

0. **Optional `.tact` config**:
   - If `./.tact/config.toml` exists, load it and apply defaults.
   - If invalid, stop and report a clear error pointing at `./.tact/config.toml`.

1. **Verify Jira connection**:
```bash
mcp-cli call atlassian/jira_get_all_projects '{}'
```

2. **Read task** from `.taskmaster/tasks/tasks.json` with ID `$ARGUMENTS`

3. **Determine Jira project key** (only needed if creating a new issue):
   - If task already has `jiraKey`, use it.
   - Else infer from any existing `jiraKey` in tasks, or ask the user for a project key (e.g., `PROJ`).

4. **Create or update Jira issue**:
   - If task has no `jiraKey`:
     - If task is a subtask (ID contains `.`) and its parent task has `jiraKey`, create as Jira "Sub-task" with `parent_key`.
     - Else create as Jira "Task".
     - Always include label `<tag>` (default: "TACT").
   - Store returned `jiraIssueId` and `jiraKey` in the task.

5. **Map Task Master status to Jira target status**:
   - `pending` / `deferred` -> "To Do" / "Open"
   - `in-progress` -> "In Progress"
   - `review` -> "In Review" (fallback to "In Progress")
   - `done` -> "Done" / "Resolved"
   - `cancelled` -> "Cancelled" / "Won't Do"

6. **Transition Jira issue if needed**:
   - Fetch current status via `jira_get_issue`; if already matches the target, skip.
   - Fetch transitions via `jira_get_transitions`, pick the best match, and execute via `jira_transition_issue`.
   - If direct transition is unavailable, attempt a 2-step path (max 2 transitions) and otherwise report available transitions.

7. **Save updated tasks** back to `.taskmaster/tasks/tasks.json`

8. **Report**: "Task $ARGUMENTS synced to Jira as <jiraKey>"
