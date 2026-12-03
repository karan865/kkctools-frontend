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
