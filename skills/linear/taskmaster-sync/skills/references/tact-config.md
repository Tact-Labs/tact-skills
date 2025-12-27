# TACT Config Reference (`.tact/config.toml`)

This skill can use `./.tact/config.toml` (project root) to provide defaults for sync (team, project, label/tag, assignee).

## Load + Precedence

1. Per-task metadata (e.g., `linearIssueId`) always wins.
2. Explicit user instruction in the current prompt/command wins over config.
3. If `./.tact/config.toml` exists and is valid TOML, use it for defaults.
4. Otherwise, fall back to interactive selection / heuristics.

If the file exists but is invalid TOML or has invalid types, stop and report a clear validation error.

## Supported Fields

```toml
[tact]
tag = "TACT"            # default: "TACT"
assign_to_self = false  # default: false

[linear]
team = "Tact ai"        # optional: team name or team ID
project = "My Project"  # optional: Linear project name or ID
```

Optional mapping overrides:

```toml
[status_map.linear]
review = "In Review"
```

Optional backlog/todo filters (used by fetch/pull commands):

```toml
[filters.linear]
backlog_states = ["Backlog", "Todo"]
```
