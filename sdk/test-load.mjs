// Offline test: no API key needed, no API call made.
// Checks that every agent in .claude/agents loads with its knowledge folder,
// that knowledge documents are pre-loaded into the prompt, and that the SDK imports.
//   npm test
import assert from "node:assert/strict";
import { mkdirSync, writeFileSync, rmSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { loadAgent } from "./ask-agent.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
let passed = 0;
const ok = (msg) => { passed++; console.log(`ok  ${msg}`); };

// 1. Every agent file loads into a valid AgentDefinition.
const names = readdirSync(join(ROOT, ".claude", "agents")).filter((f) => f.endsWith(".md")).map((f) => f.slice(0, -3));
for (const n of names) {
  const a = loadAgent(n);
  assert.equal(a.name, n);
  assert.ok(a.definition.description, `${n}: description`);
  assert.ok(a.definition.prompt.includes("## Who you are"), `${n}: persona in prompt`);
  assert.ok(["opus", "sonnet", "haiku"].includes(a.definition.model), `${n}: model`);
  assert.ok(a.knowledge.some((k) => k.path === `knowledge/${n}/README.md`), `${n}: knowledge README`);
}
ok(`all ${names.length} agents load with persona, model and knowledge README`);

// 2. The real-estate advisor (Rosa) and Victor load with the expected settings.
const rosa = loadAgent("site-selection-advisor");
assert.equal(rosa.persona, "Rosa");
assert.equal(rosa.definition.model, "sonnet");
assert.deepEqual(rosa.definition.tools, ["Read", "Grep", "Glob", "WebSearch", "WebFetch", "Skill"]);
assert.ok(rosa.definition.skills.includes("commercial-lease-analysis"));
ok("site-selection-advisor = Rosa, sonnet, read-only tools, lease skills");
const victor = loadAgent("funding-advisor");
assert.equal(victor.persona, "Victor");
assert.equal(victor.definition.model, "opus");
ok("funding-advisor = Victor, opus");

// 3. A document dropped into the knowledge folder is pre-loaded; a PDF is listed by path.
const kdir = join(ROOT, "knowledge", "site-selection-advisor", "_sdk_test");
mkdirSync(kdir, { recursive: true });
try {
  writeFileSync(join(kdir, "lease-terms.md"), "# Test lease\nBase rent: $1 per sf (test marker 7f3a).\n");
  writeFileSync(join(kdir, "scan.pdf"), "%PDF-1.4 test");
  const r = loadAgent("site-selection-advisor");
  assert.ok(r.definition.prompt.includes("test marker 7f3a"), "markdown inlined");
  assert.ok(r.definition.prompt.includes('path="knowledge/site-selection-advisor/_sdk_test/scan.pdf">(not inlined'), "pdf by path");
  assert.equal(r.knowledge[0].path, "knowledge/site-selection-advisor/README.md", "README first");
  ok("knowledge documents: text inlined, PDF listed by path, README first");
} finally {
  rmSync(kdir, { recursive: true, force: true });
}

// 4. The SDK package installs and exposes query().
const sdk = await import("@anthropic-ai/claude-agent-sdk");
assert.equal(typeof sdk.query, "function");
ok("@anthropic-ai/claude-agent-sdk imports and exports query()");

console.log(`\n${passed} checks passed`);
