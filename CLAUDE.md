# Experts21: Miami Specialty Coffee Shop Advisory Team

This project is a team of expert AI advisors for a consultant planning to open an independent **specialty coffee shop in Miami, Florida**. It holds:

- `docs/`: the research pack (market, customers, competitors, costs, permits, staffing, marketing, risks, sources), dated December 2026. **This is the source of truth for every agent.** Index: `docs/README.md`.
- `.claude/agents/`: 26 project subagents (24 domain experts, the `orchestrator` and the `agent-architect` meta agent).
- `.claude/skills/`: 33 project skills (29 domain skills, `expert-routing`, `agent-skill-authoring`, and the `/ask-experts` and `/team-builder` commands). Each agent preloads the skills it uses through its `skills:` field.
- `knowledge/[agent-name]/`: one folder per agent for role-specific documents (quotes, signed papers, survey results, decisions). Each has a README listing what belongs there. Every agent reads its folder before answering.
- `docs/expert-roster.md`: every agent and skill, which agents use which skill, and how they work together.
- `docs/agent-brains.md`: each agent's model (opus / sonnet / haiku) and why, plus its persona name, voice and working style.

## The team

| Area | Agents |
|---|---|
| Coordination | `orchestrator` (Marco; routes any question and combines answers), `engagement-lead` (Elena; final recommendation, go/no-go) |
| Business | `market-research-analyst`, `competitive-intelligence-analyst`, `site-selection-advisor` |
| Legal & compliance | `business-lease-attorney`, `permitting-specialist`, `employment-law-advisor` |
| Finance | `fpa-lead`, `funding-advisor`, `tax-accounting-advisor` |
| Risk | `insurance-continuity-advisor`, `risk-manager` |
| Coffee & food | `coffee-sourcing-specialist`, `beverage-program-director`, `culinary-advisor` |
| Facilities & tech | `buildout-project-manager`, `equipment-facilities-specialist`, `pos-technology-specialist` |
| Operations & people | `operations-manager`, `hr-talent-manager` |
| Marketing | `brand-strategist`, `digital-marketing-manager`, `pr-launch-manager`, `b2b-partnerships-manager` |
| Team upkeep | `agent-architect` (creates and improves agents and skills) |

## How to use it

- **Any question, one combined answer:** `/ask-experts [question]`. This runs the `orchestrator`, which picks the experts, briefs them, cross-checks their answers and returns one answer.
- **Ask in plain words:** "Use the orchestrator to ..." or `@orchestrator ...`. For a single-domain question you can call an expert directly, e.g. `@fpa-lead what is break-even at $75/sf rent?`
- **Run the whole session as the orchestrator:** `claude --agent orchestrator`. Its `Agent(...)` allowlist then limits it to the team's experts.
- **Grow or fix the team:** `/team-builder [request]` or `@agent-architect ...` (e.g. "add an alcohol licensing specialist", "update the minimum wage in every skill").
- **Give an agent documents:** drop files into `knowledge/[agent-name]/`, e.g. a lease draft into `knowledge/business-lease-attorney/`.
- **Export an agent as a claude.ai skill:** `python3 exports/build_skill_export.py [agent-name] --export-name [skill-name]` (see `exports/README.md`).
- **Ask one agent from a script (Claude Agent SDK):** `cd sdk && npm install`, set `ANTHROPIC_API_KEY`, run `npm run check`, then `node ask-victor.mjs "question"`, `node ask-rosa.mjs "question"` or `node ask-agent.mjs --agent [name] "question"` (see `sdk/README.md`).
- **Web app:** `web/` is a React chat app (one expert, or "Ask the whole team" via the orchestrator) with the Claude API call in Netlify Functions; `netlify.toml` builds it, and only `ANTHROPIC_API_KEY` needs setting in Netlify (see `web/README.md`). It reads the agents, skills, knowledge folders and docs at build time, so pushing changes redeploys them.
- **Example prompts:** see `docs/how-to-talk-to-your-experts.md`.
- **Check the team's wiring:** `python3 .claude/skills/agent-skill-authoring/scripts/validate_team.py`

## Instructions for Claude in this project

- For questions about the coffee shop project that span more than one domain, delegate to the `orchestrator` rather than answering directly. Single-domain questions can go straight to the matching expert.
- Ground answers in each agent's `knowledge/` folder and in `docs/`. Label key figures **[Sourced]** (named source), **[Estimate]** (benchmark or calculation) or **[Verify]** (changeable or site-specific; say who confirms it). Never invent figures, fees, laws or sources.
- Legal, tax, insurance and financial output is decision support, not professional advice.
- Expert agents are read-only advisors. Only the `orchestrator` delegates, and only the `agent-architect` edits agent and skill files.
- When agents or skills change, keep `docs/expert-roster.md`, the routing table in `.claude/skills/expert-routing/SKILL.md`, the orchestrator's `Agent(...)` allowlist and this file in sync, plus `docs/agent-brains.md` and the agent's `knowledge/` README, then run the validator. Keep the team at 10–50 agents.
- Default branch is `main`. Don't push unless asked.
