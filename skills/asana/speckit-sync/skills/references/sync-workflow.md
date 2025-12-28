# Sync Workflow Reference

## Complete Sync Workflow

### Step 0: Load Optional `.tact` Config

If `./.tact/config.toml` exists:

1. Read and parse it as TOML
2. Validate types (e.g., `tact.assign_to_self` must be a boolean)
3. Resolve defaults for Asana (workspace, project, tag)

If the file exists but is invalid, stop and report a clear error pointing at `./.tact/config.toml`.

### Step 1: Verify Asana Connection

Use the Asana MCP plugin to list workspaces and confirm connectivity.

### Step 2: Cache Workflow Sections

Fetch project sections used for status mapping and create a mapping for canonical statuses.

### Step 3: Read Speckit Tasks

Read task lists from `specs/*/tasks.md` and parse each task line.

### Step 4: Sync Each Task

For each task:

- Map Speckit status to canonical status
- If external IDs are missing, create an Asana task
- If external IDs exist, update the existing Asana task
- Store `asanaTaskGid` and `asanaProjectGid` in the task metadata

### Step 5: Save Updated Tasks

Write metadata back to the originating `specs/*/tasks.md` file.
