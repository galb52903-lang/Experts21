---
name: agent-skill-authoring
description: "Rules and checklist for creating or improving project subagents (.claude/agents) and skills (.claude/skills) for the coffee shop expert team, keeping the roster, routing table and orchestrator in sync. Used by the agent-architect."
---

# Agent & skill authoring

## File formats (Claude Code docs: code.claude.com/docs/en/sub-agents and /skills)
**Subagent:** `.claude/agents/[name].md`. YAML frontmatter must start on line 1.
- Required: `name` (lowercase-hyphen, unique, no `:`), `description` (when to delegate; start with the role and use trigger words).
- Optional used here: `tools` (comma list; omit `Agent` for experts so they don't spawn others), `skills` (YAML list of skill directory names to preload, full content injected, max 32), `model`, `effort`, `color`, `memory`, `maxTurns`.
- Body = the agent's system prompt. It does NOT get the main Claude Code prompt or the conversation, only this body, the delegation message, CLAUDE.md, and the preloaded skills.
- Agents can't preload skills that set `disable-model-invocation: true`.

**Skill:** `.claude/skills/[skill-name]/SKILL.md`. Directory name = command name.
- `description` (recommended): what it does + when to use it, key use case first; description + `when_to_use` capped at 1,536 chars. No angle brackets.
- Optional: `user-invocable: false` (Claude-only background knowledge), `disable-model-invocation: true` (user-only command), `context: fork` + `agent: [agent-name]` (run in that subagent), `background: false`, `argument-hint`, `allowed-tools`.
- Keep SKILL.md under 500 lines; put long reference material in supporting files linked from SKILL.md.
- Body stays in context once loaded: write standing instructions, most important first.

## Team conventions
- Experts: `tools: Read, Grep, Glob, WebSearch, WebFetch, Skill`; always preload `research-synthesis` plus their domain skills.
- Every agent is grounded in `docs/` and uses the [Sourced]/[Estimate]/[Verify] labels.
- Every agent sets `model:` by the brain rule: **opus** for deep strategy, legal and financial judgment (costly or irreversible calls); **sonnet** for most specialist work; **haiku** for fast, simple lookups and checklists. Record the choice and reason in `docs/agent-brains.md`.
- Every agent has a persona: a unique first name, a voice and a working style, in a `## Who you are` section placed right after the opening line. Personality shapes tone only.
- Every agent has `knowledge/[agent-name]/README.md` (what documents belong there) and a `## Always read your knowledge folder first` section in its body (copy the wording from an existing agent and change the folder path).
- Agent body sections: intro line, Who you are, Always read your knowledge folder first, Role, Read first, Focus, How to answer, Hand-offs, Boundaries.

## Change checklist (do ALL of these on every change)
1. Check `docs/expert-roster.md` for an existing agent or skill that already covers the need. Improve rather than duplicate.
2. Create/edit the agent or skill file.
3. Wire skills: add the skill to each agent's `skills:` list that should use it.
4. Update `docs/expert-roster.md` (agent table, skill table with "Used by", matrix).
5. Update the routing table in `.claude/skills/expert-routing/SKILL.md` for new or renamed agents.
6. Update the `Agent(...)` allowlist in `.claude/agents/orchestrator.md` tools.
7. Update `docs/agent-brains.md` (name, brain, reason, voice, style, knowledge folder) and create `knowledge/[agent-name]/README.md` for any new agent.
8. Update counts and lists in `CLAUDE.md` if they changed.
9. Run `python3 .claude/skills/agent-skill-authoring/scripts/validate_team.py` and fix every error.
10. Keep the team between 10 and 50 agents.

## Improving an existing agent or skill
Read it and the docs it relies on → find the gap (missing facts, vague trigger description, wrong hand-offs, outdated numbers) → make the smallest edit that fixes it → keep labels and sources → validate.

## Additional resources
- Validator: [scripts/validate_team.py](scripts/validate_team.py)

---
*Used by:* `agent-architect`
