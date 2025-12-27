Review Task and Sync to Asana

Arguments: $ARGUMENTS (task ID)

Mark a Task Master task as review AND sync to Asana "Review" section (completed=false).

## Steps

0. **Optional `.tact` config**:
   - If `./.tact/config.toml` exists, load it and apply defaults.
   - If invalid, stop and report a clear error pointing at `./.tact/config.toml`.

1. **Set task status in Task Master**:
```bash
task-master set-status --id=$ARGUMENTS --status=review
```

2. **Verify Asana connection**:
```bash
mcp-cli call asana/list_workspaces '{}'
```
If not connected, warn but continue.

3. **Read updated task** from `.taskmaster/tasks/tasks.json` (ID = `$ARGUMENTS`)

4. **Resolve workspace + project** (use `asanaProjectGid` if present; otherwise choose via `asana/list_projects`).

5. **Fetch project sections** and resolve "Review" section:
```bash
mcp-cli call asana/list_sections '{"project": "<project-gid>"}'
```
If there is no clear "Review" section, fall back to the "In Progress" section.

6. **Sync to Asana**:
   - If no `asanaTaskGid`: create Asana task in the project (store `asanaTaskGid` + `asanaProjectGid`)
   - If has `asanaTaskGid`: use it

7. **Move to review section**:
```bash
mcp-cli call asana/add_task_to_section '{"task": "<asana-task-gid>", "section": "<review-section-gid>"}'
```

8. **Ensure not completed**:
```bash
mcp-cli call asana/update_task '{"task": "<asana-task-gid>", "completed": false}'
```

9. **Save updated metadata** back to `.taskmaster/tasks/tasks.json`

10. **Report**:
   - "Task $ARGUMENTS marked as review"
   - "Synced to Asana: <asana-task-gid> (Review)"
