---
name: financial-modeling
description: "Build and stress-test the coffee shop's startup budget, P&L, 36-month cash flow, break-even and sensitivity scenarios. Use for any question about cost, profit, funding need, payback or financial feasibility."
---

# Financial modeling

## Reference numbers (docs/04, docs/05) [Estimate unless noted]
- Startup, 1,200 sf café with food: low ~$170k, mid ~$350k, high ~$610k, including working capital and contingency.
- National benchmarks: small café $74k–$212k, full café $136k–$421k (Bellwether 2026). [Sourced]
- Sample P&L at a $9 ticket, 360 days, $84k/yr all-in rent: 250 / 350 / 450 tickets per day → $810k / $1.13M / $1.46M revenue → EBITDA ~$55k / ~$184k / ~$320k.
- Cost targets: COGS 26–32%, labor 30–35%, occupancy 10–14%, utilities 3–5%, card fees 2.5–3.5%, insurance 1.5–3%.
- Break-even ~$50–60k/month revenue ≈ 185–220 tickets/day at $9.

## Model structure
1. **Inputs tab:** tickets/day by month (with a ramp-up and Miami seasonality: Dec–Apr up, Aug–Oct down), average ticket, mix (beverage/food/retail), COGS %, labor plan, rent schedule, one-off costs, financing terms.
2. **Startup budget** by category, with a 10–15% contingency and a 3–6 month working-capital reserve.
3. **Monthly P&L** for 36 months → **cash flow** (capex, loan principal, owner draws) → cumulative cash low point.
4. **Break-even:** fixed costs ÷ contribution margin, shown as tickets per day.
5. **Sensitivity:** tickets/day ±20%, ticket ±$1, rent ±$10/sf, labor ±3 pts, coffee cost +30%.

## Rules
- Year 1 usually lands at the conservative case or below. Assume a 12–24 month ramp to base volume.
- Show the cash low point and the months of runway. That is what decides survival.
- Label every input [Sourced] / [Estimate] / [Verify], and replace estimates with quotes when you get them.
- State assumptions in a table before giving results.

---
*Used by:* `engagement-lead`, `fpa-lead`, `funding-advisor`, `tax-accounting-advisor`, `risk-manager`
