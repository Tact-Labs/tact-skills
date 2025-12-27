Cancel Task and Sync to Asana

Arguments: $ARGUMENTS (task ID)

Mark a Task Master task as cancelled AND sync to Asana (completed=true). Prefer moving to an "Archive"/"Cancelled" section if one exists.

## Steps

0. **Optional `.tact` config**:
   - If `./.tact/config.toml` exists, load it and apply defaults.
   - If invalid, stop and report a clear error pointing at `./.tact/config.toml`.

1. **Set task status in Task Master**:
```bash
task-master set-status --id=$ARGUMENTS --status=cancelled
```

2. **Verify Asana connection**:
```bash
mcp-cli call asana/list_workspaces '{}'
```
If not connected, warn but continue.

3. **Read updated task** from `.taskmaster/tasks/tasks.json` (ID = `$ARGUMENTS`)

4. **Resolve workspace + project** (use `asanaProjectGid` if present; otherwise choose via `asana/list_projects`).

5. **Fetch project sections** and resolve target section:
   - Prefer "Cancelled" or "Archive"
   - Otherwise leave in current section (or move to "Complete"/"Done" if that best fits the user's workflow)
```bash
mcp-cli call asana/list_sections '{"project": "<project-gid>"}'
```

6. **Sync to Asana**:
   - If no `asanaTaskGid`: create Asana task in the project (store `asanaTaskGid` + `asanaProjectGid`)
   - If has `asanaTaskGid`: use it

7. **Mark completed**:
```bash
mcp-cli call asana/update_task '{"task": "<asana-task-gid>", "completed": true}'
```

8. **Optionally move section** (only if you found a good "Cancelled"/"Archive"/"Complete" section match):
```bash
mcp-cli call asana/add_task_to_section '{"task": "<asana-task-gid>", "section": "<target-section-gid>"}'
```

9. **Optionally add a cancellation note** (if the tool exists in the connected Asana MCP server):
```bash
mcp-cli call asana/create_comment '{"task": "<asana-task-gid>", "text": "Task cancelled - synced from Task Master"}'
```

10. **Save updated metadata** back to `.taskmaster/tasks/tasks.json`

11. **Report**:
   - "Task $ARGUMENTS marked as cancelled"
   - "Synced to Asana: <asana-task-gid> (Completed/Cancelled)"
