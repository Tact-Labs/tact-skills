Start Task and Sync to Asana

Arguments: $ARGUMENTS (task ID)

Mark a Task Master task as in-progress AND sync to Asana "In Progress" section (completed=false).

## Steps

0. **Optional `.tact` config**:
   - If `./.tact/config.toml` exists, load it and apply defaults.
   - If invalid, stop and report a clear error pointing at `./.tact/config.toml`.

1. **Set task status in Task Master**:
```bash
task-master set-status --id=$ARGUMENTS --status=in-progress
```

2. **Verify Asana connection**:
```bash
mcp-cli call asana/list_workspaces '{}'
```
If not connected, warn but continue (Task Master status was already changed).

3. **Read updated task** from `.taskmaster/tasks/tasks.json` (ID = `$ARGUMENTS`)

4. **Resolve workspace + project**:
   - If task has `asanaProjectGid`, use it
   - Otherwise: pick a workspace from `list_workspaces`, then list projects and select the target one:
```bash
mcp-cli call asana/list_projects '{"workspace": "<workspace-gid>"}'
```

5. **Fetch project sections** and resolve target section (prefer "In Progress"; fall back to common alternatives like "Doing", "Working", "Sprint"):
```bash
mcp-cli call asana/list_sections '{"project": "<project-gid>"}'
```

6. **Ensure tag exists** (create if missing):
```bash
mcp-cli call asana/search_tags '{"workspace": "<workspace-gid>", "query": "<tag>"}'
```
If not found:
```bash
mcp-cli call asana/create_tag '{"workspace": "<workspace-gid>", "name": "<tag>", "color": "dark-purple"}'
```

7. **Sync to Asana**:
   - If task has no `asanaTaskGid`: create task in the selected project and store returned `gid` as `asanaTaskGid` and store `asanaProjectGid`
   - If task has `asanaTaskGid`: use it
```bash
mcp-cli call asana/create_task - <<'EOF'
{
  "workspace": "<workspace-gid>",
  "projects": ["<project-gid>"],
  "name": "<task.title>",
  "notes": "<task.description\\n\\nDetails:\\n<task.details>\\n\\nTest Strategy:\\n<task.testStrategy>\\n\\nTask Master ID: <task.id>>",
  "tags": ["<tact-tag-gid>"]
}
EOF
```

8. **Move Asana task to target section**:
```bash
mcp-cli call asana/add_task_to_section '{"task": "<asana-task-gid>", "section": "<in-progress-section-gid>"}'
```

9. **Ensure Asana task is not completed**:
```bash
mcp-cli call asana/update_task '{"task": "<asana-task-gid>", "completed": false}'
```

10. **Save updated metadata** back to `.taskmaster/tasks/tasks.json`

11. **Report**:
   - "Task $ARGUMENTS marked as in-progress"
   - "Synced to Asana: <asana-task-gid> (In Progress)"
