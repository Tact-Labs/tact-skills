"use strict";

const HELP = `
Usage:
  tact <command> [options]

Commands:
  init             Prepare install targets (claude project or codex home)
  add <skill>      Install a skill into the selected agent target
  list             List skills shipped in @tact/skills
  info <skill>     Show details for a skill

Global options:
  --agent <claude|codex>    Target agent (default: claude)
  --json                    JSON output (where supported)
  --quiet                   Only print errors
  --dry-run                 Print actions without writing
  --yes                     Never prompt (requires --overwrite)
  --overwrite <policy>      prompt|skip|replace
  --help                    Show help
  --version                 Print version

add options:
  --as <name>                    Install name (default: <skill-id>)
  --project-dir <dir>            Project root (default: .)
  --codex-home <dir>             Codex home (default: $CODEX_HOME or ~/.codex)
  --commands / --no-commands     Copy Claude command files
  --prompts / --no-prompts       Copy Codex prompts (default: off)

init options:
  --project-dir <dir>            Project root (default: .)
  --codex-home <dir>             Codex home (default: $CODEX_HOME or ~/.codex)
  --tact-config / --no-tact-config  Create .tact/config.toml (prompted; default: on for claude)
  --force                        Allow overwriting existing config
`.trim();

function formatHelp() {
  return HELP;
}

function toCamel(name) {
  return name.replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
}

function parseArgs(argv) {
  const known = new Set([
    "agent",
    "json",
    "quiet",
    "dry-run",
    "yes",
    "overwrite",
    "help",
    "version",
    "as",
    "project-dir",
    "codex-home",
    "commands",
    "no-commands",
    "prompts",
    "no-prompts",
    "tact-config",
    "no-tact-config",
    "with-tact-config",
    "force",
  ]);

  const booleans = new Set([
    "json",
    "quiet",
    "dry-run",
    "yes",
    "help",
    "version",
    "commands",
    "no-commands",
    "prompts",
    "no-prompts",
    "tact-config",
    "no-tact-config",
    "with-tact-config",
    "force",
  ]);

  const options = {};
  const positionals = [];

  let stopParsingFlags = false;
  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index];

    if (!stopParsingFlags && token === "--") {
      stopParsingFlags = true;
      continue;
    }

    if (!stopParsingFlags && token.startsWith("--")) {
      const eqIndex = token.indexOf("=");
      const rawName = eqIndex === -1 ? token.slice(2) : token.slice(2, eqIndex);
      if (!known.has(rawName)) {
        const error = new Error(`Unknown option: --${rawName}`);
        error.exitCode = 2;
        throw error;
      }

      if (rawName.startsWith("no-")) {
        options[toCamel(rawName.slice(3))] = false;
        continue;
      }

      if (booleans.has(rawName)) {
        if (eqIndex !== -1) {
          const rawValue = token.slice(eqIndex + 1);
          options[toCamel(rawName)] = rawValue !== "false";
        } else {
          options[toCamel(rawName)] = true;
        }
        continue;
      }

      const value =
        eqIndex !== -1 ? token.slice(eqIndex + 1) : argv[index + 1];
      if (value == null) {
        const error = new Error(`Missing value for --${rawName}`);
        error.exitCode = 2;
        throw error;
      }
      if (eqIndex === -1) index += 1;

      options[toCamel(rawName)] = value;
      continue;
    }

    if (!stopParsingFlags && token === "-h") {
      options.help = true;
      continue;
    }

    positionals.push(token);
  }

  const command = positionals[0] || null;
  const restPositionals = command ? positionals.slice(1) : [];

  const parsed = {
    command,
    positionals: restPositionals,
    agent: options.agent || "claude",
    json: Boolean(options.json),
    quiet: Boolean(options.quiet),
    dryRun: Boolean(options.dryRun),
    yes: Boolean(options.yes),
    overwrite: options.overwrite,
    help: Boolean(options.help),
    version: Boolean(options.version),
    as: options.as,
    projectDir: options.projectDir,
    codexHome: options.codexHome,
    commands:
      typeof options.commands === "boolean"
        ? options.commands
        : typeof options.noCommands === "boolean"
          ? false
          : undefined,
    prompts:
      typeof options.prompts === "boolean"
        ? options.prompts
        : typeof options.noPrompts === "boolean"
          ? false
          : undefined,
    tactConfig:
      typeof options.tactConfig === "boolean"
        ? options.tactConfig
        : typeof options.withTactConfig === "boolean"
          ? options.withTactConfig
          : undefined,
    force: Boolean(options.force),
  };

  return parsed;
}

module.exports = { parseArgs, formatHelp };
