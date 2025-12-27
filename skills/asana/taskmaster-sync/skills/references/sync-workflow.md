# Sync Workflow Reference

## Complete Sync Workflow

### Step 0: Load Optional `.tact` Config

If `./.tact/config.toml` exists:

1. Read and parse it as TOML
2. Validate types
3. Resolve defaults:
   - `tag = tact.tag ?? "TACT"` (Asana tag name, if supported)
   - `workspace = asana.workspace ?? (prompt or infer)`
   - `project = asana.project ?? (prompt or infer)`
   - `section_map = status_map.asana ?? defaults`

If the file exists but is invalid, stop and report a clear error pointing at `./.tact/config.toml`.

### Step 1: Verify Asana Connection

```bash
mcp-cli call asana/list_workspaces '{}'
```

Expected response includes workspace data. Extract and store the workspace GID.

If no workspaces returned, inform user:
"Asana workspace not connected. Please configure the Asana MCP plugin."

### Step 2: Get Target Project

List projects in the workspace:

```bash
mcp-cli call asana/list_projects '{"workspace": "<workspace-gid>"}'
```

Ask the user which project to sync with, or use a preconfigured project GID.

### Step 3: Cache Project Sections

Fetch and cache the project's sections:

```bash
mcp-cli call asana/list_sections '{"project": "<project-gid>"}'
```

Create a lookup map:
```
To Do -> section-gid-1
In Progress -> section-gid-2
Review -> section-gid-3
Complete -> section-gid-4
```

### Step 4: Ensure TACT Tag

Check for existing tag:
```bash
mcp-cli call asana/search_tags '{"workspace": "<workspace-gid>", "query": "<tag>"}'
```

If not found, create:
```bash
mcp-cli call asana/create_tag '{"workspace": "<workspace-gid>", "name": "<tag>", "color": "dark-purple"}'
```

Store the tag GID for use when creating tasks.

### Step 5: Read Task Master Tasks

Read the tasks file:
```
.taskmaster/tasks/tasks.json
```

Structure:
```json
{
  "master": {
    "tasks": [
      {
        "id": "1",
        "title": "Task Title",
        "description": "Task description",
        "status": "pending",
        "priority": "high",
        "asanaTaskGid": null,
        "asanaProjectGid": null
      }
    ]
  }
}
```

### Step 6: Sync Each Task

For each task:

**If `asanaTaskGid` is missing or null (new task):**

1. Create the task:
```bash
mcp-cli call asana/create_task - <<'EOF'
{
  "workspace": "<workspace-gid>",
  "projects": ["<project-gid>"],
  "name": "<task.title>",
  "notes": "<task.description + task.details>",
  "tags": ["<tact-tag-gid>"]
}
EOF
```

2. Extract `gid` from response and store in task.

3. Move to appropriate section:
```bash
mcp-cli call asana/add_task_to_section '{"task": "<new-task-gid>", "section": "<mapped-section-gid>"}'
```

4. If status is `done`, mark complete:
```bash
mcp-cli call asana/update_task '{"task": "<new-task-gid>", "completed": true}'
```

**If `asanaTaskGid` exists (update existing):**

1. Update completion status if needed:
```bash
mcp-cli call asana/update_task '{"task": "<task.asanaTaskGid>", "completed": <true|false>}'
```

2. Move to appropriate section if status changed:
```bash
mcp-cli call asana/add_task_to_section '{"task": "<task.asanaTaskGid>", "section": "<mapped-section-gid>"}'
```

### Step 7: Save Updated Tasks

Write the updated tasks back to `.taskmaster/tasks/tasks.json` with the new `asanaTaskGid` and `asanaProjectGid` fields.

## Single Task Sync (Status Change)

When agent changes task status via Task Master:

1. Read specific task from tasks.json
2. Map new status to Asana section and completion state
3. If task has `asanaTaskGid`:
   - Update task completion status in Asana
   - Move to appropriate section
4. If task lacks `asanaTaskGid`:
   - Create new task in Asana
   - Store returned `asanaTaskGid`
5. Save task back to tasks.json

## Subtask Handling

Subtasks can be synced as Asana subtasks:

```bash
mcp-cli call asana/create_subtask - <<'EOF'
{
  "parent": "<parent-asana-task-gid>",
  "name": "<subtask.title>",
  "notes": "<subtask.description>"
}
EOF
```

**Note**: Asana subtasks are different from Linear sub-issues:
- Subtasks inherit the parent's project
- Subtasks don't typically belong to sections
- Subtasks have their own completion status

## Bidirectional Sync Considerations

Asana-to-Task Master sync (if needed):

1. Fetch tasks with TACT tag from Asana
2. For each task, find matching local task by `asanaTaskGid`
3. Update local task status based on:
   - `completed` field -> `done` if true
   - Section name -> map to Task Master status
4. Handle conflicts (Asana state vs local state)

**Recommendation**: Start with one-way sync (Task Master -> Asana) and add bidirectional sync later if needed.

## Error Handling

**Asana API Error:**
- Log the error
- Retry once after 2 seconds
- If still failing, inform user and skip task

**Task Not Found in Asana:**
- Clear `asanaTaskGid` from local task
- Create new task (treat as new sync)

**Tag Creation Fails:**
- Continue without tag (non-critical)
- Log warning

**Section Not Found:**
- Fall back to first section for pending, last for done
- Log warning about missing section

**Rate Limiting:**
- Asana has rate limits (150 requests per minute per user)
- Add delays between batch operations if needed
- Show progress for large syncs

## Sync Summary Output

After sync, output summary:
```
Asana Sync Complete:
- Created: 3 tasks
- Updated: 5 tasks
- Moved sections: 2 tasks
- Marked complete: 1 task
- Skipped: 0 (errors)
- Total synced: 8 tasks

Project: "Development Tasks"
Workspace: "My Workspace"
```

## Complete Sync Example

```bash
# 1. Verify connection
mcp-cli call asana/list_workspaces '{}'
# Returns: workspace-gid = "12345"

# 2. Get project
mcp-cli call asana/list_projects '{"workspace": "12345"}'
# User selects: project-gid = "67890"

# 3. Get sections
mcp-cli call asana/list_sections '{"project": "67890"}'
# Returns: To Do=111, In Progress=222, Done=333

# 4. Check/create tag
mcp-cli call asana/search_tags '{"workspace": "12345", "query": "TACT"}'
# Not found, create:
mcp-cli call asana/create_tag '{"workspace": "12345", "name": "TACT", "color": "dark-purple"}'
# Returns: tag-gid = "99999"

# 5. For each task without asanaTaskGid:
mcp-cli call asana/create_task '{"workspace": "12345", "projects": ["67890"], "name": "Task Title", "notes": "Description", "tags": ["99999"]}'
# Returns: gid = "11111"

mcp-cli call asana/add_task_to_section '{"task": "11111", "section": "222"}'
# Task now in "In Progress"

# 6. Save asanaTaskGid = "11111" to local task
```
