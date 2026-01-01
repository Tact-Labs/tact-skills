Sync Speckit to Linear

Sync all Speckit tasks to the connected Linear workspace.

## Optional `.tact` Config

If `./.tact/config.toml` exists, load it and apply defaults.
If the config exists but is invalid, stop and report a clear error pointing at `./.tact/config.toml`.

## Prerequisites Check

Verify Linear connection:
```bash
mcp-cli call linear/list_teams "{}"
```
If no teams returned, inform user: "Linear workspace not connected. Please configure the Linear MCP plugin."

## Sync Workflow

1. Read tasks from `specs/*/tasks.md`
2. Map Speckit status to canonical status
3. Create or update Linear issues
4. Store `linearIssueId` and `linearIdentifier` in task metadata
5. Save updated `tasks.md` files
6. Report summary
