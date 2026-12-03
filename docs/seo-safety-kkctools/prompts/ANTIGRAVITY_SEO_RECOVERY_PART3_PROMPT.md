# Antigravity prompt — KKC Tools SEO recovery, Part 3 (one run)

Written for: the Antigravity coding agent in `d:\1_programmins\5.kkctools`. Do the whole prompt in one run, with no STOP points. Claude reviews afterwards.

## Read first

- `docs/seo-safety-kkctools/prompts/RECOVERY_PROGRESS.md`: Parts 1–2, and Claude's reviews.
- `docs/seo-safety-kkctools/01_NEVER_DO.md` and `02_MUST_DO.md`.

## Rules (same as Part 2)

- Run `graphify query` before searching code, and `graphify update .` at the end.
- Run `npm run verify` from **PowerShell**. It must pass at the end, with seo:guard at **0 errors**. If verify fails, fix it before finishing; don't report "done" with a failing verify.
- **Remove, don't generate.** Never invent numbers, prices, sources or dates.
- Don't change calculation logic, URLs, titles, meta descriptions or `published` dates. Don't add routes.
- No `TODO(owner)` or placeholders anywhere visible. FAQ strings use ’.
- **Dates:**
  - Where Task 3 changes a page's visible text, set `updated: '2026-12-03'`, with an `updateNote` saying what was removed.
  - Tasks 1 and 2 don't change any `updated` value.
- **Do not commit, push or deploy.**
- Update RECOVERY_PROGRESS.md as you go, in a "Part 3" section.

---

## Task 1 — One source for the visible "Last updated" date

11 page files hardcode a visible date such as "Last updated: November 2026" or "Last updated: November 11, 2026". The paint page, for example, now has `updated: '2026-12-03'` in `routes.ts` but still shows "November 2026". The visible date, the schema `dateModified` and the sitemap `lastmod` must all match (`01_NEVER_DO.md` B4).

1. Find every hardcoded visible "Last updated" in `src/app/**` and `src/components/**`:
   ```
   grep -rnE "Last updated:? ?[A-Z][a-z]+ [0-9 ,]*2026" src
   ```
2. Create one helper or component that formats `route.updated` (for example "Last updated: December 3, 2026", UTC). Use it everywhere a page shows "Last updated". Keep the surrounding text; only the date part changes.
3. Add guard gate **G11** to `scripts/seo-guard.mjs`:
   - for each built page with a visible "Last updated" date, parse it and compare it with `route.updated`;
   - a mismatch is an **error**;
   - a month-only date ("November 2026") counts as a mismatch.

## Task 2 — Lighter `/tools/` page (413 KB → under 300 KB)

Each of the 110 cards on `/tools/` renders its own artwork SVG (`ToolArt` inside `src/components/home/ToolCard.tsx`). That's ~241 KB of inline SVG.

1. Add a `compact` prop to `ToolCard`. When `compact` is true, don't render `ToolArt`; keep the small category icon, the title, the description and the link.
2. Pass `compact` from `src/components/tools/ToolsDirectory.tsx` only. The homepage cards stay as they are.
3. Adjust `ToolCard.module.css` so compact cards look tidy: same grid, no empty art area.
4. Target `/tools/` HTML ≤ 300 KB, with no G6 warning. Record before/after in RECOVERY_PROGRESS.

## Task 3 — Filler cleanup, batch 2 (exactly these 10 pages)

`/hourly-to-salary-calculator/`, `/linear-foot-calculator/`, `/pipe-volume-calculator/`, `/roof-replacement-cost-calculator/`, `/markup-calculator/`, `/lawn-mowing-cost-calculator/`, `/fill-dirt-calculator/`, `/cubic-inch-calculator/`, `/tile-calculator/`, `/band-name-generator/`

For each page:

1. **Remove:**
   - generic sections ("Benefits", "Why use our calculator", generic "Tips");
   - paragraphs that repeat another section;
   - intros longer than 3 sentences;
   - a "Bottom Line Up Front" block that only repeats the intro.
2. **Keep:**
   - the tool;
   - the formula, defaults and sources;
   - worked example(s);
   - limits and safety notes;
   - tables with sourced numbers;
   - the FAQ (already ≤ 5);
   - related-tool links;
   - the MadeBy line.
3. **If a section contains a price, rate or "typical" number with no source on the page, don't delete or change the number.** Add a row to `docs/seo-safety-kkctools/REVIEW_LOG.md` Part 3 instead (if it isn't already there).
4. **If a page has no filler, change nothing** and write "reviewed, no filler" in RECOVERY_PROGRESS. Removing nothing is a valid result.
5. Log, per page, the sections removed and the main-content word count before → after.
6. **Don't touch any other page's body text.**

## Finish

1. `npm run verify` (PowerShell). It must be all PASSED. Paste the summary lines into RECOVERY_PROGRESS.
2. `graphify update .`
3. Write a final report in RECOVERY_PROGRESS:
   - per task: done or not done, with files changed;
   - the `/tools/` size before → after;
   - the list of pages whose `updated` changed;
   - anything not done, and why.

---

## Paste into Antigravity

```
Read docs/seo-safety-kkctools/prompts/ANTIGRAVITY_SEO_RECOVERY_PART3_PROMPT.md fully, then the files under
"Read first". Do Tasks 1–3 in one run, with no stops, following every rule. Remove text, don't generate it;
never invent numbers, sources or dates; don't change calculations, URLs or published dates; don't
commit, push or deploy. npm run verify (PowerShell) must be ALL PASSED before you finish; if it fails,
fix it. Keep RECOVERY_PROGRESS.md updated and end with the final report described in "Finish".
```

---

## After this (not part of this run)

- **Next week:** the same Task 3 for batch 3:
  - `/cinder-block-calculator/`, `/cubic-yard-calculator/`, `/metal-roof-cost-calculator/`, `/sand-calculator/`, `/fence-cost-calculator/`, `/construction-estimate-template/`, `/concrete-slab-cost-calculator/`, `/wire-gauge-calculator/`, `/rafter-calculator/`, `/sba-loan-calculator/`;
  - after that, ~10 pages a week, in order of GSC impressions.
- **During the December core update rollout:** small batches like this are fine. No noindexing, deleting or URL changes.
