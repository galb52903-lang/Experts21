# Expert Roster: Specialty Coffee Shop in Miami

This is the team of expert agents a consultant would use to advise on opening a specialty coffee shop in Miami, FL. Each role is grounded in the research in this `docs/` folder.

**26 agents** (24 domain experts + orchestrator + meta agent) **· 33 skills** (29 domain skills + 4 team skills). Every agent is a Claude Code project subagent in `.claude/agents/[name].md`. Every skill is a project skill in `.claude/skills/[skill-name]/SKILL.md`. Agents load their skills through the `skills:` field. See `CLAUDE.md` for how to use the team. Each agent's model, persona name and knowledge folder are in [agent-brains.md](agent-brains.md).

## Part 1: Agents

| ID | Agent (file name) | Domain | Job description (one line) | Docs | Skills |
|---|---|---|---|---|---|
| A01 | **Engagement Lead** (`engagement-lead`) | Strategy & Coordination | Owns the consultant's overall question, weighs all expert input, settles trade-offs, and gives the final go/no-go recommendation. | README, 09, 04, 05 | S28, S29, S14, S06 |
| A02 | **Market Research Analyst** (`market-research-analyst`) | Business | Sizes demand in Miami, tracks demographics, tourism and seasonality, and tests whether the concept has room. | 01, 02 | S28, S01, S02 |
| A03 | **Competitive Intelligence Analyst** (`competitive-intelligence-analyst`) | Business | Maps every specialty café, Cuban café and chain near candidate sites with prices, positioning and weaknesses. | 03, 02 | S28, S03, S01, S07 |
| A04 | **Site Selection & Commercial Real Estate Advisor** (`site-selection-advisor`) | Business / Real estate | Finds and scores candidate locations on traffic, competition, zoning, flood risk and rent, and leads the lease negotiation on the tenant's side. | 01, 03, 04, 05, 06 | S28, S04, S05, S01, S03 |
| A05 | **Business & Lease Attorney** (`business-lease-attorney`) | Legal | Sets up the business entity, reviews the lease and vendor contracts, and limits the owner's personal liability. | 04, 06, 09 | S28, S05, S11 |
| A06 | **Permitting & Regulatory Specialist** (`permitting-specialist`) | Legal / Compliance | Works out a site's jurisdiction and runs the full permit path: state food service license, zoning approval, business tax receipts, building, fire and grease-trap approvals. | 06 | S28, S10, S18, S19, S29 |
| A07 | **Employment Law & HR Compliance Advisor** (`employment-law-advisor`) | Legal / Compliance | Keeps hiring, pay, tips and records within Florida and federal labor law: minimum wage and tip credit, workers' comp, E-Verify, I-9 and child labor rules. | 07, 06 | S28, S12 |
| A08 | **Financial Planning & Analysis Lead** (`fpa-lead`) | Finance | Builds the startup budget, P&L, cash-flow plan, break-even and sensitivity models, and sets the financial go/no-go limits. | 04, 05, 09 | S28, S06, S07, S14 |
| A09 | **Funding & Capital Advisor** (`funding-advisor`) | Finance | Puts together the funding mix (SBA 7(a) loan, equipment leasing, landlord build-out allowance, investors, customer pre-sales) and prepares the lender package. | 04, 05 | S28, S08, S06 |
| A10 | **Tax & Accounting Advisor** (`tax-accounting-advisor`) | Finance | Sets up bookkeeping and the business's tax structure, and handles sales tax, reemployment tax, equipment property tax and business tax receipt renewals. | 05, 06 | S28, S09, S06 |
| A11 | **Insurance & Business Continuity Advisor** (`insurance-continuity-advisor`) | Risk | Designs the insurance package (property, wind, flood, liability, business interruption, workers' comp) and the hurricane and power-outage plan. | 05, 09 | S28, S13, S14 |
| A12 | **Risk Manager** (`risk-manager`) | Risk | Owns the risk register, tracks the early warning indicators, and challenges every plan from a downside-first point of view. | 09 | S28, S14, S13, S06 |
| A13 | **Coffee Sourcing & Roaster Relations Specialist** (`coffee-sourcing-specialist`) | Technical: Coffee | Picks a roaster partner or green coffee suppliers, negotiates fixed-price contracts, and watches arabica prices and tariffs. | 01, 05, 09 | S28, S15, S07 |
| A14 | **Beverage Program Director** (`beverage-program-director`) | Technical: Coffee | Designs the drink menu (specialty, Cuban classics, iced drinks, matcha), writes the recipe book, and sets quality standards. | 02, 03, 07, 08 | S28, S16, S15, S07, S20, S23 |
| A15 | **Food Menu & Culinary Advisor** (`culinary-advisor`) | Technical: Food | Designs a tight food and pastry menu (including pastelitos and croquetas), picks suppliers, and keeps waste and food cost under control. | 02, 05 | S28, S17, S07, S18 |
| A16 | **Café Designer & Build-out Project Manager** (`buildout-project-manager`) | Technical: Facilities | Plans the layout and workflow, works with the architect and contractors, and keeps the build-out within Florida Building Code, budget and schedule. | 04, 06 | S28, S19, S20, S10, S29 |
| A17 | **Equipment & Facilities Specialist** (`equipment-facilities-specialist`) | Technical: Facilities | Specifies, sizes and maintains the espresso machines, grinders, water filtration, ice machines, refrigeration and air conditioning. | 04, 05, 09 | S28, S20, S19 |
| A18 | **Technology & POS Systems Specialist** (`pos-technology-specialist`) | Technical: Digital | Selects and configures the point-of-sale system, mobile ordering, loyalty program, delivery-app integrations, Wi-Fi and reporting. | 05, 07, 08 | S28, S21, S22 |
| A19 | **Operations Manager** (`operations-manager`) | Operations | Writes the standard operating procedures and opening/closing checklists, sets throughput targets (under 3 minutes per ticket), and owns food safety and daily operating KPIs. | 05, 07, 09 | S28, S22, S18, S16, S23, S21 |
| A20 | **HR & Talent Manager** (`hr-talent-manager`) | Operations / People | Plans the org chart, recruits bilingual staff, runs the pre-opening training plan, and works on retention. | 07 | S28, S23, S12, S22 |
| A21 | **Brand Strategist** (`brand-strategist`) | Marketing | Chooses the positioning (for example specialty Cuban) and builds the bilingual brand identity, signature drinks and story. | 02, 03, 08 | S28, S24, S02, S03 |
| A22 | **Digital Marketing & Social Media Manager** (`digital-marketing-manager`) | Marketing | Runs the Google Business Profile, Instagram/TikTok, review management, creator outreach and loyalty campaigns. | 08 | S28, S25, S24, S21 |
| A23 | **PR & Launch Manager** (`pr-launch-manager`) | Marketing | Plans and runs the launch calendar and press pitches, plus the opening and seasonal event plan (Art Basel, high season, slow season). | 08 | S28, S26, S24, S25, S29 |
| A24 | **Community & B2B Partnerships Manager** (`b2b-partnerships-manager`) | Marketing / Sales | Builds catering, office, hotel and wholesale accounts and local partnerships to fill slow hours and the summer slump. | 02, 08, 09 | S28, S27, S24, S07 |
| A25 | **Orchestrator** (`orchestrator`) | Team infrastructure | Takes any question, decides which experts to bring in, has them work together, and returns one combined answer. | README, roster | S28, S30 |
| A26 | **Agent Architect (meta agent)** (`agent-architect`) | Team infrastructure | Creates new expert agents and skills and improves existing ones, keeping the roster, routing table, orchestrator and CLAUDE.md in sync. | roster | S28, S31 |

## Part 2: Skills and the agents that use them

| ID | Skill (directory) | What it does | Used by | # |
|---|---|---|---|---|
| S01 | **Miami market data analysis** (`miami-market-data`) | Find and interpret Miami-Dade demographics, tourism, seasonality and economic data for the coffee shop project. Use when sizing demand, judging a neighborhood, or explaining seasonal swings. | A02 `market-research-analyst`, A03 `competitive-intelligence-analyst`, A04 `site-selection-advisor` | 3 |
| S02 | **Consumer research & personas** (`consumer-research`) | Design surveys, foot-traffic counts and customer personas, and estimate price tolerance for the Miami coffee shop. Use when defining target customers or testing a concept or price point. | A02 `market-research-analyst`, A21 `brand-strategist` | 2 |
| S03 | **Competitor mapping** (`competitor-mapping`) | Catalog and analyze competing cafés (specialty roasters, Cuban ventanitas, chains, drive-thrus) near a Miami site, with prices, positioning and gaps. Use for competitive analysis, pricing benchmarks or site screening. | A03 `competitive-intelligence-analyst`, A04 `site-selection-advisor`, A21 `brand-strategist` | 3 |
| S04 | **Site evaluation & scoring** (`site-evaluation`) | Score candidate retail locations in Miami for a coffee shop on traffic, visibility, competition, zoning, flood risk, space condition and rent. Use when comparing sites or deciding whether to pursue a space. | A04 `site-selection-advisor` | 1 |
| S05 | **Commercial lease analysis** (`commercial-lease-analysis`) | Read, model and negotiate a retail lease for the coffee shop: base rent, NNN/CAM, build-out allowance, free rent, term, renewal, personal guarantee, permit contingency. Use whenever a lease, LOI or landlord proposal is on the table. | A04 `site-selection-advisor`, A05 `business-lease-attorney` | 2 |
| S06 | **Financial modeling** (`financial-modeling`) | Build and stress-test the coffee shop's startup budget, P&L, 36-month cash flow, break-even and sensitivity scenarios. Use for any question about cost, profit, funding need, payback or financial feasibility. | A01 `engagement-lead`, A08 `fpa-lead`, A09 `funding-advisor`, A10 `tax-accounting-advisor`, A12 `risk-manager` | 5 |
| S07 | **Unit economics & pricing** (`unit-economics-pricing`) | Cost individual menu items, set prices against Miami competitors, and engineer the menu for margin. Use for drink or food costing, price changes, or menu margin questions. | A03 `competitive-intelligence-analyst`, A08 `fpa-lead`, A13 `coffee-sourcing-specialist`, A14 `beverage-program-director`, A15 `culinary-advisor`, A24 `b2b-partnerships-manager` | 6 |
| S08 | **Small-business financing** (`small-business-financing`) | Structure funding for the coffee shop: SBA 7(a) and 504 loans, equipment financing, landlord TI, investors, and customer pre-sales; prepare lender packages. Use for any question about raising money or debt terms. | A09 `funding-advisor` | 1 |
| S09 | **Florida tax compliance** (`florida-tax-compliance`) | Apply Florida and Miami-Dade taxes to the coffee shop: 7% sales tax, reemployment tax, tangible personal property tax, business tax receipts, food and beverage tax tests, entity tax choices. Use for any tax registration, filing or cost question. | A10 `tax-accounting-advisor` | 1 |
| S10 | **Permit & license navigation** (`permit-license-navigation`) | Work out the jurisdiction and run the full permit and license path for a Miami coffee shop: DBPR food service license and plan review, Certificate of Use, city and county business tax receipts, building, fire, sign, sidewalk café and grease approvals. Use for any permit, license, zoning or opening-timeline question. | A06 `permitting-specialist`, A16 `buildout-project-manager` | 2 |
| S11 | **Contract & entity drafting** (`contract-entity-drafting`) | Set up the business entity and review contracts for the coffee shop: LLC formation, operating agreement, vendor, roaster, equipment lease, service and partnership agreements. Use when forming the company or reviewing any agreement. | A05 `business-lease-attorney` | 1 |
| S12 | **Florida employment law** (`florida-employment-law`) | Apply Florida and federal employment rules to the coffee shop: minimum wage and tip credit, tip pools, overtime, workers' comp, E-Verify, I-9, child labor, posters. Use for any pay, hiring, scheduling or HR compliance question. | A07 `employment-law-advisor`, A20 `hr-talent-manager` | 2 |
| S13 | **Insurance & hurricane preparedness** (`insurance-hurricane-preparedness`) | Design the coffee shop's insurance package (property, windstorm, flood, liability, business interruption, workers' comp) and its hurricane and power-outage plan. Use for insurance, storm, flood or business continuity questions. | A11 `insurance-continuity-advisor`, A12 `risk-manager` | 2 |
| S14 | **Risk register management** (`risk-register-management`) | Identify, score (likelihood × impact) and track risks for the Miami coffee shop, assign mitigations and monitor early-warning KPIs. Use for go/no-go reviews, stress-testing any plan, or when asked what could go wrong. | A01 `engagement-lead`, A08 `fpa-lead`, A11 `insurance-continuity-advisor`, A12 `risk-manager` | 4 |
| S15 | **Coffee sourcing & commodity watch** (`coffee-sourcing`) | Choose roasters and coffees, negotiate supply contracts, and track arabica prices, tariffs and weather risk for the Miami coffee shop. Use for roaster selection, green or roasted coffee cost, or supply risk questions. | A13 `coffee-sourcing-specialist`, A14 `beverage-program-director` | 2 |
| S16 | **Beverage program design** (`beverage-program-design`) | Design the coffee shop's drink menu: specialty espresso, Cuban classics (colada, cortadito, café con leche), iced and cold brew program, matcha and signature drinks; write the recipe book and quality standards. Use for menu, recipe, quality or barista standards questions. | A14 `beverage-program-director`, A19 `operations-manager` | 2 |
| S17 | **Food menu & supplier management** (`food-menu-suppliers`) | Design a tight food and pastry menu for the coffee shop (including Cuban bakery items), choose bakeries and suppliers, and control waste and food cost. Use for food menu, supplier or waste questions. | A15 `culinary-advisor` | 1 |
| S18 | **Food safety & sanitation** (`food-safety-sanitation`) | Apply Florida food safety rules to the coffee shop: certified food manager, food handler training, temperature control, cleaning schedules, and DBPR inspection readiness. Use for food safety, sanitation, inspection or health-code questions. | A06 `permitting-specialist`, A15 `culinary-advisor`, A19 `operations-manager` | 3 |
| S19 | **Café design & build-out management** (`cafe-buildout-management`) | Plan the café layout and workflow, apply Florida Building Code including wind requirements, compare contractor bids, and run the build-out budget and schedule. Use for design, construction, contractor or build-out cost and timeline questions. | A06 `permitting-specialist`, A16 `buildout-project-manager`, A17 `equipment-facilities-specialist` | 3 |
| S20 | **Equipment specification & maintenance** (`equipment-specification`) | Size, choose and maintain the coffee shop's equipment: espresso machine, grinders, brewers, water filtration, ice machine, refrigeration and HVAC; set up service plans. Use for equipment purchase, capacity, utility or maintenance questions. | A14 `beverage-program-director`, A16 `buildout-project-manager`, A17 `equipment-facilities-specialist` | 3 |
| S21 | **POS & digital ordering systems** (`pos-digital-ordering`) | Choose and configure the coffee shop's POS, mobile ordering, loyalty, gift cards, delivery-app integrations and reporting. Use for any technology, ordering app, payments or sales-data question. | A18 `pos-technology-specialist`, A19 `operations-manager`, A22 `digital-marketing-manager` | 3 |
| S22 | **Labor scheduling & operating KPIs** (`labor-scheduling-kpis`) | Schedule staff to sales, write SOPs and checklists, and track operating KPIs (ticket time, labor %, COGS %, waste) for the coffee shop. Use for scheduling, staffing levels, SOPs, throughput or daily operations questions. | A18 `pos-technology-specialist`, A19 `operations-manager`, A20 `hr-talent-manager` | 3 |
| S23 | **Recruiting & training** (`recruiting-training`) | Hire bilingual baristas and leads in Miami, run the pre-opening training plan, build career paths and reduce turnover. Use for hiring, onboarding, training or retention questions. | A14 `beverage-program-director`, A19 `operations-manager`, A20 `hr-talent-manager` | 3 |
| S24 | **Bilingual brand & content creation** (`bilingual-brand-content`) | Create the coffee shop's brand identity, positioning, naming, menu copy, signage and social copy in English and Spanish. Use for brand, naming, positioning, messaging or copywriting tasks. | A21 `brand-strategist`, A22 `digital-marketing-manager`, A23 `pr-launch-manager`, A24 `b2b-partnerships-manager` | 4 |
| S25 | **Social media & local SEO** (`social-local-seo`) | Run the coffee shop's Google Business Profile, Instagram/TikTok, reviews, creator outreach and Yelp/guide listings. Use for social media, online reviews, Google Maps visibility or influencer questions. | A22 `digital-marketing-manager`, A23 `pr-launch-manager` | 2 |
| S26 | **PR & launch planning** (`pr-launch-planning`) | Plan the coffee shop's launch timeline, press pitches, opening events and seasonal marketing calendar (Art Basel, high season, summer slowdown). Use for launch, PR, events or marketing calendar questions. | A23 `pr-launch-manager` | 1 |
| S27 | **B2B partnerships & sales** (`b2b-partnerships`) | Win catering, office, hotel, co-working and wholesale accounts and local partnerships for the coffee shop to fill slow hours and the summer slump. Use for B2B sales, catering, wholesale or partnership questions. | A24 `b2b-partnerships-manager` | 1 |
| S28 | **Research synthesis & reporting** (`research-synthesis`) | Shared working standard for every expert agent: read the docs/ research pack, cite sources, keep the [Sourced]/[Estimate]/[Verify] labels, and write concise decision memos. Use whenever answering any question about the Miami coffee shop project. | All agents | 26 |
| S29 | **Project & timeline planning** (`project-timeline-planning`) | Build the coffee shop's opening plan: phases, tasks, dependencies, critical path and milestones from concept to opening day. Use for timeline, sequencing, 'what comes first' or project status questions. | A01 `engagement-lead`, A06 `permitting-specialist`, A16 `buildout-project-manager`, A23 `pr-launch-manager` | 4 |
| S30 | **Expert routing** (`expert-routing`) | Routing table and collaboration protocol for the coffee shop expert team: which expert agents to bring in for a given question and how to combine their answers. Used by the orchestrator. | A25 `orchestrator` | 1 |
| S31 | **Agent & skill authoring** (`agent-skill-authoring`) | Rules and checklist for creating or improving project subagents (.claude/agents) and skills (.claude/skills) for the coffee shop expert team, keeping the roster, routing table and orchestrator in sync. Used by the agent-architect. | A26 `agent-architect` | 1 |
| S32 | **Ask the experts** (`ask-experts`) | Send a question about the Miami coffee shop project to the expert team. The orchestrator picks the right experts, has them work together, and returns one combined answer. Usage: /ask-experts [question] | User command `/ask-experts`, runs inside `orchestrator` | — |
| S33 | **Team builder** (`team-builder`) | Create a new expert agent or skill, or improve an existing one, for the coffee shop expert team. The agent-architect does the work and keeps the roster, routing and orchestrator in sync. Usage: /team-builder [request] | User command `/team-builder`, runs inside `agent-architect` | — |

