# Asana Integration

Setup instructions for connecting Asana to Claude Code.

## Installation Options

### Option 1: Asana's Official MCP Server (Recommended)

Use Asana's official MCP server with OAuth authentication:

```bash
claude mcp add --transport sse asana https://mcp.asana.com/sse
```

When prompted, authenticate with your Asana account. No Personal Access Token required.

### Option 2: Third-Party MCP Server (Personal Access Token)

For more control or self-hosted setups, use the community MCP server:

```bash
claude mcp add asana -e ASANA_ACCESS_TOKEN=<TOKEN> -- npx -y @roychri/mcp-server-asana
```

Replace `<TOKEN>` with your Personal Access Token (see below).

## Getting a Personal Access Token

If using Option 2:

1. Go to [Asana Developer Console](https://app.asana.com/0/my-apps)
2. Click **Create new token**
3. Give it a descriptive name (e.g., "Claude Code Integration")
4. Copy the token immediately (it won't be shown again)

See [Asana's PAT documentation](https://developers.asana.com/docs/personal-access-token) for details.

## Finding Workspace and Project IDs

### Workspace ID

1. Open Asana in your browser
2. Navigate to any project in your workspace
3. The URL will be: `https://app.asana.com/0/<WORKSPACE_ID>/<PROJECT_ID>`
4. Or ask Claude: "List my Asana workspaces"

### Project ID

1. Open the project in Asana
2. The URL will be: `https://app.asana.com/0/<WORKSPACE_ID>/<PROJECT_ID>`
3. Or ask Claude: "Search for projects named [project-name]"

## Verify Connection

After installation, verify the connection:

```
List my Asana workspaces
```

Or search for a project:

```
Search for Asana projects containing "marketing"
```

## Status Mapping

Asana uses **sections** rather than statuses. Tasks belong to sections within a project, and have a separate `completed` boolean field.

| Canonical Status | Asana Section | Completed |
|------------------|---------------|-----------|
| `pending` | To Do | false |
| `in-progress` | In Progress | false |
| `review` | Review | false |
| `done` | Complete | true |
| `deferred` | To Do | false |
| `cancelled` | (archived) | true |

**Notes:**
- Section names vary by project; adapt to your workflow
- The `completed` field is independent of section placement
- Cancelled tasks should be marked complete and optionally archived

See [docs/status-mapping.md](../../docs/status-mapping.md) for the full mapping reference.

## Configuration Options

### Read-Only Mode (Third-Party Server)

To prevent accidental modifications, set read-only mode:

```bash
claude mcp add asana -e ASANA_ACCESS_TOKEN=<TOKEN> -e READ_ONLY_MODE=true -- npx -y @roychri/mcp-server-asana
```

### Manual Configuration

Add to your `.mcp.json` for project-specific configuration:

```json
{
  "mcpServers": {
    "asana": {
      "command": "npx",
      "args": ["-y", "@roychri/mcp-server-asana"],
      "env": {
        "ASANA_ACCESS_TOKEN": "your-token-here"
      }
    }
  }
}
```

## Available Skills

| Skill | Description |
|-------|-------------|
| (coming soon) | Task Master sync skills for Asana |

## Troubleshooting

### "Authentication failed" (Official Server)

OAuth authentication issues:

1. Log out of Asana in your browser
2. Remove the MCP connection: `claude mcp remove asana`
3. Re-add the connection and authenticate again
4. If you see "Client not found", delete `~/.mcp-auth` and retry

### "Invalid token" (Third-Party Server)

Personal Access Token issues:

1. Verify the token is copied correctly (no extra spaces)
2. Check the token hasn't been revoked in Asana Developer Console
3. Generate a new token if needed

### "Workspace not found"

The workspace ID doesn't match your account:

1. Ask Claude: "List my Asana workspaces"
2. Use the correct workspace ID from the response

### "Project not found"

The project doesn't exist or you lack access:

1. Verify you have access to the project in Asana
2. Ask Claude: "Search for projects in workspace [workspace-id]"
3. Use the exact project ID from the response

### API Rate Limits

Asana has API rate limits. If you encounter throttling:

1. Wait a few minutes before retrying
2. Reduce the frequency of API calls
3. Consider batching operations where possible

## Resources

- [Asana MCP Server Documentation](https://developers.asana.com/docs/using-asanas-mcp-server)
- [Asana API Reference](https://developers.asana.com/reference)
- [Third-Party MCP Server (roychri)](https://github.com/roychri/mcp-server-asana)
