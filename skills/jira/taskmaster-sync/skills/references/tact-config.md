# TACT Config Reference (`.tact/config.toml`)

This skill can use `./.tact/config.toml` (project root) to provide defaults for sync (Jira project key, label, assignee preference).

## Load + Precedence

1. Per-task metadata (e.g., `jiraKey`) always wins.
2. Explicit user instruction in the current prompt/command wins over config.
3. If `./.tact/config.toml` exists and is valid TOML, use it for defaults.
4. Otherwise, fall back to interactive selection / heuristics.

If the file exists but is invalid TOML or has invalid types, stop and report a clear validation error.

## Supported Fields

```toml
[tact]
tag = "TACT"            # default: "TACT" (used as Jira label)
assign_to_self = false  # default: false

[jira]
project_key = "DEV"     # optional: Jira project key for new issues
issue_type = "Task"     # optional: default "Task"
```

Optional mapping overrides:

```toml
[status_map.jira]
review = "In Review"
```

Optional backlog/todo filters (used by fetch/pull commands):

```toml
[filters.jira]
todo_statuses = ["To Do"]     # optional: prefer exact status names over statusCategory
extra_jql = "labels not in (TACT)"  # optional: appended as AND (<extra_jql>)
```
