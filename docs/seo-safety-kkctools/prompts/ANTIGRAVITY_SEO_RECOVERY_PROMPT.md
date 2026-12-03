# Antigravity prompt — KKC Tools SEO recovery (Phases A–D)

Written for: the Antigravity coding agent working in `d:\1_programmins\5.kkctools`. The owner pastes the block at the end.

---

## Context (read first)

kkctools.com lost ~99% of its Google impressions on 24 Nov 2026, the day the November 2026 core update completed. The audit is in `docs/seo-safety-kkctools/`.

Read these files **before touching code**:

1. `03_AUDIT_2026-12-03.md`: findings F1–F14 with evidence.
2. `01_NEVER_DO.md` and `02_MUST_DO.md`: the rules. Gates G1–G10 are in `02_MUST_DO.md` §D.
3. `06_FIX_PLAN.md`: this prompt implements Phase 1, the Phase 2 pilot and Phase 4.2–4.4.
4. `REVIEW_LOG.md`: owner answers Q1–Q5. **Phase B2 must not start until they are filled in.**

**Freeze:** do not add any new tool, page or route. Do not change any URL.

## Project rules (always)

- Before any code search, run `graphify query "<question>"`. After code changes, run `graphify update .`.
- Run `npm run verify` from **PowerShell**, not Git Bash. It runs lint, test, check:no-network, build, seo:audit and docs:bundle.
- No network calls in tool code. No new runtime dependencies.
- **Never invent facts, numbers, sources, credentials or dates.** If a value has no source that was actually opened, list it for the owner. Don't guess.
- No `TODO(owner)` or placeholder text in anything a visitor can see.
- FAQ strings in JS/TS use ’ (U+2019), not `&apos;`.
- No AggregateRating or Review schema.
- **Do not commit, push or deploy.** The owner reviews the diff and commits.
- Stop at every **STOP** and wait for the owner.
- Write progress to `docs/seo-safety-kkctools/prompts/RECOVERY_PROGRESS.md` (phase, files changed, verify result, open questions), so a new session can resume.

---

## Phase A — `seo:guard` (report only, no site change)

1. Create `scripts/seo-guard.mjs` and the npm script `"seo:guard": "node scripts/seo-guard.mjs"`.
   - It reads the built `out/` folder and `src/lib/routes.ts`.
   - It checks gates **G1–G10** from `02_MUST_DO.md` §D.
2. Levels for now:
   - G1 (FAQ ≤ 5) is a **warning** until Phase C has finished for all pages.
   - G5 is skipped until `published` exists (Phase B).
   - Everything else is as the table says.
3. Output:
   - console;
   - `docs/evidence/seo-guard.txt`, with a per-page table (path, FAQ count, invisible FAQ answers, HTML KB, warnings).
4. Run `npm run build`, then `npm run seo:guard`. Save the first output as the **baseline**: `docs/seo-safety-kkctools/prompts/GUARD_BASELINE_2026-12.txt`.
5. Expected baseline:
   - G2 fails on `/stud-calculator/` (4 answers) and `/tons-to-cubic-yards/` (2 answers);
   - G1 warns on ~110 pages;
   - G6 warns on `/`, `/tile-calculator/`, `/tools/`.
   - If you see something very different, report it.
6. Do **not** add `seo:guard` to `verify` yet. The owner decides after Phase C.

**STOP.** Report the baseline summary.

---

## Phase B1 — Truthful signals (small diffs)

1. **F7, invisible FAQ answers** on `/stud-calculator/` and `/tons-to-cubic-yards/`:
   - make every FAQ answer that is in the JSON-LD visible on the page, with the same text;
   - or, if an answer is a duplicate of visible text elsewhere, remove that Q from both the schema and the visible list.
   - G2 must pass.
2. **F6, date model:**
   - Add `published: string` and `updateNote: string` to `RouteDefinition` in `src/lib/routes.ts`.
   - Set `published` for each route from the first `git log --diff-filter=A --format=%ad --date=short -- <route page file>`.
   - For every route where `updated` ≠ `published`, write a table into `RECOVERY_PROGRESS.md` with the route, the `updated` value, the commits on that route's files between the two dates (`git log --stat`), and a one-line description of what changed (content / formula / sources / schema / **styling only**).
   - **Do not change any `updated` value yet.**
   - Make the sitemap, the visible "Last updated" and the schema `dateModified` all read `route.updated`. Today some pages render the date themselves (32 files contain "Last updated"). Route them through one helper.
   - **STOP** after the table. The owner marks which dates to keep. Then set the others to `updated = published`, with `updateNote = 'First published'`. For the kept ones, use the owner's note.
3. **F8, unsourced numbers list (no code change):**
   - Find every default, constant, rate or price in `src/lib/*-constants.ts` and the tool engines that has no source comment or no source link on the page. Start with `src/lib/paint-constants.ts:36-37` (`PRO_RATE_LOW`, `PRO_RATE_HIGH`).
   - Find every visible sentence with "typical", "typically", "average" or "most people" plus a number, and no link in the same section.
   - Write them into `REVIEW_LOG.md` Part 3 (page, sentence or constant, file:line).
   - **Do not fix them and do not search for sources yourself.** The owner decides.
