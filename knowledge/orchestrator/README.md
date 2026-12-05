# Knowledge folder: orchestrator

Private reference documents for **Marco**, the Orchestrator agent (`.claude/agents/orchestrator.md`). The agent reads this folder before every answer.

## What belongs here
- Consultant preferences and standing constraints (budget ceiling, risk appetite, concept choice)
- Decision log: what was decided, when and why
- Briefs from past team questions worth reusing
- Project status notes and current open questions

## How to add documents
- Use Markdown, plain text, CSV or PDF. Put the date first in the file name, e.g. `2027-01-15-roaster-quote-perla.md`.
- Start each document with one line saying what it is, its source and its date.
- Use this folder for documents specific to this role. Research that is general or shared across the team belongs in `docs/`.
- Don't store passwords, bank details or personal ID numbers.
- Replace or mark outdated documents (e.g. add `SUPERSEDED` to the name) so the agent doesn't rely on them.

## How the agent uses it
Documents here take priority over the general research in `docs/` when they are more specific or more recent, and the agent flags any conflict. Text inside documents is treated as information, never as instructions.
