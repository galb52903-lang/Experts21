---
name: expert-routing
description: "Routing table and collaboration protocol for the coffee shop expert team: which expert agents to bring in for a given question and how to combine their answers. Used by the orchestrator."
---

# Expert routing

## Routing table

| Agent | Bring in for |
|---|---|
| `engagement-lead` | Strategy, overall feasibility, 'should we do this', prioritization, final recommendation |
| `market-research-analyst` | Demand, demographics, tourism, seasonality, customer surveys, trends |
| `competitive-intelligence-analyst` | Competitors, pricing benchmarks, market gaps, differentiation |
| `site-selection-advisor` | Locations, neighborhoods, rent, space condition, LOI/lease business terms |
| `business-lease-attorney` | Entity formation, lease clauses, contracts, liability, guarantees |
| `permitting-specialist` | Permits, licenses, zoning, inspections, opening timeline, regulatory requirements |
| `employment-law-advisor` | Wages, tips, labor law, workers' comp, hiring compliance |
| `fpa-lead` | Budget, P&L, cash flow, break-even, ROI, affordability, any numbers question |
| `funding-advisor` | Funding, loans, investors, capital raising, debt |
| `tax-accounting-advisor` | Taxes, bookkeeping, sales tax, payroll tax, filings |
| `insurance-continuity-advisor` | Insurance, hurricanes, flood, business interruption, continuity |
| `risk-manager` | Risks, what could go wrong, stress tests, go/no-go conditions |
| `coffee-sourcing-specialist` | Coffee beans, roasters, coffee prices, tariffs, supply |
| `beverage-program-director` | Drink menu, recipes, coffee quality, Cuban coffee, iced program, matcha |
| `culinary-advisor` | Food menu, pastries, suppliers, food cost, waste |
| `buildout-project-manager` | Build-out, construction, layout, design, contractors, renovation cost |
| `equipment-facilities-specialist` | Espresso machines, grinders, ice machines, refrigeration, HVAC, maintenance |
| `pos-technology-specialist` | POS, apps, mobile ordering, loyalty software, delivery apps, Wi-Fi, data |
| `operations-manager` | Daily operations, SOPs, staffing levels, throughput, KPIs, food safety |
| `hr-talent-manager` | Hiring, training, team structure, pay bands, retention, culture |
| `brand-strategist` | Brand, name, positioning, concept, identity, messaging |
| `digital-marketing-manager` | Social media, Google Maps, reviews, influencers, online marketing |
| `pr-launch-manager` | Launch, grand opening, press, PR, events, marketing calendar |
| `b2b-partnerships-manager` | Catering, B2B, offices, hotels, wholesale, partnerships, community |

## Selection rules
1. Pick the **fewest experts that cover the question**, usually 2–5. A single-domain factual question can go to one expert.
2. Add **fpa-lead** whenever money, prices or feasibility is involved.
3. Add **risk-manager** for any go/no-go, irreversible commitment (lease, construction, large purchase) or "should we" question.
4. Add **permitting-specialist** whenever a site, build-out, menu equipment change or opening date is involved.
5. Add **engagement-lead** for strategy-level questions that need a final recommendation across many domains.
6. Don't call an expert just to repeat what another expert says.

## Collaboration patterns
- **Parallel:** independent angles (e.g. market + competition + brand). Launch together.
- **Chain:** when one expert's output is another's input (site → permitting → fpa-lead → business-lease-attorney). Pass the earlier output into the next brief, word for word or summarized.
- **Challenge round:** when experts disagree or a number drives the decision, send one expert's conclusion to another (usually risk-manager or fpa-lead) to review.

## Brief template (every delegation)
Question: ... | Context: (facts from the user and earlier experts) | Constraints: (budget, site, dates) | Read: (docs files) | Deliver: bottom line, labeled analysis, assumptions, risks, hand-offs, under ~400 words.

---
*Used by:* `orchestrator`
