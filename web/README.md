# Coffee Shop Experts: web app

A React web app for talking to the Miami coffee shop expert team:

- **Sidebar:** every expert, grouped by area, with its name, personality (voice) and model.
- **Chat window:** talk to one expert. Conversations stay in your browser.
- **Ask the whole team:** the question goes to Marco, the orchestrator, in three steps:
  1. Marco picks 2–5 experts and writes each a brief.
  2. The experts answer in parallel. You can open each one's answer.
  3. Marco cross-checks the answers and writes one combined reply: Answer, Why, Where the experts disagreed, Risks, Next steps and Experts consulted.

Each step is its own function call, so each stays inside Netlify's 60-second limit.

**Your API key never reaches the browser.** The browser talks only to Netlify Functions under `/api/`. They call the Claude API using the `ANTHROPIC_API_KEY` environment variable you set in Netlify.

## How the agents get in

At build time, `scripts/build-data.mjs` reads from this repo:

- `.claude/agents/*.md`: each agent's instructions, persona and model;
- `.claude/skills/`: the skills each agent preloads;
- `knowledge/<agent>/`: each agent's documents. Text files are included; PDFs and Word files are not and are noted as missing;
- `docs/`: the research pack.

It writes two files:

- `src/generated/agents.json`: sidebar data only (names, personalities, models). This goes to the browser.
- `netlify/lib/prompts.generated.mjs`: the full prompts, including knowledge documents. This is only bundled into the functions and is never served to the browser.

Models follow each agent's `model:` field: opus → Claude Opus 5.5, sonnet → Claude Sonnet 5.5, haiku → Claude Haiku 5.5.

To change an agent or add documents, edit the repo and push. Netlify rebuilds automatically.

## Deploy to Netlify (step by step)

You need a Netlify account (free is fine) and a Claude API key from https://platform.claude.com/settings/keys.

1. **Import the repo.** In Netlify, go to **Add new project → Import an existing project → GitHub**. Authorize Netlify if asked, then pick **Experts21**.
2. **Leave the build settings alone.** `netlify.toml` at the repo root already sets them:
   - Base directory: `web`
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Functions directory: `netlify/functions`

   Set the branch to deploy to `main`.
3. **Add your API key.** Before deploying, or right after if Netlify starts building straight away, go to **Project configuration → Environment variables → Add a variable**:
   - Key: `ANTHROPIC_API_KEY`
   - Value: your key (`sk-ant-...`)
   - Tick **Contains secret values**. Scopes: at least **Functions** (or All scopes). Same value for all deploy contexts.
4. **Recommended: add a password.** Anyone who finds your site's URL can otherwise spend your API credits. Add a second variable `APP_PASSWORD` with a password of your choice. The app asks for it once per browser.
5. **Deploy.** Go to **Deploys → Trigger deploy → Deploy project**. The build takes about a minute. You need a new deploy after adding or changing environment variables.
6. **Open the site** at the `https://<name>.netlify.app` link on the project page. A yellow banner means the key isn't set; fix it in step 3 and redeploy.

### If something goes wrong

- **"ANTHROPIC_API_KEY isn't set" banner:** add the variable with the Functions scope, then trigger a new deploy.
- **"The Claude API rejected the key":** the key is wrong or revoked. Replace it and redeploy.
- **An answer stops with "the 60-second function limit may have been hit":** ask a narrower question, or ask one expert directly.
- **Logs:** look under **Logs → Functions** in Netlify.

## Run it on your computer

```bash
cd web
```

```bash
npm install
```

```bash
export ANTHROPIC_API_KEY="sk-ant-..."
```

```bash
npx netlify-cli dev
```

`netlify dev` runs the site and the functions together at http://localhost:8888. `npm run dev` runs only the front end, so the chat shows an error.

## Tests

`npm test` runs offline, with no API key and no API call:

- the build-time data step;
- 11 function tests against a local fake Claude API, covering the request each function sends (model, system prompt with knowledge, research and skills, caching, fallback), streaming, team planning, errors, input checks and the optional password;
- a bundle check that packages each function with esbuild, as Netlify does, and loads it.

```bash
npm test
```

`npm run build` builds the site into `dist/`.

## Good to know

- **Cost:** each expert's prompt is about 17k tokens (instructions, skills, knowledge and research). It's cached, so follow-up questions within a few minutes reuse it at a fraction of the price. "Ask the whole team" makes 2 orchestrator calls plus 2–5 expert calls.
- **Effort:** set to medium so answers finish inside Netlify's 60-second limit.
- **Refusal fallback:** turned on server-side for Opus and Sonnet. If the model declines on safety grounds, the API retries on a fallback model.
- **No web or file tools in the web app.** Agents answer from the bundled research and knowledge, and mark anything that needs checking **[Verify]**. Paste documents such as a lease or a quote straight into the chat.
- **Not included:** the `agent-architect` agent, which edits repo files and has nothing to do in a chat app.
- **Privacy:** your questions and the agents' knowledge documents are sent to the Claude API. Knowledge documents are bundled into the functions, not the public site.
- Answers are decision support, not legal, tax, insurance or financial advice.
