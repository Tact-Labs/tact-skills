Fetch Backlog/To Do from Asana (Assigned to Me)

List Asana tasks that are in "backlog"/"To Do" sections, not completed, and assigned to the current user. Do not modify Task Master files; only return a preview list.

## Steps

0. **Optional `.tact` config**:
   - If `./.tact/config.toml` exists, load it and apply defaults.
   - If invalid, stop and report a clear error pointing at `./.tact/config.toml`.
   - Note: if `tact.assign_to_self = true`, this assigned-only mode is usually the default preference.

1. **Resolve workspace + project + sections** exactly like `/fetch-backlog-todo`.

2. **Fetch tasks with assignee filter**:
   - If the Asana MCP server supports filtering by assignee:
     - Use `"assignee": "me"` when supported, otherwise resolve the current user GID and filter by that.
   - If filtering is not supported server-side, fetch tasks then filter client-side by assignee.
   - Handle pagination until exhausted.

3. **Return a Task Master preview list**:
   - Same output fields as `/fetch-backlog-todo`.

