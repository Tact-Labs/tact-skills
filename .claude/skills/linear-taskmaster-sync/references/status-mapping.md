# Status Mapping Reference

## Task Master to Linear State Mapping

### Primary Mappings

| Task Master Status | Linear State Type | Linear State Name |
|--------------------|-------------------|-------------------|
| `pending`          | backlog           | Backlog           |
| `in-progress`      | started           | In Progress       |
| `done`             | completed         | Done              |
| `review`           | started           | In Review         |
| `deferred`         | backlog           | Backlog           |
| `cancelled`        | canceled          | Canceled          |

### TACT Workspace States

The "Tact ai" Linear workspace has these states:
- Backlog (backlog)
- Todo (unstarted)
- In Progress (started)
- Done (completed)
- Canceled (canceled)

### Finding the Correct Linear State

Linear workflow states vary by team. Always fetch available states first:

```bash
mcp-cli call plugin_linear_linear/list_issue_statuses '{"team": "<team-name>"}'
```

Response structure:
```json
{
  "statuses": [
    {"id": "abc", "name": "Backlog", "type": "backlog"},
    {"id": "def", "name": "In Progress", "type": "started"},
    {"id": "ghi", "name": "Done", "type": "completed"}
  ]
}
```

### State Resolution Algorithm

1. First, try exact name match (case-insensitive)
2. If no match, fall back to state type:
   - `pending` -> type "backlog"
   - `in-progress` -> type "started"
   - `done` -> type "completed"
   - `cancelled` -> type "canceled"

### Edge Cases

**Team uses custom state names:**
- If team uses "Todo" instead of "Backlog", map `pending` -> "Todo"
- If team uses "WIP" instead of "In Progress", map `in-progress` -> "WIP"

**No "In Review" state:**
- Map `review` to "In Progress" as fallback

**No "Canceled" state:**
- Map `cancelled` to "Done" with a comment noting it was cancelled

### Priority Mapping

Task Master priorities can optionally map to Linear:

| Task Master Priority | Linear Priority |
|---------------------|-----------------|
| high                | 2 (High)        |
| medium              | 3 (Normal)      |
| low                 | 4 (Low)         |

Note: Only set priority if explicitly present in the task.
