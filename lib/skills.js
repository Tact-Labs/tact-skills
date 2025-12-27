"use strict";

const fs = require("node:fs/promises");
const path = require("node:path");

async function dirExists(p) {
  try {
    const stat = await fs.stat(p);
    return stat.isDirectory();
  } catch {
    return false;
  }
}

function normalizeSkillId(idOrAlias) {
  const raw = String(idOrAlias).trim();
  if (!raw) return raw;
  if (raw.includes("/")) {
    const [pm, adapter] = raw.split("/");
    if (pm && adapter) return `${pm}-${adapter}`;
  }
  return raw;
}

function agentsForPm(pm) {
  if (pm === "linear") return ["claude", "codex"];
  return ["claude"];
}

async function discoverSkills(pkgRoot) {
  const skillsRoot = path.join(pkgRoot, "skills");
  const pmEntries = await fs.readdir(skillsRoot, { withFileTypes: true });

  const skills = [];
  for (const pmEntry of pmEntries) {
    if (!pmEntry.isDirectory()) continue;
    const pm = pmEntry.name;

    const pmDir = path.join(skillsRoot, pm);
    const adapterEntries = await fs.readdir(pmDir, { withFileTypes: true });
    for (const adapterEntry of adapterEntries) {
      if (!adapterEntry.isDirectory()) continue;
      const adapter = adapterEntry.name;
      const root = path.join(pmDir, adapter);

      const skillsDir = path.join(root, "skills");
      const commandsDir = path.join(root, "commands");
      if (!(await dirExists(skillsDir))) continue;
      if (!(await dirExists(commandsDir))) continue;

      const id = `${pm}-${adapter}`;
      skills.push({
        id,
        pm,
        adapter,
        agents: agentsForPm(pm),
        root,
        skillsDir,
        commandsDir,
        setupDoc: path.join("skills", pm, "README.md"),
      });
    }
  }

  skills.sort((a, b) => a.id.localeCompare(b.id));
  return skills;
}

function resolveSkillOrThrow(skills, id) {
  const found = skills.find((s) => s.id === id);
  if (found) return found;

  const error = new Error(`Unknown skill: ${id}`);
  error.exitCode = 2;
  throw error;
}

module.exports = { discoverSkills, normalizeSkillId, resolveSkillOrThrow };

