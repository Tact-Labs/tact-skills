---
name: jira-speckit-sync
description: Syncs Speckit tasks to Jira and supports backlog preview + pull into Speckit. Use this skill when syncing all Speckit tasks, syncing a single task, updating task status, or importing backlog issues into Speckit. This skill stores external issue identifiers in Speckit task metadata to avoid duplicates.
---

# Speckit to Jira Sync

This skill synchronizes Speckit tasks (from `specs/*/tasks.md`) with a Jira workspace.

## Prerequisites

The Jira MCP plugin must be connected. Verify connection:
```bash
mcp-cli call jira/list_projects "{}"
```

## Optional: `.tact/config.toml`

If `./.tact/config.toml` exists, load it (TOML) and apply defaults per `references/tact-config.md`.
If the config file exists but is invalid, stop and surface a clear validation error.

## Speckit Task Metadata

Speckit tasks store external identifiers in an inline metadata comment on the task line:
```
- [ ] T123 [US1] Example task <!-- tact: {"jiraIssueId": "...", "jiraKey": "...", "status": "pending"} -->
```

## Status Mapping

Speckit statuses map to canonical statuses documented in `docs/status-mapping.md`.

## Core Workflows

- Verify Jira connection
- Ensure labels/tags (if applicable)
- Sync tasks by creating or updating Jira issues
- Store `jiraIssueId` and `jiraKey` in task metadata

See `references/sync-workflow.md` for the complete step-by-step workflow.
