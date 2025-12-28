# Linear Integration

Setup instructions for connecting Linear to Claude Code or Codex via MCP.

## Overview

The Linear MCP server enables Claude Code and Codex to interact with your Linear workspace, allowing you to:
- Create, update, and manage issues
- Sync task statuses between Task Master or Speckit and Linear
- Query projects, teams, and workflow states
- Automate issue management through TACT skills

## Prerequisites

- [Claude Code](https://claude.com/code) or Codex installed
- A [Linear](https://linear.app) account with an active workspace

## Installation

### Codex (OAuth via MCP CLI)

In Codex, run:

```bash
codex mcp add linear --url https://mcp.linear.app/mcp
```

Enable the remote MCP client (one-time):
```bash
codex --enable rmcp_client
```

Log in with OAuth:
```bash
codex mcp login linear
```

Restart Codex after login.

### Option 1: Claude Code Plugin Marketplace (Recommended)

In Claude Code, run:

```
/plugin
```

Search for **"linear"** and install the Linear plugin. Follow the prompts to connect your Linear workspace via OAuth.

### Option 2: Manual MCP Configuration (API Key)

If you prefer manual configuration or need custom settings, add the Linear MCP server to your project's `.mcp.json`.
For Codex OAuth, use the MCP CLI flow above.
Use the `linear` server name to match the skill commands:

```json
{
  "mcpServers": {
    "linear": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@anthropic/mcp-server-linear"],
      "env": {
        "LINEAR_API_KEY": "lin_api_your_key_here"
      }
    }
  }
}
```

#### Generating a Linear API Key

1. Go to [Linear Settings → API](https://linear.app/settings/api)
2. Click **Create Key**
3. Give the key a descriptive label (e.g., "Claude Code MCP")
4. Select the appropriate scope:
   - **Read** - For read-only access
   - **Read & Write** - For full issue management (recommended)
5. Copy the generated key (starts with `lin_api_`)
6. Store it securely - you won't be able to see it again

#### Security Best Practices

- Never commit API keys to version control
- Use environment variables or a `.env` file:
  ```bash
  # .env (add to .gitignore)
  LINEAR_API_KEY=lin_api_your_key_here
  ```
- Consider using different keys for development and production workspaces

## Verify Connection

After installation, verify the connection by listing your teams.

### Using Claude Code

Ask Claude to list your teams:

```
List my Linear teams
```

Expected output:
```
Your Linear teams:
- My Team (id: abc123...)
```

### Using MCP CLI

Run the `list_teams` command directly:

```bash
mcp-cli call linear/list_teams '{}'
```

Expected output:
```json
[{"id":"...","name":"My Team","icon":"...","createdAt":"...","updatedAt":"..."}]
```

### Using TACT Skills

If you have a Linear skill installed, run:

```
/check-connection
```

This verifies both the Linear MCP connection and any skill-specific configuration.

## Available MCP Tools

The Linear MCP server provides these tools:

| Tool | Description |
|------|-------------|
| `list_teams` | List teams in your workspace |
| `get_team` | Get details for a specific team |
| `list_issues` | List issues with filters |
| `get_issue` | Get issue details by ID |
| `create_issue` | Create a new issue |
| `update_issue` | Update an existing issue |
| `list_issue_statuses` | List workflow states for a team |
| `get_issue_status` | Get details for a specific state |
| `list_issue_labels` | List labels in your workspace |
| `create_issue_label` | Create a new label |
| `list_projects` | List projects |
| `get_project` | Get project details |
| `create_project` | Create a new project |
| `update_project` | Update an existing project |
| `list_cycles` | List cycles (sprints) |
| `list_users` | List workspace members |
| `get_user` | Get user details |
| `list_documents` | List documents |
| `get_document` | Get document content |
| `create_document` | Create a new document |
| `update_document` | Update a document |
| `list_comments` | List issue comments |
| `create_comment` | Add a comment to an issue |
| `search_documentation` | Search Linear documentation |

## Available TACT Skills

| Skill | Description |
|-------|-------------|
| [taskmaster-sync](taskmaster-sync/) | Sync Task Master tasks to Linear |
| [speckit-sync](speckit-sync/) | Sync Speckit tasks to Linear |

## Sample Configuration

Here's a complete `.mcp.json` with both Task Master and Linear:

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
    "linear": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@anthropic/mcp-server-linear"],
      "env": {
        "LINEAR_API_KEY": "lin_api_..."
      }
    }
  }
}
```

## Codex Manual Configuration (API Key)

Codex uses `$CODEX_HOME/config.toml` (default: `~/.codex/config.toml`). Use the same server name
so the skill commands resolve correctly:

```toml
[mcp_servers.linear]
command = "npx"
args = ["-y", "@anthropic/mcp-server-linear"]
env = { LINEAR_API_KEY = "lin_api_..." }
```

## Troubleshooting

### "Linear workspace not connected"

The Linear plugin is not configured or authenticated:

1. Run `/plugin` and check if Linear is installed
2. If installed, re-authenticate by removing and re-adding the plugin
3. For manual config, verify your API key is valid at [Linear Settings → API](https://linear.app/settings/api)
4. Run `/check-connection` to diagnose

### "Invalid API key"

Your API key is malformed or revoked:

1. Go to [Linear Settings → API](https://linear.app/settings/api)
2. Check if your key is still active
3. If expired or revoked, create a new key
4. Update your `.mcp.json` or re-authenticate the plugin

### "Team not found"

The team name doesn't match your Linear workspace:

1. Ask Claude: "List my Linear teams"
2. Use the exact team name from the response
3. Team names are case-sensitive

### "State not found"

Your Linear workflow uses custom state names:

1. Ask Claude: "List issue statuses for team [team-name]"
2. See [docs/status-mapping.md](../../docs/status-mapping.md) for mapping rules
3. Custom workflows may require state type fallback (backlog, started, completed, canceled)

### "Permission denied"

Your API key doesn't have sufficient permissions:

1. Check the key's scope at [Linear Settings → API](https://linear.app/settings/api)
2. For issue creation/updates, you need **Read & Write** scope
3. Create a new key with appropriate permissions if needed

### MCP Server Not Starting

If the Linear MCP server fails to start:

1. Ensure Node.js 18+ is installed: `node --version`
2. Clear npm cache: `npm cache clean --force`
3. Try running manually: `npx @anthropic/mcp-server-linear`
4. Check for port conflicts or firewall issues

## Resources

- [Linear API Documentation](https://developers.linear.app/docs)
- [Linear GraphQL API Explorer](https://studio.apollographql.com/public/Linear-API/explorer)
- [MCP (Model Context Protocol) Documentation](https://modelcontextprotocol.io)
