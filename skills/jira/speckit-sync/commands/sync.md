Sync Speckit to Jira

Sync all Speckit tasks to the connected Jira workspace.

## Optional `.tact` Config

If `./.tact/config.toml` exists, load it and apply defaults.
If the config exists but is invalid, stop and report a clear error pointing at `./.tact/config.toml`.

## Prerequisites Check

Verify Jira connection:
```bash
mcp-cli call jira/list_projects "{}"
```
If no projects returned, inform user: "Jira workspace not connected. Please configure the Jira MCP plugin."

## Sync Workflow

1. Read tasks from `specs/*/tasks.md`
2. Map Speckit status to canonical status
3. Create or update Jira issues
4. Store `jiraIssueId` and `jiraKey` in task metadata
5. Save updated `tasks.md` files
6. Report summary
