Pull Backlog/To Do from Asana into Task Master (All)

Fetch Asana tasks in "To Do"/backlog sections (and not completed) and create new Task Master tasks for any items not already present. De-duplicate using `asanaTaskGid` metadata.

## Steps

0. **Optional `.tact` config**:
   - If `./.tact/config.toml` exists, load it and apply defaults.
   - If invalid, stop and report a clear error pointing at `./.tact/config.toml`.
   - Resolve:
     - `workspace = asana.workspace ?? (prompt or infer)`
     - `project = asana.project ?? (prompt or infer)`
     - `todo_sections = filters.asana.todo_sections ?? ["To Do", "Backlog"]`
   - Notes:
     - `tact.assign_to_self` affects which command you should prefer (`/pull-backlog-todo-assigned` vs this all-items command).
     - Asana tag tools may not be available in the current MCP server; treat `tact.tag` as best-effort only.

1. **Verify Asana connection**:
```bash
mcp-cli call asana/list_workspaces '{}'
```

2. **Resolve workspace + project / sections / tasks with pagination** exactly like `/fetch-backlog-todo`.

3. **Read Task Master tasks** from `./.taskmaster/tasks/tasks.json`:
   - Identify the writable tasks array:
     - Prefer `master.tasks` if present
     - Else use top-level `tasks` if present
   - Build a de-dupe set of existing Asana items:
     - `existingAsanaTaskGids = set(task.asanaTaskGid for all tasks where present)`

4. **Create new Task Master tasks for missing items**:
   - Determine `nextId = (max integer task.id) + 1` (top-level tasks only; ignore dotted subtask IDs like `1.2`).
   - For each fetched Asana task:
     - If `task.gid` in `existingAsanaTaskGids`, skip (already imported).
     - Else append a new Task Master task (status `pending`) with:
       - `id = String(nextId)` then increment `nextId`
       - `title = task.name`
       - `description` containing at least: `Asana: <gid>` and the `url` (if available)
       - `details` containing: section name + assignee (or `Unassigned`)
       - `status = "pending"`, `priority = "medium"`, `dependencies = []`, `subtasks = []`
       - `asanaTaskGid = task.gid`, `asanaProjectGid = <project-gid>`
       - `updatedAt = <now ISO timestamp>`
   - If the file has `master.metadata`, update `lastModified`, `taskCount`, and `completedCount`.

5. **Optional: regenerate Task Master files**:
```bash
task-master generate
```

6. **Report**:
   - Total fetched, created, skipped (duplicates)
   - For created tasks: list `Task Master id -> Asana gid`

