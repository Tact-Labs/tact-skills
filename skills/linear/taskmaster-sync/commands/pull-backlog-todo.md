Pull Backlog/Todo from Linear into Task Master (All)

Fetch Linear issues in backlog/todo states and create new Task Master tasks for any items not already present. De-duplicate using `linearIssueId` / `linearIdentifier` metadata.

## Steps

0. **Optional `.tact` config**:
   - If `./.tact/config.toml` exists, load it and apply defaults.
   - If invalid, stop and report a clear error pointing at `./.tact/config.toml`.
   - Resolve:
     - `team = linear.team ?? (prompt or infer)`
     - `project = linear.project ?? null`
     - `backlog_states = filters.linear.backlog_states ?? ["Backlog", "Todo"]`
   - Notes:
     - `tact.assign_to_self` affects which command you should prefer (`/pull-backlog-todo-assigned` vs this all-items command).
     - `tact.tag` is used by sync commands when creating new Linear issues; pulled issues already exist and will be updated in-place later.

1. **Verify Linear connection**:
```bash
mcp-cli call linear/list_teams '{}'
```

2. **Resolve team / optional project / backlog states** exactly like `/fetch-backlog-todo`.

3. **Fetch backlog/todo issues (handle pagination)**:
   - Same query + pagination rules as `/fetch-backlog-todo`.

4. **Read Task Master tasks** from `./.taskmaster/tasks/tasks.json`:
   - Identify the writable tasks array:
     - Prefer `master.tasks` if present
     - Else use top-level `tasks` if present
   - Build a de-dupe set of existing Linear items:
     - `existingLinearIssueIds = set(task.linearIssueId for all tasks where present)`
     - `existingLinearIdentifiers = set(task.linearIdentifier for all tasks where present)`

5. **Create new Task Master tasks for missing items**:
   - Determine `nextId = (max integer task.id) + 1` (top-level tasks only; ignore dotted subtask IDs like `1.2`).
   - For each fetched Linear issue:
     - If `issue.id` in `existingLinearIssueIds` OR `issue.identifier` in `existingLinearIdentifiers`, skip (already imported).
     - Else append a new Task Master task (status `pending`) with:
       - `id = String(nextId)` then increment `nextId`
       - `title = issue.title`
       - `description` containing at least: `Linear: <identifier>` and the `url` (if available)
       - `details` containing: current Linear state name + assignee (or `Unassigned`)
       - `status = "pending"`, `priority = "medium"`, `dependencies = []`, `subtasks = []`
       - `linearIssueId = issue.id`, `linearIdentifier = issue.identifier`
       - `updatedAt = <now ISO timestamp>`
   - If the file has `master.metadata`, update `lastModified`, `taskCount`, and `completedCount`.

6. **Optional: regenerate Task Master files**:
```bash
task-master generate
```

7. **Report**:
   - Total fetched, created, skipped (duplicates)
   - For created tasks: list `Task Master id -> Linear identifier`

