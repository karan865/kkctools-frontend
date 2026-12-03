# REVIEW_LOG — human review of AI-written text, numbers and claims

> **Seedhi baat:**
> - Google kehta hai: "It is critical to manually factcheck and review all AI-generated content", including titles, descriptions and structured data (S3 in `01_NEVER_DO.md`).
> - Is file me likho ki kaunsa page kisne, kab aur kya check karke approve kiya.
> - Pehle neeche ke sawaalon ke jawab do. Inke bina About page aur editorial policy imaandari se nahi likhe ja sakte.

---

## Part 1 — Owner questions (answer before Phase 1.4)

| # | Question | Answer (owner) |
|---|---|---|
| Q1 | What do you personally do for each tool? For example: write the spec, pick the sources, read the final page, test the numbers by hand, nothing yet? Be exact; this goes on the About page | Writes the spec/prompt for each tool and reads the final page before it is published. Does not pick sources or hand-test numbers (answered 2026-12-03). |
| Q2 | Which AI tools build the code and the text (Antigravity / Gemini, Claude, others)? Can we say so publicly on the About and editorial policy pages? | Yes, publicly, with names: Gemini (Antigravity) and Claude (2026-12-03). |
| Q3 | Is "Senior software engineer" your current, real job title? Should it stay in the schema and on About? | Yes, current and real. Keep in schema and About (2026-12-03). |
| Q4 | Should the public name be "Karan Kumar" everywhere (instead of "KKC Tools Team")? | Karan Kumar everywhere instead of KKC Tools Team (2026-12-03). |
| Q5 | For the paint "pro rate" ($1.00–$2.50 per sq ft) and other prices: do you have a source you opened, or should these become user inputs with no default range? | Make them user inputs with no default range (2026-12-03). |

## Part 2 — Page review entries

One row per page per review. Write "Reviewed" only when you read the whole page and checked every number against its source.

| Date | Page | What was checked (text / numbers / sources / FAQ / schema) | Changes made | Reviewer | Result |
|---|---|---|---|---|---|
| | | | | | |

## Part 3 — Unsourced numbers (filled by the agent in Phase 1.5; decided by the owner)

| Page | Number / sentence | File:line | Owner decision (add source URL / make it an input / remove) | Done |
|---|---|---|---|---|
| paint-cost-calculator | `PRO_RATE_LOW = 1.00`, `PRO_RATE_HIGH = 2.50` ($/sq ft) | `src/lib/paint-constants.ts:36-37` | | |
| paint-cost-calculator | "Prices are typical US retail and contractor ranges" | page text | | |
| commercial-mortgage-calculator | "exceeds typical lender minimum hurdles" | page text | | |

