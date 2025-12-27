Pull Backlog/To Do from Jira into Task Master (All)

Fetch Jira issues in backlog/"To Do" and create new Task Master tasks for any items not already present. De-duplicate using `jiraKey` / `jiraIssueId` metadata.

## Steps

0. **Optional `.tact` config**:
   - If `./.tact/config.toml` exists, load it and apply defaults.
   - If invalid, stop and report a clear error pointing at `./.tact/config.toml`.
   - Resolve:
     - `project_key = jira.project_key ?? (prompt or infer)`
     - Optional overrides:
       - `todo_statuses = filters.jira.todo_statuses ?? null`
       - `extra_jql = filters.jira.extra_jql ?? null`
   - Notes:
     - `tact.assign_to_self` affects which command you should prefer (`/pull-backlog-todo-assigned` vs this all-items command).
     - `tact.tag` is used by sync commands when creating new Jira issues; pulled issues already exist and will be updated in-place later.

1. **Verify Jira connection**:
```bash
mcp-cli call atlassian/jira_get_all_projects '{}'
```

2. **Resolve project key / build JQL / search with pagination** exactly like `/fetch-backlog-todo`.

3. **Read Task Master tasks** from `./.taskmaster/tasks/tasks.json`:
   - Identify the writable tasks array:
     - Prefer `master.tasks` if present
     - Else use top-level `tasks` if present
   - Build a de-dupe set of existing Jira items:
     - `existingJiraKeys = set(task.jiraKey for all tasks where present)`
     - `existingJiraIssueIds = set(task.jiraIssueId for all tasks where present)`

4. **Create new Task Master tasks for missing items**:
   - Determine `nextId = (max integer task.id) + 1` (top-level tasks only; ignore dotted subtask IDs like `1.2`).
   - For each fetched Jira issue:
     - If `issue.key` in `existingJiraKeys` OR `issue.id` in `existingJiraIssueIds`, skip (already imported).
     - Else append a new Task Master task (status `pending`) with:
       - `id = String(nextId)` then increment `nextId`
       - `title = issue.fields.summary` (or best available summary field)
       - `description` containing at least: `Jira: <key>` and the `url` (if available)
       - `details` containing: current Jira status name + assignee (or `Unassigned`)
       - `status = "pending"`, `priority = "medium"`, `dependencies = []`, `subtasks = []`
       - `jiraIssueId = issue.id`, `jiraKey = issue.key`
       - `updatedAt = <now ISO timestamp>`
   - If the file has `master.metadata`, update `lastModified`, `taskCount`, and `completedCount`.

5. **Optional: regenerate Task Master files**:
```bash
task-master generate
```

6. **Report**:
   - Total fetched, created, skipped (duplicates)
   - For created tasks: list `Task Master id -> Jira key`

