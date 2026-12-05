---
name: ask-experts
description: "Send a question about the Miami coffee shop project to the expert team. The orchestrator picks the right experts, has them work together, and returns one combined answer. Usage: /ask-experts [question]"
context: "fork"
agent: "orchestrator"
background: false
disable-model-invocation: true
argument-hint: "[question]"
---

Answer this question for the consultant using the coffee shop expert team:

$ARGUMENTS

Follow your orchestrator process: classify the question, choose the fewest experts that cover it (see the expert-routing skill), brief them with self-contained prompts, run them in parallel or in a chain as needed, resolve disagreements, and return ONE combined answer in the orchestrator output format.
