# Antigravity prompt — KKC Tools SEO recovery, Part 2 (one run, all remaining work)

Written for: the Antigravity coding agent in `d:\1_programmins\5.kkctools`. Do the whole prompt in one run; **there are no STOP points**. Claude reviews everything afterwards.

## Read first

1. `docs/seo-safety-kkctools/prompts/RECOVERY_PROGRESS.md`: what Part 1 did, and Claude's review.
2. `docs/seo-safety-kkctools/01_NEVER_DO.md` and `02_MUST_DO.md`: the rules and the guard gates G1–G10.
3. `docs/seo-safety-kkctools/REVIEW_LOG.md`, Part 1: the owner's answers. Use them as the only facts about who builds the site.

## Rules (always)

- Run `graphify query "<question>"` before searching code. Run `graphify update .` at the end.
- Run `npm run verify` and `npm run seo:guard` from **PowerShell**.
- **Never invent anything.** That includes facts, numbers, prices, sources, dates and credentials. If something needs a source you don't have, list it for the owner instead.
- **Remove, don't generate.** This run cuts and tidies text. Don't write new paragraphs, new FAQs or new sections, except the exact who-made-it line in Task 2.
- Don't change calculation logic, URLs, titles, meta descriptions or `published` dates. Don't add pages or routes.
- No AggregateRating or Review schema. No `TODO(owner)` or placeholders anywhere a visitor can see. FAQ strings use ’ (U+2019), not `&apos;`.
- **Dates:**
  - Change `updated` only on pages where Task 1 or Task 3 changed visible text. Set it to `2026-12-03`, with a one-line `updateNote` that says what changed (for example "Removed 6 duplicate FAQs and 2 generic sections").
  - Task 2 (one shared line) is **not** a reason to change dates.
- **Do not commit, push or deploy.**
- Keep `docs/seo-safety-kkctools/prompts/RECOVERY_PROGRESS.md` updated as you go: a "Part 2" section with a checklist and per-page notes, so a new session can resume.

---

## Task 1 — FAQ ≤ 5 on every page

The guard currently warns on ~105 pages (G1). For **every** indexable page with more than 5 FAQs:

1. Keep at most 5. Pick them in this order:
   - (a) questions that match real queries in `docs/Google Search console data/kkctools.com-Performance-on-Search-2026-11-26/Queries.csv` for that page's topic;
   - (b) questions a user of this tool clearly needs that the page doesn't answer elsewhere.
2. Delete the rest. Always delete:
   - questions already answered in the page body;
   - generic ones ("Is this calculator free?", "Does it work on mobile?");
   - near-duplicates.
3. **Don't rewrite the kept answers,** except to remove a sentence that repeats the body.
4. The visible FAQ list and the FAQPage schema must come from the same array. G2 must stay at 0.
5. Log each page in RECOVERY_PROGRESS: FAQ count before → after.

## Task 2 — Who-made-it line on every tool page

1. Add one small shared component, for example `src/components/seo/MadeBy.tsx`. It renders this exact text, under the tool and above "How we calculate" (or the nearest equivalent):

   > Built by Karan Kumar with AI coding assistants (Google Gemini and Claude). Karan reviews every page before it is published. [How we build and check our tools](/editorial-policy/)

2. Read the name from `FOUNDER.name` in `src/config/site.ts`. Link to `/editorial-policy/`.
3. Render it on all 110 tool routes (`type: 'tool'` in `src/lib/routes.ts`) and on the 6 band-name genre pages. Put it in one shared place (for example `ToolShell` or `HowWeCalculate`) if that covers every page; otherwise add it per page.
4. Keep the style quiet: small grey text. No image.

## Task 3 — Filler cleanup on the 5 pilot pages only

Pages: `/percentage-change-calculator/`, `/discount-calculator/`, `/unit-price-calculator/`, `/paint-cost-calculator/`, `/square-footage-calculator/`.

1. Remove sections and paragraphs that don't help someone using this tool:
   - generic "Benefits", "Why use our calculator" or "Tips" lists;
   - text that repeats another section;
   - intros longer than 3 sentences ("In today's world…").
2. Keep the formula, defaults, sources, worked example(s), limits/safety notes, tables with sourced numbers, and the related-tools links.
3. If a heading only exists because of the shared template ("Bottom Line Up Front" duplicating the intro, for example), merge or remove it.
4. Log, per page, the sections removed and the word count before → after (main content).
5. **Don't touch any other page's body text in this run.**

## Task 4 — Page weight: `/tools/` and `/tile-calculator/`

Current built HTML: `/tools/` 414 KB, `/tile-calculator/` 629 KB, `/laminate-flooring-calculator/` ~380 KB. The homepage was already reduced to ~206 KB; reuse that approach.

1. Find what makes each page heavy: inline SVGs repeated per card, RSC payload, big data arrays sent to client components.
2. `/tools/`:
   - one shared SVG sprite (`<symbol>` + `<use href>`) or CSS icons instead of 336 inline SVGs;
   - pass only the fields the client needs.
3. `/tile-calculator/` and `/laminate-flooring-calculator/`:
   - move static data and diagrams out of the client bundle where possible;
   - don't change what the calculator computes.
4. Target ≤ 300 KB HTML for each; G6 must have no warnings.
5. Log a before/after size table.

## Task 5 — Unsourced numbers list (list only, no fixes)

Fill `docs/seo-safety-kkctools/REVIEW_LOG.md` Part 3 with a row for each of these: page, the number or sentence, file:line.

- Every default, constant, price or rate in `src/lib/*-constants.ts` and the tool engines that has no `// Source:` comment and no source link on its page.
- Every visible sentence with "typical", "typically", "average" or "most people" plus a number, and no link in the same section. The guard's G8 warnings list the pages.
- Especially the cost pages that say "Prices are typical US ranges": fence, tile, metal roof, concrete slab, lawn mowing, bathroom remodel, laminate.

**Do not change these numbers and do not look up sources.** The owner decides.

## Task 6 — Make the guard part of verify

After Tasks 1–4 pass:

1. In `scripts/seo-guard.mjs`, change G1 (FAQ > 5) from a warning to an **error**.
2. Add `seo:guard` as a step in `scripts/verify.mjs`, after `seo:audit`.
3. `npm run verify` must pass with 0 guard errors. G8 warnings may remain; they belong to Task 5.

## Finish

1. `npm run verify` + `npm run seo:guard` (PowerShell). Paste the summary lines into RECOVERY_PROGRESS.
2. `graphify update .`
3. Write a final report at the end of RECOVERY_PROGRESS:
   - per task: done or not done, plus files changed;
   - the FAQ before/after total;
   - the size table;
   - the list of pages whose `updated` changed;
   - anything you could not do, and why.

---

## Paste into Antigravity

```
Read docs/seo-safety-kkctools/prompts/ANTIGRAVITY_SEO_RECOVERY_PART2_PROMPT.md fully, then the files under
"Read first". Do Tasks 1–6 in one run, with no stops, following every rule in "Rules". Remove text, don't
generate it; never invent numbers or sources; don't change calculations, URLs or published dates; don't
commit, push or deploy. Use graphify query before code search and graphify update . at the end. Run
npm run verify and npm run seo:guard from PowerShell. Keep RECOVERY_PROGRESS.md updated and finish with
the final report described in "Finish".
```
