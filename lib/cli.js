"use strict";

const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");

const { parseArgs, formatHelp } = require("./cli_args");
const { discoverSkills, normalizeSkillId, resolveSkillOrThrow } = require("./skills");
const { buildDefaultTactConfig, promptTactConfig, renderTactConfig } = require("./tact_config");
const {
  copyFileWithPolicy,
  copyTreeWithPolicy,
  ensureDir,
  pathExists,
  resolveOverwritePolicy,
  writeFileWithPolicy,
} = require("./install");

const pkgRoot = path.resolve(__dirname, "..");

class CliError extends Error {
  constructor(message, exitCode) {
    super(message);
    this.exitCode = exitCode;
  }
}

function readPackageVersion() {
  try {
    // eslint-disable-next-line global-require, import/no-dynamic-require
    return require(path.join(pkgRoot, "package.json")).version;
  } catch {
    return "0.0.0";
  }
}

function defaultCodexHome(env) {
  if (env.CODEX_HOME && String(env.CODEX_HOME).trim()) return String(env.CODEX_HOME);
  return path.join(os.homedir(), ".codex");
}

function isTty(io) {
  return Boolean(io?.isTTY);
}

function writeStdout(stdout, text) {
  stdout.write(text);
}

function writeStderr(stderr, text) {
  stderr.write(text);
}

function jsonOut(stdout, value) {
  writeStdout(stdout, `${JSON.stringify(value, null, 2)}\n`);
}

function printHelp(stdout, command) {
  writeStdout(stdout, `${formatHelp({ command })}\n`);
}

async function cmdList(opts, io) {
  const skills = await discoverSkills(pkgRoot);
  const formatted = skills.map((skill) => ({
    id: skill.id,
    pm: skill.pm,
    adapter: skill.adapter,
    agents: skill.agents,
  }));

  if (opts.json) {
    jsonOut(io.stdout, { skills: formatted });
    return 0;
  }

  if (!opts.quiet) {
    for (const item of formatted) {
      writeStdout(io.stdout, `${item.id}\t(${item.agents.join(", ")})\n`);
    }
  }
  return 0;
}

async function cmdInfo(opts, io) {
  if (!opts.positionals[0]) throw new CliError("Missing <skill-id>.", 2);
  const skillId = normalizeSkillId(opts.positionals[0]);

  const skills = await discoverSkills(pkgRoot);
  const skill = resolveSkillOrThrow(skills, skillId);

  const info = {
    id: skill.id,
    pm: skill.pm,
    adapter: skill.adapter,
    agents: skill.agents,
    source: {
      root: skill.root,
      skillsDir: skill.skillsDir,
      commandsDir: skill.commandsDir,
    },
    setupDoc: skill.setupDoc,
  };

  if (opts.json) {
    jsonOut(io.stdout, info);
    return 0;
  }

  if (!opts.quiet) {
    writeStdout(io.stdout, `${skill.id}\n`);
    writeStdout(io.stdout, `- PM: ${skill.pm}\n`);
    writeStdout(io.stdout, `- Adapter: ${skill.adapter}\n`);
    writeStdout(io.stdout, `- Agents: ${skill.agents.join(", ")}\n`);
    writeStdout(io.stdout, `- Setup: ${skill.setupDoc}\n`);
    writeStdout(io.stdout, `- Source: ${skill.root}\n`);
  }
  return 0;
}

async function cmdInit(opts, io) {
  const agent = opts.agent;
  const overwrite = resolveOverwritePolicy({
    overwrite: opts.overwrite,
    yes: opts.yes,
    tty: isTty(io.stdin),
  });
  const projectDir = path.resolve(opts.projectDir ?? ".");

  const actions = [];
  let hadPromptRefusal = false;

  const record = (action) => {
    actions.push(action);
  };

  if (agent === "claude") {
    const claudeDir = path.join(projectDir, ".claude");

    await ensureDir(path.join(claudeDir, "skills"), { dryRun: opts.dryRun, record });
    await ensureDir(path.join(claudeDir, "commands"), { dryRun: opts.dryRun, record });
  } else if (agent === "codex") {
    const codexHome = path.resolve(opts.codexHome ?? defaultCodexHome(io.env));
    await ensureDir(path.join(codexHome, "skills"), { dryRun: opts.dryRun, record });
  } else {
    throw new CliError(`Unknown agent: ${agent}`, 2);
  }

  const shouldWriteConfig =
    opts.tactConfig === true || (opts.tactConfig !== false && agent === "claude");

  if (shouldWriteConfig) {
    const dest = path.join(projectDir, ".tact", "config.toml");

    const exists = await pathExists(dest);
    if (exists && !opts.force) {
      throw new CliError(
        `Refusing to overwrite existing ${dest} (pass --force).`,
        3,
      );
    }

    const canPrompt = isTty(io.stdin) && !opts.yes;
    const config = canPrompt
      ? await promptTactConfig(io, { projectDir })
      : buildDefaultTactConfig({ projectDir });
    const contents = renderTactConfig(config);

    await ensureDir(path.dirname(dest), { dryRun: opts.dryRun, record });

    const result = await writeFileWithPolicy(dest, contents, {
      dryRun: opts.dryRun,
      overwrite,
      io,
      record,
    });
    if (result.promptRefused) hadPromptRefusal = true;
  }

  const output = {
    command: "init",
    agent,
    dryRun: opts.dryRun,
    actions,
  };

  if (opts.json) jsonOut(io.stdout, output);
  else if (!opts.quiet) writeStdout(io.stdout, `Initialized (${agent}).\n`);

  return hadPromptRefusal ? 3 : 0;
}

