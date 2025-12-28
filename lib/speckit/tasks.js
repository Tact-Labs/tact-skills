"use strict";

const { parseMetadataFromLine, stripMetadataFromLine } = require("./metadata");
const { normalizeSpeckitStatus } = require("./status-mapping");

const TASK_LINE_RE = /^- \[(?<done>[ xX])\]\s+(?<id>T\d+)\s+(?<rest>.+)$/;

function parseTaskLine(line) {
  const match = TASK_LINE_RE.exec(line.trim());
  if (!match) return null;

  const done = match.groups.done.toLowerCase() === "x";
  const metadata = parseMetadataFromLine(line) || {};
  const cleaned = stripMetadataFromLine(match.groups.rest).trim();

  const tokens = cleaned.split(/\s+/);
  let parallel = false;
  let story = null;
  let startIndex = 0;

  if (tokens[0] === "[P]") {
    parallel = true;
    startIndex += 1;
  }

  if (tokens[startIndex] && /^\[US\d+\]$/.test(tokens[startIndex])) {
    story = tokens[startIndex];
    startIndex += 1;
  }

  const description = tokens.slice(startIndex).join(" ");

  return {
    id: match.groups.id,
    done,
    description,
    story,
    parallel,
    metadata,
  };
}

function parseTasksMarkdown(markdown) {
  const tasks = [];
  const lines = markdown.split(/\r?\n/);
  for (const line of lines) {
    const task = parseTaskLine(line);
    if (!task) continue;

    const status = task.done ? "done" : normalizeSpeckitStatus(task.metadata.status) || "pending";
    tasks.push({ ...task, status });
  }
  return tasks;
}

module.exports = {
  parseTaskLine,
  parseTasksMarkdown,
};
