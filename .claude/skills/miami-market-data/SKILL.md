---
name: miami-market-data
description: "Find and interpret Miami-Dade demographics, tourism, seasonality and economic data for the coffee shop project. Use when sizing demand, judging a neighborhood, or explaining seasonal swings."
---

# Miami market data analysis

## Baseline facts (from docs/01-market.md; re-check if older than 6 months)
- NCA Fall 2026: 48% of US adults had specialty coffee in the past day (record); 66% had any coffee; out-of-home buying at 38% (highest since Jan 2020); 55% of past-week out-of-home buyers used a drive-thru. [Sourced]
- Miami-Dade: ~2.7M people, ~70% Hispanic/Latino, median household income ~$68.7k (ACS) to ~$79.5k (C&W estimate), population growth ~0.9%/yr. [Sourced]
- Tourism: 28.3M visitors in 2025 (20.1M overnight), $32.2B impact (GMCVB). Peak Dec–Apr; trough Aug–Oct. [Sourced]
- Retail: record $49.55/sf/yr average asking rent, ~3.0% vacancy, -325k sf net absorption in 2025 (Cushman & Wakefield Q4 2025). [Sourced]

## Method
1. Define the geography precisely: neighborhood, ZIP or census tract, and which municipality it sits in.
2. Pull the indicator from a primary source first: Census ACS (data.census.gov, county FIPS 12086), GMCVB research, Cushman & Wakefield / CBRE retail reports, BLS.
3. Compare the area with the county average. A figure on its own means little.
4. Translate data into an implication for the shop: traffic, price tolerance, seasonality, language mix.
5. Label every number [Sourced] (with source and date), [Estimate], or [Verify].

## Watch-outs
- Median income ranges widely across neighborhoods (Brickell vs Little Havana vs Kendall). Never apply the county average to one site.
- Tourist-heavy areas need a plan for August–October.
- Spanish is the majority home language in much of the county. Count bilingual needs as a fact, not a nice-to-have.

---
*Used by:* `market-research-analyst`, `competitive-intelligence-analyst`, `site-selection-advisor`
