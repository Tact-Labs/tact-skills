Fetch Backlog/To Do from Asana (All)

List Asana tasks that are in "backlog"/"To Do" sections (and not completed). Do not modify Task Master files; only return a preview list.

## Steps

0. **Optional `.tact` config**:
   - If `./.tact/config.toml` exists, load it and apply defaults.
   - If invalid, stop and report a clear error pointing at `./.tact/config.toml`.
   - Resolve:
     - `workspace = asana.workspace ?? (prompt or infer)`
     - `project = asana.project ?? (prompt or infer)`
     - `todo_sections = filters.asana.todo_sections ?? ["To Do", "Backlog"]`

1. **Verify Asana connection**:
```bash
mcp-cli call asana/list_workspaces '{}'
```

2. **Resolve workspace + project**:
   - If configured in `.tact/config.toml`, use those.
   - Else prompt the user, using `asana/list_projects` for the chosen workspace.

3. **Resolve "To Do"/Backlog sections**:
```bash
mcp-cli call asana/list_sections '{"project": "<project-gid>"}'
```
   - Match section names (case-insensitive) against `todo_sections`.
   - Collect `sectionGids = [ ... ]`.

4. **Fetch tasks in each section (handle pagination)**:
   - Prefer a section-based listing tool if available (varies by MCP server). Use one of:
     - `asana/list_tasks` with `section`
     - `asana/list_tasks_for_section`
     - `asana/get_section_tasks`
   - Filter for `completed = false`.
   - If the server only supports project-based listing, list tasks in the project and filter by section membership client-side.
   - If the response is paginated (e.g., `next_page.offset`), continue until exhausted.

5. **Return a Task Master preview list** (do not write `.taskmaster/tasks/tasks.json`):
   - For each task, include:
     - `gid`
     - `name`
     - `section.name`
     - `assignee.name` (or `Unassigned`)
     - `taskMasterPreviewStatus = "pending"` (backlog/todo items)
     - `url` if available
   - Report totals + workspace/project used.

