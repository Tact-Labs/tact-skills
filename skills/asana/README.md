# Asana Integration

Setup instructions for connecting Asana to Claude Code via MCP.

## Overview

The Asana MCP server enables Claude Code to interact with your Asana workspace, allowing you to:
- Create, update, and manage tasks
- Sync task statuses between Task Master and Asana
- Query projects, workspaces, and sections
- Automate task management through TACT skills

## Prerequisites

- [Claude Code](https://claude.com/code) installed
- An [Asana](https://asana.com) account with an active workspace

## Installation

### Option 1: Claude Code Plugin Marketplace (Recommended)

In Claude Code, run:

```
/plugin
```

Search for **"asana"** and install the Asana plugin. Follow the prompts to connect your Asana workspace via OAuth.

### Option 2: Official MCP Server (SSE)

Use Asana's official MCP server with OAuth authentication:

```bash
claude mcp add --transport sse asana https://mcp.asana.com/sse
```

When prompted, authenticate with your Asana account. No Personal Access Token required.

### Option 3: Manual MCP Configuration (Personal Access Token)

For more control or self-hosted setups, add the community MCP server to your project's `.mcp.json`.
Use the `asana` server name to match the skill commands:

```json
{
  "mcpServers": {
    "asana": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@roychri/mcp-server-asana"],
      "env": {
        "ASANA_ACCESS_TOKEN": "your-token-here"
      }
    }
  }
}
```

#### Generating a Personal Access Token

1. Go to [Asana Developer Console](https://app.asana.com/0/my-apps)
2. Click **Create new token**
3. Give it a descriptive name (e.g., "Claude Code MCP")
4. Copy the token immediately (it won't be shown again)

See [Asana's PAT documentation](https://developers.asana.com/docs/personal-access-token) for details.

#### Security Best Practices

- Never commit API tokens to version control
- Use environment variables or a `.env` file:
  ```bash
  # .env (add to .gitignore)
  ASANA_ACCESS_TOKEN=your-token-here
  ```
- Consider using different tokens for development and production workspaces

## Verify Connection

After installation, verify the connection by listing your workspaces.

### Using Claude Code

Ask Claude to list your workspaces:

```
List my Asana workspaces
```

Or search for a project:

```
Search for Asana projects containing "marketing"
```

### Using TACT Skills

If you have an Asana skill installed, run:

```
/check-connection
```

This verifies both the Asana MCP connection and any skill-specific configuration.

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

### Read-Only Mode (Manual Configuration)

To prevent accidental modifications, set read-only mode:

```json
{
  "mcpServers": {
    "asana": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@roychri/mcp-server-asana"],
      "env": {
        "ASANA_ACCESS_TOKEN": "your-token-here",
        "READ_ONLY_MODE": "true"
      }
    }
  }
}
```

## Sample Configuration

Here's a complete `.mcp.json` with both Task Master and Asana:

```json
{
  "mcpServers": {
    "task-master-ai": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "task-master-ai"],
      "env": {
        "TASK_MASTER_TOOLS": "core",
        "ANTHROPIC_API_KEY": "sk-ant-..."
      }
    },
    "asana": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@roychri/mcp-server-asana"],
      "env": {
        "ASANA_ACCESS_TOKEN": "your-token-here"
      }
    }
  }
}
```

## Available TACT Skills

| Skill | Description |
|-------|-------------|
| [taskmaster-sync](taskmaster-sync/) | Sync Task Master tasks to Asana |
| [speckit-sync](speckit-sync/) | Sync Speckit tasks to Asana |

## Troubleshooting

### "Asana workspace not connected"

The Asana plugin is not configured or authenticated:

1. Run `/plugin` and check if Asana is installed
2. If installed, re-authenticate by removing and re-adding the plugin
3. For manual config, verify your token is valid at [Asana Developer Console](https://app.asana.com/0/my-apps)
4. Run `/check-connection` to diagnose

### "Authentication failed" (Official SSE Server)

OAuth authentication issues:

1. Log out of Asana in your browser
2. Remove the MCP connection: `claude mcp remove asana`
3. Re-add the connection and authenticate again
4. If you see "Client not found", delete `~/.mcp-auth` and retry

### "Invalid token" (Manual Configuration)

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

### MCP Server Not Starting

If the Asana MCP server fails to start:

1. Ensure Node.js 18+ is installed: `node --version`
2. Clear npm cache: `npm cache clean --force`
3. Try running manually: `npx @roychri/mcp-server-asana`
4. Check for port conflicts or firewall issues

## Resources

- [Asana MCP Server Documentation](https://developers.asana.com/docs/using-asanas-mcp-server)
- [Asana API Reference](https://developers.asana.com/reference)
- [Third-Party MCP Server (roychri)](https://github.com/roychri/mcp-server-asana)
- [MCP (Model Context Protocol) Documentation](https://modelcontextprotocol.io)
