"use strict";

const path = require("node:path");
const readline = require("node:readline/promises");

const STATUS_KEYS = [
  "pending",
  "in_progress",
  "review",
  "done",
  "deferred",
  "cancelled",
];

function defaultProjectName(projectDir) {
  const base = path.basename(projectDir);
  return base && base !== path.sep ? base : "project";
}

function escapeTomlString(value) {
  return String(value).replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

function formatTomlValue(value) {
  if (Array.isArray(value)) {
    return `[${value.map((item) => `"${escapeTomlString(item)}"`).join(", ")}]`;
  }
  if (typeof value === "boolean") return value ? "true" : "false";
  return `"${escapeTomlString(value)}"`;
}

function pushSection(lines, name, entries) {
  if (!entries.length) return;
  lines.push(`[${name}]`);
  for (const [key, value] of entries) {
    lines.push(`${key} = ${formatTomlValue(value)}`);
  }
  lines.push("");
}

function renderTactConfig(config) {
  const lines = [];

  const tactEntries = [];
  if (config.tact?.project) tactEntries.push(["project", config.tact.project]);
  if (config.tact?.user) tactEntries.push(["user", config.tact.user]);
  if (typeof config.tact?.assign_to_self === "boolean") {
    tactEntries.push(["assign_to_self", config.tact.assign_to_self]);
  }
  if (config.tact?.tag) tactEntries.push(["tag", config.tact.tag]);
  if (config.tact?.default_pm) tactEntries.push(["default_pm", config.tact.default_pm]);
  pushSection(lines, "tact", tactEntries);

  const linearEntries = [];
  if (config.linear?.team) linearEntries.push(["team", config.linear.team]);
  if (config.linear?.project) linearEntries.push(["project", config.linear.project]);
  pushSection(lines, "linear", linearEntries);

  const jiraEntries = [];
  if (config.jira?.project_key) jiraEntries.push(["project_key", config.jira.project_key]);
  if (config.jira?.issue_type) jiraEntries.push(["issue_type", config.jira.issue_type]);
  pushSection(lines, "jira", jiraEntries);

  const asanaEntries = [];
  if (config.asana?.workspace) asanaEntries.push(["workspace", config.asana.workspace]);
  if (config.asana?.project) asanaEntries.push(["project", config.asana.project]);
  pushSection(lines, "asana", asanaEntries);

  const statusMap = config.status_map || {};
  for (const pm of ["linear", "jira", "asana"]) {
    const entries = [];
    for (const key of STATUS_KEYS) {
      const value = statusMap?.[pm]?.[key];
      if (value) entries.push([key, value]);
    }
    pushSection(lines, `status_map.${pm}`, entries);
  }

  const filters = config.filters || {};
  const filterLinearEntries = [];
  if (Array.isArray(filters.linear?.backlog_states) && filters.linear.backlog_states.length) {
    filterLinearEntries.push(["backlog_states", filters.linear.backlog_states]);
  }
  pushSection(lines, "filters.linear", filterLinearEntries);

  const filterJiraEntries = [];
  if (Array.isArray(filters.jira?.todo_statuses) && filters.jira.todo_statuses.length) {
    filterJiraEntries.push(["todo_statuses", filters.jira.todo_statuses]);
  }
  if (filters.jira?.extra_jql) filterJiraEntries.push(["extra_jql", filters.jira.extra_jql]);
  pushSection(lines, "filters.jira", filterJiraEntries);

  const filterAsanaEntries = [];
  if (Array.isArray(filters.asana?.todo_sections) && filters.asana.todo_sections.length) {
    filterAsanaEntries.push(["todo_sections", filters.asana.todo_sections]);
  }
  pushSection(lines, "filters.asana", filterAsanaEntries);

  if (!lines.length) return "";
  return `${lines.join("\n").trim()}\n`;
}

function buildDefaultTactConfig({ projectDir }) {
  return {
    tact: {
      project: defaultProjectName(projectDir),
      user: "me",
      assign_to_self: false,
      tag: "TACT",
      default_pm: "linear",
    },
  };
}

function normalizeOptionalInput(value) {
  if (value == null) return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (trimmed === "-" || /^none$/i.test(trimmed)) return null;
  return trimmed;
}

async function promptYesNo(rl, question, defaultValue) {
  const suffix = defaultValue ? "[Y/n]" : "[y/N]";
  while (true) {
    const answer = (await rl.question(`${question} ${suffix} `)).trim();
    if (!answer) return Boolean(defaultValue);
    if (/^y(es)?$/i.test(answer)) return true;
    if (/^n(o)?$/i.test(answer)) return false;
  }
}

async function promptText(rl, question, { defaultValue, allowSkip }) {
  const defaultSuffix =
    typeof defaultValue === "string" && defaultValue.length ? ` [${defaultValue}]` : "";
  const skipSuffix = allowSkip ? " (leave blank to skip)" : "";
  const answer = await rl.question(`${question}${defaultSuffix}${skipSuffix}: `);
  if (!answer.trim()) {
    if (typeof defaultValue === "string" && defaultValue.length) return defaultValue;
    return allowSkip ? null : "";
  }
  return normalizeOptionalInput(answer);
}

async function promptChoice(rl, question, { choices, defaultValue, allowNone }) {
  const choiceLabel = allowNone ? `${choices.join("/")}/none` : choices.join("/");
  const defaultSuffix = defaultValue ? ` [${defaultValue}]` : "";
  while (true) {
    const answer = (await rl.question(`${question} (${choiceLabel})${defaultSuffix}: `)).trim();
    if (!answer) {
      if (defaultValue) return defaultValue;
      return allowNone ? null : "";
    }
    if (allowNone && /^(-|none)$/i.test(answer)) return null;
    if (choices.includes(answer.toLowerCase())) return answer.toLowerCase();
  }
}

async function promptList(rl, question) {
  const answer = await rl.question(`${question} (comma-separated, leave blank to skip): `);
  const normalized = normalizeOptionalInput(answer);
  if (!normalized) return [];
  return normalized
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

async function promptStatusMap(rl, pm) {
  const entries = {};
  for (const key of STATUS_KEYS) {
    const value = await promptText(rl, `${pm} status for ${key}`, { allowSkip: true });
    if (value) entries[key] = value;
  }
  return Object.keys(entries).length ? entries : null;
}

async function promptTactConfig(io, { projectDir }) {
  const defaults = buildDefaultTactConfig({ projectDir });
  const rl = readline.createInterface({ input: io.stdin, output: io.stderr });
  try {
    const tact = {
      project: await promptText(rl, "Project name", {
        defaultValue: defaults.tact.project,
        allowSkip: true,
      }),
      user: await promptText(rl, "User identifier (use \"me\" if supported)", {
        defaultValue: defaults.tact.user,
        allowSkip: true,
      }),
      assign_to_self: await promptYesNo(rl, "Assign to self by default?", false),
      tag: await promptText(rl, "Tag/label name", {
        defaultValue: defaults.tact.tag,
        allowSkip: true,
      }),
      default_pm: await promptChoice(rl, "Default PM", {
        choices: ["linear", "jira", "asana"],
        defaultValue: defaults.tact.default_pm,
        allowNone: true,
      }),
    };

    const linear = (await promptYesNo(rl, "Configure Linear defaults?", false))
      ? {
          team: await promptText(rl, "Linear team (name or ID)", { allowSkip: true }),
          project: await promptText(rl, "Linear project (name or ID)", { allowSkip: true }),
        }
      : null;

    const jira = (await promptYesNo(rl, "Configure Jira defaults?", false))
      ? {
          project_key: await promptText(rl, "Jira project key", { allowSkip: true }),
          issue_type: await promptText(rl, "Jira issue type", {
            defaultValue: "Task",
            allowSkip: true,
          }),
        }
      : null;

    const asana = (await promptYesNo(rl, "Configure Asana defaults?", false))
      ? {
          workspace: await promptText(rl, "Asana workspace (name or GID)", { allowSkip: true }),
          project: await promptText(rl, "Asana project (name or GID)", { allowSkip: true }),
        }
      : null;

    const status_map = {};
    if (await promptYesNo(rl, "Configure status mappings?", false)) {
      const linearMap = await promptStatusMap(rl, "Linear");
      if (linearMap) status_map.linear = linearMap;
      const jiraMap = await promptStatusMap(rl, "Jira");
      if (jiraMap) status_map.jira = jiraMap;
      const asanaMap = await promptStatusMap(rl, "Asana");
      if (asanaMap) status_map.asana = asanaMap;
    }

    const filters = {};
    if (await promptYesNo(rl, "Configure backlog/todo filters?", false)) {
      const linearFilters = await promptList(rl, "Linear backlog states");
      if (linearFilters.length) {
        filters.linear = { backlog_states: linearFilters };
      }

      const jiraFilters = await promptList(rl, "Jira todo statuses");
      const extraJql = await promptText(rl, "Jira extra JQL", { allowSkip: true });
      if (jiraFilters.length || extraJql) {
        filters.jira = {};
        if (jiraFilters.length) filters.jira.todo_statuses = jiraFilters;
        if (extraJql) filters.jira.extra_jql = extraJql;
      }

      const asanaFilters = await promptList(rl, "Asana todo sections");
      if (asanaFilters.length) {
        filters.asana = { todo_sections: asanaFilters };
      }
    }

    return {
      tact,
      linear: linear && (linear.team || linear.project) ? linear : null,
      jira: jira && (jira.project_key || jira.issue_type) ? jira : null,
      asana: asana && (asana.workspace || asana.project) ? asana : null,
      status_map: Object.keys(status_map).length ? status_map : null,
      filters: Object.keys(filters).length ? filters : null,
    };
  } finally {
    rl.close();
  }
}

module.exports = { buildDefaultTactConfig, promptTactConfig, renderTactConfig };
