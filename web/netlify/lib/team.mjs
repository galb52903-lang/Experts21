// "Ask the whole team": the orchestrator (Marco) works in two calls so each stays inside
// Netlify's 60-second function limit. The browser runs the experts in between.
//   1. /api/team/plan    the orchestrator picks 2-5 experts and writes a brief for each (JSON)
//   2. /api/chat         the browser asks each expert in parallel
//   3. /api/team/answer  the orchestrator cross-checks the answers and writes one reply (streamed)
import { prompts, HttpError } from "./claude.mjs";

export const MAX_EXPERTS = 5;
const orch = prompts.orchestrator;

const TEAM_NOTE = `## How "Ask the whole team" works in this web app
You can't call the Agent tool here. The app runs your process for you in two steps:
1. **Plan.** You choose the experts (2 to ${MAX_EXPERTS}; fewer is better when that is enough) and write each one a self-contained brief. The app sends the briefs to the experts in parallel. Experts see only their brief, not this conversation, so put every fact they need in it: the question, budget, site, dates, numbers the user gave, and what output you want (for example "under 250 words, bottom line first, label figures [Sourced]/[Estimate]/[Verify]"). Experts can't call each other, so if one expert's numbers depend on another's, give both the same stated assumptions.
2. **Answer.** The app gives you every expert's answer. You cross-check them, resolve disagreements (say how), and write the one combined answer in your usual output format.

Experts you can brief (use the exact name in backticks):
${orch.roster}`;

export const TEAM_SYSTEM = `${orch.system}\n\n${TEAM_NOTE}`;

export const PLAN_SCHEMA = {
  type: "object",
  properties: {
    approach: { type: "string", description: "One or two sentences: how you split the question and why these experts." },
    experts: {
      type: "array",
      items: {
        type: "object",
        properties: {
          agent: { type: "string", enum: orch.experts },
          brief: { type: "string", description: "Self-contained brief for this expert." },
        },
        required: ["agent", "brief"],
        additionalProperties: false,
      },
    },
  },
  required: ["approach", "experts"],
  additionalProperties: false,
};

// Earlier team turns, as plain question/answer pairs, so follow-ups have context.
export function teamHistory(history) {
  if (!Array.isArray(history)) return [];
  return history.slice(-8).filter((m) => m && ["user", "assistant"].includes(m.role) && typeof m.content === "string" && m.content.trim())
    .map((m) => ({ role: m.role, content: m.content.slice(0, 20_000) }));
}

export function checkQuestion(question) {
  if (typeof question !== "string" || !question.trim()) throw new HttpError(400, "question is required.");
  if (question.length > 30_000) throw new HttpError(413, "Question too long.");
  return question.trim();
}

export function planMessage(question) {
  return `<question>\n${question}\n</question>\n\nStep 1 of 2: plan. Pick the experts and write their briefs. Return only the JSON.`;
}

export function answerMessage(question, plan, answers) {
  const blocks = answers.map((a) => {
    const p = prompts[a.agent];
    const label = p ? a.agent : "unknown";
    const text = typeof a.answer === "string" && a.answer.trim() ? a.answer.slice(0, 20_000) : "(no answer: this expert failed or timed out)";
    return `<expert_answer agent="${label}">\n<brief>\n${String(a.brief || "").slice(0, 5_000)}\n</brief>\n<answer>\n${text}\n</answer>\n</expert_answer>`;
  }).join("\n\n");
  return `<question>\n${question}\n</question>\n\n<your_plan>\n${String(plan || "").slice(0, 2_000)}\n</your_plan>\n\n<expert_answers>\n${blocks}\n</expert_answers>\n\nStep 2 of 2: answer. Cross-check the experts, resolve disagreements, and write the combined answer using your output format (Answer, Why, Where the experts disagreed, Risks & open questions, Next steps, Experts consulted). Name each expert by persona and role. Keep it tight unless the user asked for depth.`;
}

export function parsePlan(text) {
  let plan;
  try { plan = JSON.parse(text); } catch { throw new HttpError(502, "The orchestrator's plan wasn't valid JSON. Try again."); }
  const seen = new Set();
  const experts = (plan.experts || []).filter((e) => orch.experts.includes(e.agent) && e.brief && !seen.has(e.agent) && seen.add(e.agent)).slice(0, MAX_EXPERTS);
  if (!experts.length) throw new HttpError(502, "The orchestrator didn't pick any experts. Try rephrasing the question.");
  return { approach: String(plan.approach || ""), experts };
}
