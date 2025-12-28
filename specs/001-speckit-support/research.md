# Research: Speckit Support

## Decision 1: Speckit task source

- Decision: Treat Speckit task artifacts in `specs/*/tasks.md` as the primary
  task list for sync workflows.
- Rationale: Speckit output is already organized per spec and mirrors the
  workflow used in this repository for feature planning.
- Alternatives considered: A dedicated tasks.json file or a new database-backed
  task store (rejected as out of scope for this repo).

## Decision 2: Status vocabulary

- Decision: Map Speckit task states to the existing canonical statuses used in
  `docs/status-mapping.md` (pending/in-progress/review/done/cancelled).
- Rationale: Reusing canonical statuses keeps cross-tool behavior predictable
  and aligns with existing Task Master skills.
- Alternatives considered: Introducing Speckit-specific status values (rejected
  because it increases mapping complexity and documentation overhead).

## Decision 3: External ID persistence

- Decision: Store PM issue identifiers in Speckit task metadata co-located with
  the task definition, using a structured metadata block.
- Rationale: This mirrors the Task Master approach where external IDs live with
  the task so sync can remain idempotent.
- Alternatives considered: A separate mapping file or hidden storage (rejected
  because it risks drift and violates the single-source-of-truth principle).

## Decision 4: Feature parity

- Decision: Implement the same command surface as the Task Master sync skills
  (start/complete/review/cancel/sync/pull backlog) adapted for Speckit tasks.
- Rationale: Users already understand the workflow; parity reduces support and
  documentation overhead.
- Alternatives considered: A reduced command set (rejected because it would
  limit adoption and create inconsistent user expectations).
