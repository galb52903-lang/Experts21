// POST /api/team/answer  { question, plan, answers: [{ agent, brief, answer }], history? }
// Streams the orchestrator's combined answer (NDJSON).
import { prompts, getClient, checkPassword, readJson, baseParams, streamResponse, handle, HttpError } from "../lib/claude.mjs";
import { TEAM_SYSTEM, teamHistory, checkQuestion, answerMessage, MAX_EXPERTS } from "../lib/team.mjs";

export default handle(async (req) => {
  checkPassword(req);
  const { question, plan, answers, history } = await readJson(req);
  const q = checkQuestion(question);
  if (!Array.isArray(answers) || !answers.length || answers.length > MAX_EXPERTS) throw new HttpError(400, `answers must list 1-${MAX_EXPERTS} expert answers.`);
  const client = getClient();
  return streamResponse(client, baseParams({
    model: prompts.orchestrator.model,
    system: TEAM_SYSTEM,
    messages: [...teamHistory(history), { role: "user", content: answerMessage(q, plan, answers) }],
  }));
});

export const config = { path: "/api/team/answer", method: "POST" };
