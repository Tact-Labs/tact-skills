---
name: linear-speckit-sync
description: Syncs Speckit tasks to Linear and supports backlog preview + pull into Speckit. Use this skill when syncing all Speckit tasks, syncing a single task, updating task status, or importing backlog issues into Speckit. This skill stores external issue identifiers in Speckit task metadata to avoid duplicates.
---

# Speckit to Linear Sync

This skill synchronizes Speckit tasks (from `specs/*/tasks.md`) with a Linear workspace.

## Prerequisites

The Linear MCP plugin must be connected. Verify connection:
```bash
mcp-cli call linear/list_teams "{}"
```

## Optional: `.tact/config.toml`

If `./.tact/config.toml` exists, load it (TOML) and apply defaults per `references/tact-config.md`.
If the config file exists but is invalid, stop and surface a clear validation error.

## Speckit Task Metadata

Speckit tasks store external identifiers in an inline metadata comment on the task line:
```
- [ ] T123 [US1] Example task <!-- tact: {"linearIssueId": "...", "linearIdentifier": "...", "status": "pending"} -->
```

## Status Mapping

Speckit statuses map to canonical statuses documented in `docs/status-mapping.md`.

## Core Workflows

- Verify Linear connection
- Ensure labels/tags (if applicable)
- Sync tasks by creating or updating Linear issues
- Store `linearIssueId` and `linearIdentifier` in task metadata

See `references/sync-workflow.md` for the complete step-by-step workflow.
