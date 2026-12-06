#!/usr/bin/env node
// Ask Victor, the Funding & Capital Advisor (funding-advisor), a question.
//   node ask-victor.mjs "How should we fund the build-out?"
// Same as: node ask-agent.mjs --agent funding-advisor "..."
// Extra flags (--dry-run, --quiet) are passed through.
process.argv.splice(2, 0, "--agent", "funding-advisor");
const { main } = await import("./ask-agent.mjs");
main().catch((err) => { console.error(err.message ?? err); process.exit(1); });
