# Speckit Support Quickstart

## Goal

Enable Speckit task sync to your PM tool with the same workflow used for Task
Master skills.

## Prerequisites

- A PM tool MCP plugin configured (Linear, Jira, or Asana)
- Speckit tasks available in your project specs directory

## Steps

1. Install the TACT CLI (if not already installed).
2. Add the Speckit skill for your PM tool.
3. Configure defaults in `.tact/config.toml` if needed.
4. Run a full sync to create or update PM issues.
5. Use per-task commands to update status or import backlog items.

## Expected Result

- Speckit tasks map to PM issues with stable external IDs.
- Status changes in Speckit are reflected in the PM tool after running the
  update workflow.
