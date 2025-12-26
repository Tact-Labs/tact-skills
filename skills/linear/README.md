# Linear Integration

Setup instructions for connecting Linear to Claude Code.

## Installation

In Claude Code, run:

```
/plugin
```

Search for **"linear"** and install the Linear plugin. Follow the prompts to connect your Linear workspace.

## Verify Connection

After installation, verify the connection by asking Claude to list your teams:

```
List my Linear teams
```

Or run the check-connection command from a Linear skill:

```
/check-connection
```

## Available Skills

| Skill | Description |
|-------|-------------|
| [taskmaster-sync](taskmaster-sync/) | Sync Task Master tasks to Linear |

## Troubleshooting

### "Linear workspace not connected"

The Linear plugin is not configured or authenticated:

1. Run `/plugin` and check if Linear is installed
2. If installed, re-authenticate by removing and re-adding the plugin
3. Run `/check-connection` to diagnose

### "Team not found"

The team name doesn't match your Linear workspace:

1. Ask Claude: "List my Linear teams"
2. Use the exact team name from the response

### "State not found"

Your Linear workflow uses custom state names:

1. Ask Claude: "List issue statuses for team [team-name]"
2. See [docs/status-mapping.md](../../docs/status-mapping.md) for mapping rules
