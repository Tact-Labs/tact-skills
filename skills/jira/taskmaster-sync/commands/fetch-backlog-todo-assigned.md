Fetch Backlog/To Do from Jira (Assigned to Me)

List Jira issues that are in backlog/"To Do" and assigned to the current user. Do not modify Task Master files; only return a preview list.

## Steps

0. **Optional `.tact` config**:
   - If `./.tact/config.toml` exists, load it and apply defaults.
   - If invalid, stop and report a clear error pointing at `./.tact/config.toml`.
   - Note: if `tact.assign_to_self = true`, this assigned-only mode is usually the default preference.

1. **Verify Jira connection**:
```bash
mcp-cli call atlassian/jira_get_all_projects '{}'
```

2. **Resolve project key** exactly like `/fetch-backlog-todo`.

3. **Build JQL**:
   - Start from the backlog/todo JQL in `/fetch-backlog-todo`, then add:
     - `AND assignee = currentUser()`

4. **Search with pagination**:
   - Same paging approach as `/fetch-backlog-todo`.

5. **Return a Task Master preview list**:
   - Same output fields as `/fetch-backlog-todo`.

