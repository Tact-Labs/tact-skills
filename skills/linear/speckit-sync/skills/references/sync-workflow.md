# Sync Workflow Reference

## Complete Sync Workflow

### Step 0: Load Optional `.tact` Config

If `./.tact/config.toml` exists:

1. Read and parse it as TOML
2. Validate types (e.g., `tact.assign_to_self` must be a boolean)
3. Resolve defaults:
   - `tag = tact.tag ?? "TACT"`
   - `team = linear.team ?? (prompt or infer)`
   - `project = linear.project ?? null`

If the file exists but is invalid, stop and report a clear error pointing at `./.tact/config.toml`.

### Step 1: Verify Linear Connection

```bash
mcp-cli call linear/list_teams '{}'
```

If no teams returned, inform user: "Linear workspace not connected. Please configure the Linear MCP plugin."

### Step 2: Cache Workflow States

```bash
mcp-cli call linear/list_issue_statuses '{"team": "<team-name>"}'
```

Create a lookup map for canonical statuses.

### Step 3: Ensure TACT Label

```bash
mcp-cli call linear/list_issue_labels '{"name": "<tag>"}'
```

If not found:
```bash
mcp-cli call linear/create_issue_label '{"name": "<tag>", "color": "#6366F1", "description": "Task synced from Speckit via TACT"}'
```

### Step 4: Read Speckit Tasks

Read task lists from `specs/*/tasks.md` and parse each task line.

### Step 5: Sync Each Task

For each task:

- Map Speckit status to canonical status
- If external IDs are missing, create a Linear issue
- If external IDs exist, update the existing Linear issue
- Store `linearIssueId` and `linearIdentifier` in the task metadata

### Step 6: Save Updated Tasks

Write metadata back to the originating `specs/*/tasks.md` file.

## Single Task Sync (Status Change)

When a task status changes:

1. Read the task from the relevant `tasks.md`
2. Map status to Linear state
3. Update existing issue or create a new one
4. Persist the external IDs in task metadata
