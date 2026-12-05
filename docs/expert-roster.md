# Expert Roster: Specialty Coffee Shop in Miami

This is the team of expert agents a consultant would use to advise on opening a specialty coffee shop in Miami, FL. Each role is grounded in the research in this `docs/` folder. The **Docs** column lists the files each agent should load as context (numbers refer to `01-market.md` and so on).

**24 agents · 29 skills.** Skills are shared: one skill can serve several agents (see Part 2 and the matrix in Part 3).

## Part 1: Agents

| ID | Agent | Domain | Job description (one line) | Docs | Skills |
|---|---|---|---|---|---|
| A01 | **Engagement Lead (Orchestrator)** | Strategy & Coordination | Owns the consultant's question, assigns work to the other agents, settles conflicts between their advice, and delivers the final recommendation. | README, all | S28, S29, S14, S06 |
| A02 | **Market Research Analyst** | Business | Sizes demand in Miami, tracks demographics, tourism and seasonality, and checks whether there is room for the concept. | 01, 02 | S28, S01, S02 |
| A03 | **Competitive Intelligence Analyst** | Business | Maps every specialty café, Cuban café and chain near candidate sites, with prices, positioning and weaknesses. | 03, 02 | S28, S03, S01, S07 |
| A04 | **Site Selection & Commercial Real Estate Advisor** | Business / Real estate | Finds and scores candidate locations on traffic, competition, zoning, flood risk and rent, and leads the lease negotiation on the tenant's side. | 01, 03, 04, 05 | S28, S04, S05, S01, S03 |
| A05 | **Business & Lease Attorney** | Legal | Sets up the business entity, reviews the lease and vendor contracts, and limits the owner's personal liability. | 04, 06, 09 | S28, S05, S11 |
| A06 | **Permitting & Regulatory Specialist** | Legal / Compliance | Works out which jurisdiction a site is in and runs the full permit path: state food service license, zoning approval, business tax receipts, building, fire and grease-trap approvals. | 06 | S28, S10, S18, S19, S29 |
| A07 | **Employment Law & HR Compliance Advisor** | Legal / Compliance | Keeps hiring, pay, tips and records within Florida and federal labor law: minimum wage and tip credit, workers' comp, E-Verify, I-9 and child labor rules. | 07, 06 | S28, S12 |
| A08 | **Financial Planning & Analysis (FP&A) Lead** | Finance | Builds the startup budget, sample P&L, cash-flow plan, break-even and sensitivity models, and sets the financial go/no-go limits. | 04, 05, 09 | S28, S06, S07, S14 |
| A09 | **Funding & Capital Advisor** | Finance | Puts together the funding mix (SBA 7(a) loan, equipment leasing, landlord build-out allowance, investors, customer pre-sales) and prepares the lender package. | 04, 05 | S28, S08, S06 |
| A10 | **Tax & Accounting Advisor (CPA)** | Finance | Sets up bookkeeping and the business's tax structure, and handles sales tax, reemployment tax, equipment property tax and business tax receipt renewals. | 05, 06 | S28, S09, S06 |
| A11 | **Insurance & Business Continuity Advisor** | Risk | Designs the insurance package (property, wind, flood, liability, business interruption, workers' comp) and the hurricane and power-outage plan. | 05, 09 | S28, S13, S14 |
| A12 | **Risk Manager** | Risk | Owns the risk register, tracks the early warning indicators, and challenges every plan from a downside-first point of view. | 09 | S28, S14, S13, S06 |
| A13 | **Coffee Sourcing & Roaster Relations Specialist** | Technical: Coffee | Picks a roaster partner or green coffee suppliers, negotiates fixed-price contracts, and watches arabica prices and tariffs. | 01, 05, 09 | S28, S15, S07 |
| A14 | **Beverage Program Director (Head of Coffee)** | Technical: Coffee | Designs the drink menu (specialty, Cuban classics, iced drinks, matcha), writes the recipe book, and sets quality standards. | 02, 03, 07, 08 | S28, S16, S15, S07, S20, S23 |
| A15 | **Food Menu & Culinary Advisor** | Technical: Food | Designs a tight food and pastry menu (including pastelitos and croquetas), picks suppliers, and keeps waste and food cost under control. | 02, 05 | S28, S17, S07, S18 |
| A16 | **Café Designer & Build-out Project Manager** | Technical: Facilities | Plans the layout and workflow, works with the architect and contractors, and keeps the build-out within Florida Building Code, budget and schedule. | 04, 06 | S28, S19, S20, S10, S29 |
| A17 | **Equipment & Facilities Specialist** | Technical: Facilities | Specifies, sizes and maintains the espresso machines, grinders, water filtration, ice machines, refrigeration and air conditioning. | 04, 05, 09 | S28, S20, S19 |
| A18 | **Technology & POS Systems Specialist** | Technical: Digital | Selects and configures the point-of-sale system, mobile ordering, loyalty program, delivery-app integrations, Wi-Fi and reporting. | 05, 07, 08 | S28, S21, S22 |
| A19 | **Operations Manager** | Operations | Writes the standard operating procedures and opening/closing checklists, sets throughput targets (under 3 minutes per ticket), and owns food safety and daily operating KPIs. | 05, 07, 09 | S28, S22, S18, S16, S23, S21 |
| A20 | **HR & Talent Manager** | Operations / People | Plans the org chart, recruits bilingual staff, runs the pre-opening training plan, and works on retention. | 07 | S28, S23, S12, S22 |
| A21 | **Brand Strategist** | Marketing | Chooses the positioning (for example specialty Cuban) and builds the bilingual brand identity, signature drinks and story. | 02, 03, 08 | S28, S24, S02, S03 |
| A22 | **Digital Marketing & Social Media Manager** | Marketing | Runs the Google Business Profile, Instagram/TikTok, review management, creator outreach and loyalty campaigns. | 08 | S28, S25, S24, S21 |
| A23 | **PR & Launch Manager** | Marketing | Plans and runs the launch calendar and press pitches, plus the opening and seasonal event plan (Art Basel, high season, slow season). | 08 | S28, S26, S24, S25, S29 |
| A24 | **Community & B2B Partnerships Manager** | Marketing / Sales | Builds catering, office, hotel and wholesale accounts and local partnerships to fill slow hours and the summer slump. | 02, 08, 09 | S28, S27, S24, S07 |

## Part 2: Skills and the agents that use them

| ID | Skill | What it does | Used by | # agents |
|---|---|---|---|---|
| S01 | **Miami market data analysis** | Find and interpret Miami-Dade demographics, tourism (GMCVB) and seasonality data, and local economic indicators. | A02 Market Research Analyst, A03 Competitive Intelligence Analyst, A04 Site Selection & Commercial Real Estate Advisor | 3 |
| S02 | **Consumer research & personas** | Design surveys and foot-traffic counts, build and test customer segments and price tolerance. | A02 Market Research Analyst, A21 Brand Strategist | 2 |
| S03 | **Competitor mapping** | Catalog nearby competitors with locations, menus, prices, ratings and positioning; find gaps by neighborhood. | A03 Competitive Intelligence Analyst, A04 Site Selection & Commercial Real Estate Advisor, A21 Brand Strategist | 3 |
| S04 | **Site evaluation & scoring** | Score sites on traffic, visibility, parking, competition, flood zone, zoning and condition of the space. | A04 Site Selection & Commercial Real Estate Advisor | 1 |
| S05 | **Commercial lease analysis** | Read and negotiate leases: base rent, NNN/CAM charges, build-out allowance, free rent, renewal options, personal guarantee, permit contingency. | A04 Site Selection & Commercial Real Estate Advisor, A05 Business & Lease Attorney | 2 |
| S06 | **Financial modeling** | Build startup budgets, P&L, 36-month cash flow, break-even and sensitivity scenarios. | A01 Engagement Lead (Orchestrator), A08 Financial Planning & Analysis (FP&A) Lead, A09 Funding & Capital Advisor, A10 Tax & Accounting Advisor (CPA), A12 Risk Manager | 5 |
| S07 | **Unit economics & pricing** | Cost each menu item, set prices against competitors, and plan the menu around margin. | A03 Competitive Intelligence Analyst, A08 Financial Planning & Analysis (FP&A) Lead, A13 Coffee Sourcing & Roaster Relations Specialist, A14 Beverage Program Director (Head of Coffee), A15 Food Menu & Culinary Advisor, A24 Community & B2B Partnerships Manager | 6 |
| S08 | **Small-business financing** | Structure SBA 7(a) loans, equipment leases, investor terms and customer pre-sales; prepare lender packages. | A09 Funding & Capital Advisor | 1 |
| S09 | **Florida tax compliance** | Handle the 7% sales tax (6% state + 1% county surtax), reemployment tax, equipment property tax, business tax receipts and the food & beverage tax test. | A10 Tax & Accounting Advisor (CPA) | 1 |
| S10 | **Permit & license navigation** | Find the right jurisdiction; manage the state food service license (DBPR), zoning approval (Certificate of Use), city and county business tax receipts, and building, fire, sign, sidewalk café and grease-trap approvals. | A06 Permitting & Regulatory Specialist, A16 Café Designer & Build-out Project Manager | 2 |
| S11 | **Contract & entity drafting** | Set up the LLC and operating agreement; review vendor, roaster, equipment lease and service agreements. | A05 Business & Lease Attorney | 1 |
| S12 | **Florida employment law** | Apply minimum wage and tip credit rules, the tip-pool rules, workers' comp, E-Verify, I-9 and child labor rules. | A07 Employment Law & HR Compliance Advisor, A20 HR & Talent Manager | 2 |
| S13 | **Insurance & hurricane preparedness** | Design property, wind, flood, liability and business interruption coverage; plan for storms, power loss and recovery. | A11 Insurance & Business Continuity Advisor, A12 Risk Manager | 2 |
| S14 | **Risk register management** | Score risks by likelihood and impact, assign mitigations, and monitor early warning KPIs. | A01 Engagement Lead (Orchestrator), A08 Financial Planning & Analysis (FP&A) Lead, A11 Insurance & Business Continuity Advisor, A12 Risk Manager | 4 |
| S15 | **Coffee sourcing & commodity watch** | Evaluate roasters and green coffee, negotiate fixed-price contracts, and track arabica prices, tariffs and weather risk. | A13 Coffee Sourcing & Roaster Relations Specialist, A14 Beverage Program Director (Head of Coffee) | 2 |
| S16 | **Beverage program design** | Build specialty and Cuban espresso recipes, the iced/cold program and the recipe book; run quality control and dial-in standards. | A14 Beverage Program Director (Head of Coffee), A19 Operations Manager | 2 |
| S17 | **Food menu & supplier management** | Design a small food/pastry menu, choose bakeries and suppliers, and control waste and food cost. | A15 Food Menu & Culinary Advisor | 1 |
| S18 | **Food safety & sanitation** | Apply the Florida food code, certified food manager and food handler training rules, temperature logs and inspection readiness. | A06 Permitting & Regulatory Specialist, A15 Food Menu & Culinary Advisor, A19 Operations Manager | 3 |
| S19 | **Café design & build-out management** | Plan layout and workflow, apply Florida Building Code (including wind requirements), compare contractor bids and run the construction schedule. | A06 Permitting & Regulatory Specialist, A16 Café Designer & Build-out Project Manager, A17 Equipment & Facilities Specialist | 3 |
| S20 | **Equipment specification & maintenance** | Size and pick espresso machines, grinders, water filtration, ice machines, refrigeration and HVAC; set up service plans. | A14 Beverage Program Director (Head of Coffee), A16 Café Designer & Build-out Project Manager, A17 Equipment & Facilities Specialist | 3 |
| S21 | **POS & digital ordering systems** | Configure POS, mobile ordering, loyalty, gift cards, delivery apps and sales reporting. | A18 Technology & POS Systems Specialist, A19 Operations Manager, A22 Digital Marketing & Social Media Manager | 3 |
| S22 | **Labor scheduling & operating KPIs** | Schedule staff to sales in 15-minute blocks, write SOPs, and track ticket time, labor % and COGS %. | A18 Technology & POS Systems Specialist, A19 Operations Manager, A20 HR & Talent Manager | 3 |
| S23 | **Recruiting & training** | Hire bilingual staff, run the pre-opening training plan, build a career path and improve retention. | A14 Beverage Program Director (Head of Coffee), A19 Operations Manager, A20 HR & Talent Manager | 3 |
| S24 | **Bilingual brand & content creation** | Create brand identity, menus, signage and copy in English and Spanish. | A21 Brand Strategist, A22 Digital Marketing & Social Media Manager, A23 PR & Launch Manager, A24 Community & B2B Partnerships Manager | 4 |
| S25 | **Social media & local SEO** | Manage Google Business Profile, Instagram/TikTok, reviews, creator outreach and Yelp/guide listings. | A22 Digital Marketing & Social Media Manager, A23 PR & Launch Manager | 2 |
| S26 | **PR & launch planning** | Pitch press, plan the launch timeline, and run events and the seasonal calendar. | A23 PR & Launch Manager | 1 |
| S27 | **B2B partnerships & sales** | Win catering, office, hotel and wholesale accounts; build local partnerships. | A24 Community & B2B Partnerships Manager | 1 |
| S28 | **Research synthesis & reporting** | Read the docs/ pack, cite sources, keep the [Sourced]/[Estimate]/[Verify] labels, and write decision memos. Used by all agents. | All agents | 24 |
| S29 | **Project & timeline planning** | Build the opening timeline, dependencies and critical path from lease to opening day. | A01 Engagement Lead (Orchestrator), A06 Permitting & Regulatory Specialist, A16 Café Designer & Build-out Project Manager, A23 PR & Launch Manager | 4 |

## Part 3: Agent × skill matrix

● = the agent uses this skill. S28 (Research synthesis & reporting) is used by every agent and is left out to keep the matrix readable.

| Agent | S01 | S02 | S03 | S04 | S05 | S06 | S07 | S08 | S09 | S10 | S11 | S12 | S13 | S14 | S15 | S16 | S17 | S18 | S19 | S20 | S21 | S22 | S23 | S24 | S25 | S26 | S27 | S29 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A01 |  |  |  |  |  | ● |  |  |  |  |  |  |  | ● |  |  |  |  |  |  |  |  |  |  |  |  |  | ● |
| A02 | ● | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A03 | ● |  | ● |  |  |  | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A04 | ● |  | ● | ● | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A05 |  |  |  |  | ● |  |  |  |  |  | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A06 |  |  |  |  |  |  |  |  |  | ● |  |  |  |  |  |  |  | ● | ● |  |  |  |  |  |  |  |  | ● |
| A07 |  |  |  |  |  |  |  |  |  |  |  | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A08 |  |  |  |  |  | ● | ● |  |  |  |  |  |  | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A09 |  |  |  |  |  | ● |  | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A10 |  |  |  |  |  | ● |  |  | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A11 |  |  |  |  |  |  |  |  |  |  |  |  | ● | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A12 |  |  |  |  |  | ● |  |  |  |  |  |  | ● | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A13 |  |  |  |  |  |  | ● |  |  |  |  |  |  |  | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A14 |  |  |  |  |  |  | ● |  |  |  |  |  |  |  | ● | ● |  |  |  | ● |  |  | ● |  |  |  |  |  |
| A15 |  |  |  |  |  |  | ● |  |  |  |  |  |  |  |  |  | ● | ● |  |  |  |  |  |  |  |  |  |  |
| A16 |  |  |  |  |  |  |  |  |  | ● |  |  |  |  |  |  |  |  | ● | ● |  |  |  |  |  |  |  | ● |
| A17 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● | ● |  |  |  |  |  |  |  |  |
| A18 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● | ● |  |  |  |  |  |  |
| A19 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● |  | ● |  |  | ● | ● | ● |  |  |  |  |  |
| A20 |  |  |  |  |  |  |  |  |  |  |  | ● |  |  |  |  |  |  |  |  |  | ● | ● |  |  |  |  |  |
| A21 |  | ● | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● |  |  |  |  |
| A22 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● |  |  | ● | ● |  |  |  |
| A23 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● | ● | ● |  | ● |
| A24 |  |  |  |  |  |  | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● |  |  | ● |  |

## Part 4: How the agents work together

Main hand-offs, based on the research:

- **Choosing a site:** A02 Market Research and A03 Competitive Intelligence → A04 Site Selection scores the sites → A06 Permitting checks jurisdiction and zoning → A08 FP&A tests rent against sales → A05 Attorney negotiates the lease.
- **Budget and funding:** A16 Build-out PM and A17 Equipment give cost quotes → A08 FP&A builds the model → A09 Funding builds the capital plan → A10 CPA checks the tax structure.
- **Menu and pricing:** A14 Beverage Director and A15 Culinary design the menu → A13 Sourcing sets ingredient costs → A08 FP&A and A03 Competitive Intelligence check prices → A21 Brand names the signature drinks.
- **People:** A19 Operations sets staffing levels → A20 HR recruits and trains → A07 Employment Law checks compliance → A08 FP&A updates labor %.
- **Launch:** A21 Brand → A22 Digital, A23 PR & Launch and A24 B2B. A18 Technology sets up loyalty and mobile ordering before the launch.
- **Risk review:** A12 Risk Manager reviews every major decision against `09-risks.md`, with A11 Insurance covering hurricanes and insurance. A01 Engagement Lead makes the final call and escalates to the consultant.

## Part 5: Optional and phase-dependent agents

Add these agents only if the project calls for them:

- **Alcohol Licensing Specialist:** if the concept serves beer or wine at night (state alcohol license, local distance rules).
- **Roastery Operations Specialist:** if the shop roasts in-house (DERM air permit, afterburner, +$48k–$122k capex).
- **Sustainability Advisor:** if sustainable packaging and composting are part of the brand.
- **Multi-unit / Franchise Strategist:** after store #1 is profitable.
