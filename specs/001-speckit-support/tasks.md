---
description: "Task list for Speckit support"
linearSync:
  lastSynced: "2025-12-28T00:21:49Z"
  team: "Tact ai"
  label: "TACT"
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

- [x] T001 Create Speckit skill directory layout in /home/ailton/Work/tact/tact-skills/skills/linear/speckit-sync/ and /home/ailton/Work/tact/tact-skills/skills/jira/speckit-sync/ and /home/ailton/Work/tact/tact-skills/skills/asana/speckit-sync/ <!-- linearIssueId: e4809445-d3f7-454c-9906-02d6daf92310, linearIdentifier: TAC-54 -->
- [x] T002 [P] Add Speckit skill README placeholders in /home/ailton/Work/tact/tact-skills/skills/linear/speckit-sync/README.md and /home/ailton/Work/tact/tact-skills/skills/jira/speckit-sync/README.md and /home/ailton/Work/tact/tact-skills/skills/asana/speckit-sync/README.md <!-- linearIssueId: 8021d21e-291b-46c3-b2e1-e70ded7e993c, linearIdentifier: TAC-55 -->

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T003 Implement Speckit task parser in /home/ailton/Work/tact/tact-skills/lib/speckit/tasks.js <!-- linearIssueId: a9a52c56-ba8a-4b5b-b42e-b7866f879b5e, linearIdentifier: TAC-56 -->
- [x] T004 Implement Speckit task metadata helpers in /home/ailton/Work/tact/tact-skills/lib/speckit/metadata.js <!-- linearIssueId: 8ecb38f1-b8b5-4f08-9636-b01e7c2f9235, linearIdentifier: TAC-57 -->
- [x] T005 Define Speckit status mapping constants in /home/ailton/Work/tact/tact-skills/lib/speckit/status-mapping.js <!-- linearIssueId: a2d3e2a1-ca30-4114-8722-bf4036e224be, linearIdentifier: TAC-58 -->
- [x] T006 Update canonical status mappings in /home/ailton/Work/tact/tact-skills/docs/status-mapping.md <!-- linearIssueId: 817adaa9-0e3d-44b7-aecc-3aefc66e151a, linearIdentifier: TAC-59 -->
- [x] T007 Add Speckit sync workflow reference in /home/ailton/Work/tact/tact-skills/skills/linear/speckit-sync/skills/references/sync-workflow.md and /home/ailton/Work/tact/tact-skills/skills/jira/speckit-sync/skills/references/sync-workflow.md and /home/ailton/Work/tact/tact-skills/skills/asana/speckit-sync/skills/references/sync-workflow.md <!-- linearIssueId: 0d58b0e3-00ec-455e-80d6-be6b60bdec63, linearIdentifier: TAC-60 -->

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Sync Speckit Tasks to PM Tool (Priority: P1) 🎯 MVP

**Goal**: Full sync creates or updates PM issues for all Speckit tasks.

**Independent Test**: Run full sync and confirm all Speckit tasks appear in the PM tool without duplicates.

### Implementation for User Story 1

