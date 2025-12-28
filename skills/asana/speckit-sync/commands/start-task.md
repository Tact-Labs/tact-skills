Start Task and Sync to Asana

Arguments: $ARGUMENTS (task ID)

Set the Speckit task status to `in-progress` and sync to Asana.

## Steps

1. Load `.tact/config.toml` if present
2. Update task metadata `status` to `in-progress` in `specs/*/tasks.md`
3. Verify Asana connection
4. Create or update the Asana issue
5. Store `asanaTaskGid` and `asanaProjectGid` in task metadata
6. Report the updated status
