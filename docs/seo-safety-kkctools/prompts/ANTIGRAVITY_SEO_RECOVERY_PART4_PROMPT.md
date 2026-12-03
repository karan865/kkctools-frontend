# Antigravity prompt — KKC Tools SEO recovery, Part 4 (one run)

Written for: the Antigravity coding agent in `d:\1_programmins\5.kkctools`. Do the whole prompt in one run, with no STOP points. Claude reviews afterwards.

**Start this run only once both of these are true:**
- Parts 1–3 are committed and deployed.
- It is on or after **2026-12-10**, one week after Part 3.

## Read first

- `docs/seo-safety-kkctools/prompts/RECOVERY_PROGRESS.md`: Parts 1–3, and Claude's reviews.
- `docs/seo-safety-kkctools/01_NEVER_DO.md` and `02_MUST_DO.md`.
- `docs/seo-safety-kkctools/prompts/ANTIGRAVITY_SEO_RECOVERY_PART3_PROMPT.md`, Task 3. This run repeats that task on new pages.

## Rules (same as Part 3)

- Run `graphify query` before searching code, and `graphify update .` at the end.
- Run `npm run verify` from **PowerShell**. It must pass at the end, with seo:guard at **0 errors**. If verify fails, fix it before you finish.
- **Remove, don't generate.** Never invent numbers, prices, sources or dates. Don't write new paragraphs.
- Don't change:
  - calculation logic;
  - URLs, titles or meta descriptions;
  - `published` dates.
- Don't add routes, pages or tools; the new-tool freeze is still on.
- No `TODO(owner)` or placeholders anywhere visible. FAQ strings use ’.
- **Dates:** only a page whose visible text you change gets `updated: '2026-12-10'` (or the actual run date), with an `updateNote` saying what was removed. A page you didn't change keeps its date.
- **Don't noindex, delete or redirect anything.**
- **Do not commit, push or deploy.**
- Update RECOVERY_PROGRESS.md as you go, in a "Part 4" section.

---

## Task 1 — Filler cleanup, batch 3 (exactly these 10 pages)

`/cinder-block-calculator/`, `/cubic-yard-calculator/`, `/metal-roof-cost-calculator/`, `/sand-calculator/`, `/fence-cost-calculator/`, `/construction-estimate-template/`, `/concrete-slab-cost-calculator/`, `/wire-gauge-calculator/`, `/rafter-calculator/`, `/sba-loan-calculator/`

Follow Part 3 Task 3 exactly:

1. **Remove:**
   - generic sections ("Benefits", "Why use our calculator", generic "Tips");
   - paragraphs that repeat another section;
   - intros longer than 3 sentences (cut to the first 3);
   - a "Bottom Line Up Front" block that only repeats the intro.
2. **Keep:**
   - the tool;
   - the formula, defaults and sources;
   - worked examples;
   - limits and safety notes. On `/wire-gauge-calculator/`, keep every code or safety warning.
   - tables with sourced numbers;
   - the FAQ (already ≤ 5);
   - related-tool links;
   - the MadeBy line.
3. **Unsourced numbers:** if a section has a price, rate or "typical" number with no source on the page, don't delete or change it. Add a row to `REVIEW_LOG.md` Part 3 if it isn't there already. This applies especially to the metal-roof, fence-cost and concrete-slab-cost pages.
4. **No filler means no change.** Write "reviewed, no filler" for that page.
5. Log per page:
   - the sections removed;
   - the main-content word count before → after.
6. Don't touch any other page's body text.

## Task 2 — Build the batch 4 list (list only, change nothing)

1. From `docs/Google Search console data/` take the newest GSC export. Rank the tool pages **not yet cleaned** by impressions. Already cleaned: batches 1–3 plus the pages trimmed in Parts 1–2.
2. Write the next 10 pages under "Batch 4 (proposed)" in RECOVERY_PROGRESS, each with its impressions and the file name of the source export.
3. If no GSC file has page-level data, say so and list the 10 pages by order in `src/lib/routes.ts`. **Don't make up impression numbers.**

## Task 3 — Read-only report on the 6 "typical US ranges" cost pages

The owner hasn't yet decided whether these prices become user inputs. Don't change them.

1. List every page whose visible text includes "typical US", "typical cost" or "national average" with no source link next to it:
   ```
   grep -rniE "typical (US|cost)|national average" src
   ```
2. For each page, write a row in RECOVERY_PROGRESS under "Part 4 — cost pages for owner decision" with:
   - the route;
   - the exact sentence;
   - whether the number feeds the calculation (a default input) or is text only;
   - the file and line.
3. Change no code for this task.

---

## Finish

1. `npm run verify` (PowerShell). It must be ALL PASSED. Paste the summary lines into RECOVERY_PROGRESS.
2. `graphify update .`
3. Write a final report in RECOVERY_PROGRESS:
   - per task: done or not done, with files changed;
   - the list of pages whose `updated` changed;
   - the new REVIEW_LOG rows;
   - anything not done, and why.

---

## Paste into Antigravity

```
Read docs/seo-safety-kkctools/prompts/ANTIGRAVITY_SEO_RECOVERY_PART4_PROMPT.md fully, then the files under
"Read first". Do Tasks 1–3 in one run, with no stops, following every rule. Remove text, don't generate it;
never invent numbers, sources, impressions or dates; don't change calculations, URLs, titles or published
dates; Tasks 2 and 3 change no code; don't commit, push or deploy. npm run verify (PowerShell) must be ALL
PASSED before you finish; if it fails, fix it. Keep RECOVERY_PROGRESS.md updated and end with the final
report described in "Finish".
```

---

## After this (not part of this run)

- Claude reviews Part 4.
- The owner decides on the cost pages from the Task 3 table.
- Batch 4 runs the week of 2026-12-17, about 10 pages a week after that.
- **Phase 3:** a GSC data review 7 days after the December core update finishes. Until then, no big changes.
