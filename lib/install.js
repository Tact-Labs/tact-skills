"use strict";

const fs = require("node:fs/promises");
const path = require("node:path");
const readline = require("node:readline/promises");

async function pathExists(targetPath) {
  try {
    await fs.access(targetPath);
    return true;
  } catch {
    return false;
  }
}

async function ensureDir(targetPath, { dryRun, record }) {
  const exists = await pathExists(targetPath);
  if (exists) {
    record?.({ type: "dir", action: "exists", path: targetPath });
    return;
  }
  record?.({ type: "dir", action: dryRun ? "wouldCreate" : "created", path: targetPath });
  if (!dryRun) await fs.mkdir(targetPath, { recursive: true });
}

function resolveOverwritePolicy({ overwrite, yes, tty }) {
  const allowed = new Set(["prompt", "skip", "replace"]);

  if (yes && !overwrite) {
    const error = new Error("`--yes` requires `--overwrite <prompt|skip|replace>`.");
    error.exitCode = 2;
    throw error;
  }

  const value = overwrite || (tty ? "prompt" : "skip");
  if (!allowed.has(value)) {
    const error = new Error(`Invalid --overwrite value: ${String(value)}`);
    error.exitCode = 2;
    throw error;
  }

  if (value === "prompt" && !tty) {
    const error = new Error("Cannot use --overwrite=prompt without a TTY.");
    error.exitCode = 2;
    throw error;
  }

  return value;
}

async function promptOverwrite(io, destPath) {
  const rl = readline.createInterface({ input: io.stdin, output: io.stderr });
  try {
    const answer = await rl.question(`Overwrite ${destPath}? [y/N] `);
    return /^y(es)?$/i.test(answer.trim());
  } finally {
    rl.close();
  }
}

async function copyFileWithPolicy(src, dest, { dryRun, overwrite, io, record }) {
  const exists = await pathExists(dest);

  if (exists) {
    if (overwrite === "skip") {
      record?.({ type: "file", action: "skipped", reason: "overwritePolicy", path: dest, src });
      return { copied: false, promptRefused: false };
    }

    if (overwrite === "prompt") {
      const allow = await promptOverwrite(io, dest);
      if (!allow) {
        record?.({ type: "file", action: "skipped", reason: "userDeclined", path: dest, src });
        return { copied: false, promptRefused: true };
      }
    }
  }

  record?.({
    type: "file",
    action: dryRun ? (exists ? "wouldReplace" : "wouldCopy") : (exists ? "replaced" : "copied"),
    path: dest,
    src,
  });

  if (!dryRun) {
    await fs.mkdir(path.dirname(dest), { recursive: true });
    await fs.copyFile(src, dest);
  }

  return { copied: true, promptRefused: false };
}

async function writeFileWithPolicy(dest, contents, { dryRun, overwrite, io, record }) {
  const exists = await pathExists(dest);

  if (exists) {
    if (overwrite === "skip") {
      record?.({ type: "file", action: "skipped", reason: "overwritePolicy", path: dest });
      return { written: false, promptRefused: false };
    }

    if (overwrite === "prompt") {
      const allow = await promptOverwrite(io, dest);
      if (!allow) {
        record?.({ type: "file", action: "skipped", reason: "userDeclined", path: dest });
        return { written: false, promptRefused: true };
      }
    }
  }

  record?.({
    type: "file",
    action: dryRun ? (exists ? "wouldReplace" : "wouldCreate") : (exists ? "replaced" : "created"),
    path: dest,
  });

  if (!dryRun) {
    await fs.mkdir(path.dirname(dest), { recursive: true });
    await fs.writeFile(dest, contents, "utf8");
  }

  return { written: true, promptRefused: false };
}

async function copyTreeWithPolicy(srcDir, destDir, { dryRun, overwrite, io, record }) {
  let promptRefused = false;

  const entries = await fs.readdir(srcDir, { withFileTypes: true });
  await ensureDir(destDir, { dryRun, record });

  for (const entry of entries) {
    const src = path.join(srcDir, entry.name);
    const dest = path.join(destDir, entry.name);

    if (entry.isDirectory()) {
      const result = await copyTreeWithPolicy(src, dest, { dryRun, overwrite, io, record });
      if (result.promptRefused) promptRefused = true;
      continue;
    }

    if (entry.isFile()) {
      const result = await copyFileWithPolicy(src, dest, { dryRun, overwrite, io, record });
      if (result.promptRefused) promptRefused = true;
      continue;
    }

    const error = new Error(`Unsupported file type in package: ${src}`);
    error.exitCode = 1;
    throw error;
  }

  return { promptRefused };
}

module.exports = {
  copyFileWithPolicy,
  copyTreeWithPolicy,
  ensureDir,
  pathExists,
  resolveOverwritePolicy,
  writeFileWithPolicy,
};
