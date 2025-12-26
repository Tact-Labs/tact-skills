# Task Master Setup

Task Master is a spec-driven development tool for managing tasks in your project.

## Installation

See the official Task Master documentation for installation and setup:

**https://github.com/task-master-ai/task-master**

## Verify Installation

After setup, verify Task Master is working:

```bash
task-master list
```

## Troubleshooting

### Tasks not syncing

Ensure Task Master is properly initialized:

1. Check `.taskmaster/` directory exists in your project
2. Verify tasks file exists at `.taskmaster/tasks/tasks.json`
3. Ensure tasks have valid IDs and statuses

### "Task not found"

The task ID doesn't exist in Task Master:

1. Run `task-master list` to see available tasks
2. Use the correct task ID from the list

### Task Master CLI not found

Task Master is not installed or not in PATH:

1. Follow the installation guide at the link above
2. Restart your terminal after installation