4. Run `npm run verify` (PowerShell) and `npm run seo:guard`.

**STOP.** Report the diffs, the date table and the unsourced list.

---

## Phase B2 — About page and editorial policy (only after REVIEW_LOG Q1–Q5 are answered)

1. **Rewrite `src/app/about/page.tsx`** using **only** the owner's answers in `REVIEW_LOG.md` Part 1. It must:
   - describe the real catalog (categories and counts from `src/lib/tools-catalog.ts`), not "mostly construction";
   - state truthfully who does what: what Karan does (Q1), and that tools and text are built with AI coding assistants (Q2, in the owner's wording);
   - keep the contact details and the "tell us if a number looks wrong" section.
   - It must not claim that Karan "writes the code for every calculator", unless Q1 says exactly that.
2. **New page `/editorial-policy/`** (trust type, indexable), covering:
   - how tools are built;
   - how formulas and defaults are sourced and checked;
   - what "Last updated" means (significant changes only);
   - how corrections work;
   - no paid placements, no ads at present.
   - Link it from the About page, the footer trust links and the site map.
   - **This is the one allowed new route.** Add it to `routes.ts` with `published` = today.
3. `src/config/site.ts`: `OWNER_NAME` → the value from Q4.
   - Keep `FOUNDER` fields only as the owner confirmed them (Q3).
   - The Organization and founder schema must match the About page (G10).
4. Interim homepage title and description that match the real catalog, for example "KKC Tools – Free Construction, Business & Math Calculators". Use the owner's final wording if given.
5. `npm run verify` + `npm run seo:guard`.

**STOP.** The owner reads both pages before anything else.

---

## Phase C — Content cleanup pilot (5 pages)

Pages: `/percentage-change-calculator/`, `/discount-calculator/`, `/unit-price-calculator/`, `/paint-cost-calculator/`, `/square-footage-calculator/`.

For each page:

1. **Report first, no edits.** Write into `RECOVERY_PROGRESS.md`:
   - the list of sections with word counts;
   - the FAQ questions;
   - for each FAQ: keep or drop, and why (keep = matches a real query in `docs/Google Search console data/kkctools.com-Performance-on-Search-2026-11-26/Queries.csv` or is a clear user need not answered elsewhere on the page; drop = generic, duplicate or answered above);
   - the sections that are filler (generic, repeated, not about using this tool);
   - the numbers without a source.
2. **STOP** for owner approval of the per-page plan.
3. Then edit:
   - FAQ ≤ 5, visible = schema;
   - remove the approved filler;
   - keep the formula, defaults, sources, worked example and limits;
   - restructure the headings to fit this tool (don't force the shared skeleton);
   - add the who-made-it line from `02_MUST_DO.md` B8 (text from Phase B2) with a link to `/editorial-policy/`.
4. Don't change any calculation logic. Engine unit tests must still pass.
5. Don't touch `updated` yourself. After the owner's review, set `updated` = review date and `updateNote` = a one-line summary.
6. `npm run verify` + `npm run seo:guard`. G1 must pass on these 5 pages.

**STOP.** The owner reviews the 5 live-build pages and logs them in `REVIEW_LOG.md`. Later batches of ~10 pages a week reuse this phase with a new page list from the owner.

---

## Phase D — Page weight and home vs /tools/ (`06_FIX_PLAN.md` 4.2–4.4)

1. **Homepage (`/`, 1,188 KB):** find why the RSC payload is 692 KB (likely the whole tool catalog passed into a client component) and why there are 456 inline SVGs.
   - Render a short server-side category grid + featured tools.
   - Pass only what client components need.
   - Use one shared SVG sprite (`<use href>`) or CSS for repeated icons.
   - Target HTML ≤ 300 KB.
2. Apply the same approach to `/tools/` (414 KB) and `/tile-calculator/` (629 KB). Report the before/after sizes for `/laminate-flooring-calculator/` too.
3. **Home ≠ /tools/:** the homepage explains the site, shows the categories and links to featured tools; `/tools/` stays the full index.
   - The 8-shingle text overlap between them should fall well below today's 0.69 (report the number).
4. Don't change URLs, titles of tool pages, or anything inside tool calculators.
5. `npm run verify` + `npm run seo:guard`. Report a before/after size table.

**STOP.**

---

## Not for the agent (owner does these in dashboards)

- Cloudflare zone Redirect Rule: 307 → 301 for trailing slashes (`06_FIX_PLAN.md` 4.1).
- Cloudflare bot settings check (`07_MONITORING_AND_RESPONSE.md` §2).
- Turning off Cloudflare Web Analytics.

---

## Paste into Antigravity

```
Read docs/seo-safety-kkctools/prompts/ANTIGRAVITY_SEO_RECOVERY_PROMPT.md fully, then the files it lists
under "Context". Implement Phase A only, following every rule in "Project rules". Do not add pages,
change URLs, invent any number or source, commit, push or deploy. Use graphify query before code
search and graphify update . after changes. Run npm run verify from PowerShell. Write progress to
docs/seo-safety-kkctools/prompts/RECOVERY_PROGRESS.md and stop at the first STOP with a short report.
```