- [x] T008 [P] [US1] Define Speckit SKILL.md for Linear in /home/ailton/Work/tact/tact-skills/skills/linear/speckit-sync/skills/SKILL.md <!-- linearIssueId: 2dd0cb8c-75f9-4545-b590-293d96fc54e6, linearIdentifier: TAC-61 -->
- [x] T009 [P] [US1] Define Speckit SKILL.md for Jira in /home/ailton/Work/tact/tact-skills/skills/jira/speckit-sync/skills/SKILL.md <!-- linearIssueId: 51e0ca80-bf64-45d1-a351-28198fecef48, linearIdentifier: TAC-62 -->
- [x] T010 [P] [US1] Define Speckit SKILL.md for Asana in /home/ailton/Work/tact/tact-skills/skills/asana/speckit-sync/skills/SKILL.md <!-- linearIssueId: 72349261-57f7-47a5-8e8f-731cc7915bd2, linearIdentifier: TAC-63 -->
- [x] T011 [P] [US1] Implement full sync command for Linear in /home/ailton/Work/tact/tact-skills/skills/linear/speckit-sync/commands/sync.md <!-- linearIssueId: 25e2024d-7146-4c41-8870-e71322481fa8, linearIdentifier: TAC-64 -->
- [x] T012 [P] [US1] Implement full sync command for Jira in /home/ailton/Work/tact/tact-skills/skills/jira/speckit-sync/commands/sync.md <!-- linearIssueId: d0ea7f7e-112a-4d5c-85a3-96829b44ba0a, linearIdentifier: TAC-65 -->
- [x] T013 [P] [US1] Implement full sync command for Asana in /home/ailton/Work/tact/tact-skills/skills/asana/speckit-sync/commands/sync.md <!-- linearIssueId: 3abf5ec7-0edc-4887-830d-df9bd662be8d, linearIdentifier: TAC-66 -->
- [x] T014 [P] [US1] Implement per-task sync command for Linear in /home/ailton/Work/tact/tact-skills/skills/linear/speckit-sync/commands/sync-task.md <!-- linearIssueId: 116362b8-f0c1-49bf-9c6a-9853eba31bdc, linearIdentifier: TAC-67 -->
- [x] T015 [P] [US1] Implement per-task sync command for Jira in /home/ailton/Work/tact/tact-skills/skills/jira/speckit-sync/commands/sync-task.md <!-- linearIssueId: d1e3483b-ffaa-4a68-9ebd-a8adc4270a1a, linearIdentifier: TAC-68 -->
- [x] T016 [P] [US1] Implement per-task sync command for Asana in /home/ailton/Work/tact/tact-skills/skills/asana/speckit-sync/commands/sync-task.md <!-- linearIssueId: 5225a287-a69d-4118-82a1-7c82c1496e5f, linearIdentifier: TAC-69 -->

**Checkpoint**: User Story 1 should be fully functional and independently testable

---

## Phase 4: User Story 2 - Keep Status in Sync (Priority: P2)

**Goal**: Speckit status changes update the PM tool status on demand.

**Independent Test**: Change a Speckit task status and confirm the PM issue updates after running the status command.

### Implementation for User Story 2

- [x] T017 [P] [US2] Implement start-task command for Linear in /home/ailton/Work/tact/tact-skills/skills/linear/speckit-sync/commands/start-task.md <!-- linearIssueId: 752298e1-e5ad-4243-91c4-596466c99f6c, linearIdentifier: TAC-70 -->
- [x] T018 [P] [US2] Implement start-task command for Jira in /home/ailton/Work/tact/tact-skills/skills/jira/speckit-sync/commands/start-task.md <!-- linearIssueId: a8776c94-161d-4a5e-b94d-ad563cd200a7, linearIdentifier: TAC-71 -->
- [x] T019 [P] [US2] Implement start-task command for Asana in /home/ailton/Work/tact/tact-skills/skills/asana/speckit-sync/commands/start-task.md <!-- linearIssueId: 7f3d275c-14d5-46fb-848e-cf19613d6887, linearIdentifier: TAC-72 -->
- [x] T020 [P] [US2] Implement complete-task command for Linear in /home/ailton/Work/tact/tact-skills/skills/linear/speckit-sync/commands/complete-task.md <!-- linearIssueId: 01b5f512-f31d-401e-9265-7fab87dbde93, linearIdentifier: TAC-73 -->
- [x] T021 [P] [US2] Implement complete-task command for Jira in /home/ailton/Work/tact/tact-skills/skills/jira/speckit-sync/commands/complete-task.md <!-- linearIssueId: 36a40a1c-dc21-4cd1-be1d-0bf43aedfe88, linearIdentifier: TAC-74 -->
- [x] T022 [P] [US2] Implement complete-task command for Asana in /home/ailton/Work/tact/tact-skills/skills/asana/speckit-sync/commands/complete-task.md <!-- linearIssueId: fbbcb3d8-e46b-46b8-bd28-a31bbcf16f77, linearIdentifier: TAC-75 -->
- [x] T023 [P] [US2] Implement review-task command for Linear in /home/ailton/Work/tact/tact-skills/skills/linear/speckit-sync/commands/review-task.md <!-- linearIssueId: 80119c73-d99d-4258-b06a-e113a3513b53, linearIdentifier: TAC-76 -->
- [x] T024 [P] [US2] Implement review-task command for Jira in /home/ailton/Work/tact/tact-skills/skills/jira/speckit-sync/commands/review-task.md <!-- linearIssueId: 085f941f-3299-4610-93f9-c8cd40f162cc, linearIdentifier: TAC-77 -->
- [x] T025 [P] [US2] Implement review-task command for Asana in /home/ailton/Work/tact/tact-skills/skills/asana/speckit-sync/commands/review-task.md <!-- linearIssueId: fa67e832-f358-4ec6-ba79-1f5cff113eee, linearIdentifier: TAC-78 -->
- [x] T026 [P] [US2] Implement cancel-task command for Linear in /home/ailton/Work/tact/tact-skills/skills/linear/speckit-sync/commands/cancel-task.md <!-- linearIssueId: ddc30f79-1ff0-47f4-abe0-b59a16a9978f, linearIdentifier: TAC-79 -->
- [x] T027 [P] [US2] Implement cancel-task command for Jira in /home/ailton/Work/tact/tact-skills/skills/jira/speckit-sync/commands/cancel-task.md <!-- linearIssueId: 9513f71d-3ba1-4192-87f5-855613fc277f, linearIdentifier: TAC-80 -->
- [x] T028 [P] [US2] Implement cancel-task command for Asana in /home/ailton/Work/tact/tact-skills/skills/asana/speckit-sync/commands/cancel-task.md <!-- linearIssueId: 57bc385a-57ba-4ce5-b1a5-d187986dad05, linearIdentifier: TAC-81 -->