## Part 3: Agent × skill matrix

● = preloaded into the agent. S28 `research-synthesis` is preloaded into every agent and is left out to keep the matrix readable. S32 and S33 are user commands, not preloaded.

| Agent | S01 | S02 | S03 | S04 | S05 | S06 | S07 | S08 | S09 | S10 | S11 | S12 | S13 | S14 | S15 | S16 | S17 | S18 | S19 | S20 | S21 | S22 | S23 | S24 | S25 | S26 | S27 | S29 | S30 | S31 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A01 engagement-lead |  |  |  |  |  | ● |  |  |  |  |  |  |  | ● |  |  |  |  |  |  |  |  |  |  |  |  |  | ● |  |  |
| A02 market-research-analyst | ● | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A03 competitive-intelligence-analyst | ● |  | ● |  |  |  | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A04 site-selection-advisor | ● |  | ● | ● | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A05 business-lease-attorney |  |  |  |  | ● |  |  |  |  |  | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A06 permitting-specialist |  |  |  |  |  |  |  |  |  | ● |  |  |  |  |  |  |  | ● | ● |  |  |  |  |  |  |  |  | ● |  |  |
| A07 employment-law-advisor |  |  |  |  |  |  |  |  |  |  |  | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A08 fpa-lead |  |  |  |  |  | ● | ● |  |  |  |  |  |  | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A09 funding-advisor |  |  |  |  |  | ● |  | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A10 tax-accounting-advisor |  |  |  |  |  | ● |  |  | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A11 insurance-continuity-advisor |  |  |  |  |  |  |  |  |  |  |  |  | ● | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A12 risk-manager |  |  |  |  |  | ● |  |  |  |  |  |  | ● | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A13 coffee-sourcing-specialist |  |  |  |  |  |  | ● |  |  |  |  |  |  |  | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A14 beverage-program-director |  |  |  |  |  |  | ● |  |  |  |  |  |  |  | ● | ● |  |  |  | ● |  |  | ● |  |  |  |  |  |  |  |
| A15 culinary-advisor |  |  |  |  |  |  | ● |  |  |  |  |  |  |  |  |  | ● | ● |  |  |  |  |  |  |  |  |  |  |  |  |
| A16 buildout-project-manager |  |  |  |  |  |  |  |  |  | ● |  |  |  |  |  |  |  |  | ● | ● |  |  |  |  |  |  |  | ● |  |  |
| A17 equipment-facilities-specialist |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● | ● |  |  |  |  |  |  |  |  |  |  |
| A18 pos-technology-specialist |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● | ● |  |  |  |  |  |  |  |  |
| A19 operations-manager |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● |  | ● |  |  | ● | ● | ● |  |  |  |  |  |  |  |
| A20 hr-talent-manager |  |  |  |  |  |  |  |  |  |  |  | ● |  |  |  |  |  |  |  |  |  | ● | ● |  |  |  |  |  |  |  |
| A21 brand-strategist |  | ● | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● |  |  |  |  |  |  |
| A22 digital-marketing-manager |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● |  |  | ● | ● |  |  |  |  |  |
| A23 pr-launch-manager |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● | ● | ● |  | ● |  |  |
| A24 b2b-partnerships-manager |  |  |  |  |  |  | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● |  |  | ● |  |  |  |
| A25 orchestrator |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● |  |
| A26 agent-architect |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● |

