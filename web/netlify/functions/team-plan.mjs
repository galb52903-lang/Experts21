// POST /api/team/plan  { question, history? }  ->  { approach, experts: [{ agent, brief }] }
import { prompts, getClient, checkPassword, readJson, baseParams, handle } from "../lib/claude.mjs";
import { TEAM_SYSTEM, PLAN_SCHEMA, teamHistory, checkQuestion, planMessage, parsePlan } from "../lib/team.mjs";

export default handle(async (req) => {
  checkPassword(req);
  const { question, history } = await readJson(req);
  const q = checkQuestion(question);
  const client = getClient();
  const params = baseParams({
    model: prompts.orchestrator.model,
    system: TEAM_SYSTEM,
    messages: [...teamHistory(history), { role: "user", content: planMessage(q) }],
    maxTokens: 6000,
  });
  // Routing is plain JSON: structured output keeps it valid; no fallback needed here.
  delete params.betas;
  delete params.fallbacks;
  params.output_config.format = { type: "json_schema", schema: PLAN_SCHEMA };

  const final = await client.messages.stream(params).finalMessage();
  if (final.stop_reason === "refusal") return Response.json({ error: "The orchestrator declined this question." }, { status: 422 });
  const text = final.content.filter((b) => b.type === "text").map((b) => b.text).join("");
  return Response.json(parsePlan(text));
});

export const config = { path: "/api/team/plan", method: "POST" };
