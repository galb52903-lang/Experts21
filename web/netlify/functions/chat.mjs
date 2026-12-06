// POST /api/chat  { agent: "site-selection-advisor", messages: [{role, content}, ...] }
// Streams one expert's answer (NDJSON). Also used for each expert's part of a team question.
import { prompts, getClient, checkPassword, readJson, cleanMessages, baseParams, streamResponse, handle, HttpError } from "../lib/claude.mjs";

export default handle(async (req) => {
  checkPassword(req);
  const { agent, messages } = await readJson(req);
  const p = prompts[agent];
  if (!p || agent === "orchestrator") throw new HttpError(400, `Unknown agent "${agent}". Use the team endpoints for the orchestrator.`);
  const client = getClient();
  return streamResponse(client, baseParams({ model: p.model, system: p.system, messages: cleanMessages(messages) }));
});

export const config = { path: "/api/chat", method: "POST" };
