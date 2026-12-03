# 06 — Fix plan: kis order me kya karna hai

> **Seedhi baat:**
> - **Aaj se: naye tools band.** Jab tak Phase 2 ke pehle 3 batches aur Phase 3 ka data review na ho jaaye, koi naya indexable page nahi.
> - **Order:** pehle false signals hatao (Phase 1, chhote aur safe changes). Phir content dheere saaf karo (Phase 2, ~10 pages per week, human review ke saath). Phir December update khatam hone ke 7 din baad data dekh kar bade faisle lo (Phase 3).
> - **Galti mat dohrao:** poori site ek din me AI se rewrite karwana wahi "scaled" pattern dobara banana hai (NEVER A9).
> - Har phase ka coding kaam Antigravity karega. Prompt: `prompts/ANTIGRAVITY_SEO_RECOVERY_PROMPT.md`. Har phase ke baad wo rukega aur owner review karega.

---

## Phase 0 — Owner, today (about 1 hour, no code)

| # | Step | Where |
|---|---|---|
| 0.1 | Checks O1–O6 from the audit (manual actions, crawl stats, URL Inspection, indexing, Cloudflare bots, CWV) | `07_MONITORING_AND_RESPONSE.md` §2 |
| 0.2 | If O1 shows a manual action, **stop this plan.** Fix exactly what it says, then file a reconsideration request | `07` §5 |
| 0.3 | If O2, O3 or O5 shows a block, fix Cloudflare first (allow verified bots), re-test the live URL, and log it | `07` §2 |
| 0.4 | **Freeze:** no new tools. Pause the Batch 7+ prompts in `docs/prompts/` | — |
| 0.5 | Answer Q1–Q5 in `REVIEW_LOG.md` | `REVIEW_LOG.md` |
| 0.6 | Stop new pastes, bookmarks and link-in-bio links | `08_BACKLINK_SAFETY.md` |

## Phase 1 — Remove false signals (this week; small, safe diffs)

These only make the site more truthful. They are safe even if the December rollout starts.

