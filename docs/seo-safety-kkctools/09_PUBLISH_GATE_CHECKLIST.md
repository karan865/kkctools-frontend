# 09 — Publish gate checklists (copy, paste, tick)

> **Seedhi baat:** koi bhi naya tool banane, page publish karne, purana page edit karne ya SEO code deploy karne se pehle yahan ka sahi checklist copy karo aur har box tick karo. Ek bhi box khaali hai to kaam aage nahi badhega. Ye checklist Antigravity prompts me bhi daalni hai.

---

## 1. Before building a new tool (spec stage)

```
[ ] Freeze is lifted (fix plan Phase 3 done) — otherwise STOP
[ ] Cadence: ≤ 2 new indexable pages this week (≤ 4 after 3 Mar 2027); ≤ 3 today
[ ] Category is on the focus list (02_MUST_DO A3)
[ ] Real demand: query in GSC or Semrush (paste the numbers)
[ ] Value gap written (1–3 lines): what we do that the top 3 results don't
[ ] Not a variant of an existing page (unit, material, room, city) — else add it as an input or tab
[ ] Source list: every constant, default, price and rate has a URL that was opened, with the date
[ ] No unsourced "typical" number planned; unknown values become user inputs
```

## 2. Before publishing a page

```
[ ] Tool works above the fold on mobile; no login or popup
[ ] Intro is 1–3 sentences, no filler
[ ] "How we calculate": formula + every default + its source link + "checked <date>"
[ ] Worked example matches the real tool output (unit test exists)
[ ] Limits / safety note where money, structure, electrical or health is involved
[ ] FAQ ≤ 5, only real questions not answered elsewhere on the page; schema = visible
[ ] No generic sections ("Benefits", "Why use our tool", repeated explanations)
[ ] Structure fits this tool (not the same heading list as every other page)
[ ] Who-made-it line is true; link to the editorial policy
[ ] Title ≈ ≤ 60 chars, honest; meta description reviewed by a human
[ ] 2–5 related-tool links with descriptive anchors
[ ] Schema: no rating or review; FAQ only if visible; dateModified = published
[ ] RouteDefinition: published = today, updated = today, updateNote = "First published"
[ ] Owner has read the whole page and checked the numbers → REVIEW_LOG.md entry
[ ] npm run verify and npm run seo:guard pass
[ ] CHANGELOG.md entry
```

## 3. Before editing an existing page

```
[ ] Is this a significant change? (main content, formula, defaults, sources, structured data, links)
    YES → set updated = today + updateNote ("Added sourced labour rate; removed 6 FAQs")
    NO (CSS, UI, refactor, typo, header/footer) → DO NOT touch updated
[ ] FAQ count still ≤ 5; schema still = visible
[ ] Any new number has a source that was opened
[ ] Owner reviewed the changed text → REVIEW_LOG.md
[ ] Not during a core update rollout, if this is a site-wide template change (NEVER E4)
[ ] CHANGELOG.md entry
```

## 4. Before deploying SEO-related code

SEO-related code includes robots, sitemap, canonicals, redirects, `wrangler.jsonc`, Cloudflare settings, layout, schema builders and `routes.ts`.

```
[ ] npm run verify and npm run seo:guard pass (run from PowerShell)
[ ] Built HTML of 3 sample pages: index, follow + self-canonical + exactly 1 H1
[ ] sitemap.xml lists only indexable, canonical, 200 URLs; lastmod = route.updated
[ ] robots.txt unchanged, or the change is intended and logged
[ ] No new 302/307 for permanent moves (use 301/308)
[ ] After deploy: GSC URL Inspection → Test live URL on home + 1 tool = "available to Google"
[ ] After any Cloudflare change: the same live test + check Security Events for Googlebot
[ ] Not during a core update rollout, if it changes many pages at once
[ ] CHANGELOG.md entry with the commit hash
```
