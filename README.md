# TACT Skills

Claude Code skills for syncing spec-driven development tools with project management platforms.

## Overview

TACT (Task Automation for Claude Tools) provides a collection of Claude Code skills that synchronize spec-driven development tools (like Task Master) with external project management platforms. When you change a task status, these skills automatically update the corresponding issue in your PM tool.

## Compatibility Matrix

| PM Tool | Task Master | Status |
|---------|-------------|--------|
| Linear  | ✅          | Ready  |
| Jira    | ✅          | Ready  |
| Asana   | 🚧          | -      |

## Quick Start

See [Getting Started](docs/getting-started.md) for installation instructions.

## Project Structure

```
tact-skills/
├── README.md
├── docs/
│   ├── getting-started.md        # Skill installation guide
│   ├── status-mapping.md         # Cross-platform status mapping
│   └── taskmaster-setup.md       # Task Master setup reference
└── skills/
    ├── linear/
    │   ├── README.md             # Linear plugin setup
    │   └── taskmaster-sync/      # Linear + Task Master skill
    │       ├── README.md         # Skill usage and commands
    │       ├── commands/         # Slash command definitions
    │       └── skills/
    │           ├── SKILL.md
    │           └── references/
    ├── jira/
    │   ├── README.md              # Jira plugin setup
    │   └── taskmaster-sync/       # Jira + Task Master skill
    │       ├── README.md          # Skill usage and commands
    │       ├── commands/          # Slash command definitions
    │       └── skills/
    │           ├── SKILL.md
    │           └── references/
    └── asana/                    # (Planned)
```

## Available Skills

### Linear

- [taskmaster-sync](skills/linear/taskmaster-sync/) - Sync Task Master tasks to Linear

Setup: [skills/linear/README.md](skills/linear/README.md)

### Jira

- [taskmaster-sync](skills/jira/taskmaster-sync/) - Sync Task Master tasks to Jira

Setup: [skills/jira/README.md](skills/jira/README.md)

## How It Works

1. **Task status changes** in your spec-driven dev tool
2. **TACT skill** maps the status to the PM tool's workflow
3. **Issue is created or updated** with the "TACT" label
4. **Metadata is stored** in the task for future sync

## Status Mapping

See [docs/status-mapping.md](docs/status-mapping.md) for cross-platform status mapping rules.

## Documentation

- [Getting Started](docs/getting-started.md) - Install skills into your project
- [Status Mapping](docs/status-mapping.md) - Cross-platform status reference
- [Task Master Setup](docs/taskmaster-setup.md) - Task Master installation

## Contributing

To add support for a new PM tool:

1. Create `skills/<pm-tool>/README.md` with plugin setup instructions
2. Create `skills/<pm-tool>/taskmaster-sync/` following the Linear example
3. Add troubleshooting to the appropriate README files
4. Update this README's compatibility matrix

## License

MIT
