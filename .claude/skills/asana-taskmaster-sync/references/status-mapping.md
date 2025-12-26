# Status Mapping Reference

## Task Master to Asana Mapping

### Understanding Asana's Status Model

Asana handles task status differently than other project management tools:

1. **Sections**: Tasks live in sections within a project (e.g., "To Do", "In Progress", "Done")
2. **Completed Field**: A separate boolean field indicating whether the task is finished
3. **Both Are Independent**: A task can be in any section and have any completion state

### Primary Mappings

| Task Master Status | Asana Section | Completed Field | Notes |
|--------------------|---------------|-----------------|-------|
| `pending`          | To Do         | false           | Default starting state |
| `in-progress`      | In Progress   | false           | Active work |
| `review`           | Review        | false           | Under review |
| `done`             | Complete      | true            | Finished work |
| `deferred`         | To Do         | false           | Postponed, back to backlog |
| `cancelled`        | (any)         | true            | Marked complete, optionally archived |

### Common Section Names by Template

Different Asana project templates use different section names:

**Basic Board:**
- To Do
- In Progress
- Done

**Kanban Board:**
- Backlog
- To Do
- In Progress
- Review
- Done

**Sprint Planning:**
- Backlog
- Sprint
- In Progress
- Review
- Complete

### Finding Project Sections

Always fetch available sections first:

```bash
mcp-cli call asana/list_sections '{"project": "<project-gid>"}'
```

Response structure:
```json
{
  "data": [
    {"gid": "1234", "name": "To Do"},
    {"gid": "5678", "name": "In Progress"},
    {"gid": "9012", "name": "Done"}
  ]
}
```

### Section Resolution Algorithm

1. First, try exact name match (case-insensitive)
2. If no match, try common alternatives:
   - For `pending`: "To Do", "Backlog", "Todo", "New"
   - For `in-progress`: "In Progress", "Doing", "Working", "Active", "Sprint"
   - For `review`: "Review", "In Review", "QA", "Testing"
   - For `done`: "Done", "Complete", "Completed", "Finished"
3. If still no match, use the first section for `pending`, last section for `done`

### Edge Cases

**Project uses non-standard section names:**
- If project uses "Sprint Backlog" instead of "To Do", map `pending` -> "Sprint Backlog"
- If project uses "QA" instead of "Review", map `review` -> "QA"

**No "Review" section:**
- Map `review` to "In Progress" as fallback

**Minimal sections (only "To Do" and "Done"):**
- Map `pending` and `deferred` -> "To Do"
- Map `in-progress` and `review` -> "To Do" (or create new section)
- Map `done` -> "Done"

**Completed vs Section:**
- When moving to `done`, ALWAYS set `completed: true`
- When moving from `done` to another status, set `completed: false`
- A task can be incomplete in the "Done" section (unusual but possible)

### Handling the Completed Field

The `completed` field is independent of sections:

```bash
# Mark task as complete (regardless of section)
mcp-cli call asana/update_task '{"task": "<task-gid>", "completed": true}'

# Mark task as incomplete
mcp-cli call asana/update_task '{"task": "<task-gid>", "completed": false}'
```

### Moving Tasks Between Sections

Moving a task to a different section:

```bash
# Add task to a section (removes from previous section in same project)
mcp-cli call asana/add_task_to_section '{"task": "<task-gid>", "section": "<section-gid>"}'
```

### Priority Mapping

Task Master priorities can optionally map to Asana custom fields if configured:

| Task Master Priority | Suggested Asana Priority |
|---------------------|-------------------------|
| high                | High / P1               |
| medium              | Medium / P2             |
| low                 | Low / P3                |

**Note**: Asana doesn't have built-in priority. Projects may use custom fields for priority.

### Cancelled Tasks

For cancelled tasks, you have options:

1. **Mark Complete Only**: Set `completed: true`, leave in current section
2. **Move to Archive Section**: Some projects have an "Archive" or "Cancelled" section
3. **Delete Task**: Remove from Asana entirely (not recommended - loses history)

Recommended approach:
```bash
# Mark complete
mcp-cli call asana/update_task '{"task": "<task-gid>", "completed": true}'

# Optionally add a comment noting cancellation
mcp-cli call asana/create_comment '{"task": "<task-gid>", "text": "Task cancelled - synced from Task Master"}'
```

