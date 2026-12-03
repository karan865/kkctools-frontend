# Antigravity prompt — KKC Tools SEO recovery, Part 5 (one run)

Written for: the Antigravity coding agent in `d:\1_programmins\5.kkctools`. Do the whole prompt in one run, with no STOP points. Claude reviews afterwards.

## Gate: check this before doing anything

1. Run `git log -1 --format=%cd --date=short`, and run `git status`.
2. **Stop and report "gate not met"** without changing any file if either is true:
   - Today's date is **before 2026-12-17**.
   - Parts 1–4 are not committed: `git status` shows changes under `src/`.

Part 4 was run a week early. Don't repeat that.

## Read first

- `docs/seo-safety-kkctools/prompts/RECOVERY_PROGRESS.md`: Parts 1–4, and Claude's reviews.
- `docs/seo-safety-kkctools/01_NEVER_DO.md` and `02_MUST_DO.md`.
- `docs/seo-safety-kkctools/prompts/ANTIGRAVITY_SEO_RECOVERY_PART3_PROMPT.md`, Task 3. This run repeats that task on new pages.

## Rules (same as Part 4)

- Run `graphify query` before searching code, and `graphify update .` at the end.
- Run `npm run verify` from **PowerShell**. It must be ALL PASSED, with seo:guard at **0 errors**.
- **Remove, don't generate.** Don't write new paragraphs. Never invent numbers, prices, sources or dates.
- Don't change:
  - calculation logic;
  - URLs, titles or meta descriptions;
  - `published` dates.
- Don't add routes, pages or tools; the freeze is still on.
- Don't noindex, delete or redirect anything.
- No `TODO(owner)` or placeholders anywhere visible. FAQ strings use ’.
- **Dates:**
  - Only a page whose visible text you change gets `updated` set to **today's actual date**, with an `updateNote` saying what was removed. Append to an existing note; don't replace it.
  - A page you didn't change keeps its date.
- **When you remove a section, remove its leftovers too:** its heading comment, and its unused content data if nothing else uses it. Part 4 left a `{/* Section 8: Tips */}` comment and an unused `tipsSection` in `construction-estimate.ts`. Remove that `tipsSection`, and its type field if nothing else uses it.
- **Do not commit, push or deploy.**
- Update RECOVERY_PROGRESS.md as you go, in a "Part 5" section.

---

## Task 1 — Filler cleanup, batch 4 (exactly these 10 pages)

`/asphalt-calculator/`, `/concrete-calculator/`, `/rebar-calculator/`, `/shingle-calculator/`, `/board-and-batten-calculator/`, `/deck-stain-calculator/`, `/cubic-feet-to-square-feet/`, `/profit-margin-calculator/`, `/cap-rate-calculator/`, `/rental-property-calculator/`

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
   - limits and safety notes (structural or rebar notes stay);
   - tables with sourced numbers;
   - the FAQ (≤ 5);
   - related-tool links;
   - the MadeBy line.
3. **A "Tips" section isn't automatically filler.** If its tips are specific to this tool (how to measure, what to order, a waste factor with a reason), keep it. Remove it only if it would read the same on any calculator page.
4. **Unsourced numbers:** if a section has a price, rate or "typical" number with no source on the page, don't change it. Add a row to `REVIEW_LOG.md` Part 3 if it isn't there already.
5. **No filler means no change.** Write "reviewed, no filler" for that page.
6. Log per page:
   - the sections removed;
   - the main-content word count before → after.
7. Don't touch any other page's body text.

## Task 2 — The batch 5 list (list only)

1. Check `docs/Google Search console data/` for a GSC export **newer than 2026-11-26**:
   - If there is one, rank the uncleaned tool pages by impressions.
   - If there isn't, use the next 10 uncleaned pages in `routes.ts` order. **Never make up impression numbers.**
2. Write the list under "Batch 5 (proposed)" in RECOVERY_PROGRESS.

---

## Finish

1. `npm run verify` (PowerShell). It must be ALL PASSED. Paste the summary lines into RECOVERY_PROGRESS.
2. `graphify update .`
3. Write a final report in RECOVERY_PROGRESS:
   - per task: done or not done, with files changed;
   - the pages whose `updated` changed;
   - the new REVIEW_LOG rows;
   - anything not done, and why.

---

## Paste into Antigravity

```
Read docs/seo-safety-kkctools/prompts/ANTIGRAVITY_SEO_RECOVERY_PART5_PROMPT.md fully. First do the "Gate"
check: if today is before 2026-12-17 or Parts 1–4 are uncommitted, change nothing and report "gate not met".
Otherwise read the files under "Read first" and do Tasks 1–2 in one run, following every rule. Remove text,
don't generate it; never invent numbers, sources, impressions or dates; don't change calculations, URLs,
titles or published dates; don't commit, push or deploy. npm run verify (PowerShell) must be ALL PASSED.
Keep RECOVERY_PROGRESS.md updated and end with the final report described in "Finish".
```

---

## Not in this run

- **The 6 cost pages:** this waits for the owner's decision. When the owner decides, Claude will write a separate prompt.
- **Phase 3:** a GSC data review 7 days after the December core update finishes.
