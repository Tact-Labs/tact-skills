Fetch Backlog/Todo from Linear (All)

List Linear issues in backlog/todo states (optionally scoped to a project). Do not modify Task Master files; only return a preview list.

## Steps

0. **Optional `.tact` config**:
   - If `./.tact/config.toml` exists, load it and apply defaults.
   - If invalid, stop and report a clear error pointing at `./.tact/config.toml`.
   - Resolve:
     - `team = linear.team ?? (prompt or infer)`
     - `project = linear.project ?? null`
     - `backlog_states = filters.linear.backlog_states ?? ["Backlog", "Todo"]`

1. **Verify Linear connection**:
```bash
mcp-cli call linear/list_teams '{}'
```

2. **Resolve team**:
   - If `linear.team` is configured, use it (team name or ID).
   - Else if exactly one team exists, use it.
   - Else prompt the user to choose a team.

3. **Resolve optional project scope**:
   - If `linear.project` is configured, use it (project name or ID).
   - Else ask the user if they want to limit results to a project.
   - If yes:
```bash
mcp-cli call linear/list_projects '{"team": "<team>", "includeArchived": false}'
```
     Pick the project and store `project`.

4. **Resolve backlog/todo states to IDs**:
```bash
mcp-cli call linear/list_issue_statuses '{"team": "<team>"}'
```
   - Prefer matching by name (case-insensitive) against `backlog_states`.
   - If none match, fall back to all states whose type is `backlog` or `unstarted`.
   - Collect `stateIds = [ ... ]`.

5. **Fetch issues for each backlog/todo state (handle pagination)**:
   - For each `stateId` in `stateIds`, page through:
```bash
mcp-cli call linear/list_issues '{"team":"<team>","state":"<stateId>","project":"<optional-project>","includeArchived":false,"orderBy":"updatedAt","limit":100}'
```
   - If a page returns 100 items, set `after` to the last returned issue `id` and continue:
```bash
mcp-cli call linear/list_issues '{"team":"<team>","state":"<stateId>","project":"<optional-project>","includeArchived":false,"orderBy":"updatedAt","limit":100,"after":"<last-issue-id>"}'
```
   - De-duplicate by issue `id` across state queries.

6. **Return a Task Master preview list** (do not write `.taskmaster/tasks/tasks.json`):
   - For each issue, include:
     - `identifier` (or `id` if identifier missing)
     - `title`
     - `state.name`
     - `assignee.name` (or `Unassigned`)
     - `taskMasterPreviewStatus = "pending"` (backlog/todo items)
     - `url` if available
   - Report totals: `N` issues returned, team + optional project used.
