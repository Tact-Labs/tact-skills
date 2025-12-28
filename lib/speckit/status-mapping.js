"use strict";

const CANONICAL_STATUSES = [
  "pending",
  "in-progress",
  "review",
  "done",
  "deferred",
  "cancelled",
];

const SPECKIT_STATUS_ALIASES = {
  pending: "pending",
  backlog: "pending",
  todo: "pending",
  "in-progress": "in-progress",
  wip: "in-progress",
  review: "review",
  qa: "review",
  done: "done",
  complete: "done",
  deferred: "deferred",
  cancelled: "cancelled",
  canceled: "cancelled",
};

function normalizeSpeckitStatus(status) {
  if (!status) return null;
  const key = String(status).trim().toLowerCase();
  return SPECKIT_STATUS_ALIASES[key] || null;
}

module.exports = {
  CANONICAL_STATUSES,
  SPECKIT_STATUS_ALIASES,
  normalizeSpeckitStatus,
};
