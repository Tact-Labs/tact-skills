# Status Mapping Reference

TACT uses canonical statuses that map to each project management tool's workflow states. This document defines those mappings and how to handle edge cases.

## Canonical Statuses

Task Master uses these canonical statuses:

| Status | Description |
|--------|-------------|
| `pending` | Task not yet started, in backlog |
| `in-progress` | Task actively being worked on |
| `review` | Task completed, awaiting review |
| `done` | Task completed and verified |
| `deferred` | Task postponed for later |
| `cancelled` | Task will not be completed |

Speckit tasks SHOULD use the same canonical status values in `specs/*/tasks.md`.
When Speckit uses alternate labels (e.g., "todo", "wip"), normalize them to the
canonical set above before syncing.

## Platform Mappings

### Linear

| Canonical Status | Linear State | State Type |
|------------------|--------------|------------|
| `pending` | Backlog | backlog |
| `in-progress` | In Progress | started |
| `review` | In Review | started |
| `done` | Done | completed |
| `deferred` | Backlog | backlog |
| `cancelled` | Canceled | canceled |

**Notes:**
- Linear workflows vary by team; always fetch available states first
- If "In Review" doesn't exist, fall back to "In Progress"
- The state type (backlog, started, completed, canceled) can be used as fallback

### Jira

| Canonical Status | Jira Status | Category |
|------------------|-------------|----------|
| `pending` | To Do | To Do |
| `in-progress` | In Progress | In Progress |
| `review` | In Review | In Progress |
| `done` | Done | Done |
| `deferred` | To Do | To Do |
| `cancelled` | Cancelled | Done |

**Notes:**
- Jira uses transitions between statuses; find the appropriate transition ID
- Custom workflows may have different status names
- Use status category as fallback for matching

### Asana

| Canonical Status | Asana Section | Completed |
|------------------|---------------|-----------|
| `pending` | To Do | false |
| `in-progress` | In Progress | false |
| `review` | Review | false |
| `done` | Complete | true |
| `deferred` | To Do | false |
| `cancelled` | (archived) | true |

**Notes:**
- Asana uses sections rather than statuses
- The `completed` field is a boolean separate from section
- Cancelled tasks should be marked complete and archived

## Status Resolution Algorithm

When syncing a task status to a PM tool:

1. **Exact name match** (case-insensitive)
   - Try to find a state with the exact canonical name
   - e.g., "In Progress" matches "in progress", "IN PROGRESS"

2. **State type/category fallback**
   - If no name match, use the state type:
     - `pending` → type "backlog" or category "To Do"
     - `in-progress` → type "started" or category "In Progress"
     - `done` → type "completed" or category "Done"
     - `cancelled` → type "canceled" or category "Done"

3. **First available fallback**
   - If no type match, use the first state of the appropriate type
   - Log a warning for manual review

## Edge Cases

### Team Uses Custom State Names

If a team uses non-standard names:

| Custom Name | Maps From |
|-------------|-----------|
| "Todo" | `pending` |
| "WIP" | `in-progress` |
| "QA" | `review` |
| "Shipped" | `done` |
| "Won't Fix" | `cancelled` |

The resolution algorithm handles this via state type fallback.

### No "In Review" State

Many workflows lack a dedicated review state:
- Map `review` → "In Progress"
- Optionally add a comment noting the task is in review

### No "Canceled" State

Some workflows don't have a canceled state:
- Map `cancelled` → "Done"
- Add a comment noting the task was cancelled
- Consider adding a "Cancelled" label

### Deferred Tasks

Deferred tasks map to backlog states:
- `deferred` → "Backlog" (Linear)
- `deferred` → "To Do" (Jira)
- `deferred` → "To Do" section (Asana)

Consider adding a "Deferred" label to distinguish from regular backlog items.

## Priority Mapping

Task Master priorities optionally map to PM tools:

| Task Master | Linear | Jira | Asana |
|-------------|--------|------|-------|
| `high` | 2 (High) | High | High |
| `medium` | 3 (Normal) | Medium | Medium |
| `low` | 4 (Low) | Low | Low |

**Note:** Only set priority if explicitly present in the task to avoid overwriting manual priority settings.

## Bidirectional Sync Considerations

When implementing bidirectional sync (PM tool → Task Master):

| PM Tool State | Canonical Status |
|---------------|------------------|
| Any "backlog" type | `pending` |
| Any "started" type | `in-progress` |
| Any "completed" type | `done` |
| Any "canceled" type | `cancelled` |

Use state types rather than names for reliable reverse mapping.

## Implementation Checklist

When adding a new PM tool:

- [ ] Document all available workflow states
- [ ] Map each canonical status to a state
- [ ] Handle missing states with fallbacks
- [ ] Document any state type or category system
- [ ] Test with custom workflows
- [ ] Add priority mapping if supported
