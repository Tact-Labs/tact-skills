Check Linear Connection

Verify that the Linear MCP plugin is connected and ready for syncing.

## Steps

1. **Check connection**:
```bash
mcp-cli call plugin_linear_linear/list_teams '{}'
```

2. **If teams returned**:
   - List available teams
   - Report: "Linear connected. Available teams: <team-names>"

3. **If no teams or error**:
   - Report: "Linear not connected. Please configure the Linear MCP plugin in .mcp.json"

4. **Check for TACT label**:
```bash
mcp-cli call plugin_linear_linear/list_issue_labels '{"name": "TACT"}'
```
   - If found: "TACT label exists"
   - If not found: "TACT label will be created on first sync"
