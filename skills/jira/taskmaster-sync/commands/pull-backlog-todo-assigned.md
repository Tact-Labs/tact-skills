Pull Backlog/To Do from Jira into Task Master (Assigned to Me)

Fetch Jira issues in backlog/"To Do" that are assigned to the current user and create new Task Master tasks for any items not already present. De-duplicate using `jiraKey` / `jiraIssueId` metadata.

## Steps

0. **Optional `.tact` config**:
   - If `./.tact/config.toml` exists, load it and apply defaults.
   - If invalid, stop and report a clear error pointing at `./.tact/config.toml`.
   - Note: if `tact.assign_to_self = true`, this assigned-only mode is usually the default preference.

1. **Verify Jira connection**:
```bash
mcp-cli call atlassian/jira_get_all_projects '{}'
```

2. **Resolve project key / build JQL / search with pagination**:
   - Same as `/fetch-backlog-todo`, but add:
     - `AND assignee = currentUser()`

3. **Create Task Master tasks**:
   - Same de-duplication + task creation rules as `/pull-backlog-todo`.

4. **Report**:
   - Total fetched, created, skipped (duplicates)
   - For created tasks: list `Task Master id -> Jira key`

