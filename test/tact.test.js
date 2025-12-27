const { test } = require("node:test");
const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");

const repoRoot = path.resolve(__dirname, "..");

function runTact(args, { env } = {}) {
  const result = spawnSync(process.execPath, [path.join(repoRoot, "bin", "tact.js"), ...args], {
    cwd: repoRoot,
    env: { ...process.env, ...env },
    encoding: "utf8",
  });

  return {
    code: result.status,
    stdout: result.stdout || "",
    stderr: result.stderr || "",
  };
}

test("tact list --json returns bundled skills", () => {
  const res = runTact(["list", "--json"]);
  assert.equal(res.code, 0);

  const parsed = JSON.parse(res.stdout);
  const ids = parsed.skills.map((s) => s.id).sort();
  assert.deepEqual(ids, ["asana-taskmaster-sync", "jira-taskmaster-sync", "linear-taskmaster-sync"]);
});

test("tact info --json returns details", () => {
  const res = runTact(["info", "linear/taskmaster-sync", "--json"]);
  assert.equal(res.code, 0);

  const parsed = JSON.parse(res.stdout);
  assert.equal(parsed.id, "linear-taskmaster-sync");
  assert.equal(parsed.pm, "linear");
  assert.equal(parsed.adapter, "taskmaster-sync");
  assert.ok(parsed.source.skillsDir.endsWith(path.join("skills", "linear", "taskmaster-sync", "skills")));
});

test("tact init creates claude directories and config", async () => {
  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), "tact-skills-"));
  const res = runTact(["init", "--project-dir", tmp, "--json"]);
  assert.equal(res.code, 0);

  await assert.doesNotReject(fs.stat(path.join(tmp, ".claude", "skills")));
  await assert.doesNotReject(fs.stat(path.join(tmp, ".claude", "commands")));
  const configPath = path.join(tmp, ".tact", "config.toml");
  await assert.doesNotReject(fs.stat(configPath));
  const configContents = await fs.readFile(configPath, "utf8");
  assert.match(configContents, /\[tact\]/);
});

test("tact init --no-tact-config skips config creation", async () => {
  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), "tact-skills-"));
  const res = runTact(["init", "--project-dir", tmp, "--no-tact-config", "--json"]);
  assert.equal(res.code, 0);

  await assert.rejects(fs.stat(path.join(tmp, ".tact", "config.toml")));
});

test("tact add installs skill into claude project", async () => {
  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), "tact-skills-"));
  const res = runTact([
    "add",
    "linear-taskmaster-sync",
    "--project-dir",
    tmp,
    "--as",
    "taskmaster-sync",
    "--json",
  ]);

  assert.equal(res.code, 0);
  await assert.doesNotReject(
    fs.stat(path.join(tmp, ".claude", "skills", "taskmaster-sync", "SKILL.md")),
  );
  await assert.doesNotReject(
    fs.stat(path.join(tmp, ".claude", "commands", "taskmaster-sync", "sync.md")),
  );
});

test("tact add installs skill into codex home (skills only)", async () => {
  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), "tact-codex-"));
  const res = runTact([
    "add",
    "linear-taskmaster-sync",
    "--agent",
    "codex",
    "--codex-home",
    tmp,
    "--json",
  ]);

  assert.equal(res.code, 0);
  await assert.doesNotReject(
    fs.stat(path.join(tmp, "skills", "linear-taskmaster-sync", "SKILL.md")),
  );
});

test("tact add --prompts installs namespaced prompts", async () => {
  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), "tact-codex-"));
  const res = runTact([
    "add",
    "linear-taskmaster-sync",
    "--agent",
    "codex",
    "--codex-home",
    tmp,
    "--prompts",
    "--overwrite",
    "replace",
    "--yes",
  ]);

  assert.equal(res.code, 0);
  await assert.doesNotReject(
    fs.stat(path.join(tmp, "prompts", "linear-taskmaster-sync--sync.md")),
  );
});

test("unknown skill exits 2", () => {
  const res = runTact(["info", "nope"]);
  assert.equal(res.code, 2);
});
