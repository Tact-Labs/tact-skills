# TACT Config Reference (`.tact/config.toml`)

This skill can use `./.tact/config.toml` (project root) to provide defaults for sync (workspace/project selection, tag name, section mapping overrides).

## Load + Precedence

1. Per-task metadata (e.g., `asanaTaskGid`) always wins.
2. Explicit user instruction in the current prompt/command wins over config.
3. If `./.tact/config.toml` exists and is valid TOML, use it for defaults.
4. Otherwise, fall back to interactive selection / heuristics.

If the file exists but is invalid TOML or has invalid types, stop and report a clear validation error.

## Supported Fields

```toml
[tact]
tag = "TACT"            # default: "TACT" (Asana tag name, if supported)
assign_to_self = false  # default: false

[asana]
workspace = "My Workspace" # optional: workspace name or GID
project = "My Project"     # optional: project name or GID
```

Optional section mapping overrides:

```toml
[status_map.asana]
pending = "To Do"
review = "Review"
done = "Complete"
```

Optional backlog/todo filters (used by fetch/pull commands):

```toml
[filters.asana]
todo_sections = ["To Do", "Backlog"]
```
