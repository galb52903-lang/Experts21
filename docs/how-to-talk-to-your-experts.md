# How to Talk to Your Experts

There are three ways to work with the team:

1. **Ask the whole team:** one question goes to the `orchestrator`, which brings in the right experts and returns one combined answer.
2. **Ask one expert:** a question for a single domain goes straight to that specialist.
3. **Change the team:** add or improve agents and skills through the `agent-architect`.

Run Claude Code from the root of this repository so it loads the agents in `.claude/agents/` and the skills in `.claude/skills/`. The full list of agents is in [expert-roster.md](expert-roster.md).

---

## 1. Ask the whole team

### Option A: the `/ask-experts` command (recommended)

Type the command at the **start** of your message:

```
/ask-experts Should we open in Brickell or Coconut Grove? Our budget is $350k.
```

This runs the `orchestrator`. It picks the experts, briefs them, has them work in parallel or one after another, settles disagreements, and returns one answer in this format: **Answer → Why → Where the experts disagreed → Risks & open questions → Next steps → Experts consulted**.

### Option B: @-mention the orchestrator

Type `@`, then choose **orchestrator (agent)** from the typeahead. You can also type the mention yourself:

```
@agent-orchestrator What would it take to open by Art Basel next December?
```

### Option C: plain language

Name the orchestrator in your request and Claude hands the question to it:

```
Use the orchestrator to work out whether we can afford a full kitchen.
```

`CLAUDE.md` also tells Claude to send cross-domain coffee shop questions to the orchestrator, so a broad question often goes to the team even if you don't name it.

### Option D: run the whole session as the orchestrator

From your terminal, in the repository folder:

```bash
claude --agent orchestrator
```

Every message in that session goes to the orchestrator. In this mode it can only call the team's 24 experts (its `Agent(...)` allowlist).

---

## 2. Ask one specific expert

Use this for a question that clearly belongs to one domain. It's faster and cheaper than bringing in the whole team.

**@-mention** (type `@` and pick the agent, or type it yourself):

```
@agent-fpa-lead What is our break-even in tickets per day if all-in rent is $75/sf on 1,200 sf?
```

```
@agent-permitting-specialist The site is at 3000 Grand Ave, Coconut Grove, and was a café until 8 months ago. Do we apply for a new DBPR license or a change of ownership, and do we need plan review?
```

```
@agent-beverage-program-director Write the recipe spec for a specialty colada with espumita, using a 2:1 ratio of espresso to sugar foam.
```

**Plain language:**

```
Ask the employment-law-advisor whether we can take a tip credit for baristas who also run the register.
```

**A whole session with one expert:**

```bash
claude --agent site-selection-advisor
```

Agent names you can use: `engagement-lead`, `market-research-analyst`, `competitive-intelligence-analyst`, `site-selection-advisor`, `business-lease-attorney`, `permitting-specialist`, `employment-law-advisor`, `fpa-lead`, `funding-advisor`, `tax-accounting-advisor`, `insurance-continuity-advisor`, `risk-manager`, `coffee-sourcing-specialist`, `beverage-program-director`, `culinary-advisor`, `buildout-project-manager`, `equipment-facilities-specialist`, `pos-technology-specialist`, `operations-manager`, `hr-talent-manager`, `brand-strategist`, `digital-marketing-manager`, `pr-launch-manager`, `b2b-partnerships-manager`.

---

## 3. Example prompts that bring in several experts

Each prompt below covers several domains, so the orchestrator has to coordinate several experts. The "likely experts" list is a guide only. The orchestrator makes the final choice using its routing table.

### Example 1: Choosing between two sites

```
/ask-experts We're choosing between two spaces. (A) A 900 sf former café in Little River at $45/sf all-in, available now. (B) A 1,400 sf shell space in Brickell at $85/sf all-in, with a $60k build-out allowance. Our total budget is $350k. Which should we pursue, and what lease terms would we need before signing?
```

**Likely experts:** `site-selection-advisor`, `competitive-intelligence-analyst`, `permitting-specialist`, `buildout-project-manager`, `fpa-lead`, `business-lease-attorney`, `risk-manager`.
**How they work together:** a chain. Site scoring, competition and permit paths come first. Their output feeds the build-out cost and break-even models, then lease terms and the go/no-go review.

### Example 2: The launch menu and prices

