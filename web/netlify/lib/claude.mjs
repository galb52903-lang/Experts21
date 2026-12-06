// Shared server code for the Netlify Functions. Runs only on Netlify, never in the browser.
import Anthropic from "@anthropic-ai/sdk";
import prompts from "./prompts.generated.mjs";

export { prompts };

// Netlify functions stop after 60 seconds, so answers are kept to a size that finishes well inside it.
export const LIMITS = { maxMessages: 40, maxChars: 120_000, maxTokens: 8000 };

// Server-side fallback on a safety decline: supported on Opus 5.5 and Sonnet 5.5, not Haiku 5.5.
const FALLBACK_MODELS = new Set(["claude-opus-5-5", "claude-sonnet-5-5"]);

export class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

export function jsonError(status, message) {
  return Response.json({ error: message }, { status });
}

export function getClient() {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new HttpError(500, "ANTHROPIC_API_KEY is not set. In Netlify: Site configuration > Environment variables, add it, then redeploy.");
  return new Anthropic({ apiKey });
}

// Optional shared password: set APP_PASSWORD in Netlify to require it.
export function checkPassword(req) {
  const expected = process.env.APP_PASSWORD;
  if (!expected) return;
  if (req.headers.get("x-app-password") !== expected) throw new HttpError(401, "Wrong or missing app password.");
}

export async function readJson(req) {
  if (req.method !== "POST") throw new HttpError(405, "Use POST.");
  try { return await req.json(); } catch { throw new HttpError(400, "Body must be JSON."); }
}

// Validates a chat history from the browser: alternating user/assistant text, ending with the user.
export function cleanMessages(messages) {
  if (!Array.isArray(messages) || messages.length === 0) throw new HttpError(400, "messages must be a non-empty array.");
  const out = messages.slice(-LIMITS.maxMessages).map((m) => {
    if (!m || !["user", "assistant"].includes(m.role) || typeof m.content !== "string" || !m.content.trim()) {
      throw new HttpError(400, "Each message needs role user|assistant and non-empty text content.");
    }
    return { role: m.role, content: m.content };
  });
  while (out.length && out[0].role !== "user") out.shift();
  if (!out.length || out.at(-1).role !== "user") throw new HttpError(400, "The last message must be from the user.");
  const chars = out.reduce((n, m) => n + m.content.length, 0);
  if (chars > LIMITS.maxChars) throw new HttpError(413, `Conversation too long (${chars.toLocaleString()} characters). Start a new chat.`);
  return out;
}

// Request parameters shared by every call. The system prompt is large and identical across
// turns, so it is cached.
export function baseParams({ model, system, messages, maxTokens = LIMITS.maxTokens, effort = "medium" }) {
  const params = {
    model,
    max_tokens: maxTokens,
    system: [{ type: "text", text: system, cache_control: { type: "ephemeral" } }],
    messages,
    output_config: { effort },
  };
  if (FALLBACK_MODELS.has(model)) {
    params.betas = ["server-side-fallback-2026-07-01"];
    params.fallbacks = "default";
  }
  return params;
}

export function describeApiError(err) {
  if (err instanceof HttpError) return { status: err.status, message: err.message };
  if (err instanceof Anthropic.AuthenticationError) return { status: 500, message: "The Claude API rejected the key. Check ANTHROPIC_API_KEY in Netlify and redeploy." };
  if (err instanceof Anthropic.PermissionDeniedError) return { status: 500, message: "This API key can't use the requested model." };
  if (err instanceof Anthropic.RateLimitError) return { status: 429, message: "Rate limited by the Claude API. Wait a minute and try again." };
  if (err instanceof Anthropic.BadRequestError) return { status: 400, message: `Claude API rejected the request: ${err.message}` };
  if (err instanceof Anthropic.APIError) return { status: err.status ?? 502, message: `Claude API error ${err.status ?? ""}: ${err.message}` };
  if (err instanceof Anthropic.APIConnectionError) return { status: 502, message: "Couldn't reach the Claude API. Try again." };
  return { status: 500, message: err?.message ?? String(err) };
}

// Streams a Claude response to the browser as newline-delimited JSON:
//   {"type":"text","text":"..."}  ...  {"type":"done","stopReason":"end_turn","model":"..."}
//   {"type":"error","message":"..."} if something fails mid-way.
export function streamResponse(client, params) {
  const encoder = new TextEncoder();
  const body = new ReadableStream({
    async start(controller) {
      const send = (obj) => controller.enqueue(encoder.encode(JSON.stringify(obj) + "\n"));
      try {
        const stream = client.beta.messages.stream(params);
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            send({ type: "text", text: event.delta.text });
          }
        }
        const final = await stream.finalMessage();
        const done = { type: "done", stopReason: final.stop_reason, model: final.model };
        if (final.stop_reason === "refusal") done.notice = "Claude declined to answer this request.";
        if (final.stop_reason === "max_tokens") done.notice = "The answer hit the length limit and was cut off. Ask for a shorter answer or a follow-up.";
        send(done);
      } catch (err) {
        send({ type: "error", message: describeApiError(err).message });
      } finally {
        controller.close();
      }
    },
  });
  return new Response(body, {
    headers: { "content-type": "application/x-ndjson; charset=utf-8", "cache-control": "no-store" },
  });
}

// Wraps a handler so validation errors become clean JSON responses.
export function handle(fn) {
  return async (req, context) => {
    try {
      return await fn(req, context);
    } catch (err) {
      const { status, message } = describeApiError(err);
      return jsonError(status, message);
    }
  };
}
