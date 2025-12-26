# Getting Started with TACT Skills

This guide explains how to install TACT skills into your project.

## Claude Code

### Step 1: Create the Skills Directory

If your project doesn't have a `.claude/skills/` directory, create it:

```bash
mkdir -p .claude/skills
```

### Step 2: Copy the Skill

Copy the desired skill from the TACT Skills repository to your project:

```bash
# Example: Install Linear + Task Master sync skill
cp -r path/to/tact-skills/skills/linear/taskmaster-sync .claude/skills/
```

Your project structure should now look like:

```
your-project/
├── .claude/
│   └── skills/
│       └── taskmaster-sync/
│           ├── commands/
│           │   ├── start-task.md
│           │   ├── complete-task.md
│           │   └── ...
│           └── skills/
│               ├── SKILL.md
│               └── references/
└── ...
```

### Step 3: Configure Dependencies

Each skill has its own setup requirements. See the README in the skill folder for:
- PM tool setup (e.g., [Linear setup](../skills/linear/README.md))
- Spec-driven development tool setup (e.g., Task Master)

### Step 4: Start Using

Once configured, the skill commands are available in Claude Code. See the skill's README for available commands and usage.

## Codex

*Coming soon*
