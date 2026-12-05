# Anthropic business model and revenue streams (state as of 5 December 2026)

Reading notes for the writer:
- Anthropic filed a public Form S-1 on 26 Oct 2026 (amended 2 Nov and 10 Nov 2026) and listed on Nasdaq ("ANT") on 19 Nov 2026. Most hard numbers below originate in that filing, but I could NOT open the EDGAR document itself; they are taken from secondary write-ups of the S-1 (TechCrunch, The Batch, HackerNoon, FourWeekMBA, Sacra, Reuters syndication). The filing URL is https://www.sec.gov/Archives/edgar/data/0002130357/000162828026067168/anthropicpbc-sx1.htm (not fetched). Figures tagged "S-1 via X" should be treated as company-audited/official but second-hand.
- Three label types are used: [OFFICIAL] = company filing or company pricing page; [PRESS] = leak / anonymous-source reporting; [ESTIMATE] = analyst or third-party computation.
- "Run-rate" is not revenue. The S-1 defines it as trailing-28-day consumption fees x 13 plus monthly subscription fees x 12.
- A big trap: before the S-1, the press commonly said 2025 revenue was "roughly $10B" and end-2025 run-rate "~$9B". The audited GAAP 2025 revenue in the S-1 is $4.585B.

## 1. What are Anthropic's revenue streams and what share does each represent?

### Takeaway
Anthropic only discloses two revenue categories: consumption-based (pay-per-token API, direct and via cloud marketplaces, plus metered usage inside its own apps such as Claude Code / Enterprise) at about 80% of revenue, and subscriptions (Pro, Max, Ultra, Team seats) at about 20%. Roughly 48% of revenue is billed through Amazon, Google and Microsoft marketplaces; there is no official Claude Code or API-only revenue line, so every finer "channel mix" in circulation is an estimate.

### Cited Findings

