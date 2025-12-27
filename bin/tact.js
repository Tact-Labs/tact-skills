#!/usr/bin/env node

const { run } = require("../lib/cli");

run()
  .then((exitCode) => {
    process.exitCode = exitCode;
  })
  .catch((error) => {
  const exitCode = typeof error?.exitCode === "number" ? error.exitCode : 1;

  const message = error?.message ? String(error.message) : String(error);
  process.stderr.write(`${message}\n`);

  process.exit(exitCode);
  });
