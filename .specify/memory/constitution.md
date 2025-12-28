<!--
Sync Impact Report
- Version change: unversioned template -> 1.0.0
- Modified principles: none (initial adoption)
- Added sections: Core Principles (defined), Scope & Constraints, Development Workflow,
  Governance rules
- Removed sections: none
- Templates requiring updates:
  - ✅ .specify/templates/plan-template.md
  - ✅ .specify/templates/spec-template.md
  - ✅ .specify/templates/tasks-template.md
  - ⚠ .specify/templates/commands/ (missing directory; no files to review)
- Follow-up TODOs:
  - TODO(RATIFICATION_DATE): original ratification date not found in repo
-->
# TACT Skills Constitution

## Core Principles

### I. Spec-Driven Sync Fidelity
- Status synchronization MUST use the canonical mappings documented in
  `docs/status-mapping.md` and the skill references.
- Any change to status semantics or mappings MUST update those documents and the
  affected skill references together.
- Sync actions MUST be explicit about their target state (no silent downgrades or
  implicit transitions).
Rationale: The value of TACT depends on predictable cross-tool status behavior.

### II. Task Master as Source of Truth
- `.taskmaster/tasks/tasks.json` is the authoritative record for task status and
  metadata.
- External IDs (e.g., linearIssueId, jiraKey, asanaTaskGid) MUST be stored in task
  metadata so sync remains idempotent.
- No additional persistent state MAY be introduced outside the Task Master data
  and documented config files.
Rationale: A single source of truth prevents drift and broken synchronization.

### III. Explicit Compatibility & Support
- Every skill MUST declare supported PM tools, agents, and required MCP plugins.
- Unsupported agent/tool combinations MUST be called out in README documentation.
- Compatibility matrices in `README.md` MUST be updated for any support change.
Rationale: Users rely on clear compatibility boundaries for safe adoption.

### IV. Documentation-Complete Skills
- Any new or modified skill MUST ship with updated README instructions, a
  `SKILL.md`, and any required reference docs.
- Command files MUST be present and kept in sync with the documented workflow.
- Installation paths (CLI and manual) MUST remain reproducible from docs alone.
Rationale: Skills are only usable when setup and usage are fully documented.

### V. No MCP Server Implementations
- This repository MUST NOT include MCP server implementations or provider auth
  flows.
- Integrations MUST rely on existing MCP plugins and documented configuration
  only.
Rationale: TACT focuses on skills, docs, and installer tooling, not servers.

## Scope & Constraints

- The repo ships skill definitions, commands, references, and the `@tact/skills`
  CLI installer only.
- Skill behavior MUST remain compatible with the documented repository layout.
- Configuration defaults belong in `.tact/config.toml` docs and examples, not in
  hidden code paths.

## Development Workflow

- Changes that affect sync behavior MUST update status mapping docs and any
  related reference material in the same change set.
- Changes that affect supported agents or PM tools MUST update compatibility
  matrices and setup guides together.
- Each skill change MUST list verification steps in its README or command docs.

## Governance

- The constitution supersedes all other process or guidance documents.
- Amendments require an explicit PR that updates this file, includes rationale,
  and bumps `CONSTITUTION_VERSION` using semantic versioning.
- Versioning policy:
  - MAJOR: removes or redefines a principle or governance rule.
  - MINOR: adds a principle or materially expands guidance.
  - PATCH: clarifications or wording changes without semantic impact.
- Compliance review: every PR affecting skills, docs, or CLI behavior MUST
  confirm alignment with the constitution and update dependent templates.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): original adoption date not found | **Last Amended**: 2025-12-27
