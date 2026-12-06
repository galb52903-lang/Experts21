// Offline test of the Netlify Functions: no API key, no network.
// A local fake Claude API records each request and streams back canned answers,
// so this checks the real request the functions build (model, system prompt, caching,
// fallbacks, structured output) and the NDJSON stream the browser reads.
//   npm test
import assert from "node:assert/strict";
import http from "node:http";

const calls = [];
let nextStatus = 200;
let nextStop = "end_turn";

function sse(res, model, text, stop) {
  res.writeHead(200, { "content-type": "text/event-stream" });
  const ev = (type, data) => res.write(`event: ${type}\ndata: ${JSON.stringify({ type, ...data })}\n\n`);
  ev("message_start", { message: { id: "msg_test", type: "message", role: "assistant", model, content: [], stop_reason: null, stop_sequence: null, usage: { input_tokens: 10, output_tokens: 0 } } });
  ev("content_block_start", { index: 0, content_block: { type: "text", text: "" } });
  for (const chunk of text.match(/.{1,12}/gs) || []) ev("content_block_delta", { index: 0, delta: { type: "text_delta", text: chunk } });
  ev("content_block_stop", { index: 0 });
  ev("message_delta", { delta: { stop_reason: stop, stop_sequence: null }, usage: { output_tokens: 5 } });
  ev("message_stop", {});
  res.end();
}

