# TACT Skills

Claude Code and Codex skills for syncing spec-driven development tools with project management platforms.

## Overview

TACT (Task Alignment & Context Tool) Skills provides a collection of Agent skills that synchronize spec-driven development tools with external project management platforms. When you change a task status, these skills automatically update the corresponding issue in your PM tool.

## Compatibility Matrix

| PM Tool | Task Master | Speckit | Status |
| ------- | ----------- | ------- | ------ |
| Linear  | ✅          | ✅      | Ready  |
| Jira    | ✅          | ✅      | Ready  |
| Asana   | ✅          | ✅      | Ready  |

## Agent Compatibility Matrix

| PM Tool | Claude Code | Codex |
| ------- | ----------- | ----- |
| Linear  | ✅          | ✅    |
| Jira    | ✅          | ❌    |
| Asana   | ✅          | ❌    |

Codex MCP support is currently limited to Linear for this repo.

## Quick Start

Install the `tact` CLI:

```bash
npm i -g @tact/skills
# or run without installing:
npx @tact/skills --help
```

Initialize and install a skill into the current project (Claude Code):

```bash
tact init
tact add linear-taskmaster-sync --as taskmaster-sync
```

`tact init` creates `.tact/config.toml` via prompts (use `--no-tact-config` to skip).

See [docs/cli.md](docs/cli.md) and [docs/getting-started.md](docs/getting-started.md) for details.

## Available Skills

### Linear

- [taskmaster-sync](skills/linear/taskmaster-sync/) - Sync Task Master tasks to Linear
- [speckit-sync](skills/linear/speckit-sync/) - Sync Speckit tasks to Linear

Setup: [skills/linear/README.md](skills/linear/README.md)

### Jira

- [taskmaster-sync](skills/jira/taskmaster-sync/) - Sync Task Master tasks to Jira
- [speckit-sync](skills/jira/speckit-sync/) - Sync Speckit tasks to Jira

Setup: [skills/jira/README.md](skills/jira/README.md)

### Asana

- [taskmaster-sync](skills/asana/taskmaster-sync/) - Sync Task Master tasks to Asana
- [speckit-sync](skills/asana/speckit-sync/) - Sync Speckit tasks to Asana

Setup: [skills/asana/README.md](skills/asana/README.md)

## How It Works

1. **Task status changes** in your spec-driven dev tool
2. **TACT skill** maps the status to the PM tool's workflow
3. **Issue is created or updated**
4. **Metadata is stored** in the task for future sync

## Status Mapping

See [docs/status-mapping.md](docs/status-mapping.md) for cross-platform status mapping rules.

## Documentation

- [Getting Started](docs/getting-started.md) - Add skills into your project
- [CLI](docs/cli.md) - `tact` installer usage and command reference
- [TACT Config](docs/tact-config.md) - Optional defaults for sync
- [Status Mapping](docs/status-mapping.md) - Cross-platform status reference
- [Task Master Setup](docs/taskmaster-setup.md) - Task Master installation

## Contributing

To add support for a new PM tool or spec-driven tool:

1. Create `skills/<pm-tool>/README.md` with MCP setup instructions
2. Create `skills/<pm-tool>/<spec-tool>-sync/` following an existing example
3. Add troubleshooting notes to the appropriate README files
4. Update this README's compatibility matrix and available skills list

## License

MIT
