Sync Speckit Task to Linear

Arguments: $ARGUMENTS (task ID)

Sync a single Speckit task to Linear using its task ID.

## Steps

1. Load `.tact/config.toml` if present
2. Verify Linear connection
3. Read the task from `specs/*/tasks.md`
4. Create or update the Linear issue
5. Store `linearIssueId` and `linearIdentifier` in task metadata
6. Save the updated task line
