// Bundles each Netlify Function with esbuild (the bundler netlify.toml selects) and loads the
// bundles, to catch import or packaging problems before deploying. No API call is made.
import { build } from "esbuild";
import { mkdtempSync, readdirSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";

const WEB = join(dirname(fileURLToPath(import.meta.url)), "..");
const fnDir = join(WEB, "netlify", "functions");
const out = mkdtempSync(join(tmpdir(), "fn-bundle-"));
const expected = { chat: "/api/chat", "team-plan": "/api/team/plan", "team-answer": "/api/team/answer", status: "/api/status" };
try {
  const files = readdirSync(fnDir).filter((f) => f.endsWith(".mjs"));
  assert.deepEqual(files.map((f) => f.slice(0, -4)).sort(), Object.keys(expected).sort());
  delete process.env.ANTHROPIC_API_KEY;
  for (const f of files) {
    const name = f.slice(0, -4);
    const outfile = join(out, f);
    await build({ entryPoints: [join(fnDir, f)], bundle: true, platform: "node", format: "esm", target: "node22", outfile, logLevel: "error" });
    const mod = await import(outfile);
    assert.equal(typeof mod.default, "function", `${name} default export`);
    assert.equal(mod.config.path, expected[name], `${name} path`);
    console.log(`ok  ${name}: bundles (${(statSync(outfile).size / 1e6).toFixed(1)} MB) and serves ${mod.config.method} ${mod.config.path}`);
  }
  const chat = await import(join(out, "chat.mjs"));
  const res = await chat.default(new Request("http://x/api/chat", { method: "POST", body: JSON.stringify({ agent: "fpa-lead", messages: [{ role: "user", content: "x" }] }) }));
  assert.equal(res.status, 500);
  console.log("ok  bundled chat answers with setup instructions when the key is missing");
} finally {
  rmSync(out, { recursive: true, force: true });
}
