Sync Speckit Task to Jira

Arguments: $ARGUMENTS (task ID)

Sync a single Speckit task to Jira using its task ID.

## Steps

1. Load `.tact/config.toml` if present
2. Verify Jira connection
3. Read the task from `specs/*/tasks.md`
4. Create or update the Jira issue
5. Store `jiraIssueId` and `jiraKey` in task metadata
6. Save the updated task line