**Checkpoint**: User Story 2 status updates work independently

---

## Phase 5: User Story 3 - Import PM Backlog into Speckit (Priority: P3)

**Goal**: PM backlog issues can be imported into Speckit tasks.

**Independent Test**: Run backlog import and confirm Speckit tasks are created with correct references.

### Implementation for User Story 3

- [x] T029 [P] [US3] Implement fetch backlog command for Linear in /home/ailton/Work/tact/tact-skills/skills/linear/speckit-sync/commands/fetch-backlog-todo.md <!-- linearIssueId: b59ee2c2-bd26-4a6e-b829-eb1d345a1258, linearIdentifier: TAC-82 -->
- [x] T030 [P] [US3] Implement fetch backlog command for Jira in /home/ailton/Work/tact/tact-skills/skills/jira/speckit-sync/commands/fetch-backlog-todo.md <!-- linearIssueId: 60d41860-429a-4ef3-bc2f-0274f01aaf9c, linearIdentifier: TAC-83 -->
- [x] T031 [P] [US3] Implement fetch backlog command for Asana in /home/ailton/Work/tact/tact-skills/skills/asana/speckit-sync/commands/fetch-backlog-todo.md <!-- linearIssueId: 4c16466d-31ac-4ce2-b701-3d360ba49a30, linearIdentifier: TAC-84 -->
- [x] T032 [P] [US3] Implement pull backlog command for Linear in /home/ailton/Work/tact/tact-skills/skills/linear/speckit-sync/commands/pull-backlog-todo.md <!-- linearIssueId: 5e90cde1-36d1-49d6-9449-167a4fff0b97, linearIdentifier: TAC-85 -->
- [x] T033 [P] [US3] Implement pull backlog command for Jira in /home/ailton/Work/tact/tact-skills/skills/jira/speckit-sync/commands/pull-backlog-todo.md <!-- linearIssueId: 40e5fa52-b929-41bb-a79d-cd351416b327, linearIdentifier: TAC-86 -->
- [x] T034 [P] [US3] Implement pull backlog command for Asana in /home/ailton/Work/tact/tact-skills/skills/asana/speckit-sync/commands/pull-backlog-todo.md <!-- linearIssueId: 12b73be0-2c65-4164-98b5-3f90a2e866f2, linearIdentifier: TAC-87 -->
- [x] T035 [P] [US3] Implement assigned backlog fetch for Linear in /home/ailton/Work/tact/tact-skills/skills/linear/speckit-sync/commands/fetch-backlog-todo-assigned.md <!-- linearIssueId: 62ba9d02-254d-47e4-b679-e567072884d9, linearIdentifier: TAC-88 -->
- [x] T036 [P] [US3] Implement assigned backlog fetch for Jira in /home/ailton/Work/tact/tact-skills/skills/jira/speckit-sync/commands/fetch-backlog-todo-assigned.md <!-- linearIssueId: c98d97b7-ab8b-4059-96bd-012097808fb7, linearIdentifier: TAC-89 -->
- [x] T037 [P] [US3] Implement assigned backlog fetch for Asana in /home/ailton/Work/tact/tact-skills/skills/asana/speckit-sync/commands/fetch-backlog-todo-assigned.md <!-- linearIssueId: 2afb140b-7a82-4950-8967-70fc1e11d6c7, linearIdentifier: TAC-90 -->
- [x] T038 [P] [US3] Implement assigned backlog pull for Linear in /home/ailton/Work/tact/tact-skills/skills/linear/speckit-sync/commands/pull-backlog-todo-assigned.md <!-- linearIssueId: 1e226399-d583-4ed2-9544-400198ef6dc3, linearIdentifier: TAC-91 -->
- [x] T039 [P] [US3] Implement assigned backlog pull for Jira in /home/ailton/Work/tact/tact-skills/skills/jira/speckit-sync/commands/pull-backlog-todo-assigned.md <!-- linearIssueId: b21e8feb-5e28-4c48-ab70-2e12b16a6552, linearIdentifier: TAC-92 -->
- [x] T040 [P] [US3] Implement assigned backlog pull for Asana in /home/ailton/Work/tact/tact-skills/skills/asana/speckit-sync/commands/pull-backlog-todo-assigned.md <!-- linearIssueId: 3179f975-6bb0-45b3-8bec-7111de73af32, linearIdentifier: TAC-93 -->

