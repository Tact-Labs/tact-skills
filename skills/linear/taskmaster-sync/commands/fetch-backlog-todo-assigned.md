Fetch Backlog/Todo from Linear (Assigned to Me)

List Linear issues in backlog/todo states that are assigned to the current user. Do not modify Task Master files; only return a preview list.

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

3. **Fetch assigned issues (handle pagination)**:
   - For each backlog/todo state ID, page through:
```bash
mcp-cli call linear/list_issues '{"team":"<team>","state":"<stateId>","assignee":"me","project":"<optional-project>","includeArchived":false,"orderBy":"updatedAt","limit":100}'
```
   - If a page returns 100 items, set `after` to the last returned issue `id` and continue.
   - De-duplicate by issue `id` across state queries.

4. **Return a Task Master preview list**:
   - Same output fields as `/fetch-backlog-todo`.