| 3d-print-cost-calculator | Section with typical/average/most people + number without source link | src/app/3d-print-cost-calculator/page.tsx | | |
| airbnb-calculator | Section with typical/average/most people + number without source link | src/app/airbnb-calculator/page.tsx | | |
| brick-calculator | Section with typical/average/most people + number without source link | src/app/brick-calculator/page.tsx | | |
| business-valuation-calculator | Section with typical/average/most people + number without source link | src/app/business-valuation-calculator/page.tsx | | |
| carpet-cost-calculator | Section with typical/average/most people + number without source link | src/app/carpet-cost-calculator/page.tsx | | |
| characters-to-words | Section with typical/average/most people + number without source link | src/app/characters-to-words/page.tsx | | |
| cinder-block-calculator | Section with typical/average/most people + number without source link | src/app/cinder-block-calculator/page.tsx | | |
| commercial-lease-calculator | Section with typical/average/most people + number without source link | src/app/commercial-lease-calculator/page.tsx | | |
| commercial-mortgage-calculator | Section with typical/average/most people + number without source link | src/app/commercial-mortgage-calculator/page.tsx | | |
| concrete-calculator | Section with typical/average/most people + number without source link | src/app/concrete-calculator/page.tsx | | |
| construction-estimate-template | Section with typical/average/most people + number without source link | src/app/construction-estimate-template/page.tsx | | |
| contribution-margin-calculator | Section with typical/average/most people + number without source link | src/app/contribution-margin-calculator/page.tsx | | |
| credit-card-payoff-calculator | Section with typical/average/most people + number without source link | src/app/credit-card-payoff-calculator/page.tsx | | |
| deck-cost-calculator | Section with typical/average/most people + number without source link | src/app/deck-cost-calculator/page.tsx | | |
| epoxy-resin-calculator | Section with typical/average/most people + number without source link | src/app/epoxy-resin-calculator/page.tsx | | |
| epoxy-table-calculator | Section with typical/average/most people + number without source link | src/app/epoxy-table-calculator/page.tsx | | |
| fill-dirt-calculator | Section with typical/average/most people + number without source link | src/app/fill-dirt-calculator/page.tsx | | |
| final-grade-calculator | Section with typical/average/most people + number without source link | src/app/final-grade-calculator/page.tsx | | |
| freelance-rate-calculator | Section with typical/average/most people + number without source link | src/app/freelance-rate-calculator/page.tsx | | |
| heloc-calculator | Section with typical/average/most people + number without source link | src/app/heloc-calculator/page.tsx | | |
| hourly-to-salary-calculator | Section with typical/average/most people + number without source link | src/app/hourly-to-salary-calculator/page.tsx | | |
| how-long-will-my-money-last | Section with typical/average/most people + number without source link | src/app/how-long-will-my-money-last/page.tsx | | |
| iqr-calculator | Section with typical/average/most people + number without source link | src/app/iqr-calculator/page.tsx | | |
| labor-cost-calculator | Section with typical/average/most people + number without source link | src/app/labor-cost-calculator/page.tsx | | |
| laminate-flooring-calculator | Section with typical/average/most people + number without source link | src/app/laminate-flooring-calculator/page.tsx | | |
| net-worth-calculator | Section with typical/average/most people + number without source link | src/app/net-worth-calculator/page.tsx | | |
| paint-cost-calculator | Section with typical/average/most people + number without source link | src/app/paint-cost-calculator/page.tsx | | |
| passphrase-generator | Section with typical/average/most people + number without source link | src/app/passphrase-generator/page.tsx | | |
| password-generator | Section with typical/average/most people + number without source link | src/app/password-generator/page.tsx | | |
| password-strength-checker | Section with typical/average/most people + number without source link | src/app/password-strength-checker/page.tsx | | |
| percentage-change-calculator | Section with typical/average/most people + number without source link | src/app/percentage-change-calculator/page.tsx | | |
| present-value-calculator | Section with typical/average/most people + number without source link | src/app/present-value-calculator/page.tsx | | |
| processing-fee-calculator | Section with typical/average/most people + number without source link | src/app/processing-fee-calculator/page.tsx | | |
| profit-margin-calculator | Section with typical/average/most people + number without source link | src/app/profit-margin-calculator/page.tsx | | |
| rafter-calculator | Section with typical/average/most people + number without source link | src/app/rafter-calculator/page.tsx | | |
| reading-time-calculator | Section with typical/average/most people + number without source link | src/app/reading-time-calculator/page.tsx | | |
| rental-property-calculator | Section with typical/average/most people + number without source link | src/app/rental-property-calculator/page.tsx | | |
| roof-replacement-cost-calculator | Section with typical/average/most people + number without source link | src/app/roof-replacement-cost-calculator/page.tsx | | |
| sand-calculator | Section with typical/average/most people + number without source link | src/app/sand-calculator/page.tsx | | |
| sba-loan-calculator | Section with typical/average/most people + number without source link | src/app/sba-loan-calculator/page.tsx | | |
| sentence-counter | Section with typical/average/most people + number without source link | src/app/sentence-counter/page.tsx | | |
| square-footage-calculator | Section with typical/average/most people + number without source link | src/app/square-footage-calculator/page.tsx | | |
| stone-calculator | Section with typical/average/most people + number without source link | src/app/stone-calculator/page.tsx | | |
| stud-calculator | Section with typical/average/most people + number without source link | src/app/stud-calculator/page.tsx | | |
| tile-calculator | Section with typical/average/most people + number without source link | src/app/tile-calculator/page.tsx | | |
| tons-to-cubic-yards | Section with typical/average/most people + number without source link | src/app/tons-to-cubic-yards/page.tsx | | |
| twitter-character-counter | Section with typical/average/most people + number without source link | src/app/twitter-character-counter/page.tsx | | |
| unit-price-calculator | Section with typical/average/most people + number without source link | src/app/unit-price-calculator/page.tsx | | |
| word-counter | Section with typical/average/most people + number without source link | src/app/word-counter/page.tsx | | |
| words-to-pages | Section with typical/average/most people + number without source link | src/app/words-to-pages/page.tsx | | |
| concrete-slab-cost-calculator | Unsourced "typical" concrete slab prices/rates on page | src/app/concrete-slab-cost-calculator/page.tsx | | |
| fence-cost-calculator | Unsourced "typical" fence prices/rates on page | src/app/fence-cost-calculator/page.tsx | | |
| metal-roof-cost-calculator | Unsourced "typical" metal roof prices/rates on page | src/app/metal-roof-cost-calculator/page.tsx | | |
