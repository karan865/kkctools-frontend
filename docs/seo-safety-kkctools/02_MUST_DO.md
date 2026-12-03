# 02 — MUST DO: har tool, har page aur poori site ke liye zaroori cheezein

> **Seedhi baat:**
> - `01_NEVER_DO.md` batata hai kya **nahi** karna. Ye file batati hai har page me kya **hona hi chahiye**.
> - Sabse zaroori sawaal Google ka hai: **"Why?"** Ye page kyun bana? Agar jawab "keyword me volume tha" hai, to page mat banao. Agar jawab "user ko ye kaam karna hai aur hamara tool ise doosron se behtar karta hai" hai, to banao (S2).
> - Section D ke gates `seo:guard` script automatically check karegi (fix plan Phase 1).
>
> Sources S1–S20 are listed in `01_NEVER_DO.md`.

---

## A. Naya tool banane se pehle (the "why" test)

| # | Rule | How to check |
|---|---|---|
| A1 | **Real demand:** people actually search for this task | The query shows in GSC (impressions) or Semrush (volume) |
| A2 | **Value gap:** write 1–3 lines on what our tool does that the top 3 Google results don't. For example: a region or material option, a sourced default, a worked example that matches real projects, a check others skip | If you can't write it, **don't build the tool** |
| A3 | **Fits the site's focus** (decided in Phase 3 of the fix plan) | The category is on the focus list |
| A4 | **Cadence** (hamara rule) | Until 3 Mar 2027: max **2** new indexable pages a week. After that: max 4 a week. Never more than 3 in a day. New category: max 1 per quarter |
| A5 | **Sources first:** every constant, default, price and rate has a source that was actually opened, before any code is written | A source list with URLs and dates in the spec |
| A6 | **One task = one page.** Variants (units, materials, rooms) go in inputs or tabs, not new URLs (NEVER A7) | URL plan reviewed |

## B. Every tool page must have

| # | Element | Rule |
|---|---|---|
| B1 | **The tool first** | It works above the fold on mobile. No login, no popup |
| B2 | **Short intro** | 1–3 sentences: what it does and who it's for. No "In today's world…" |
| B3 | **How we calculate** | The formula, every default, and each default's source (link + "checked <date>"). Editable defaults wherever the value varies |
| B4 | **One worked example** | Real numbers that match the tool's real output, covered by a unit test |
| B5 | **Limits / safety note** | Where money, structure, electrical or health is involved: what the tool can't do, and when to ask a professional |
| B6 | **FAQ: 0–5 questions** | Only real questions (GSC queries, "People also ask") that the page doesn't already answer. Schema = exactly the visible Q&As, or no FAQ schema at all |
| B7 | **No filler sections** | Each section must answer something a user of *this* tool needs. Remove generic "Benefits", "Why use our tool", "Tips" and repeated explanations |
| B8 | **Who made it** | A short visible line, true to what actually happens. For example: "Built by Karan Kumar with AI coding tools; formulas checked against the sources below on <date>". Link to the editorial policy |
| B9 | **Dates** | "Published" and "Last updated". "Last updated" changes **only** for a significant change (content, formula, defaults, sources, structured data, links) and comes with a change note (S7, S8). Never for CSS, UI or refactors |
| B10 | **Title and description** | Honest, about ≤ 60 characters, no "Best", "#1" or "Free!!!" stuffing. Metadata written by AI is reviewed too (S3) |
| B11 | **Related tools** | 2–5 contextual links to genuinely related tools, with descriptive anchors (S12) |
| B12 | **Page weight** (hamara rule) | HTML ≤ 300 KB. Over 400 KB = guard warning |
| B13 | **Feedback** | Keep the "Spotted a wrong number" box, and act on what comes in |

**Length:** there is no target. A page is as long as its tool needs. Google has no preferred word count (S2).

## C. Site-level

| # | Rule |
|---|---|
| C1 | **About page:** current (matches the real catalog), accurate (what Karan does, what the AI does), and with contact details |
| C2 | **Editorial & AI policy page** (for example `/editorial-policy/`): how tools are built (AI coding assistant + owner), how formulas and sources are checked, how errors are fixed, when pages are updated, and that there are no paid placements or ads (for now) |
| C3 | **Homepage:** says what the site is really about. Light (≤ 300 KB HTML). Not a copy of `/tools/` |
| C4 | **One clear identity:** the title, About, homepage and categories all tell the same story |
| C5 | **Schema:** Organization + founder that match About; WebApplication/SoftwareApplication for tools; **no** AggregateRating or Review; FAQPage only if visible; `dateModified` = the real last significant update |
| C6 | **Redirects:** permanent = 301/308 (S9) |
| C7 | **Googlebot is never blocked:** Cloudflare verified bots allowed; tested after every Cloudflare change (NEVER C1) |
| C8 | **CHANGELOG.md:** every SEO-relevant change (pages added or removed, template changes, dates, robots, redirects, Cloudflare settings) with date and commit |
| C9 | **REVIEW_LOG.md:** every AI-written page, number or claim is reviewed by the owner before publishing, and the review is logged |
| C10 | **Search Console:** weekly check (`07_MONITORING_AND_RESPONSE.md`) |

## D. Measurable gates (`npm run seo:guard`, to be built in Phase 1)

| Gate | Check | Level |
|---|---|---|
| G1 | FAQ count per page ≤ 5 | error (after the Phase 2 cleanup; warning until then) |
| G2 | Every FAQPage answer appears in the visible HTML | error |
| G3 | No `AggregateRating` or `Review` schema | error |
| G4 | Sitemap `lastmod` = `route.updated`. If `updated` ≠ `published`, `updateNote` is not empty | error |
| G5 | New indexable routes: ≤ 2 with a `published` date inside any 7-day window after 2026-12-03 | error |
| G6 | Built HTML > 400 KB | warning |
| G7 | Banned phrases: "#1", "most accurate", "100% accurate", "trusted by", "guaranteed accurate", "expert-approved" | error |
| G8 | Numbers next to "typical", "average" or "most people" without a link in the same section | warning (list for owner review) |
| G9 | Every page has exactly one H1, a self-canonical, and `index, follow` (indexable routes) | error |
| G10 | Organization and founder schema match `src/config/site.ts` on every page | error |
