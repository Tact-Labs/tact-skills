---
name: asana-speckit-sync
description: Syncs Speckit tasks to Asana and supports backlog preview + pull into Speckit. Use this skill when syncing all Speckit tasks, syncing a single task, updating task status, or importing backlog issues into Speckit. This skill stores external issue identifiers in Speckit task metadata to avoid duplicates.
---

# Speckit to Asana Sync

This skill synchronizes Speckit tasks (from `specs/*/tasks.md`) with a Asana workspace.

## Prerequisites

The Asana MCP plugin must be connected. Verify connection:
```bash
mcp-cli call asana/list_workspaces "{}"
```

## Optional: `.tact/config.toml`

If `./.tact/config.toml` exists, load it (TOML) and apply defaults per `references/tact-config.md`.
If the config file exists but is invalid, stop and surface a clear validation error.

## Speckit Task Metadata

Speckit tasks store external identifiers in an inline metadata comment on the task line:
```
- [ ] T123 [US1] Example task <!-- tact: {"asanaTaskGid": "...", "asanaProjectGid": "...", "status": "pending"} -->
```

## Status Mapping

Speckit statuses map to canonical statuses documented in `docs/status-mapping.md`.

## Core Workflows

- Verify Asana connection
- Ensure labels/tags (if applicable)
- Sync tasks by creating or updating Asana issues
- Store `asanaTaskGid` and `asanaProjectGid` in task metadata

See `references/sync-workflow.md` for the complete step-by-step workflow.
