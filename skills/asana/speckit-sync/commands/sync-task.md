Sync Speckit Task to Asana

Arguments: $ARGUMENTS (task ID)

Sync a single Speckit task to Asana using its task ID.

## Steps

1. Load `.tact/config.toml` if present
2. Verify Asana connection
3. Read the task from `specs/*/tasks.md`
4. Create or update the Asana issue
5. Store `asanaTaskGid` and `asanaProjectGid` in task metadata
6. Save the updated task line
