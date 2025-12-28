Start Task and Sync to Jira

Arguments: $ARGUMENTS (task ID)

Set the Speckit task status to `in-progress` and sync to Jira.

## Steps

1. Load `.tact/config.toml` if present
2. Update task metadata `status` to `in-progress` in `specs/*/tasks.md`
3. Verify Jira connection
4. Create or update the Jira issue
5. Store `jiraIssueId` and `jiraKey` in task metadata
6. Report the updated status
