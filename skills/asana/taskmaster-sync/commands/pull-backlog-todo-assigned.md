Pull Backlog/To Do from Asana into Task Master (Assigned to Me)

Fetch Asana tasks in "To Do"/backlog sections (and not completed) that are assigned to the current user and create new Task Master tasks for any items not already present. De-duplicate using `asanaTaskGid` metadata.

## Steps

0. **Optional `.tact` config**:
   - If `./.tact/config.toml` exists, load it and apply defaults.
   - If invalid, stop and report a clear error pointing at `./.tact/config.toml`.
   - Note: if `tact.assign_to_self = true`, this assigned-only mode is usually the default preference.

1. **Verify Asana connection**:
```bash
mcp-cli call asana/list_workspaces '{}'
```

2. **Resolve workspace + project / sections / tasks with pagination**:
   - Same as `/fetch-backlog-todo`, but only include tasks assigned to the current user.
   - Prefer server-side filters if available; otherwise filter client-side after fetching each section.

3. **Create Task Master tasks**:
   - Same de-duplication + task creation rules as `/pull-backlog-todo`.

4. **Report**:
   - Total fetched, created, skipped (duplicates)
   - For created tasks: list `Task Master id -> Asana gid`

