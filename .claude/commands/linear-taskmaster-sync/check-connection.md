Check Linear Connection

Verify that the Linear MCP plugin is connected and ready for syncing.

## Steps

0. **Optional: validate `.tact` config**:
   - If `./.tact/config.toml` exists, read it and validate it is parseable TOML.
   - Resolve `tag = tact.tag ?? "TACT"` for the label check below.
   - If invalid, report the error and stop.

1. **Check connection**:
```bash
mcp-cli call plugin_linear_linear/list_teams '{}'
```

2. **If teams returned**:
   - List available teams
   - Report: "Linear connected. Available teams: <team-names>"

3. **If no teams or error**:
   - Report: "Linear not connected. Please configure the Linear MCP plugin in .mcp.json"

4. **Check for label**:
```bash
mcp-cli call plugin_linear_linear/list_issue_labels '{"name": "<tag>"}'
```
   - If found: "`<tag>` label exists"
   - If not found: "`<tag>` label will be created on first sync"
