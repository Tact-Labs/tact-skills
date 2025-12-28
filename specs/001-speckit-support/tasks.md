---

description: "Task list for Speckit support"
---

# Tasks: Speckit Support

**Input**: Design documents from `/specs/001-speckit-support/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Tests are OPTIONAL - none requested in the feature specification.

**Documentation**: Speckit support requires documentation and compatibility updates.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create Speckit skill directory layout in /home/ailton/Work/tact/tact-skills/skills/linear/speckit-sync/ and /home/ailton/Work/tact/tact-skills/skills/jira/speckit-sync/ and /home/ailton/Work/tact/tact-skills/skills/asana/speckit-sync/
- [x] T002 [P] Add Speckit skill README placeholders in /home/ailton/Work/tact/tact-skills/skills/linear/speckit-sync/README.md and /home/ailton/Work/tact/tact-skills/skills/jira/speckit-sync/README.md and /home/ailton/Work/tact/tact-skills/skills/asana/speckit-sync/README.md

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T003 Implement Speckit task parser in /home/ailton/Work/tact/tact-skills/lib/speckit/tasks.js
- [x] T004 Implement Speckit task metadata helpers in /home/ailton/Work/tact/tact-skills/lib/speckit/metadata.js
- [x] T005 Define Speckit status mapping constants in /home/ailton/Work/tact/tact-skills/lib/speckit/status-mapping.js
- [x] T006 Update canonical status mappings in /home/ailton/Work/tact/tact-skills/docs/status-mapping.md
- [x] T007 Add Speckit sync workflow reference in /home/ailton/Work/tact/tact-skills/skills/linear/speckit-sync/skills/references/sync-workflow.md and /home/ailton/Work/tact/tact-skills/skills/jira/speckit-sync/skills/references/sync-workflow.md and /home/ailton/Work/tact/tact-skills/skills/asana/speckit-sync/skills/references/sync-workflow.md

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Sync Speckit Tasks to PM Tool (Priority: P1) 🎯 MVP

**Goal**: Full sync creates or updates PM issues for all Speckit tasks.

**Independent Test**: Run full sync and confirm all Speckit tasks appear in the PM tool without duplicates.

### Implementation for User Story 1

- [x] T008 [P] [US1] Define Speckit SKILL.md for Linear in /home/ailton/Work/tact/tact-skills/skills/linear/speckit-sync/skills/SKILL.md
- [x] T009 [P] [US1] Define Speckit SKILL.md for Jira in /home/ailton/Work/tact/tact-skills/skills/jira/speckit-sync/skills/SKILL.md
- [x] T010 [P] [US1] Define Speckit SKILL.md for Asana in /home/ailton/Work/tact/tact-skills/skills/asana/speckit-sync/skills/SKILL.md
- [x] T011 [P] [US1] Implement full sync command for Linear in /home/ailton/Work/tact/tact-skills/skills/linear/speckit-sync/commands/sync.md
- [x] T012 [P] [US1] Implement full sync command for Jira in /home/ailton/Work/tact/tact-skills/skills/jira/speckit-sync/commands/sync.md
- [x] T013 [P] [US1] Implement full sync command for Asana in /home/ailton/Work/tact/tact-skills/skills/asana/speckit-sync/commands/sync.md
- [x] T014 [P] [US1] Implement per-task sync command for Linear in /home/ailton/Work/tact/tact-skills/skills/linear/speckit-sync/commands/sync-task.md
- [x] T015 [P] [US1] Implement per-task sync command for Jira in /home/ailton/Work/tact/tact-skills/skills/jira/speckit-sync/commands/sync-task.md
- [x] T016 [P] [US1] Implement per-task sync command for Asana in /home/ailton/Work/tact/tact-skills/skills/asana/speckit-sync/commands/sync-task.md

**Checkpoint**: User Story 1 should be fully functional and independently testable

---

## Phase 4: User Story 2 - Keep Status in Sync (Priority: P2)

**Goal**: Speckit status changes update the PM tool status on demand.

**Independent Test**: Change a Speckit task status and confirm the PM issue updates after running the status command.

### Implementation for User Story 2

- [x] T017 [P] [US2] Implement start-task command for Linear in /home/ailton/Work/tact/tact-skills/skills/linear/speckit-sync/commands/start-task.md
- [x] T018 [P] [US2] Implement start-task command for Jira in /home/ailton/Work/tact/tact-skills/skills/jira/speckit-sync/commands/start-task.md
- [x] T019 [P] [US2] Implement start-task command for Asana in /home/ailton/Work/tact/tact-skills/skills/asana/speckit-sync/commands/start-task.md
- [x] T020 [P] [US2] Implement complete-task command for Linear in /home/ailton/Work/tact/tact-skills/skills/linear/speckit-sync/commands/complete-task.md
- [x] T021 [P] [US2] Implement complete-task command for Jira in /home/ailton/Work/tact/tact-skills/skills/jira/speckit-sync/commands/complete-task.md
- [x] T022 [P] [US2] Implement complete-task command for Asana in /home/ailton/Work/tact/tact-skills/skills/asana/speckit-sync/commands/complete-task.md
- [x] T023 [P] [US2] Implement review-task command for Linear in /home/ailton/Work/tact/tact-skills/skills/linear/speckit-sync/commands/review-task.md
- [x] T024 [P] [US2] Implement review-task command for Jira in /home/ailton/Work/tact/tact-skills/skills/jira/speckit-sync/commands/review-task.md
- [x] T025 [P] [US2] Implement review-task command for Asana in /home/ailton/Work/tact/tact-skills/skills/asana/speckit-sync/commands/review-task.md
- [x] T026 [P] [US2] Implement cancel-task command for Linear in /home/ailton/Work/tact/tact-skills/skills/linear/speckit-sync/commands/cancel-task.md
- [x] T027 [P] [US2] Implement cancel-task command for Jira in /home/ailton/Work/tact/tact-skills/skills/jira/speckit-sync/commands/cancel-task.md
- [x] T028 [P] [US2] Implement cancel-task command for Asana in /home/ailton/Work/tact/tact-skills/skills/asana/speckit-sync/commands/cancel-task.md

**Checkpoint**: User Story 2 status updates work independently

---

## Phase 5: User Story 3 - Import PM Backlog into Speckit (Priority: P3)

**Goal**: PM backlog issues can be imported into Speckit tasks.

**Independent Test**: Run backlog import and confirm Speckit tasks are created with correct references.

### Implementation for User Story 3

- [x] T029 [P] [US3] Implement fetch backlog command for Linear in /home/ailton/Work/tact/tact-skills/skills/linear/speckit-sync/commands/fetch-backlog-todo.md
- [x] T030 [P] [US3] Implement fetch backlog command for Jira in /home/ailton/Work/tact/tact-skills/skills/jira/speckit-sync/commands/fetch-backlog-todo.md
- [x] T031 [P] [US3] Implement fetch backlog command for Asana in /home/ailton/Work/tact/tact-skills/skills/asana/speckit-sync/commands/fetch-backlog-todo.md
- [x] T032 [P] [US3] Implement pull backlog command for Linear in /home/ailton/Work/tact/tact-skills/skills/linear/speckit-sync/commands/pull-backlog-todo.md
- [x] T033 [P] [US3] Implement pull backlog command for Jira in /home/ailton/Work/tact/tact-skills/skills/jira/speckit-sync/commands/pull-backlog-todo.md
- [x] T034 [P] [US3] Implement pull backlog command for Asana in /home/ailton/Work/tact/tact-skills/skills/asana/speckit-sync/commands/pull-backlog-todo.md
- [x] T035 [P] [US3] Implement assigned backlog fetch for Linear in /home/ailton/Work/tact/tact-skills/skills/linear/speckit-sync/commands/fetch-backlog-todo-assigned.md
- [x] T036 [P] [US3] Implement assigned backlog fetch for Jira in /home/ailton/Work/tact/tact-skills/skills/jira/speckit-sync/commands/fetch-backlog-todo-assigned.md
- [x] T037 [P] [US3] Implement assigned backlog fetch for Asana in /home/ailton/Work/tact/tact-skills/skills/asana/speckit-sync/commands/fetch-backlog-todo-assigned.md
- [x] T038 [P] [US3] Implement assigned backlog pull for Linear in /home/ailton/Work/tact/tact-skills/skills/linear/speckit-sync/commands/pull-backlog-todo-assigned.md
- [x] T039 [P] [US3] Implement assigned backlog pull for Jira in /home/ailton/Work/tact/tact-skills/skills/jira/speckit-sync/commands/pull-backlog-todo-assigned.md
- [x] T040 [P] [US3] Implement assigned backlog pull for Asana in /home/ailton/Work/tact/tact-skills/skills/asana/speckit-sync/commands/pull-backlog-todo-assigned.md

**Checkpoint**: User Story 3 backlog import works independently

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T041 [P] Update compatibility matrices in /home/ailton/Work/tact/tact-skills/README.md
- [x] T042 [P] Update Speckit setup guidance in /home/ailton/Work/tact/tact-skills/docs/getting-started.md
- [x] T043 [P] Update CLI docs for Speckit skill install in /home/ailton/Work/tact/tact-skills/docs/cli.md
- [x] T044 [P] Update Speckit task setup guidance in /home/ailton/Work/tact/tact-skills/docs/taskmaster-setup.md
- [x] T045 [P] Update skill references for Speckit in /home/ailton/Work/tact/tact-skills/skills/linear/README.md and /home/ailton/Work/tact/tact-skills/skills/jira/README.md and /home/ailton/Work/tact/tact-skills/skills/asana/README.md
- [x] T046 [P] Update Speckit skill docs in /home/ailton/Work/tact/tact-skills/skills/linear/speckit-sync/README.md and /home/ailton/Work/tact/tact-skills/skills/jira/speckit-sync/README.md and /home/ailton/Work/tact/tact-skills/skills/asana/speckit-sync/README.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can proceed in parallel by PM tool
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational - no dependencies on other stories
- **User Story 2 (P2)**: Can start after User Story 1 if status commands reuse sync logic
- **User Story 3 (P3)**: Can start after User Story 1 if backlog import relies on base sync

### Parallel Opportunities

- Implement each PM tool command set in parallel after the shared foundation
- Documentation updates can run in parallel with User Story 3

---

## Parallel Example: User Story 1

```bash
Task: "Define Speckit SKILL.md for Linear in /home/ailton/Work/tact/tact-skills/skills/linear/speckit-sync/skills/SKILL.md"
Task: "Define Speckit SKILL.md for Jira in /home/ailton/Work/tact/tact-skills/skills/jira/speckit-sync/skills/SKILL.md"
Task: "Define Speckit SKILL.md for Asana in /home/ailton/Work/tact/tact-skills/skills/asana/speckit-sync/skills/SKILL.md"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1
4. Validate User Story 1 independently

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Validate sync parity
3. Add User Story 2 → Validate status updates
4. Add User Story 3 → Validate backlog import
5. Apply Polish phase updates

---

## Notes

- Tasks are written to be executable without additional context
- All file paths are absolute per task requirements
- Tests were not requested in the feature specification
