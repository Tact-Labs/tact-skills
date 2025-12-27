Sync Single Task to Asana

Arguments: $ARGUMENTS (task ID, e.g., "1" or "1.2")

Sync a specific Task Master task to Asana.

## Steps

0. **Optional `.tact` config**:
   - If `./.tact/config.toml` exists, load it and apply defaults.
   - If invalid, stop and report a clear error pointing at `./.tact/config.toml`.

1. **Verify Asana connection**:
```bash
mcp-cli call asana/list_workspaces '{}'
```

2. **Read task** from `.taskmaster/tasks/tasks.json` with ID `$ARGUMENTS`

3. **Resolve workspace + project**:
   - If the task has `asanaProjectGid`, use it
   - Otherwise select a workspace and project:
```bash
mcp-cli call asana/list_projects '{"workspace": "<workspace-gid>"}'
```

4. **Fetch project sections**:
```bash
mcp-cli call asana/list_sections '{"project": "<project-gid>"}'
```

5. **Ensure tag exists** (create if missing) via `asana/search_tags` + `asana/create_tag` (name from `tag = tact.tag ?? "TACT"`)

6. **Map Task Master status to Asana section + completed**:
   - pending/deferred -> "To Do", completed=false
   - in-progress -> "In Progress", completed=false
   - review -> "Review" (or "In Progress"), completed=false
   - done -> "Complete"/"Done", completed=true
   - cancelled -> (optional "Cancelled"/"Archive"), completed=true

7. **Sync to Asana**:
   - If no `asanaTaskGid`: create task in project (store `asanaTaskGid` + `asanaProjectGid`)
   - If has `asanaTaskGid`: update completion + move section

8. **Save updated task** back to `.taskmaster/tasks/tasks.json`

9. **Report**: "Task $ARGUMENTS synced to Asana as <asana-task-gid>"