| # | Fix | Finding | Notes |
|---|---|---|---|
| 1.1 | **`seo:guard` script** (report only, changes nothing on the site) | all | Run it first to get a "before" baseline. Gates G1–G10 in `02_MUST_DO.md` §D |
| 1.2 | **FAQ schema = visible text** on `/stud-calculator/` and `/tons-to-cubic-yards/` | F7 | Make the answers visible, or remove them from the schema |
| 1.3 | **Date model:** add `published` and `updateNote` to `RouteDefinition`. Set `published` from the first-commit date. For the 58 pages whose `updated` > `published`, the agent lists the commits; the owner keeps a later date only where main content, formula, sources or schema really changed. Otherwise `updated = published` | F6 | Sitemap `lastmod`, visible "Last updated" and schema `dateModified` all read the same field |
| 1.4 | **About page rewrite + new `/editorial-policy/` page**: honest AI disclosure and what Karan really checks. `OWNER_NAME` → "KKC Tools" (or Karan's name) | F5 | Text drafted from the owner's answers in `REVIEW_LOG.md`, approved by the owner before deploy |
| 1.5 | **Unsourced numbers list:** the agent lists every default, rate and price without a source (start with `paint-constants.ts` `PRO_RATE_*`), plus the "typical" sentences without a link | F8 | The owner decides for each: add a real source (opened), turn it into a user input, or remove it. **Nothing gets invented** |
| 1.6 | Homepage title and description match the real site, e.g. "KKC Tools – Free Construction, Business & Math Calculators" | F2 | Final wording comes after the Phase 3 focus decision. This is an interim honest version |
| 1.7 | `CHANGELOG.md` entry for each fix | — | — |

## Phase 2 — Content cleanup in batches (start after Phase 1; ~10 pages a week)

**Order:** pages with the most impressions first (they matter most to Google and users). Then construction, then business and math, then the rest.

Batch 1 (pilot, 5 pages): percentage-change, discount, unit-price, paint-cost, square-footage. Owner reviews the pilot before Batch 2.

For each page:

1. **FAQ → max 5.**
   - Keep the questions that match real GSC queries for that page (`Queries.csv`, or GSC → page filter → Queries).
   - Remove questions the page already answers, generic ones ("Is this calculator free?") and repeated ones.
   - Visible = schema.
2. **Remove filler.** Cut sections and paragraphs that don't help someone using this tool. Keep the formula, defaults, sources, worked example and limits.
3. **Restructure to fit the tool.** Not every page needs "Bottom Line Up Front", "Worked example" and the same heading order. Use what this tool needs.
4. **Add the one real value item** from the A2 "value gap" test, if the page has none. For example: a sourced regional default, a material comparison, or a check the top results skip.
5. **Who-made-it line + editorial policy link** (B8).
6. **Review:**
   - The owner reads the final page and checks the numbers against the sources.
   - Log it in `REVIEW_LOG.md`.
   - Only then set `updated` + `updateNote` (this *is* a significant change).
7. **CHANGELOG** entry per batch.

**During the December core update rollout:**

- Phase 2 batches may continue: small, logged quality fixes.
- **No** noindex, deletion, URL changes or template changes across many pages until the rollout ends + 7 days (NEVER E4).

## Phase 3 — Data review and focus decision (December rollout end + 7 days)

1. Run `07_MONITORING_AND_RESPONSE.md` §4: compare the 4 weeks before the rollout with the week after it.
2. **Decide the site's focus** (owner). The data so far:
   - most impressions come from **business and math** (percentage change, discount, unit price, hourly-to-salary);
   - then **construction** (paint cost, square footage, linear foot, pipe volume);
   - then **band names** (the band-name guide was at position 9.8).
   - Write the focus into About, the homepage and `02_MUST_DO.md` A3.
3. **Value test for every indexable page** (A2 + B1–B13). Pages that fail and have no impressions: improve, merge into a stronger page (301), or `noindex` (the tool stays usable for visitors).
4. **First review batch: the 10 writing and 5 developer tools.** They were added on or after the drop day, have no ranking history, and are the most commoditised (word counter, UUID, password generator). This is a review, not an automatic noindex.
5. Log every noindex, merge or redirect in `CHANGELOG.md`. Do them as one planned change, not in drips.

## Phase 4 — Technical (any time after Phase 1; low risk)

| # | Fix | Finding |
|---|---|---|
| 4.1 | **307 → 301/308.** Add a Cloudflare zone **Redirect Rule** (Rules → Redirect Rules) that sends paths without a trailing slash and without a file extension to the trailing-slash URL with 301, before the Worker answers. Test `/percentage-change-calculator` → 301, `/index.html` → `/`, and make sure assets (`.css`, `.js`, `.png`, `/sitemap.xml`, `/robots.txt`) are not redirected | F9 |
| 4.2 | **Homepage weight.** Don't send the whole catalog in the RSC payload (692 KB). Render a short category grid + top tools server-side; reuse one SVG sprite instead of 456 inline SVGs. Target ≤ 300 KB | F10 |
| 4.3 | **Tile, laminate and /tools/ weight:** same approach | F10 |
| 4.4 | **Home ≠ /tools/:** the homepage explains the site and shows categories and featured tools; /tools/ stays the full index | F11 |
| 4.5 | Cloudflare Web Analytics beacon off (still listed as TODO in `docs/05-DEPLOY-AND-LAUNCH.md`) | — |

## Phase 5 — Ongoing (from January 2027)

- New tools only through `09_PUBLISH_GATE_CHECKLIST.md`, at the A4 cadence.
- Links: only real ones (editorial mentions, resource pages, broken-link replacement) to the strongest cleaned pages (`08_BACKLINK_SAFETY.md`).
- Monitoring: weekly for 8 weeks, then monthly (`07`).
- **No AdSense** until impressions and clicks are clearly recovering for 4+ weeks. Even then, no ad above or inside the tool (NEVER C6).

## What NOT to do now

- ❌ Don't buy a new domain or copy the tools (`05_DOMAIN_DECISION.md`).
- ❌ Don't delete pages in panic, or noindex half the site before the data review.
- ❌ Don't rewrite all 128 pages with AI in one go.
- ❌ Don't buy links or "SEO packages". Don't add more directories or pastes.
- ❌ Don't keep moving "Last updated" dates to look fresh.
- ❌ Don't spam "Request indexing".

## Older plans that are now paused or changed

- `docs/Google Search console data/2. Top5_SEO_Action_Plan.md` (24 Nov): its "add new pages/tools" parts are **paused** by the freeze. Its free link-building ideas still apply, but only the safe types in `08_BACKLINK_SAFETY.md`, and only after Phase 2 Batch 1.
- `docs/prompts/BATCH*` build prompts: **paused**. Any future batch must pass `09_PUBLISH_GATE_CHECKLIST.md` and the A4 cadence (no batches of 10).
