#!/usr/bin/env node
// Ask Rosa, the Site Selection & Commercial Real Estate Advisor (site-selection-advisor), a question.
//   node ask-rosa.mjs "Should we sign the Brickell lease as written?"
// Same as: node ask-agent.mjs --agent site-selection-advisor "..."
process.argv.splice(2, 0, "--agent", "site-selection-advisor");
const { main } = await import("./ask-agent.mjs");
main().catch((err) => { console.error(err.message ?? err); process.exit(1); });
