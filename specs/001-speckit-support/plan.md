# Implementation Plan: Speckit Support

**Branch**: `001-speckit-support` | **Date**: 2025-12-27 | **Spec**: /home/ailton/Work/tact/tact-skills/specs/001-speckit-support/spec.md
**Input**: Feature specification from `/specs/001-speckit-support/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Add Speckit task sync support with parity to existing Task Master workflows,
including full sync, per-task updates, backlog import, and documentation updates
across skills and compatibility matrices.

## Technical Context

**Language/Version**: Node.js >=18 (JavaScript)  
**Primary Dependencies**: Node.js standard library (no external runtime deps)  
**Storage**: Local files (Speckit task artifacts, config files)  
**Testing**: `node --test`  
**Target Platform**: Cross-platform CLI (macOS, Linux, Windows)  
**Project Type**: single (CLI + skills content repository)  
**Performance Goals**: Sync a typical project (<500 tasks) in under 30 seconds  
**Constraints**: No MCP server implementations; rely on existing MCP plugins  
**Scale/Scope**: Linear/Jira/Asana PM tools; Speckit as the spec tool

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] No MCP server implementation is introduced.
- [x] Task Master remains the source of truth; external IDs are stored in task metadata.
- [x] Status mapping updates are documented in `docs/status-mapping.md` and references.
- [x] Compatibility matrices and support statements are updated for any change.
- [x] Skill docs and command files stay in sync with behavior changes.

## Project Structure

### Documentation (this feature)

```text
specs/001-speckit-support/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
bin/
lib/
skills/
docs/
```

**Structure Decision**: Single repository with CLI logic in `bin/` and `lib/`,
content and skill definitions in `skills/`, and documentation in `docs/`.

## Constitution Check (Post-Design)

- [x] No MCP server implementation is introduced.
- [x] Task Master remains the source of truth; external IDs are stored in task metadata.
- [x] Status mapping updates are documented in `docs/status-mapping.md` and references.
- [x] Compatibility matrices and support statements are updated for any change.
- [x] Skill docs and command files stay in sync with behavior changes.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
