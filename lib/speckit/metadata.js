"use strict";

const METADATA_PREFIX = "<!-- tact:";
const METADATA_SUFFIX = "-->";

function parseMetadataFromLine(line) {
  const start = line.indexOf(METADATA_PREFIX);
  if (start === -1) return null;
  const end = line.indexOf(METADATA_SUFFIX, start + METADATA_PREFIX.length);
  if (end === -1) return null;
  const raw = line.slice(start + METADATA_PREFIX.length, end).trim();
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function stripMetadataFromLine(line) {
  const start = line.indexOf(METADATA_PREFIX);
  if (start === -1) return line;
  return line.slice(0, start).trimEnd();
}

function attachMetadataToLine(line, metadata) {
  if (!metadata || typeof metadata !== "object") return line;
  const payload = JSON.stringify(metadata);
  return `${stripMetadataFromLine(line)} ${METADATA_PREFIX} ${payload} ${METADATA_SUFFIX}`;
}

function mergeMetadata(existing, updates) {
  return { ...(existing || {}), ...(updates || {}) };
}

module.exports = {
  parseMetadataFromLine,
  stripMetadataFromLine,
  attachMetadataToLine,
  mergeMetadata,
};
