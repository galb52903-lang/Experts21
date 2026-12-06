// npm run check: everything needed before asking a real question.
// 1. offline load tests (all agents, knowledge folders, SDK import)  2. ANTHROPIC_API_KEY is set
await import("./test-load.mjs");
if (process.env.ANTHROPIC_API_KEY) {
  console.log("ok  ANTHROPIC_API_KEY is set\n\nReady: node ask-victor.mjs \"your question\"");
} else {
  console.error("FAIL ANTHROPIC_API_KEY is not set. Run: export ANTHROPIC_API_KEY=\"your-key\"");
  process.exit(1);
}
