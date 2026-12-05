---
name: team-builder
description: "Create a new expert agent or skill, or improve an existing one, for the coffee shop expert team. The agent-architect does the work and keeps the roster, routing and orchestrator in sync. Usage: /team-builder [request]"
context: "fork"
agent: "agent-architect"
background: false
disable-model-invocation: true
argument-hint: "[what to create or improve]"
---

Carry out this change to the coffee shop expert team:

$ARGUMENTS

Follow the agent-skill-authoring checklist in full: check for overlap, create or edit the files, wire skills to agents, update docs/expert-roster.md, the expert-routing table, the orchestrator allowlist and CLAUDE.md, then run the validator and report what changed.