async function cmdAdd(opts, io) {
  if (!opts.positionals[0]) throw new CliError("Missing <skill-id>.", 2);

  const agent = opts.agent;
  const overwrite = resolveOverwritePolicy({
    overwrite: opts.overwrite,
    yes: opts.yes,
    tty: isTty(io.stdin),
  });

  const skillId = normalizeSkillId(opts.positionals[0]);
  const installName = opts.as ?? skillId;

  const commandsFlag =
    typeof opts.commands === "boolean"
      ? opts.commands
      : agent === "claude";
  const promptsFlag =
    typeof opts.prompts === "boolean"
      ? opts.prompts
      : false;

  const skills = await discoverSkills(pkgRoot);
  const skill = resolveSkillOrThrow(skills, skillId);

  if (agent === "codex" && !skill.agents.includes("codex")) {
    throw new CliError(`Skill ${skillId} does not support agent codex.`, 2);
  }

  const actions = [];
  let hadPromptRefusal = false;

  const record = (action) => actions.push(action);

  if (agent === "claude") {
    const projectDir = path.resolve(opts.projectDir ?? ".");
    const claudeDir = path.join(projectDir, ".claude");
    const destSkillsRoot = path.join(claudeDir, "skills", installName);
    const destCommandsRoot = path.join(claudeDir, "commands", installName);

    await ensureDir(path.join(claudeDir, "skills"), { dryRun: opts.dryRun, record });
    await ensureDir(path.join(claudeDir, "commands"), { dryRun: opts.dryRun, record });

    const skillsResult = await copyTreeWithPolicy(skill.skillsDir, destSkillsRoot, {
      dryRun: opts.dryRun,
      overwrite,
      io,
      record,
    });
    if (skillsResult.promptRefused) hadPromptRefusal = true;

    if (commandsFlag) {
      const commandsResult = await copyTreeWithPolicy(skill.commandsDir, destCommandsRoot, {
        dryRun: opts.dryRun,
        overwrite,
        io,
        record,
      });
      if (commandsResult.promptRefused) hadPromptRefusal = true;
    }
  } else if (agent === "codex") {
    const codexHome = path.resolve(opts.codexHome ?? defaultCodexHome(io.env));
    const destSkillsRoot = path.join(codexHome, "skills", installName);

    await ensureDir(path.join(codexHome, "skills"), { dryRun: opts.dryRun, record });

    const skillsResult = await copyTreeWithPolicy(skill.skillsDir, destSkillsRoot, {
      dryRun: opts.dryRun,
      overwrite,
      io,
      record,
    });
    if (skillsResult.promptRefused) hadPromptRefusal = true;

    if (promptsFlag) {
      const promptsDir = path.join(codexHome, "prompts");
      await ensureDir(promptsDir, { dryRun: opts.dryRun, record });

      const entries = await fs.readdir(skill.commandsDir, { withFileTypes: true });
      for (const entry of entries) {
        if (!entry.isFile()) continue;
        if (!entry.name.endsWith(".md")) continue;

        const src = path.join(skill.commandsDir, entry.name);
        const dest = path.join(promptsDir, `${installName}--${entry.name}`);

        const result = await copyFileWithPolicy(src, dest, {
          dryRun: opts.dryRun,
          overwrite,
          io,
          record,
        });
        if (result.promptRefused) hadPromptRefusal = true;
      }
    }

    if (commandsFlag && !opts.quiet && !opts.json) {
      writeStderr(io.stderr, "Note: --commands is a Claude concept; ignored for --agent=codex.\n");
    }
  } else {
    throw new CliError(`Unknown agent: ${agent}`, 2);
  }

  const output = {
    command: "add",
    agent,
    skillId,
    installName,
    dryRun: opts.dryRun,
    actions,
  };

  if (opts.json) jsonOut(io.stdout, output);
  else if (!opts.quiet) writeStdout(io.stdout, `Installed ${skillId} (${agent}).\n`);

  return hadPromptRefusal ? 3 : 0;
}

async function run(argv = process.argv.slice(2), ioOverrides = {}) {
  const io = {
    stdin: process.stdin,
    stdout: process.stdout,
    stderr: process.stderr,
    env: process.env,
    ...ioOverrides,
  };

  const parsed = parseArgs(argv);
  if (parsed.version) {
    writeStdout(io.stdout, `${readPackageVersion()}\n`);
    return 0;
  }

  if (parsed.help || !parsed.command) {
    printHelp(io.stdout, parsed.command);
    return 0;
  }

  switch (parsed.command) {
    case "list":
      return cmdList(parsed, io);
    case "info":
      return cmdInfo(parsed, io);
    case "init":
      return cmdInit(parsed, io);
    case "add":
      return cmdAdd(parsed, io);
    default:
      throw new CliError(`Unknown command: ${parsed.command}`, 2);
  }
}

module.exports = { run, CliError };
