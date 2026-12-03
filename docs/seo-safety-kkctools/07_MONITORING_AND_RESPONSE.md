# 07 — Monitoring and response

> **Seedhi baat:**
> - Har hafte 15 minute Search Console dekho. Har mahine 30 minute links aur indexing.
> - Koi bhi drop dikhe to pehle §2 ki technical checks karo (5 minute). Uske baad hi content ke baare me socho.
> - Core update ke dauraan: ruko, log karo, aur update khatam hone ke 7 din baad data dekho (S5).
>
> Sources S1–S20 are listed in `01_NEVER_DO.md`.

---

## 1. Weekly routine (every Monday, 15 minutes)

1. **Google Search Status Dashboard** (S13): is a core or spam update running? Note it in `CHANGELOG.md`.
2. **GSC → Performance**, last 28 days vs the previous period:
   - total impressions, clicks, average position;
   - the top 10 pages: did any fall by more than 50%?
3. **GSC → Indexing → Pages:** indexed count; jumps in "Crawled – currently not indexed", "Blocked due to access forbidden (403)" or "Excluded by noindex".
4. **GSC → Security & Manual actions:** still "No issues detected"?
5. **Write one line in `CHANGELOG.md`**: date, impressions/clicks for the week, anything unusual.

## 2. Drop response: technical checks first (5–15 minutes)

Do these **in order** whenever impressions drop by more than 50% in a few days.

1. **Manual actions and Security issues** (GSC). If anything is listed, go to §5.
2. **Crawl stats** (GSC → Settings → Crawl stats → Open report):
   - "By response": a jump in 403, 5xx or "other" errors?
   - "Host status": any red marks for robots.txt fetch, DNS or server connectivity?
3. **URL Inspection → Test live URL** on the homepage and one top tool page:
   - "URL is available to Google" = fine;
   - "Blocked", "403", or a challenge page in the screenshot = blocked.
4. **Cloudflare dashboard** (zone kkctools.com):
   - Security → Bots: is **Bot Fight Mode** on? If yes, turn it off, or add a WAF skip rule for verified bots.
   - AI Crawl Control / "Block AI bots": is **"AI Training = Block"** set in a way that also catches search crawlers (S19)? Control AI training through our own `robots.txt` instead (it already allows the AI bots).
   - Security → Events, filtered by user agent "Googlebot": any Blocked or Managed Challenge entries?
   - Any WAF custom rules, rate limiting, or "I'm Under Attack" mode?
5. **Live checks:**
   - `https://www.kkctools.com/robots.txt` has no `Disallow: /`.
   - View source of 2 top pages: `index, follow`, and a canonical pointing to itself.
6. **Last deploy:** did it change `robots`, `noindex`, canonicals, redirects or `wrangler.jsonc`? (`CHANGELOG.md`, `git log`.)

**If any of these is broken:** fix it, test the live URL again, and log it. Technical problems usually recover within days to weeks after the fix.

## 3. When was the drop, and what does the date mean?

| Drop started | Likely cause | Go to |
|---|---|---|
| During a core update, or on its last day | Site-level quality reassessment | §4 |
| During a spam update | Scaled, thin or AI pages; links | §4, plus `01_NEVER_DO.md` A1–A9, D1–D6 |
| The day of a Cloudflare or settings change | A technical block | §2 |
| The day of a deploy | Something in that deploy | §2.6 |
| One page only | That page: competition, intent change, a broken page | Fix that page |
| None of these | Seasonality or a market change (S6) | Compare with last year (once there is data) |

## 4. Core update protocol

**Before the rollout:**

- Keep publishing at the normal slow cadence.
- Finish the open Phase 1 fixes.

**During the rollout (usually about 2 weeks):**

- **No** site-wide structural changes: mass noindex, deletions, URL or template changes (NEVER E4).
- Small, logged quality fixes (Phase 2 batches) are fine.
- Don't react to daily swings.

**After the rollout ends:** wait **7 full days** (S5). Then:

1. GSC → Performance → Compare: the **4 weeks before** the rollout start vs the **7 days after** it ended (or 2 weeks after vs 2 weeks before).
2. **Pages** tab: sort by the impressions difference. Which pages and which categories rose or fell?
3. **Queries** tab: did we lose head terms (positions 40–80) or the long tail?
4. Write the result into `CHANGELOG.md` and the Phase 3 decision in `06_FIX_PLAN.md`.

**Recovery expectations:**

- Google says recovery can take "several months", sometimes until the next core update (S5).
- Changes made right before an update usually don't count for that update (S14).

## 5. Manual action protocol

1. Read the exact reason in GSC → Manual actions, and which pages it covers.
2. Fix **every** affected page, not just a sample.
3. Write the reconsideration request:
   - what was wrong;
   - what we changed (with examples);
   - what stops it from happening again (`seo:guard`, `09_PUBLISH_GATE_CHECKLIST.md`).
4. Log it in `CHANGELOG.md`.
5. **Never** move to a new domain instead (NEVER E1).

## 6. Monthly (first Monday, 30 minutes)

- **Semrush → Backlink Analytics → kkctools.com:** new referring domains, junk spikes, anchors (`08_BACKLINK_SAFETY.md`).
- **GSC → Core Web Vitals (mobile):** any "Poor" URLs?
- **GSC → Links:** top linked pages and top linking sites. Is anything odd?
- Run `npm run seo:guard` on the current build. Are all gates green?
- Review `REVIEW_LOG.md`: was every page published this month reviewed?

## 7. Trigger → action

| Trigger | Action |
|---|---|
| Impressions −50% in ≤ 7 days | §2 now, then §3 |
| "Blocked due to access forbidden (403)" > 0 in Indexing | §2.4 Cloudflare now |
| A manual action appears | §5; stop all other work |
| A core update is announced | Note it; finish small fixes; no structural changes until it ends + 7 days |
| One page loses > 70% while others are stable | Check that page: live test, content, competitor SERP |
| A new page gets 0 impressions after 4 weeks | Value test (A2). Improve, merge, or noindex at the next Phase 3 review |
| `seo:guard` fails | Don't deploy until it's fixed |
