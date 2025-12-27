Pull Backlog/Todo from Linear into Task Master (Assigned to Me)

Fetch Linear issues in backlog/todo states that are assigned to the current user and create new Task Master tasks for any items not already present. De-duplicate using `linearIssueId` / `linearIdentifier` metadata.

## Steps

0. **Optional `.tact` config**:
   - If `./.tact/config.toml` exists, load it and apply defaults.
   - If invalid, stop and report a clear error pointing at `./.tact/config.toml`.
   - Note: if `tact.assign_to_self = true`, this assigned-only mode is usually the default preference.

1. **Verify Linear connection**:
```bash
mcp-cli call linear/list_teams '{}'
```

2. **Resolve team / optional project / backlog states** exactly like `/fetch-backlog-todo`.

3. **Fetch assigned backlog/todo issues (handle pagination)**:
   - Same query + pagination rules as `/fetch-backlog-todo-assigned`.

4. **Create Task Master tasks**:
   - Same de-duplication + task creation rules as `/pull-backlog-todo`.

5. **Report**:
   - Total fetched, created, skipped (duplicates)
   - For created tasks: list `Task Master id -> Linear identifier`