const server = http.createServer((req, res) => {
  let raw = "";
  req.on("data", (c) => (raw += c));
  req.on("end", () => {
    const body = JSON.parse(raw);
    calls.push({ url: req.url, headers: req.headers, body });
    if (nextStatus !== 200) {
      res.writeHead(nextStatus, { "content-type": "application/json" });
      res.end(JSON.stringify({ type: "error", error: { type: "authentication_error", message: "invalid x-api-key" } }));
      return;
    }
    const isPlan = body.output_config?.format?.type === "json_schema";
    const text = isPlan
      ? JSON.stringify({ approach: "Rent and lease terms, then money.", experts: [
          { agent: "site-selection-advisor", brief: "Brief for Rosa" },
          { agent: "funding-advisor", brief: "Brief for Victor" },
          { agent: "funding-advisor", brief: "duplicate, should be dropped" },
          { agent: "not-an-agent", brief: "should be dropped" }] })
      : `Answer from ${body.model}. **Bottom line:** test.`;
    sse(res, body.model, text, nextStop);
  });
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
process.env.ANTHROPIC_BASE_URL = `http://127.0.0.1:${server.address().port}`;
process.env.ANTHROPIC_API_KEY = "test-key";
delete process.env.ANTHROPIC_AUTH_TOKEN;

const chat = (await import("../netlify/functions/chat.mjs")).default;
const plan = (await import("../netlify/functions/team-plan.mjs")).default;
const answer = (await import("../netlify/functions/team-answer.mjs")).default;
const status = (await import("../netlify/functions/status.mjs")).default;

const post = (path, body, headers = {}) => new Request(`http://localhost${path}`, {
  method: "POST", headers: { "content-type": "application/json", ...headers }, body: JSON.stringify(body),
});
async function readStream(res) {
  const lines = (await res.text()).trim().split("\n").map((l) => JSON.parse(l));
  return { text: lines.filter((l) => l.type === "text").map((l) => l.text).join(""), last: lines.at(-1) };
}

let passed = 0;
async function test(name, fn) {
  calls.length = 0; nextStatus = 200; nextStop = "end_turn";
  await fn();
  passed++;
  console.log(`ok  ${name}`);
}

await test("status reports the key without exposing it", async () => {
  const s = await (await status()).json();
  assert.deepEqual(s, { apiKeyConfigured: true, passwordRequired: false });
});

await test("chat with Rosa: streams text; sends her prompt, knowledge, research and skills to Sonnet 5.5", async () => {
  const res = await chat(post("/api/chat", { agent: "site-selection-advisor", messages: [{ role: "user", content: "Should we sign?" }] }));
  assert.equal(res.headers.get("content-type"), "application/x-ndjson; charset=utf-8");
  const { text, last } = await readStream(res);
  assert.equal(text, "Answer from claude-sonnet-5-5. **Bottom line:** test.");
  assert.equal(last.type, "done");
  const { body, headers } = calls[0];
  assert.ok(headers["x-api-key"] === "test-key" || headers.authorization === "Bearer test-key", "API key sent server-side");
  assert.equal(body.model, "claude-sonnet-5-5");
  assert.equal(body.stream, true);
  const sys = body.system[0];
  assert.deepEqual(sys.cache_control, { type: "ephemeral" });
  for (const needle of ["You are **Rosa**", '<knowledge_folder path="knowledge/site-selection-advisor/">', "# Knowledge folder: site-selection-advisor",
    '<document path="docs/05-operating-costs.md">', '<skill name="commercial-lease-analysis">', "How you work in this web app"]) {
    assert.ok(sys.text.includes(needle), `system prompt contains ${needle}`);
  }
  assert.deepEqual(body.messages, [{ role: "user", content: "Should we sign?" }]);
  assert.equal(body.output_config.effort, "medium");
  assert.equal(body.fallbacks, "default");
  assert.match(headers["anthropic-beta"], /server-side-fallback-2026-07-01/);
});

await test("Victor runs on Opus 5.5; a Haiku agent runs without server-side fallback", async () => {
  await readStream(await chat(post("/api/chat", { agent: "funding-advisor", messages: [{ role: "user", content: "x" }] })));
  assert.equal(calls[0].body.model, "claude-opus-5-5");
  assert.ok(calls[0].body.system[0].text.includes("You are **Victor**"));
  await readStream(await chat(post("/api/chat", { agent: "pos-technology-specialist", messages: [{ role: "user", content: "x" }] })));
  assert.equal(calls[1].body.model, "claude-haiku-5-5");
  assert.equal(calls[1].body.fallbacks, undefined);
  assert.equal(calls[1].headers["anthropic-beta"], undefined);
});

await test("multi-turn history is passed through in order", async () => {
  const messages = [{ role: "user", content: "a" }, { role: "assistant", content: "b" }, { role: "user", content: "c" }];
  await readStream(await chat(post("/api/chat", { agent: "fpa-lead", messages })));
  assert.deepEqual(calls[0].body.messages, messages);
});

await test("team plan: orchestrator on Opus 5.5 with structured output; bad and duplicate picks dropped", async () => {
  const res = await plan(post("/api/team/plan", { question: "Should we sign the Brickell lease?" }));
  assert.equal(res.status, 200);
  const p = await res.json();
  assert.deepEqual(p.experts.map((e) => e.agent), ["site-selection-advisor", "funding-advisor"]);
  const { body } = calls[0];
  assert.equal(body.model, "claude-opus-5-5");
  assert.equal(body.output_config.format.type, "json_schema");
  assert.ok(body.output_config.format.schema.properties.experts.items.properties.agent.enum.includes("business-lease-attorney"));
  assert.ok(!body.output_config.format.schema.properties.experts.items.properties.agent.enum.includes("orchestrator"));
  assert.ok(body.system[0].text.includes("You are **Marco**") && body.system[0].text.includes("Experts you can brief"));
  assert.ok(body.messages.at(-1).content.includes("Should we sign the Brickell lease?"));
});

await test("team answer: streams the combined answer built from the experts' answers", async () => {
  const res = await answer(post("/api/team/answer", { question: "Q?", plan: "approach", answers: [
    { agent: "site-selection-advisor", brief: "b1", answer: "Rosa says negotiate TI." },
    { agent: "funding-advisor", brief: "b2", answer: "" }] }));
  const { text, last } = await readStream(res);
  assert.ok(text.startsWith("Answer from claude-opus-5-5"));
  assert.equal(last.type, "done");
  const content = calls[0].body.messages.at(-1).content;
  assert.ok(content.includes("Rosa says negotiate TI.") && content.includes("(no answer: this expert failed or timed out)") && content.includes("Step 2 of 2"));
});

await test("refusal and length cut-off are reported to the browser", async () => {
  nextStop = "refusal";
  let r = await readStream(await chat(post("/api/chat", { agent: "fpa-lead", messages: [{ role: "user", content: "x" }] })));
  assert.match(r.last.notice, /declined/);
  nextStop = "max_tokens";
  r = await readStream(await chat(post("/api/chat", { agent: "fpa-lead", messages: [{ role: "user", content: "x" }] })));
  assert.match(r.last.notice, /length limit/);
});

await test("a rejected API key becomes a clear error line, not a crash", async () => {
  nextStatus = 401;
  const r = await readStream(await chat(post("/api/chat", { agent: "fpa-lead", messages: [{ role: "user", content: "x" }] })));
  assert.equal(r.last.type, "error");
  assert.match(r.last.message, /rejected the key/);
});

await test("input validation: unknown agent, bad history, GET, orchestrator via chat", async () => {
  assert.equal((await chat(post("/api/chat", { agent: "nope", messages: [{ role: "user", content: "x" }] }))).status, 400);
  assert.equal((await chat(post("/api/chat", { agent: "fpa-lead", messages: [{ role: "assistant", content: "x" }] }))).status, 400);
  assert.equal((await chat(post("/api/chat", { agent: "fpa-lead", messages: [] }))).status, 400);
  assert.equal((await chat(post("/api/chat", { agent: "orchestrator", messages: [{ role: "user", content: "x" }] }))).status, 400);
  assert.equal((await chat(new Request("http://localhost/api/chat"))).status, 405);
  assert.equal((await plan(post("/api/team/plan", { question: "" }))).status, 400);
  assert.equal(calls.length, 0, "no API call for invalid input");
});

await test("missing ANTHROPIC_API_KEY gives setup instructions", async () => {
  delete process.env.ANTHROPIC_API_KEY;
  const res = await chat(post("/api/chat", { agent: "fpa-lead", messages: [{ role: "user", content: "x" }] }));
  assert.equal(res.status, 500);
  assert.match((await res.json()).error, /ANTHROPIC_API_KEY is not set/);
  process.env.ANTHROPIC_API_KEY = "test-key";
});

await test("optional APP_PASSWORD is enforced when set", async () => {
  process.env.APP_PASSWORD = "s3cret";
  const body = { agent: "fpa-lead", messages: [{ role: "user", content: "x" }] };
  assert.equal((await chat(post("/api/chat", body))).status, 401);
  assert.equal((await chat(post("/api/chat", body, { "x-app-password": "wrong" }))).status, 401);
  const ok = await chat(post("/api/chat", body, { "x-app-password": "s3cret" }));
  assert.equal(ok.status, 200);
  await ok.text();
  assert.equal((await (await status()).json()).passwordRequired, true);
  delete process.env.APP_PASSWORD;
});

server.close();
console.log(`\n${passed} function tests passed`);
