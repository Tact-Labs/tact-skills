Start Task and Sync to Linear

Arguments: $ARGUMENTS (task ID)

Set the Speckit task status to `in-progress` and sync to Linear.

## Steps

1. Load `.tact/config.toml` if present
2. Update task metadata `status` to `in-progress` in `specs/*/tasks.md`
3. Verify Linear connection
4. Create or update the Linear issue
5. Store `linearIssueId` and `linearIdentifier` in task metadata
6. Report the updated status