```
/ask-experts Design a "specialty Cuban" launch menu for a Coral Gables café: about 15 drinks and 8 food items, no kitchen hood. Price each item against nearby competitors, keep blended cost of goods under 30%, and name the 3 signature drinks in English and Spanish.
```

**Likely experts:** `beverage-program-director`, `culinary-advisor`, `coffee-sourcing-specialist`, `competitive-intelligence-analyst`, `fpa-lead`, `brand-strategist`.
**How they work together:** drink and food menus are designed in parallel. Ingredient costs and competitor prices come next, then the margin check, and finally naming and positioning.

### Example 3: The plan to opening day

```
/ask-experts We just signed a lease on a former café in Coconut Grove. Rent starts in 120 days. Build a week-by-week plan to opening day covering permits and licenses, light renovation, equipment, hiring and training, POS and mobile ordering, and launch marketing. What's the critical path, and what could make us miss the date?
```

**Likely experts:** `permitting-specialist`, `buildout-project-manager`, `equipment-facilities-specialist`, `hr-talent-manager`, `employment-law-advisor`, `pos-technology-specialist`, `pr-launch-manager`, `operations-manager`, `risk-manager`.
**How they work together:** each expert supplies the tasks and durations for their part in parallel. The orchestrator combines them into one timeline. `risk-manager` then stress-tests the critical path.

### Example 4: A bad August with a hurricane on the way

```
/ask-experts It's our first August. Sales are 30% below plan, cash covers 6 weeks of fixed costs, and a hurricane watch was just issued for Miami-Dade. What do we do in the next 72 hours, and what's our 90-day plan to protect cash, staff and the business?
```

**Likely experts:** `risk-manager`, `insurance-continuity-advisor`, `operations-manager`, `fpa-lead`, `employment-law-advisor`, `b2b-partnerships-manager`, `digital-marketing-manager`, `funding-advisor`.
**How they work together:** in two parts. The 72-hour storm and continuity actions come first. Then the 90-day cash plan: cost cuts, legal limits on cutting hours, new revenue from B2B and subscriptions, and bridge financing.

### Already tested: break-even at a given rent

```
/ask-experts If rent for a 1,200 sf space in Brickell is $85/sf all-in, can a café with food break even, and what would have to be true? Keep the final answer under 300 words.
```

When this was run, the orchestrator brought in `fpa-lead`, `culinary-advisor`, `market-research-analyst` and `risk-manager`. They disagreed about how much cash to hold in reserve, and the orchestrator settled it. The final verdict was **"don't sign at $85 as quoted; sign only if certain conditions are met,"** with break-even at about 209 tickets a day.

---

## 4. Tips for better answers

- **Give the experts your documents:** put a lease draft in `knowledge/business-lease-attorney/`, roaster quotes in `knowledge/coffee-sourcing-specialist/`, and your budget ceiling and decisions in `knowledge/orchestrator/`. Each agent reads its own folder before answering. Agent names, models and personas are in [agent-brains.md](agent-brains.md).
- **State the decision and your constraints:** budget, site, dates, concept, and your appetite for risk. The experts don't see your earlier chat unless the orchestrator passes it on, so put the key facts in the question.
- **Say what form you want:** "under 300 words", "as a table", "a checklist", "a week-by-week plan".
- **Steer the team if you need to:** "include the risk-manager", "skip marketing for now", "have the fpa-lead check the numbers from the beverage director".
- **Follow up in the same conversation:** "Re-run the break-even with 300 tickets a day" or "Ask the attorney to draft the permit contingency clause."
- **Watch the labels:** **[Sourced]** comes from a named source, **[Estimate]** is a planning assumption to replace with real quotes, and **[Verify]** needs confirming with the agency, landlord or vendor.
- Legal, tax, insurance and financial answers are decision support, not professional advice.

---

## 5. Change the team

```
/team-builder Add an Alcohol Licensing Specialist for a beer-and-wine evening program, and wire it into the orchestrator.
```

```
@agent-agent-architect Florida's minimum wage changes on Jan 1, 2028. Update every agent and skill that mentions the wage.
```

The `agent-architect` updates the roster, routing table, orchestrator allowlist and `CLAUDE.md`, then runs the validator. You can run the validator yourself at any time:

```bash
python3 .claude/skills/agent-skill-authoring/scripts/validate_team.py
```
