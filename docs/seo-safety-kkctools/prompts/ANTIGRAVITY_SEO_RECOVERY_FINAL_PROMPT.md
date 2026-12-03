# Antigravity prompt — KKC Tools SEO recovery, FINAL (one run)

Written for: the Antigravity coding agent in `d:\1_programmins\5.kkctools`. This replaces the Part 5 prompt; **ignore Part 5's gate**. Do everything in one run, with no STOP points. After this run the site is frozen for 1–2 weeks, so finish everything and leave nothing half-done. Claude reviews afterwards.

## Read first

- `docs/seo-safety-kkctools/prompts/RECOVERY_PROGRESS.md`: Parts 1–4, Claude's reviews, and the "Part 4 — cost pages for owner decision" table.
- `docs/seo-safety-kkctools/REVIEW_LOG.md`: owner answer **Q5 = unsourced prices become user inputs**, plus the Part 3 rows.
- `docs/seo-safety-kkctools/01_NEVER_DO.md` and `02_MUST_DO.md`.
- `docs/seo-safety-kkctools/prompts/ANTIGRAVITY_SEO_RECOVERY_PART3_PROMPT.md`, Task 3: the filler rules.
- How the paint page was done: `src/lib/paint-engine.ts` (`proQuotePerSqFt`, giving `proEstimate` / `proSavings` as `number | null`) and `PaintCalculator.tsx`.

## Rules

- Run `graphify query` before searching code, and `graphify update .` at the end.
- Run `npm run verify` from **PowerShell**. It must be ALL PASSED, with seo:guard at **0 errors**. If it fails, fix it before you finish.
- **Remove, don't generate.** Don't write new paragraphs.
  - Allowed new text: input labels, help text of one short sentence, and empty-state text such as "Enter your local rate to see this".
  - Never invent numbers, prices, sources, impressions or dates.
- Don't change:
  - URLs, titles or meta descriptions;
  - `published` dates;
  - calculation logic, **except** Task 3, which turns a hardcoded unsourced price into a user input.
- Don't add routes or tools. Don't noindex, delete or redirect anything.
- No `TODO(owner)` or placeholders anywhere visible. FAQ strings use ’.
- **Dates:**
  - A page whose visible text or inputs change gets `updated` set to **today's date**, with an `updateNote`. Append to the existing note.
  - A page you didn't change keeps its date.
- When you remove a section, also remove its heading comment and any content data nothing else uses.
- **Do not commit, push or deploy.**
- Keep RECOVERY_PROGRESS.md updated in a "FINAL" section.

---

## Task 1 — Leftovers from Part 4

- Remove the unused `tipsSection` from `src/content/pages/construction-estimate.ts`.
- Remove its type field if nothing else uses it.
- No visible change, so no date change.

## Task 2 — Filler cleanup on every remaining tool page

1. Build the list of tool routes in `src/lib/routes.ts` (`type: 'tool'`) that weren't cleaned in Parts 1–4 or batches 1–3. Batch 4 is:
   - `/asphalt-calculator/`, `/concrete-calculator/`, `/rebar-calculator/`, `/shingle-calculator/`, `/board-and-batten-calculator/`;
   - `/deck-stain-calculator/`, `/cubic-feet-to-square-feet/`, `/profit-margin-calculator/`, `/cap-rate-calculator/`, `/rental-property-calculator/`.

   After batch 4, take every other uncleaned tool page. Write the full list in RECOVERY_PROGRESS first.
2. Apply the Part 3 Task 3 rules to each page:
   - **Remove:**
     - generic sections ("Benefits", "Why use our calculator");
     - generic tips that would read the same on any calculator;
     - paragraphs that repeat another section;
     - intros longer than 3 sentences (cut to the first 3);
     - a "Bottom Line Up Front" block that only repeats the intro.
   - **Keep:**
     - the tool;
     - the formula, defaults and sources;
     - worked examples;
     - limits and safety notes;
     - tables with sourced numbers;
     - tool-specific tips;
     - the FAQ (≤ 5);
     - related links;
     - the MadeBy line.
3. **No filler means no change.** Write "reviewed, no filler" for that page. Removing nothing is a good result. Don't hunt for something to cut.
4. Log per page:
   - the sections removed;
   - the word count before → after.

## Task 3 — Unsourced prices become user inputs (owner decision Q5)

Do this for every page in the "Part 4 — cost pages for owner decision" table, and every price row in REVIEW_LOG Part 3.

1. **The number feeds the calculation (a default input or constant):**
   - Remove the hardcoded value.
   - Make it an input the user fills in, labelled with the unit (for example "Your local price ($ per sq ft)").
   - Until the user enters it, the result that depends on it shows "Enter your local price to see this". Never show $0 or NaN.
   - Results that don't depend on the price, such as quantities, still work without it.
   - Follow the paint pattern: the engine takes the value, and the output is `number | null`.
   - Update the unit tests: one test where the price is empty (result `null`) and one where it is given.
2. **The number is in text only:**
   - Delete the sentence or the table row with the number.
   - If the sentence also says something useful without the number, keep the sentence and drop only the number. Don't rewrite it.
3. **The number has a real source already linked on the page:** leave it, and mark the REVIEW_LOG row "sourced, kept".
4. Mark each REVIEW_LOG row done, with what you did.
5. Each changed page gets the date and a note, for example "Removed unsourced price defaults; prices are now user inputs".

## Task 4 — Final check

1. Run:
   ```
   grep -rniE "typical (US|cost|price)|national average" src
   ```
   Every remaining hit must have a source link next to it. List any hit that doesn't, and fix it under Task 3.
2. Confirm in the build output:
   - no page has more than 5 FAQs;
   - every visible "Last updated" date matches `route.updated` (the guard checks this).

---

## Finish

1. `npm run verify` (PowerShell). It must be ALL PASSED. Paste the summary lines into RECOVERY_PROGRESS.
2. `graphify update .`
3. Write a final report in RECOVERY_PROGRESS:
   - per task: done or not done, with files changed;
   - the pages whose `updated` changed;
   - the pages reviewed with no filler;
   - the inputs added per cost page;
   - the tests added;
   - anything not done, and why.

---

## Paste into Antigravity

```
Read docs/seo-safety-kkctools/prompts/ANTIGRAVITY_SEO_RECOVERY_FINAL_PROMPT.md fully (it replaces Part 5;
ignore Part 5's gate), then the files under "Read first". Do Tasks 1–4 in one run, with no stops, following
every rule. Remove text, don't generate it; never invent numbers, sources or dates; the only allowed logic
change is Task 3 (unsourced prices become user inputs, paint pattern, with tests). Don't change URLs, titles
or published dates; don't commit, push or deploy. npm run verify (PowerShell) must be ALL PASSED. Keep
RECOVERY_PROGRESS.md updated and end with the final report described in "Finish".
```
