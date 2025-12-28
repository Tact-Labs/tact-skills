# Data Model: Speckit Support

## Entities

### Speckit Task

- **Fields**:
  - id (string, stable identifier)
  - title (string, required)
  - description (string, optional)
  - status (string, required)
  - metadata (object, optional)
  - source_spec (string, spec path reference)
- **Validation rules**:
  - title MUST be non-empty
  - status MUST be one of the canonical status values
  - metadata keys for external IDs MUST be strings
- **State transitions**:
  - pending -> in-progress
  - in-progress -> review | done | cancelled
  - review -> done | in-progress
  - done -> in-progress (only if explicitly reopened)
  - cancelled -> pending (only if explicitly reactivated)

### PM Issue

- **Fields**:
  - issue_id (string, required)
  - issue_key (string, optional display identifier)
  - title (string, required)
  - status (string, required)
  - url (string, optional)
- **Validation rules**:
  - issue_id MUST be unique per PM tool
  - status MUST map to canonical status values

### Status Mapping

- **Fields**:
  - speckit_status (string, required)
  - pm_status (string, required)
  - pm_tool (string, required)
- **Validation rules**:
  - mappings MUST cover all canonical statuses
  - mappings MUST be documented in `docs/status-mapping.md`

### Sync Configuration

- **Fields**:
  - pm_tool (string, required)
  - team_or_project (string, optional)
  - default_assignee (string, optional)
  - label_or_tag (string, optional)
- **Validation rules**:
  - pm_tool MUST be one of Linear, Jira, Asana
  - configuration MUST be stored in documented config files

## Relationships

- Speckit Task <-> PM Issue: one-to-one mapping per PM tool
- Status Mapping applies to Speckit Task and PM Issue status fields
- Sync Configuration guides creation and update of PM Issues
