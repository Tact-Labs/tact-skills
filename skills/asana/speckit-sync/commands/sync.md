Sync Speckit to Asana

Sync all Speckit tasks to the connected Asana workspace.

## Optional `.tact` Config

If `./.tact/config.toml` exists, load it and apply defaults.
If the config exists but is invalid, stop and report a clear error pointing at `./.tact/config.toml`.

## Prerequisites Check

Verify Asana connection:
```bash
mcp-cli call asana/list_workspaces "{}"
```
If no workspaces returned, inform user: "Asana workspace not connected. Please configure the Asana MCP plugin."

## Sync Workflow

1. Read tasks from `specs/*/tasks.md`
2. Map Speckit status to canonical status
3. Create or update Asana issues
4. Store `asanaTaskGid` and `asanaProjectGid` in task metadata
5. Save updated `tasks.md` files
6. Report summary
