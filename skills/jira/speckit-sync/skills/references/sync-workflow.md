# Sync Workflow Reference

## Complete Sync Workflow

### Step 0: Load Optional `.tact` Config

If `./.tact/config.toml` exists:

1. Read and parse it as TOML
2. Validate types (e.g., `tact.assign_to_self` must be a boolean)
3. Resolve defaults for Jira (project, issue type, labels)

If the file exists but is invalid, stop and report a clear error pointing at `./.tact/config.toml`.

### Step 1: Verify Jira Connection

Use the Jira MCP plugin to list projects and confirm connectivity.

### Step 2: Cache Workflow States

Fetch available Jira statuses and transitions and create a mapping for canonical statuses.

### Step 3: Read Speckit Tasks

Read task lists from `specs/*/tasks.md` and parse each task line.

### Step 4: Sync Each Task

For each task:

- Map Speckit status to canonical status
- If external IDs are missing, create a Jira issue
- If external IDs exist, transition/update the existing issue
- Store `jiraIssueId` and `jiraKey` in the task metadata

### Step 5: Save Updated Tasks

Write metadata back to the originating `specs/*/tasks.md` file.
