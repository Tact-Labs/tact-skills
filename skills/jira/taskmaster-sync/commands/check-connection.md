Check Jira Connection

Verify that the Jira MCP plugin is connected and ready for syncing.

## Steps

1. **Check connection**:
```bash
mcp-cli call atlassian/jira_get_all_projects '{}'
```

2. **If projects returned**:
   - List available project keys (e.g., `PROJ`)
   - Report: "Jira connected. Available projects: <project-keys>"

3. **If no projects or error**:
   - Report: "Jira not connected. Please configure the Jira MCP plugin in `.mcp.json` (see `skills/jira/README.md`)."

4. **Optional: verify transitions are available** (requires an existing issue key):
   - Ask user for an issue key (e.g., `PROJ-123`)
   - Run:
```bash
mcp-cli call atlassian/jira_get_transitions '{"issue_key": "PROJ-123"}'
```
   - If transitions returned: "Transitions available; Jira workflow transitions supported."
