# Ask one expert from the command line (Claude Agent SDK)

`ask-agent.mjs` is a small Node.js script built on the [Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview). It:

1. loads one agent from `../.claude/agents/<name>.md`: its persona and instructions (the system prompt), model, tools and preloaded skills;
2. loads that agent's `../knowledge/<name>/` folder. Text files (`.md`, `.txt`, `.csv`, `.json`, `.yaml`, `.html`) go straight into the prompt, README first. Other files, such as PDFs or Word documents, are listed by path so the agent can open them with its Read tool;
3. runs the agent as the main thread (the same as `claude --agent <name>`), with the repository root as its working folder so it can also read `docs/`;
4. prints the answer to stdout. Progress (which files it opened) and the cost go to stderr.

**Which agent runs by default:** `site-selection-advisor`, which is **Rosa**, the real-estate advisor. Victor is the funding advisor (`funding-advisor`). Use `--agent` to pick any of the 26 agents. These aliases also work: `real-estate-advisor` and `rosa` load Rosa; `victor` loads Victor.

## 1. Install (once)

You need Node.js 18.14 or later. From the repository root:

```bash
cd sdk
```

```bash
npm install
```

## 2. Set your API key

Create a key in the Claude Console (https://platform.claude.com/settings/keys). Then, in the same terminal:

```bash
export ANTHROPIC_API_KEY="sk-ant-..."
```

On Windows PowerShell, use `$env:ANTHROPIC_API_KEY="sk-ant-..."` instead. Don't commit the key. Usage is billed to the key's Console account.

## 3. Check, then ask

The whole sequence, from the repository root:

```bash
cd sdk
```

```bash
npm install
```

```bash
export ANTHROPIC_API_KEY="your-key"
```

```bash
npm run check
```

```bash
node ask-victor.mjs "Should we sign the Brickell lease as written?"
```

`npm run check` runs the offline load tests, then confirms `ANTHROPIC_API_KEY` is set. It fails if the key is missing.

There is a shortcut script for each of the two advisors you'll ask most:

- `ask-victor.mjs` asks **Victor**, the Funding & Capital Advisor (`funding-advisor`). On a lease he answers the money side: what the rent and guarantee do to your loan and cash.
- `ask-rosa.mjs` asks **Rosa**, the real-estate advisor (`site-selection-advisor`). She covers the lease terms themselves: rent, allowance, term and what to negotiate.

For a full lease review, ask both, or use `/ask-experts` in Claude Code, which also brings in the lease attorney.

### More examples

Ask Rosa, the default:

```bash
node ask-agent.mjs "Should we sign the Brickell lease in my knowledge folder as written? What are the top three things to negotiate? Tell me which documents you used."
```

Ask Victor:

```bash
node ask-agent.mjs --agent funding-advisor "How should we fund a 350k build-out: SBA 7(a), equipment leasing or investors?"
```

Print only the answer, with no progress lines, for example to save it to a file:

```bash
node ask-agent.mjs --quiet "Score a 1,200 sf second-generation cafe in Little River at 45/sf all-in." > answer.md
```

You can also run `npm run ask -- "your question"`.

## Check it without an API key

`--dry-run` loads the agent and its knowledge folder and prints the exact options that would go to the SDK. It makes no API call:

```bash
node ask-agent.mjs --dry-run "any question"
```

`npm test` runs offline checks:

- all 26 agents load, each with a persona, a model and its knowledge README;
- Rosa and Victor load with the expected settings;
- a document added to a knowledge folder is pre-loaded into the prompt;
- the SDK package imports.

```bash
npm test
```

## Giving the agent documents

Drop files into `knowledge/<agent-name>/`, for example a lease into `knowledge/site-selection-advisor/`. The next run picks them up; there is nothing to rebuild. Up to about 200,000 characters of text is inlined; anything over that is listed by path for the agent to read.

## Options

| Flag | Meaning |
|---|---|
| `--agent <name>` | Agent file name in `.claude/agents/` (default `site-selection-advisor`) |
| `--dry-run` | Load and show the agent; no API call |
| `--quiet` | Print only the answer |

Scripts: `ask-agent.mjs` (any agent), `ask-victor.mjs`, `ask-rosa.mjs`, `check.mjs` (`npm run check`), `test-load.mjs` (`npm test`).

## How it maps to the SDK

The agent file becomes an `AgentDefinition` with `description`, `prompt` (the body plus the knowledge folder), `tools`, `skills` and `model`. It is passed to `query()` like this:

- `agents: { [name]: definition }` and `agent: name`, so it runs as the main thread;
- `cwd` set to the repository root;
- `settingSources: ["project"]`, which loads `CLAUDE.md` and `.claude/skills`, so the agent's preloaded skills resolve;
- `allowedTools` set to its read-only tools: Read, Grep, Glob, WebSearch and WebFetch;
- `maxTurns: 40`.

The answer is the `result` field of the final `result` message.

Its answers are decision support, not legal, tax or financial advice.