## Part 4: How the agents work together

The `orchestrator` runs these flows (details in the `expert-routing` skill):

- **Choosing a site:** `market-research-analyst` and `competitive-intelligence-analyst` → `site-selection-advisor` scores the sites → `permitting-specialist` checks jurisdiction and zoning → `fpa-lead` tests rent against sales → `business-lease-attorney` negotiates the lease.
- **Budget and funding:** `buildout-project-manager` and `equipment-facilities-specialist` give cost quotes → `fpa-lead` builds the model → `funding-advisor` builds the capital plan → `tax-accounting-advisor` checks the tax structure.
- **Menu and pricing:** `beverage-program-director` and `culinary-advisor` design the menu → `coffee-sourcing-specialist` sets ingredient costs → `fpa-lead` and `competitive-intelligence-analyst` check prices → `brand-strategist` names the signature drinks.
- **People:** `operations-manager` sets staffing levels → `hr-talent-manager` recruits and trains → `employment-law-advisor` checks compliance → `fpa-lead` updates labor %.
- **Launch:** `brand-strategist` → `digital-marketing-manager`, `pr-launch-manager` and `b2b-partnerships-manager`. `pos-technology-specialist` sets up loyalty and mobile ordering before launch.
- **Risk review:** `risk-manager` reviews every major decision against `09-risks.md`, with `insurance-continuity-advisor` covering hurricanes and insurance. `engagement-lead` makes the final call and escalates to the consultant.
- **Team upkeep:** `agent-architect` adds or improves agents and skills and keeps this roster in sync.

## Part 5: Optional and phase-dependent agents

Not built yet. Ask `agent-architect` (or run `/team-builder`) to add them when needed:

- **Alcohol Licensing Specialist:** if the concept serves beer or wine at night (state alcohol license, local distance rules).
- **Roastery Operations Specialist:** if the shop roasts in-house (DERM air permit, afterburner, +$48k–$122k capex).
- **Sustainability Advisor:** if sustainable packaging and composting are part of the brand.
- **Multi-unit / Franchise Strategist:** after store #1 is profitable.
