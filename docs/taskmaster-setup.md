# Task Master Setup

Task Master is a spec-driven development tool for managing tasks in your project.

## Speckit Setup

Speckit organizes tasks in `specs/*/tasks.md`. Speckit sync skills read and update
those files, storing external issue identifiers in inline metadata comments on
task lines.

## Installation

See the official Task Master documentation for installation and setup:

**https://github.com/eyaltoledano/claude-task-master**

## Troubleshooting

### Tasks not syncing

Ensure Task Master is properly initialized:

1. Check `.taskmaster/` directory exists in your project
2. Verify tasks file exists at `.taskmaster/tasks/tasks.json`
3. Ensure tasks have valid IDs and statuses

### Task Master CLI not found

Task Master is not installed or not in PATH:

1. Follow the installation guide at the link above

### Speckit tasks not syncing

1. Verify your feature has a `specs/<feature>/tasks.md` file
2. Ensure tasks follow the checklist format (e.g., `- [ ] T001 [US1] ...`)
3. Confirm task metadata includes external IDs when re-syncing
