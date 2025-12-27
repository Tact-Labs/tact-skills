Check Asana Connection

Verify that the Asana MCP plugin is connected and ready for syncing.

## Steps

0. **Optional: validate `.tact` config**:
   - If `./.tact/config.toml` exists, read it and validate it is parseable TOML.
   - Resolve `tag = tact.tag ?? "TACT"` for the tag check below.
   - If invalid, report the error and stop.

1. **Check connection**:
```bash
mcp-cli call asana/list_workspaces '{}'
```

2. **If workspaces returned**:
   - List available workspaces
   - Report: "Asana connected. Available workspaces: <workspace-names>"

3. **If no workspaces or error**:
   - Report: "Asana not connected. Please configure the Asana MCP plugin in .mcp.json or via /plugin"

4. **Optional: verify project access** (choose a workspace GID from step 1):
```bash
mcp-cli call asana/list_projects '{"workspace": "<workspace-gid>"}'
```

5. **Optional: check for tag**:
```bash
mcp-cli call asana/search_tags '{"workspace": "<workspace-gid>", "query": "<tag>"}'
```
   - If found: "`<tag>` tag exists"
   - If not found: "`<tag>` tag will be created on first sync"