Official two-way split (consumption vs subscription)
- [OFFICIAL, S-1 via FourWeekMBA] FY2024: consumption $288M (75%), subscription $98M (25%). FY2025: consumption $3.8B (83%), subscription $789M (17%). H1 2026: consumption $13.1B (80%), subscription $3.2B (20%). In H1 2026 consumption grew by $12.1B and subscriptions by $3.0B year on year. — [FourWeekMBA](https://fourweekmba.com/ai-anthropics-6000-100k-customers-bring-in-74-of-revenue/)
- [Unverified, search-result summary of a third-party report] First nine months of 2026: consumption $26.3B (79%), subscription $6.9B (21%); another cut gives H1 2026 at 80.2% / 19.8%. The $33.2B sum matches the quarterly revenues reported elsewhere (see section 2), which supports it, but I did not open the page. — [Luminix](https://www.useluminix.com/reports/company-overviews/anthropic-revenue-and-burn-rate/source/2)
- "Consumption" covers both raw API calls and metered use of Anthropic's own apps, so the filing has no clean Claude Code revenue line; Anthropic does not disclose API-only revenue. — search summary of S-1 analyses, e.g. [alexkras.com](https://alexkras.com/reading-anthropics-s-1-as-a-claude-code-user/), [Daloopa](https://daloopa.com/blog/analyst-pov/anthropic-s-1-revenue-growth-and-customer-demand)

Cloud marketplace channel (Amazon Bedrock, Google Cloud, Microsoft Foundry)
- [OFFICIAL, S-1 via FourWeekMBA] Share of revenue sold through cloud-service-provider marketplaces: ~11% (2023), ~32% (2024), ~47% (2025), ~44% (H1 2025), ~48% (H1 2026). CSP sales were 42% of net receivables at 31 Dec 2024, 60% at 31 Dec 2025, 58% at 30 Jun 2026. No per-provider split is disclosed. — [FourWeekMBA](https://fourweekmba.com/ai-clouds-bill-48-of-anthropic-revenue-it-keeps-the-customer/)
- [OFFICIAL, S-1 via FourWeekMBA] Anthropic books marketplace sales gross, as principal, on the grounds that it "has a direct contractual relationship with customers, is primarily responsible for providing the intelligence service to customers, and establishes pricing"; platforms remit amounts "net of applicable platform and other fees". — [FourWeekMBA](https://fourweekmba.com/ai-clouds-bill-48-of-anthropic-revenue-it-keeps-the-customer/)
- [PRESS/ESTIMATE, Reuters analysis of 2025 figures, via search summary] Anthropic paid about $351M in distribution fees in 2025, implying the clouds keep roughly 16 cents per dollar of marketplace sales (Reuters inference, not a filed rate). Sales and partnership costs reached $3.2B in H1 2026, mostly from a $2.7B increase in fees paid to channel partners. OpenAI has told investors that gross booking inflates Anthropic's revenue by billions; Anthropic says it follows standard practice as principal. — [Khaleej Times / Reuters](https://www.khaleejtimes.com/business/anthropic-ipo-prospectus-lays-bare-deep-dependence-on-big-tech-partners), [Business Standard](https://www.business-standard.com/world-news/anthropic-relies-on-rival-google-amazon-microsoft-for-48-of-revenue-126102700125_1.html) (403 on fetch; from search snippet)
- [OFFICIAL, S-1 via HackerNoon] Sales, marketing and partnerships expense: $120M (H1 2025) to $3,168M (H1 2026). — [HackerNoon](https://hackernoon.com/anthropics-s-1-shows-%24163b-in-half-year-revenue-a-900percent-nrr-and-an-%24807b-loss-that-mostly-isnt)

Claude Code and coding
- [OFFICIAL company statements, via press] Claude Code (research preview Feb 2025) reached $1B run-rate within six months of release and $2.5B run-rate by February 2026 (Anthropic disclosure of 12 Feb 2026). — [Bloomberg, 20 Feb 2026](https://www.bloomberg.com/news/articles/2026-02-20/the-surprise-hit-that-made-anthropic-into-an-ai-juggernaut-mlve4nc2), [Constellation Research](https://www.constellationr.com/insights/news/anthropics-claude-code-revenue-doubled-jan-1)
- [ESTIMATE, Sacra] Claude Code annualized revenue: ~$18M (Apr 2025), ~$400M (Jul 2025), ~$8B (May 2026). The $8B is a Sacra figure, far above the last company-confirmed $2.5B (Feb 2026); it would be ~17% of the ~$47B total run-rate that month. — [Sacra](https://sacra.com/research/anthropics-s1/)
- [OFFICIAL, S-1 via FourWeekMBA / The New Stack] In Q3 2026, Claude Enterprise users who did not use Claude Code spent under $75/month on average; the top 5% of Claude Enterprise users who used Claude Code spent about 20x that. — [FourWeekMBA](https://fourweekmba.com/ai-anthropics-6000-100k-customers-bring-in-74-of-revenue/), [The New Stack](https://www.thenewstack.io/claude-codes-enterprise-20-to-1/)

Unofficial channel breakdowns (conflicting, low reliability)
- [ESTIMATE] One synthesized mix: API 45%, enterprise contracts 35%, Claude Code 10%, Pro/Max 8%, Team 2%. Another claims Q2 2026: direct API $3.92B (33.8%), cloud-partner API $2.68B (23.1%), Claude Code $2.25B (19.4%). These do not reconcile with each other, and the second is inconsistent with the filed ~48% marketplace share. — search summary citing [valueaddvc](https://valueaddvc.com/blog/how-does-anthropic-make-money-claude-api-enterprise-business-model-breakdown) and [dev.to](https://dev.to/akaranjkar08/anthropic-hits-first-profit-in-q2-2026-109b-revenue-and-what-it-means-for-developers-9bi)

Pricing as published (checked 5 Dec 2026) [OFFICIAL]
- Consumer plans: Free; Pro $20/month ($17/month billed annually, $200 up front); Max $100/month (5x Pro usage, includes $100/month API credits); Ultra $200/month (10x Pro weekly usage, $200/month API credits). Claude Code is included in Pro, Max and Ultra, not in Free. — [claude.com/pricing](https://claude.com/pricing)
- Team (2 to 150 seats): standard seat $20/seat/month annual ($25 monthly); premium seat $100/seat/month annual ($125 monthly, 5x usage); up to $500/month pooled API credits. — [claude.com/pricing](https://claude.com/pricing)
- Enterprise: $20/seat/month billed annually, 20-seat minimum, with usage billed on top at API rates (seat + consumption hybrid); self-serve or sales-assisted. — [claude.com/pricing](https://claude.com/pricing)
- API list prices per million tokens (input / output): Fable 5.2 $8 / $40; Fable 5.1 and 5 $10 / $50; Opus 5.5 $4 / $20; Opus 5 and Opus 4.5 to 4.8 $5 / $25; Sonnet 5.5 and Sonnet 5 $2 / $10; Sonnet 4.6 $3 / $15; Haiku 5.5 $0.10 / $0.50 (prompts up to 100k tokens; $0.50 / $2.50 above); Haiku 4.5 $1 / $5. Older Opus 4 / 4.1 were $15 / $75. — [Claude Platform pricing docs](https://platform.claude.com/docs/en/about-claude/pricing)
- Price modifiers: Batch API -50%; cache reads 0.1x input (0.05x on Opus/Sonnet 5.5, 0.025x on Fable 5.1/5.2); fast mode 2x (e.g. Opus 5.5 $8 / $40, Fable 5.2 $16 / $80); US-only inference 1.1x; web search $10 per 1,000 searches; Managed Agents $0.08 per session-hour plus tokens; no free API tier ($5 minimum credit purchase); volume discounts negotiated case by case. — [Claude Platform pricing docs](https://platform.claude.com/docs/en/about-claude/pricing)
- Sonnet 5's $2 / $10 was launched as introductory pricing through 31 Aug 2026; the planned rise to $3 / $15 on 1 Sep 2026 was cancelled and $2 / $10 became standard. — [Claude Platform pricing docs](https://platform.claude.com/docs/en/about-claude/pricing)
- Marketplace billing: on "Claude Platform on AWS" and "Claude in Microsoft Foundry", usage is rated at Anthropic's standard prices and invoiced by the cloud in Claude Consumption Units ($0.01 each); on partner-operated Amazon Bedrock and Google-managed Vertex, the cloud sets its own price list (regional endpoints +10%). — [Claude Platform pricing docs](https://platform.claude.com/docs/en/about-claude/pricing)

### Inferences
- Combining the two official cuts for H1 2026 (20% subscriptions; ~48% via cloud marketplaces), the remaining ~32% is presumably direct consumption billed by Anthropic (first-party API plus metered Enterprise / Claude Code usage). This is my arithmetic, assuming subscriptions are essentially all sold direct; it is not a disclosed figure.
- Enterprise pricing (cheap $20 seat + usage at API rates) and API credits bundled into Max/Ultra/Team show the model converging on metered consumption even inside "subscription" products; this is why subscriptions stay near 20% despite the consumer plans' growth.
- Flagship list prices have fallen within the Opus line ($15/$75 for Opus 4.1 to $4/$20 for Opus 5.5) while a new, more expensive top tier (Fable at $8 to $10 / $40 to $50) was added: revenue growth is volume-driven, with price segmentation by model tier.

### Gaps
- No official revenue figure for Claude Code, for the first-party API alone, per cloud provider (Amazon vs Google vs Microsoft), or for Team/Enterprise seats vs consumer plans. The last company-confirmed Claude Code figure I found is the $2.5B run-rate of Feb 2026.
- No reliable count of paying consumer subscribers. The S-1/A mentions "about 40 million" customers under $100K TTM (see section 2), which mixes consumers and small businesses.
- The actual marketplace fee rate is undisclosed (the ~16% is a Reuters inference on 2025).

## 2. Latest revenue figures, run-rate, customer counts and concentration

### Takeaway
Audited revenue went from $386M (2024) to $4.585B (2025) to $33.2B in the first nine months of 2026 (Q3 2026: $16.96B); run-rate was about $81B at 31 Oct 2026, the latest company figure. Revenue is concentrated in large accounts (11,900+ customers above $100K give 74% of revenue) but dependence on any single customer has dropped: no customer above 10% in 9M 2026, top five about 25%, versus two coding-tool customers (reported as Cursor and GitHub Copilot) at roughly 11 to 14% each in 2025.

### Cited Findings

GAAP revenue [OFFICIAL, S-1 via secondary sources]
- Annual: 2023 $41M; 2024 $386M; 2025 $4,585M. — [HackerNoon](https://hackernoon.com/anthropics-s-1-shows-%24163b-in-half-year-revenue-a-900percent-nrr-and-an-%24807b-loss-that-mostly-isnt)
- H1 2025 $1,163M; H1 2026 $16,286M (about 14x). — [HackerNoon](https://hackernoon.com/anthropics-s-1-shows-%24163b-in-half-year-revenue-a-900percent-nrr-and-an-%24807b-loss-that-mostly-isnt), [TechCrunch, 26 Oct 2026](https://techcrunch.com/2026/10/26/anthropic-officially-files-for-its-public-debut/)
- Quarterly: Q1 2025 $376M; Q2 2026 $11,555M; Q3 2026 $16,956M (+1,127% year on year). Q1 2026 was ~$4.73B per a leaked draft, consistent with H1 minus Q2. — [FourWeekMBA](https://fourweekmba.com/ai-anthropics-run-rate-hit-81b-october-added-2-2x-2025-sales/), [HackerNoon](https://hackernoon.com/anthropics-s-1-shows-%24163b-in-half-year-revenue-a-900percent-nrr-and-an-%24807b-loss-that-mostly-isnt)
- Conflict: Q3 2026 revenue was first reported by the WSJ as $16.8B (+45% on Q2), then filed as $16,956M in the S-1/A. Use $16.96B. — [HackerNoon](https://hackernoon.com/anthropics-s-1-shows-%24163b-in-half-year-revenue-a-900percent-nrr-and-an-%24807b-loss-that-mostly-isnt) vs [FourWeekMBA](https://fourweekmba.com/ai-anthropics-run-rate-hit-81b-october-added-2-2x-2025-sales/)
- Conflict: pre-IPO press said Anthropic generated "roughly $10 billion" in 2025; the audited figure is $4.585B. — [The Next Web](https://thenextweb.com/news/anthropic-revenue-run-rate-65-billion) vs [HackerNoon](https://hackernoon.com/anthropics-s-1-shows-%24163b-in-half-year-revenue-a-900percent-nrr-and-an-%24807b-loss-that-mostly-isnt)

Run-rate revenue timeline (annualized, not GAAP)
- [ESTIMATE, Sacra] ~$150M end 2023; ~$1B end 2024. — [Sacra](https://sacra.com/research/anthropics-s1/)
- [PRESS, Reuters] ~$3B at end of May 2025. — [Reuters via The Star](https://www.thestar.com.my/tech/tech-news/2025/05/31/exclusive-anthropic-hits-3-billion-in-annualized-revenue-on-business-demand-for-ai)
- [Company statement] ~$9B end 2025; above $30B in early April 2026. — [PYMNTS](https://www.pymnts.com/artificial-intelligence-2/2026/anthropic-hits-30-billion-run-rate-as-enterprise-demand-accelerates/), [VentureBeat](https://venturebeat.com/ai/anthropic-says-it-hit-a-30-billion-revenue-run-rate-after-crazy-80x-growth/)
- [PRESS, Bloomberg] nearly $20B in early March 2026. — [Bloomberg, 3 Mar 2026](https://www.bloomberg.com/news/articles/2026-03-03/anthropic-nears-20-billion-revenue-run-rate-amid-pentagon-feud)
- [Company statement] above $47B in May 2026. — [Simon Willison, 29 May 2026](https://simonwillison.net/2026/may/29/anthropic/)
- [PRESS, anonymous sources] above $65B at end of July 2026, about 7x year on year. — [Bloomberg Government](https://news.bgov.com/legal-ops-and-tech/anthropic-revenue-run-rate-surpasses-65-billion-ahead-of-ipo), [Reuters via The Star, 18 Aug 2026](https://www.thestar.com.my/tech/tech-news/2026/08/18/anthropic-revenue-run-rate-tops-65-billion-source-says)
- [OFFICIAL, S-1/A No. 2 of 10 Nov 2026] ~$81B at 31 Oct 2026, up $10B from 30 Sep (implying ~$71B at 30 Sep). This is the latest company figure; no November figure published. The filing says run-rate "is not a substitute for revenue prepared in accordance with GAAP or a forecast of revenue" and that growth is expected to decline. — [FourWeekMBA](https://fourweekmba.com/ai-anthropics-run-rate-hit-81b-october-added-2-2x-2025-sales/), [24/7 Wall St, 11 Nov 2026](https://247wallst.com/investing/2026/11/11/anthropic-says-its-revenue-run-rate-jumped-to-an-81-billion-run-rate/)
- [ESTIMATE] Analyst Jeff Pu expects ~10% growth in November, i.e. ~$89B at end of November 2026. — [FourWeekMBA](https://fourweekmba.com/ai-analyst-sees-anthropics-run-rate-near-89b-in-november/)
- Run-rate definition: trailing 28-day consumption x 13 + monthly subscriptions x 12. — [HackerNoon](https://hackernoon.com/anthropics-s-1-shows-%24163b-in-half-year-revenue-a-900percent-nrr-and-an-%24807b-loss-that-mostly-isnt)

Customers [OFFICIAL, S-1 and S-1/A via secondary sources]
- At 30 Sep 2026: more than 11,900 customers with at least $100K trailing-12-month revenue (just over 950 a year earlier), more than 1,900 above $1M, about 250 above $10M. — [TechCrunch](https://techcrunch.com/2026/10/26/anthropic-officially-files-for-its-public-debut/), [HackerNoon](https://hackernoon.com/anthropics-s-1-shows-%24163b-in-half-year-revenue-a-900percent-nrr-and-an-%24807b-loss-that-mostly-isnt)
- $100K+ cohort history: ~20 customers / ~$37M / 90% of revenue (2023); ~200 / $220M / 57% (2024); ~1,500 / $3.5B / 76% (2025); 6,000+ / $12.0B / ~74% (H1 2026); 11,900+ / $26.1B / 74% (twelve months to 30 Sep 2026, S-1/A of 2 Nov 2026). — [FourWeekMBA](https://fourweekmba.com/ai-anthropics-6000-100k-customers-bring-in-74-of-revenue/)
- The other 26% of TTM revenue came from about 40 million customers each under $100K. — [FourWeekMBA](https://fourweekmba.com/ai-anthropics-6000-100k-customers-bring-in-74-of-revenue/)
- Net revenue retention ~900% at 30 Sep 2026 (qualifying customers need only $1 of base-period revenue; Pro and Max subscribers excluded). Revenue per employee above $6.6M TTM. — [HackerNoon](https://hackernoon.com/anthropics-s-1-shows-%24163b-in-half-year-revenue-a-900percent-nrr-and-an-%24807b-loss-that-mostly-isnt)
- More than 50% of $100K+ customers used both the Claude Platform (API) and at least one first-party app in Q3 2026, up from ~30% in Q4 2025. — [FourWeekMBA](https://fourweekmba.com/ai-anthropics-6000-100k-customers-bring-in-74-of-revenue/)

Concentration
- [OFFICIAL, S-1 via secondary] Nine months to 30 Sep 2026: no customer above 10% of revenue; top five about 25%; revenue from outside the top five rose from 64% (Q1 2026) to 79% (Q3 2026). In 2023, one customer was 43% and another 11%. — [HackerNoon](https://hackernoon.com/anthropics-s-1-shows-%24163b-in-half-year-revenue-a-900percent-nrr-and-an-%24807b-loss-that-mostly-isnt), search summary of [corporawire](https://corporawire.com/reports/anthropic-s1-cross-sell-enterprise-risks/)
- [OFFICIAL but sources disagree] 2025: two customers at ~12% each per one reading; 11% and 14% for the nine months to Sep 2025 per another. — search summary of S-1 write-ups ([Luminix](https://www.useluminix.com/reports/company-overviews/anthropic-s1-what-the-filing-shows), [digitalapplied](https://www.digitalapplied.com/blog/anthropic-s1-amendment-api-customers))
- [PRESS, leaked draft] About a quarter of revenue came from two clients (Fortune) or ~20% (Dealroom); PYMNTS named them as Cursor and GitHub Copilot, together ~$1.2B of 2025 revenue. The S-1 does not name them. — as relayed by [HackerNoon](https://hackernoon.com/anthropics-s-1-shows-%24163b-in-half-year-revenue-a-900percent-nrr-and-an-%24807b-loss-that-mostly-isnt)
- [Unattributed, Sacra] Cursor described as Anthropic's "#1 customer"; Meta reportedly cut internal Claude Code usage by 50% and Microsoft by ~35%. — [Sacra](https://sacra.com/research/anthropics-s1/)

### Inferences
- Nine-month 2026 GAAP revenue = 4.73 + 11.555 + 16.956 = about $33.2B (my sum of reported quarters; matches the $26.3B + $6.9B split cited in section 1). Full-year 2026 revenue will therefore be far above the ~$18B Anthropic forecast at the start of the year (section 5).
- Sequential growth is slowing sharply: Q2 +143%, Q3 +45% to +47%, and run-rate rose ~14% in October alone. Run-rate ($81B) is about 1.2x annualized Q3 revenue ($67.8B), which is normal for a fast-growing consumption business but shows why run-rate overstates trailing revenue.
- Concentration risk shifted from "two coding-tool resellers" (2025) to "three cloud marketplaces" (48% of revenue, 58% of receivables).

### Gaps
- Q4 2026 results are not yet published; no official figure after 31 Oct 2026.
- Names and exact shares of the top customers are not in the public filing; Cursor / GitHub Copilot identification is press-reported only.
- No verified consumer metrics (MAU, paid subscribers) for late 2026; the only figure found (~30M MAU vs ~300M for ChatGPT) is old (2024-era) and unattributed ([Sacra](https://sacra.com/research/anthropics-s1/)).

## 3. Enterprise/API-first positioning versus consumer-first, and the role of Claude Code / agentic coding

### Takeaway
Anthropic is a usage-metered B2B business: about 80% of revenue is consumption, 74% comes from customers spending over $100K a year, and consumer-style subscriptions are only about 20%. Claude Code and agentic workloads are the main driver of token consumption and of upsell inside enterprises (20x spend for heavy Claude Code users), though the company does not publish a Claude Code revenue line.

### Cited Findings
- [OFFICIAL, S-1 via FourWeekMBA] 80% consumption / 20% subscription in H1 2026; $100K+ customers = ~74% of revenue. — [FourWeekMBA](https://fourweekmba.com/ai-anthropics-6000-100k-customers-bring-in-74-of-revenue/)
- [ESTIMATE/interpretation, Sacra] Billable token consumption from agents, including Claude Code, makes up about 80% of revenue; Cowork (research preview Jan 2026) is reportedly being adopted faster than Claude Code at the same stage. — [Sacra](https://sacra.com/research/anthropics-s1/)
- [PRESS, Bloomberg] Claude Code described as "the surprise hit that made Anthropic into an AI juggernaut": $1B run-rate within six months, $2.5B by Feb 2026. — [Bloomberg](https://www.bloomberg.com/news/articles/2026-02-20/the-surprise-hit-that-made-anthropic-into-an-ai-juggernaut-mlve4nc2)
- [OFFICIAL, S-1 via The Batch] In September 2026, Claude wrote more than 90% of contributions to Anthropic's own codebase. — [The Batch](https://www.deeplearning.ai/the-batch/anthropic-opens-its-books/)
- [OFFICIAL, S-1 via FourWeekMBA] Heavy Claude Code users inside Claude Enterprise spend ~20x the sub-$75/month average of non-Claude-Code users; cross-sell between API and first-party apps rose from ~30% to over 50% of $100K+ customers in three quarters. — [FourWeekMBA](https://fourweekmba.com/ai-anthropics-6000-100k-customers-bring-in-74-of-revenue/)
- [OFFICIAL, S-1 via HackerNoon] Go-to-market investments are enterprise-oriented: $100M to train 10,000 forward-deployed engineers by end 2027; a joint go-to-market model with AWS, Google Cloud and Azure. The S-1 sizes the opportunity as global knowledge work, over $40T in 2025. — [HackerNoon](https://hackernoon.com/anthropics-s-1-shows-%24163b-in-half-year-revenue-a-900percent-nrr-and-an-%24807b-loss-that-mostly-isnt)
- [PRESS, Reuters, May 2025; older] The $3B run-rate milestone was attributed to "business demand for AI", notably code generation. — [Reuters via The Star](https://www.thestar.com.my/tech/tech-news/2025/05/31/exclusive-anthropic-hits-3-billion-in-annualized-revenue-on-business-demand-for-ai)
- [OFFICIAL pricing] Claude Code is bundled in Pro/Max/Ultra subscriptions and metered at API rates on Enterprise; Max/Ultra/Team include API credits. — [claude.com/pricing](https://claude.com/pricing)
- [OFFICIAL, S-1 via HackerNoon] Company says Opus 5.5 cut customer cost per task by ~40% versus Opus 5. — [HackerNoon](https://hackernoon.com/anthropics-s-1-shows-%24163b-in-half-year-revenue-a-900percent-nrr-and-an-%24807b-loss-that-mostly-isnt)

### Inferences
- The contrast with a consumer-first model is structural: revenue scales with tokens consumed by developers and agents rather than with number of subscribers. This gives very high net retention (~900%) but makes revenue sensitive to customers' usage optimization (the reported Meta and Microsoft cutbacks, and The Information's headline "How AI Customers Are Lowering Their Anthropic and OpenAI Bills") and to price cuts per task.
- Coding was the wedge (Cursor and GitHub Copilot as top customers in 2025, then first-party Claude Code); in 2026 Anthropic increasingly captures that spend directly and extends the same metered-agent model to non-coding knowledge work (Cowork, Managed Agents).

### Gaps
- No official share of revenue attributable to coding use cases. Sacra's "80% from agents" is an interpretation of the consumption line, not a disclosed metric.
- No sourced late-2026 comparison of Anthropic's consumer base with ChatGPT's (out of scope and not found).

## 4. Corporate structure, strategic investors, and how cloud partnerships shape distribution

### Takeaway
Anthropic, PBC is a Delaware public benefit corporation, listed since 19 Nov 2026, in which control is separated from economics: the Long-Term Benefit Trust elects a board majority, the seven co-founders' LLC holds 50.1% of votes, and Amazon (~14.7%) and Google (~13.7%) hold large but non-voting stakes. The same hyperscalers are simultaneously investors, compute suppliers and resellers of about 48% of revenue.

### Cited Findings

Governance [OFFICIAL, S-1 via secondary sources]
- Share classes: Class A (public, one vote); Class N (full economics, no vote, mainly strategic partners); Class T (one share held by the Long-Term Benefit Trust, elects a majority of the board, no economics); Class F (one share held by the founders' LLC, 50.1% of voting power on general matters, fixed even if more stock is issued, no economics); Class E (employees, limited votes). Anthropic uses Nasdaq's controlled-company exemption. — [HackerNoon](https://hackernoon.com/anthropics-s-1-shows-%24163b-in-half-year-revenue-a-900percent-nrr-and-an-%24807b-loss-that-mostly-isnt), [The Batch](https://www.deeplearning.ai/the-batch/anthropic-opens-its-books/)
- The Long-Term Benefit Trust was established in 2023 to protect the public-benefit mission and can appoint most board members. Founders: Dario Amodei, Daniela Amodei, Tom Brown, Jack Clark, Jared Kaplan, Sam McCandlish, Christopher Olah. — [TechCrunch](https://techcrunch.com/2026/10/26/anthropic-officially-files-for-its-public-debut/)
- Founders' combined economic stake about 12.8 to 13%; each pledged 80% of personal equity to philanthropy. A Public Benefit Fund holds 846,840,960 Class N shares, about 5% of fully diluted shares at 30 Jun 2026, with up to 2% more issued each time the share price rises 50% above the previous milestone. — search summary of [FourWeekMBA "Who owns Anthropic"](https://fourweekmba.com/who-owns-anthropic/); [HackerNoon](https://hackernoon.com/anthropics-s-1-shows-%24163b-in-half-year-revenue-a-900percent-nrr-and-an-%24807b-loss-that-mostly-isnt)

Strategic investors
- [PRESS on filing] After the IPO, Amazon owns about 14.7% and Google about 13.7% (combined ~28.4%), in non-voting shares. Amazon's stake comes mostly from converting notes from its 2023-2024 investments (conversion at about $2.09 or $5.05 per share); it still holds unconverted notes that would take it to ~23.8% if converted (conversion is capped by an ownership limit). — [TechCrunch, 17 Nov 2026](https://techcrunch.com/2026/11/17/amazon-and-google-will-together-own-nearly-30-of-anthropic-after-its-ipo/), [Bloomberg Government](https://news.bgov.com/artificial-intelligence/amazon-google-to-have-about-28-of-anthropic-stock-after-ipo)
- [PRESS on filing] Concurrent $26B private placement of non-voting stock at the IPO price to AMD, Broadcom, Google, Micron, Microsoft, Nvidia and TSMC Partners; Google and Nvidia $10B each. — [TechCrunch, 17 Nov 2026](https://techcrunch.com/2026/11/17/amazon-and-google-will-together-own-nearly-30-of-anthropic-after-its-ipo/)
- Funding history: Series G $30B at $380B (Feb 2026); Series H $65B at $965B post-money (shortly before 1 Jun 2026); $141.1B aggregate capital raised by 30 Jun 2026. — [HackerNoon](https://hackernoon.com/anthropics-s-1-shows-%24163b-in-half-year-revenue-a-900percent-nrr-and-an-%24807b-loss-that-mostly-isnt)
- IPO: priced 18 Nov 2026 at $83 (range $70 to $78), about $1.49T fully diluted; 801.4M company shares plus 23.6M founder shares; at least $68B raised plus the $26B placement; first trade 19 Nov 2026 at $111.50, close $97.17. Second-largest IPO ever after SpaceX. — [The Next Web, 18 Nov 2026](https://thenextweb.com/news/anthropic-ipo-prices-83-share-1-5-trillion-record-raise), [TechRepublic](https://www.techrepublic.com/article/news-anthropic-ipo-nasdaq-trading-debut/)

Cloud partnerships as distribution (revenue side)
- ~48% of H1 2026 revenue was sold through Amazon, Google and Microsoft marketplaces (Amazon Bedrock, Google Cloud's agent platform / Vertex, Microsoft Foundry); the cloud bills the customer, keeps a fee and remits the rest. — [FourWeekMBA](https://fourweekmba.com/ai-clouds-bill-48-of-anthropic-revenue-it-keeps-the-customer/), [Reuters via Khaleej Times](https://www.khaleejtimes.com/business/anthropic-ipo-prospectus-lays-bare-deep-dependence-on-big-tech-partners)
- The filing flags that Google and Amazon being investors, suppliers and competitors could create conflicts of interest. Compute commitments (context only): Amazon at least $110B through April 2036, Google at least $114.5B, Broadcom ~$161.2B, SpaceX up to $120.5B; about $900.9B aggregate per the amended filing. — [The Batch](https://www.deeplearning.ai/the-batch/anthropic-opens-its-books/), [FourWeekMBA](https://fourweekmba.com/ai-anthropics-run-rate-hit-81b-october-added-2-2x-2025-sales/)
- Analyst framing: "Frenemies in the cloud" (Futurum) on hyperscaler reliance. — [Futurum](https://futurumgroup.com/insights/frenemies-in-the-cloud-anthropics-ipo-and-its-hyperscaler-reliance/) (title only, not fetched)

Revenue-relevant risk events [OFFICIAL, S-1 via The Batch]
- February 2026: after Anthropic refused certain uses (mass domestic surveillance, fully autonomous weapons), the US President directed federal agencies to stop using its technology and the Department of Defense designated it a supply-chain risk; litigation pending. June 2026: US Commerce export restrictions led Anthropic to switch off Fable 5 and Mythos 5 for all customers until lifted. — [The Batch](https://www.deeplearning.ai/the-batch/anthropic-opens-its-books/)

### Inferences
- The cloud channel explains how a company with a small direct sales force reached enterprise scale quickly: Claude is purchasable against existing AWS / Google Cloud / Azure commitments. The cost is a distribution fee (booked in sales and partnerships expense, $3.2B in H1 2026) and receivables concentration.
- Being on all three major clouds is a positioning difference Anthropic uses versus model vendors tied to one cloud; this is an inference from the channel list, not a sourced claim.

### Gaps
- Stakes of other pre-IPO investors (Spark, Lightspeed, GIC, Microsoft's and Nvidia's totals) were not found in the sources read.
- Economic terms of each cloud's resale agreement, and whether revenue from Amazon/Google as customers themselves is material, are not disclosed in the write-ups I read.
- I did not verify the governance details on EDGAR directly.

## 5. Anthropic's own projections and path to profitability / positive cash flow

### Takeaway
The S-1 gives no guidance; projections come from leaks. Internal forecasts were repeatedly overtaken by reality: early-2026 plans called for up to ~$18B of 2026 revenue and cash-flow break-even in 2028, whereas Anthropic actually booked $33.2B in nine months, its first quarterly operating profit in Q2 2026 ($974M) and +$3.9B of operating cash flow in H1 2026, before slipping back to a $567M operating loss in Q3. The latest leaked internal target is $190 to $200B of revenue in 2028.

### Cited Findings

Projections (all [PRESS] leaks, in chronological order)
- Feb 2025 (old): The Information reported scenarios up to $34.5B revenue in 2027; base case $12B in 2027 versus $2.2B expected for 2025; burn of $5.6B in 2024 and ~$3B planned for 2025; management expected to stop burning cash in 2027. — [Reuters/The Information via Yahoo Finance](https://finance.yahoo.com/news/anthropic-projects-soaring-growth-34-002016708.html)
- Nov 2025 (old): The Information reported projections of up to $70B revenue and $17B cash flow in 2028, cash-flow positive as soon as 2027, driven by B2B demand. — [TechCrunch, 4 Nov 2025](https://techcrunch.com/2025/11/04/anthropic-expects-b2b-demand-to-boost-revenue-to-70b-in-2028-report/)
- Early 2026 (exact date not visible, paywalled): The Information reported Anthropic raised its forecast ("sales will quadruple this year to as much as $18 billion and will hit $55 billion next year") but delayed cash-flow positivity to 2028, a year later than before, because training and inference costs grew faster. — [The Information](https://www.theinformation.com/articles/anthropic-hikes-2026-revenue-forecast-20-delays-will-go-cash-flow-positive)
- Early 2026: Reuters reported Anthropic aimed to nearly triple annualized revenue in 2026. — [Reuters via Yahoo Finance](https://finance.yahoo.com/news/exclusive-anthropic-aims-nearly-triple-170234463.html) (headline only)
- Aug 2026: Reuters exclusive: the IPO valuation rests on an internal forecast of $190 to $200B revenue in 2028; Q2 2026 was forecast at $10.9B or more of revenue and ~$559M operating profit (actuals: $11.56B and $974M). — [The Next Web, 17 Aug 2026](https://thenextweb.com/news/anthropic-ipo-190-200bn-2028-revenue-forecast), [Reuters via The Star](https://www.thestar.com.my/tech/tech-news/2026/08/15/exclusive-anthropic-ipo-valuation-hinges-on-190-200-billion-2028-revenue-forecast-sources-say)

Actual profitability record [OFFICIAL, S-1 via secondary sources]
- H1 2026: GAAP operating loss $693M (H1 2025: $2.1B loss); Q2 2026 operating profit $974M, the first in any reported period; operating cash flow +$3.9B (H1 2025: -$1.5B); adjusted operating income $1,618M (10% margin; -13% in Q1, +19% in Q2). — [TechCrunch](https://techcrunch.com/2026/10/26/anthropic-officially-files-for-its-public-debut/), [The Batch](https://www.deeplearning.ai/the-batch/anthropic-opens-its-books/), [HackerNoon](https://hackernoon.com/anthropics-s-1-shows-%24163b-in-half-year-revenue-a-900percent-nrr-and-an-%24807b-loss-that-mostly-isnt)
- Q3 2026: operating loss of $567M; compute and infrastructure expense $9,863M = 58% of revenue (48% in Q2 2026, 148% a year earlier, 251% in Q1 2025). — [FourWeekMBA](https://fourweekmba.com/ai-anthropics-run-rate-hit-81b-october-added-2-2x-2025-sales/)
- Possible conflict: a SemiAnalysis newsletter is titled "Anthropic 3Q26 profit over $1B" (paywalled; probably an adjusted or pre-filing figure), versus the filed Q3 GAAP operating loss of $567M. — [SemiAnalysis](https://newsletter.semianalysis.com/p/anthropic-3q26-profit-over-1b-the)
- H1 2026 net loss $80.7B, of which $72.4B is non-cash fair-value change on convertible notes, derivatives and SAFEs; stock-based compensation $2.2B. — [HackerNoon](https://hackernoon.com/anthropics-s-1-shows-%24163b-in-half-year-revenue-a-900percent-nrr-and-an-%24807b-loss-that-mostly-isnt)
- Company caveats: it "may not achieve or sustain profitability in the future", does not expect revenue to keep growing at the same pace, and gives no Q4 guidance. Gross margin is not disclosed in the filing (compute is shown as an operating expense). — [TechCrunch](https://techcrunch.com/2026/10/26/anthropic-officially-files-for-its-public-debut/), [The Batch](https://www.deeplearning.ai/the-batch/anthropic-opens-its-books/), [HackerNoon](https://hackernoon.com/anthropics-s-1-shows-%24163b-in-half-year-revenue-a-900percent-nrr-and-an-%24807b-loss-that-mostly-isnt)
- Balance sheet: $131.7B cash and short-term investments at 30 Jun 2026; more than $200B expected after the IPO, earmarked for compute; $6.2B debt; goal of an investment-grade rating. — [HackerNoon](https://hackernoon.com/anthropics-s-1-shows-%24163b-in-half-year-revenue-a-900percent-nrr-and-an-%24807b-loss-that-mostly-isnt), [The Next Web](https://thenextweb.com/news/anthropic-ipo-prices-83-share-1-5-trillion-record-raise)

Outside estimates [ESTIMATE]
- Sell-side consensus after the IPO: about $130B revenue for 2027 (20 analysts, range $100B to $154.6B) and ~$230B for 2028. — [FourWeekMBA](https://fourweekmba.com/ai-analysts-see-anthropic-at-130b-in-2027-openai-says-105b/), [TIKR](https://www.tikr.com/blog/anthropics-run-rate-is-plausibly-approaching-1t-by-2027s-end-per-leopold-aschenbrenner-the-stock-just-reclaimed-its-ipo-price)
- Sacra claims gross margin rose to 85% from 12% (not a filed figure; contradicts HackerNoon's statement that gross margin is undisclosed). — [Sacra](https://sacra.com/research/anthropics-s1/) vs [HackerNoon](https://hackernoon.com/anthropics-s-1-shows-%24163b-in-half-year-revenue-a-900percent-nrr-and-an-%24807b-loss-that-mostly-isnt)

### Inferences
- Every leaked forecast was beaten on revenue within months (2026: ~$18B forecast vs $33.2B in nine months), so older projections ($34.5B for 2027, $70B for 2028) are obsolete and should only be cited as history.
- The path to profitability is operating leverage on compute: compute fell from 251% of revenue (Q1 2025) to 48% (Q2 2026), which produced the first operating profit, then rose to 58% in Q3 as capacity was added ahead of demand. Profitability therefore depends on revenue continuing to outgrow committed compute (about $70.7B due in the 12 months after 30 Sep 2026, against an $81B run-rate).
- Positive operating cash flow already appeared in H1 2026, earlier than the 2028 date in the last known internal plan; whether free cash flow after capital commitments is positive is not established by the sources read.

### Gaps
- No official forward guidance (revenue, margin, cash flow) exists; the $190 to $200B 2028 figure is an anonymous-source leak from August 2026.
- I could not read The Information's paywalled articles, so the exact dates and year labels of the "$18B / $55B / cash-flow positive in 2028" forecast come from teaser text.
- Q3 2026 and nine-month cash flow, and free cash flow after capex, were not found.
- The Q1 2026 operating loss (about -$1.67B, implied by H1 -$693M and Q2 +$974M) is my subtraction, not a cited figure.
