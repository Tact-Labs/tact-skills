# TACT Config (`.tact/config.toml`)

TACT Task Master sync skills can optionally read a project-local config file to avoid repeated prompts and to apply consistent defaults when creating or updating PM items.

## Location

Create this file in your project root:

`./.tact/config.toml`

If the file does not exist, all skills fall back to interactive selection (or existing task metadata).

## Precedence

When syncing a Task Master task:

1. **Existing per-task metadata** (e.g., `linearIssueId`, `jiraKey`, `asanaTaskGid`)
2. **Explicit user instruction** in the current prompt/command (e.g., “use team X”)
3. **`.tact/config.toml` defaults**
4. **Heuristics / interactive selection** (e.g., pick the only team if there’s exactly one)

## Schema

TACT config is TOML. Unknown keys are ignored (forward-compatible).

### `[tact]` (recommended)

```toml
[tact]
project = "my-project"        # string; default: Task Master metadata.projectName (if available)
user = "Your Name"            # string; default: "me" (if supported by PM tool)
assign_to_self = true         # bool; default: false
tag = "TACT"                  # string; default: "TACT"
default_pm = "linear"         # string (optional): "linear" | "jira" | "asana"
```

Notes:
- `project` is intended as a human-readable project name for consistent labeling/metadata; individual PM tools may also have their own `project` fields below.
- `user` is used when a PM tool requires a user identifier lookup; when supported, `"me"` is preferred.

### `[linear]` (optional)

```toml
[linear]
team = "Tact ai"              # string (optional): team name or team ID
project = "TACT Skills"       # string (optional): Linear project name or ID
```

### `[jira]` (optional)

```toml
[jira]
project_key = "DEV"           # string (optional): Jira project key for new issues
issue_type = "Task"           # string (optional): default "Task"
```

### `[asana]` (optional)

```toml
[asana]
workspace = "My Workspace"    # string (optional): workspace name or GID
project = "My Project"        # string (optional): project name or GID
```

### `[status_map.<pm>]` (optional)

Override status mapping per PM tool using canonical Task Master statuses as keys.

Allowed keys:
- `pending`, `in_progress`, `review`, `done`, `deferred`, `cancelled`

Example:

```toml
[status_map.linear]
pending = "Todo"
review = "QA"
```

### `[filters.<pm>]` (optional; for backlog/todo workflows)

These fields are reserved for backlog/todo fetch/pull commands:

```toml
[filters.linear]
backlog_states = ["Backlog", "Todo"]

[filters.jira]
todo_statuses = ["To Do"]      # optional: prefer exact status names over statusCategory
extra_jql = "labels not in (TACT)"     # optional: appended as AND (<extra_jql>)

[filters.asana]
todo_sections = ["To Do", "Backlog"]
```

## Validation Behavior

If `./.tact/config.toml` exists but:
- is not valid TOML, or
- contains a value of the wrong type (e.g., `assign_to_self = "yes"`),

the sync command should stop and report a clear error pointing at the file and the offending key, so the user can fix it.

## Sample Config

See `docs/examples/tact-config.toml`.
