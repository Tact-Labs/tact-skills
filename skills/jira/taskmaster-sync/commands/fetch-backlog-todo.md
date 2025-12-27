Fetch Backlog/To Do from Jira (All)

List Jira issues that are in a backlog/"To Do" status (status category "To Do" by default). Do not modify Task Master files; only return a preview list.

## Steps

0. **Optional `.tact` config**:
   - If `./.tact/config.toml` exists, load it and apply defaults.
   - If invalid, stop and report a clear error pointing at `./.tact/config.toml`.
   - Resolve:
     - `project_key = jira.project_key ?? (prompt or infer)`
     - Optional overrides:
       - `todo_statuses = filters.jira.todo_statuses ?? null`
       - `extra_jql = filters.jira.extra_jql ?? null`

1. **Verify Jira connection**:
```bash
mcp-cli call atlassian/jira_get_all_projects '{}'
```

2. **Resolve project key**:
   - If `jira.project_key` is configured, use it.
   - Else prompt the user to choose a project key.

3. **Build the JQL for backlog/todo**:
   - Default:
     - `project = <project_key> AND statusCategory = "To Do" AND resolution = Unresolved`
   - If `todo_statuses` is set, prefer:
     - `project = <project_key> AND status in ("...") AND resolution = Unresolved`
   - If `extra_jql` is set, append it with `AND (...)`.
   - Optional (Jira Software backlog-only): add `AND sprint is EMPTY` if the user requests it.

4. **Search with pagination**:
```bash
mcp-cli call atlassian/jira_search '{"jql":"<jql>","start_at":0,"max_results":50}'
```
   - While the response returns `max_results` issues, increment `start_at += <count>` and repeat.

5. **Return a Task Master preview list** (do not write `.taskmaster/tasks/tasks.json`):
   - For each issue, include:
     - `key` (e.g., `PROJ-123`)
     - `summary`
     - `status.name` (+ status category if available)
     - `assignee.displayName` (or `Unassigned`)
     - `taskMasterPreviewStatus = "pending"` (backlog/todo items)
     - `url` if available
   - Report totals + project used.

