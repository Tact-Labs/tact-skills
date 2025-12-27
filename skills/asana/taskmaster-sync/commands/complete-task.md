Complete Task and Sync to Asana

Arguments: $ARGUMENTS (task ID)

Mark a Task Master task as done AND sync to Asana "Complete"/"Done" section (completed=true).

## Steps

0. **Optional `.tact` config**:
   - If `./.tact/config.toml` exists, load it and apply defaults.
   - If invalid, stop and report a clear error pointing at `./.tact/config.toml`.

1. **Set task status in Task Master**:
```bash
task-master set-status --id=$ARGUMENTS --status=done
```

2. **Verify Asana connection**:
```bash
mcp-cli call asana/list_workspaces '{}'
```
If not connected, warn but continue.

3. **Read updated task** from `.taskmaster/tasks/tasks.json` (ID = `$ARGUMENTS`)

4. **Resolve workspace + project** (use `asanaProjectGid` if present; otherwise choose a target project via `asana/list_projects`).

5. **Fetch project sections** and resolve "Complete"/"Done" section:
```bash
mcp-cli call asana/list_sections '{"project": "<project-gid>"}'
```

6. **Sync to Asana**:
   - If no `asanaTaskGid`: create Asana task in the project (store `asanaTaskGid` + `asanaProjectGid`)
   - If has `asanaTaskGid`: use it

7. **Move to done section**:
```bash
mcp-cli call asana/add_task_to_section '{"task": "<asana-task-gid>", "section": "<done-section-gid>"}'
```

8. **Mark completed**:
```bash
mcp-cli call asana/update_task '{"task": "<asana-task-gid>", "completed": true}'
```

9. **Save updated metadata** back to `.taskmaster/tasks/tasks.json`

10. **Report**:
   - "Task $ARGUMENTS marked as done"
   - "Synced to Asana: <asana-task-gid> (Completed)"
