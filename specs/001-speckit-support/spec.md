# Feature Specification: Speckit Support

**Feature Branch**: `001-speckit-support`  
**Created**: 2025-12-27  
**Status**: Draft  
**Input**: User description: "I want to build support for speckit. The same way I supported taskmaster tasks sync, I want to do now with speckit."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Sync Speckit Tasks to PM Tool (Priority: P1)

As a developer using Speckit, I want my Speckit tasks to create or update
matching issues in my PM tool so my team sees accurate status and ownership.

**Why this priority**: Core value is keeping project management aligned with
Speckit work.

**Independent Test**: Create a Speckit task set, run a sync, and confirm all
tasks appear in the PM tool with correct titles and statuses.

**Acceptance Scenarios**:

1. **Given** Speckit tasks exist locally, **When** I run a full sync, **Then**
   matching issues are created or updated in the PM tool.
2. **Given** a task already synced, **When** I run sync again, **Then** the
   existing PM issue is updated without duplication.

---

### User Story 2 - Keep Status in Sync (Priority: P2)

As a developer, I want status changes in Speckit to reflect in the PM tool so
status reporting stays current without manual updates.

**Why this priority**: Status drift causes planning errors and duplicated work.

**Independent Test**: Change a Speckit task status and run the update command;
verify the PM issue state matches.

**Acceptance Scenarios**:

1. **Given** a synced task, **When** I change its status in Speckit and run the
   update workflow, **Then** the PM issue status updates accordingly.

---

### User Story 3 - Import PM Backlog into Speckit (Priority: P3)

As a developer, I want to pull PM backlog items into Speckit so planning can
start from existing PM work.

**Why this priority**: Teams often already track work in the PM tool.

**Independent Test**: Pull backlog issues and verify Speckit tasks are created
with correct titles and references.

**Acceptance Scenarios**:

1. **Given** backlog issues exist in the PM tool, **When** I run the backlog
   import command, **Then** Speckit tasks are created for each issue.

---

### Edge Cases

- What happens when a Speckit task lacks a required field (title or status)?
- How does sync handle a PM issue that was deleted or is inaccessible?
- What happens when two Speckit tasks map to the same PM issue ID?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide Speckit skill definitions and command
  workflows comparable to existing Task Master sync skills.
- **FR-002**: System MUST support full sync of all Speckit tasks to a selected
  PM tool.
- **FR-003**: System MUST support per-task sync and status update workflows.
- **FR-004**: System MUST store PM issue identifiers alongside Speckit tasks to
  prevent duplicates across sync runs.
- **FR-005**: System MUST support importing backlog items from PM tools into
  Speckit tasks.
- **FR-006**: System MUST document installation, configuration, and usage for
  Speckit support.
- **FR-007**: System MUST update compatibility matrices when Speckit support is
  added or changed.

### Acceptance Criteria

- **AC-001**: A full sync creates or updates PM issues for every Speckit task
  without duplicates.
- **AC-002**: A per-task update reflects the latest Speckit status in the PM
  tool.
- **AC-003**: Backlog import produces Speckit tasks that can be synced without
  manual rework.
- **AC-004**: Documentation enables setup without relying on external guidance.

## Scope

### In Scope

- Speckit task sync, status updates, and backlog import parity with existing
  Task Master sync skills.
- Documentation and compatibility updates required for Speckit support.

### Out of Scope

- Building or modifying MCP servers or provider authentication flows.
- Supporting PM tools beyond Linear, Jira, and Asana.

## Compatibility & Integration *(mandatory for skill/CLI changes)*

- **Supported PM tools**: Linear, Jira, Asana
- **Supported agents**: Claude Code (all supported PM tools), Codex CLI (Linear
  only)
- **Required MCP plugins**: Corresponding PM tool MCP plugin
- **Status mapping changes**: Add Speckit mappings to `docs/status-mapping.md`
- **Task metadata fields**: Store PM issue identifiers in Speckit task metadata
- **Out-of-scope combinations**: Codex CLI with Jira or Asana

### Key Entities *(include if feature involves data)*

- **Speckit Task**: Work item defined by Speckit, including title, status, and
  metadata for external identifiers.
- **PM Issue**: External issue in Linear/Jira/Asana mapped to a Speckit task.
- **Status Mapping**: Defined relationship between Speckit task states and PM
  workflow states.
- **Sync Configuration**: User-provided settings that select PM tool and
  defaults.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 95% of Speckit tasks sync to the PM tool without manual
  intervention on the first run.
- **SC-002**: A status change in Speckit is reflected in the PM tool within one
  explicit update run.
- **SC-003**: Users can complete a full initial setup and sync in under
  10 minutes using documentation alone.
- **SC-004**: At least 90% of imported backlog issues create valid Speckit tasks
  without manual edits.

## Assumptions

- Speckit tasks have a consistent, parseable status field and a stable task
  identifier.
- Speckit supports adding or persisting metadata required for external IDs.
- Existing PM MCP plugins provide the necessary list/create/update operations.

## Dependencies

- Availability of Speckit task artifacts and status vocabulary.
- Access to PM tool MCP plugins for Linear, Jira, and Asana.
