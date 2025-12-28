# Jira Integration

Setup instructions for connecting Jira to Claude Code.

## Claude Code (Plugin Marketplace)

In Claude Code, run:

```
/plugin
```

Search for **"atlassian"** and install the Atlassian plugin. Follow the prompts to connect your Jira (and Confluence) workspace.

## Verify Connection

After installation, verify the connection by asking Claude to list your projects:

```
List my Jira projects
```

Or search for issues:

```
Search for open issues assigned to me in Jira
```

## Alternative: Manual MCP Configuration

If you prefer manual configuration or need Server/Data Center support, two MCP server options are available:

| Option | Best For | Auth Method |
|--------|----------|-------------|
| [Official Atlassian MCP](https://github.com/atlassian/atlassian-mcp-server) | Atlassian Cloud users | OAuth 2.1 |
| [mcp-atlassian (sooperset)](https://github.com/sooperset/mcp-atlassian) | Cloud or Server/Data Center | API Token, PAT, or OAuth 2.0 |

The community `mcp-atlassian` server offers more tools including `jira_transition_issue` for status management.

### Manual Setup (mcp-atlassian)

#### Prerequisites

- Docker installed and running
- Jira Cloud URL (e.g., `https://your-company.atlassian.net`)
- Atlassian API token

#### Step 1: Generate API Token

1. Go to [Atlassian API Tokens](https://id.atlassian.com/manage-profile/security/api-tokens)
2. Click **Create API token**
3. Give it a label (e.g., "Claude Code MCP")
4. Copy the generated token immediately (you won't see it again)

#### Step 2: Configure MCP

Add to your `.mcp.json` file. Use the `atlassian` server name so the skill commands resolve correctly:

```json
{
  "mcpServers": {
    "atlassian": {
      "type": "stdio",
      "command": "docker",
      "args": [
        "run", "-i", "--rm",
        "-e", "JIRA_URL",
        "-e", "JIRA_USERNAME",
        "-e", "JIRA_API_TOKEN",
        "ghcr.io/sooperset/mcp-atlassian:latest"
      ],
      "env": {
        "JIRA_URL": "https://your-company.atlassian.net",
        "JIRA_USERNAME": "your-email@company.com",
        "JIRA_API_TOKEN": "your-api-token-here"
      }
    }
  }
}
```

#### Step 3: Restart Claude Code

Restart Claude Code to load the new MCP server configuration.

### Manual Setup (Official Atlassian MCP)

For a simpler OAuth-based setup with Atlassian Cloud (no Docker required). Use the
`atlassian` server name so the skill commands resolve correctly:

```json
{
  "mcpServers": {
    "atlassian": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://mcp.atlassian.com/v1/sse"]
    }
  }
}
```

Run the command once manually to complete OAuth authentication:
```bash
npx -y mcp-remote https://mcp.atlassian.com/v1/sse
```

This opens a browser for Atlassian login and permission approval.

### Jira Server/Data Center

For on-premises Jira, use Personal Access Tokens (PAT) with mcp-atlassian:

1. Go to your Jira profile → **Personal Access Tokens**
2. Create a new token with appropriate permissions
3. Configure with PAT instead of API token:

```json
{
  "mcpServers": {
    "atlassian": {
      "type": "stdio",
      "command": "docker",
      "args": [
        "run", "-i", "--rm",
        "-e", "JIRA_URL",
        "-e", "JIRA_PERSONAL_TOKEN",
        "ghcr.io/sooperset/mcp-atlassian:latest"
      ],
      "env": {
        "JIRA_URL": "https://jira.your-company.com",
        "JIRA_PERSONAL_TOKEN": "your-personal-access-token"
      }
    }
  }
}
```

## Available Tools

### Read Operations

| Tool | Description |
|------|-------------|
| `jira_search` | Search issues using JQL |
| `jira_get_issue` | Get issue details by key |
| `jira_get_all_projects` | List all accessible projects |
| `jira_get_project_issues` | Get issues for a project |
| `jira_get_transitions` | Get available status transitions |
| `jira_get_agile_boards` | List agile boards |
| `jira_get_sprints_from_board` | Get sprints for a board |
| `jira_get_sprint_issues` | Get issues in a sprint |

### Write Operations

| Tool | Description |
|------|-------------|
| `jira_create_issue` | Create a new issue |
| `jira_update_issue` | Update issue fields |
| `jira_transition_issue` | Change issue status |
| `jira_add_comment` | Add a comment to an issue |
| `jira_batch_create_issues` | Create multiple issues |
| `jira_link_to_epic` | Link issue to an epic |

## Status Management via Transitions

Jira uses **workflow transitions** rather than direct status updates. To change an issue's status:

1. **Get available transitions** for the issue:
   ```
   What transitions are available for PROJ-123?
   ```

2. **Execute the transition** by name or ID:
   ```
   Transition PROJ-123 to "In Progress"
   ```

### Transition-Based Status Mapping

See [docs/status-mapping.md](../../docs/status-mapping.md) for canonical status mappings.

| Canonical Status | Typical Jira Transition |
|------------------|------------------------|
| `pending` | (initial state) |
| `in-progress` | "Start Progress" or "In Progress" |
| `review` | "Submit for Review" or "In Review" |
| `done` | "Done" or "Resolve" |
| `cancelled` | "Cancel" or "Won't Do" |

**Note:** Transition names vary by project workflow. Always fetch available transitions first.

## Troubleshooting

### "Authentication failed"

1. Verify your API token is correct and not expired
2. Ensure the email matches your Atlassian account
3. Check the Jira URL doesn't have a trailing slash

### "Project not found"

1. Ask Claude: "List my Jira projects"
2. Verify you have access to the project in Jira's web UI
3. Use the exact project key (e.g., "PROJ" not "Project Name")

### "Transition not available"

Jira workflows restrict which transitions are valid from the current status:

1. Ask Claude: "What transitions are available for PROJ-123?"
2. The issue may need to be in a different status first
3. Your user may lack permission for that transition

### Docker not running

The mcp-atlassian server requires Docker:

```bash
# Check Docker status
docker info

# Start Docker if needed (varies by OS)
```

### Rate limiting

Atlassian Cloud has API rate limits. If you hit limits:
- Wait a few minutes before retrying
- Consider batching operations
- Premium/Enterprise plans have higher limits

## Security Notes

- Never commit API tokens to version control
- Use environment variables or `.env` files for credentials
- API tokens inherit your Jira permissions
- Revoke tokens at [Atlassian API Tokens](https://id.atlassian.com/manage-profile/security/api-tokens) if compromised

## Available Skills

Skills that use Jira integration:

| Skill | Description |
|-------|-------------|
| [jira-taskmaster-sync](taskmaster-sync/) | Syncs Task Master tasks to Jira via workflow transitions |
| [jira-speckit-sync](speckit-sync/) | Syncs Speckit tasks to Jira via workflow transitions |

## Resources

- [mcp-atlassian Repository](https://github.com/sooperset/mcp-atlassian)
- [Official Atlassian MCP Server](https://github.com/atlassian/atlassian-mcp-server)
- [Atlassian API Token Management](https://id.atlassian.com/manage-profile/security/api-tokens)
- [Jira REST API Documentation](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro/)
- [Status Mapping Reference](../../docs/status-mapping.md)
