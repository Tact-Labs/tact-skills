Sync Task Master to Asana

Sync all Task Master tasks to the connected Asana workspace/project with the "TACT" tag.

## Prerequisites Check

1. **Verify Asana connection**:
```bash
mcp-cli call asana/list_workspaces '{}'
```

If no workspaces returned, inform user: "Asana workspace not connected. Please configure the Asana MCP plugin."

## Sync Workflow

1. **Select workspace** from the `list_workspaces` response (ask the user if multiple)

2. **Select project** to sync into:
```bash
mcp-cli call asana/list_projects '{"workspace": "<workspace-gid>"}'
```
Ask the user which project to use if multiple.

3. **Fetch project sections** and build a case-insensitive lookup from section name -> section GID:
```bash
mcp-cli call asana/list_sections '{"project": "<project-gid>"}'
```

4. **Ensure "TACT" tag exists** (create if missing):
```bash
mcp-cli call asana/search_tags '{"workspace": "<workspace-gid>", "query": "TACT"}'
```
If not found:
```bash
mcp-cli call asana/create_tag '{"workspace": "<workspace-gid>", "name": "TACT", "color": "dark-purple"}'
```

5. **Read tasks** from `.taskmaster/tasks/tasks.json`

6. **For each task in `master.tasks`**:
   - Map status -> section + completed:
     - pending/deferred -> "To Do" (completed=false)
     - in-progress -> "In Progress" (completed=false)
     - review -> "Review" (completed=false, fall back to "In Progress" if missing)
     - done -> "Complete"/"Done" (completed=true)
     - cancelled -> (leave section or move to "Cancelled"/"Archive" if available), completed=true
   - If task has no `asanaTaskGid`: create Asana task in the selected project (include "TACT" tag)
   - If task has `asanaTaskGid`: update completion status and move to the mapped section (if applicable)
   - Store `asanaTaskGid` and `asanaProjectGid` on the task (do not overwrite a different `asanaProjectGid` without confirming with the user)

7. **Save updated tasks** back to `.taskmaster/tasks/tasks.json`

8. **Report summary**:
   - Created X, Updated Y, Total Z tasks synced
   - Workspace + Project used