**Checkpoint**: User Story 3 backlog import works independently

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T041 [P] Update compatibility matrices in /home/ailton/Work/tact/tact-skills/README.md <!-- linearIssueId: 6a59d9f1-6ee1-4b8b-a8b2-3e121d881211, linearIdentifier: TAC-94 -->
- [x] T042 [P] Update Speckit setup guidance in /home/ailton/Work/tact/tact-skills/docs/getting-started.md <!-- linearIssueId: 8fae701d-13df-4a1c-aa43-d6ab8ddb9f99, linearIdentifier: TAC-95 -->
- [x] T043 [P] Update CLI docs for Speckit skill install in /home/ailton/Work/tact/tact-skills/docs/cli.md <!-- linearIssueId: efaaf00f-394b-425b-bdbe-fd6842e86040, linearIdentifier: TAC-96 -->
- [x] T044 [P] Update Speckit task setup guidance in /home/ailton/Work/tact/tact-skills/docs/taskmaster-setup.md <!-- linearIssueId: 1d0584d4-947f-43e3-8fab-0c27ae3f419d, linearIdentifier: TAC-97 -->
- [x] T045 [P] Update skill references for Speckit in /home/ailton/Work/tact/tact-skills/skills/linear/README.md and /home/ailton/Work/tact/tact-skills/skills/jira/README.md and /home/ailton/Work/tact/tact-skills/skills/asana/README.md <!-- linearIssueId: d451ab88-57bd-4ff4-b1fa-5fce9d4313e8, linearIdentifier: TAC-98 -->
- [x] T046 [P] Update Speckit skill docs in /home/ailton/Work/tact/tact-skills/skills/linear/speckit-sync/README.md and /home/ailton/Work/tact/tact-skills/skills/jira/speckit-sync/README.md and /home/ailton/Work/tact/tact-skills/skills/asana/speckit-sync/README.md <!-- linearIssueId: f463a922-5b5f-4539-85a9-b9605a80e3bb, linearIdentifier: TAC-99 -->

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
