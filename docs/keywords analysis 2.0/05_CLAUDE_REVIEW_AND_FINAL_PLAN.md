# Claude review of the Gemini "keywords analysis 2.0" report, and the final plan

Date: 2026-12-05. Reviewed files 00–04 in this folder, against `docs/keywords analysis/` (Batches 1–9, the SERP reports and the competitor files).

**If this file and files 00–04 disagree, this file wins.**

---

## 1. Is the Gemini report correct?

### Numbers I checked against the source files: correct

| Keyword | Gemini | Source data | Result |
|---|---|---|---|
| asphalt calculator | 22,200 / KD 14 | 22,200 / 14 | ✅ |
| cubic yard calculator | 22,200 / KD 9 | 22,200 / 9 | ✅ |
| concrete volume calculator | 3,600 / KD 5 | 3,600 / 5 | ✅ |
| brick calculator | 5,400 / KD 1 / $2.19 | 5,400 / 1 / $2.19 | ✅ |
| fill dirt calculator | 2,900 / KD 6 | 2,900 / 6 | ✅ |
| dirt calculator | 12,100 / KD 10 | 12,100 / 10. The source notes "SERP **not** checked". | ⚠️ the volume is right, but there is no SERP proof |
| stone calculator | 12,100 / KD 13–14 | 12,100 / 14 | ✅ |
| sand calculator | 8,100 / KD 8 | 8,100 / 8 | ✅ |
| rafter calculator | 5,400 / KD 12 | 5,400 / 12 | ✅ |
| stud calculator | 3,600 / KD 13 | 3,600 / 13 | ✅ |
| shingle roof calculator | 1,300 / KD 10 | 1,300 / 10 | ✅ |
| linear foot calculator | 4,400 / KD 11 | 4,400 / 11 | ✅ |
| reinforcement steel calculator | 4,400 / KD 0 | 4,400 / 0 | ✅ |
| markup calculator | 14,800 / KD 24 / $5.16 | 14,800 / 24 / $5.16 | ✅ |
| drywall calculator | 12,100 / KD 41 | **I couldn't find a row with 12,100** in the source; KD 41 does appear in the SERP note | ❌ the volume is unverified |

The volume and KD figures are copied correctly, except drywall. The SERP summaries I spot-checked ("KD-41 label is misleading", the asphalt "6 of 9" row) match the source wording.

### Where Gemini is right

- **Not a manual penalty:** it was a site-level quality demotion after the November 2026 core update. This matches our `04_WHY_IT_DROPPED.md`.
- **One niche at launch** (construction, earthwork, masonry and framing). This is the strongest point in the report.
- **No copying** of HTML, CSS or text from kkctools.
- **About 12 tools at launch, not 15–20.**
- **"Min 10K primary volume" is the wrong filter.** Gemini's honest answer is correct, and I agree; see section 3.
- **Batches 5–8 (math, text, developer, health) aren't for a new domain.** Big sites hold those results, and health is YMYL.

### What I'm changing

1. **Drywall comes out of Batch 1.** Its volume isn't proven in our files and its KD is 41. It moves to Batch 2 after a live SERP check.
2. **Paint cost comes out of Batch 1.** Its volume is only 590, it needs local prices as user inputs, and it is a cost tool. It moves to Batch 2.
3. **Square footage and markup aren't for launch.** Square footage has 4 giants in its top 10. Markup is off-niche (business). Both come later.
4. **Gemini's "Month 4+: 3–4 tools per week" is too fast.** Keep **at most 2–3 a week** throughout, with never more than 2 in one day. The last site dropped because of speed.
5. **"Position 1–3 means 300–900 clicks a month" is an estimate, not data from our files.** Treat it as a rough guess only.
6. **Dirt and stone:** "dirt calculator 12,100" has no SERP check. Build Fill Dirt around "fill dirt calculator" (SERP-checked) and treat "dirt calculator" as a bonus keyword.
7. **The keyword and SERP files are old.** Before building each tool, check its top 10 live (an incognito Google search is enough). If big sites now hold the top 10, swap the tool for the next one in Batch 2.

---

## 2. FINAL Batch 1: 12 tools for launch day

All in one niche: concrete, earthwork, masonry and framing.

| # | Tool | Main keyword | US vol | KD | Why |
|---|---|---|---|---|---|
| 1 | Concrete Calculator | concrete volume calculator (+ the whole concrete cluster) | 3,600 | 5 | The weakest top 10 in our data |
| 2 | Asphalt Calculator | asphalt calculator | 22,200 | 14 | High volume, weak pages |
| 3 | Cubic Yard Calculator | cubic yard calculator | 22,200 | 9 | High volume. Focus on soil, mulch and gravel so it doesn't overlap Concrete |
| 4 | Fill Dirt Calculator | fill dirt calculator (+ dirt calculator) | 2,900 (+12,100) | 6 | Most top-10 pages have 0 RD |
| 5 | Sand Calculator | sand calculator | 8,100 | 8 | Weak top 10 |
| 6 | Stone / Gravel Calculator | stone calculator (+ rock calculator) | 12,100 | 14 | High volume, mostly small sites |
| 7 | Brick Calculator | brick calculator | 5,400 | 1 | No giants |
| 8 | Rebar Calculator | reinforcement steel calculator | 4,400 | 0 | Junk slots in the top 10 |
| 9 | Rafter Calculator | rafter calculator | 5,400 | 12 | Many 0-RD pages |
| 10 | Stud Calculator | stud calculator | 3,600 | 13 | Many 0-RD pages |
| 11 | Shingle / Roofing Calculator | shingle roof calculator | 1,300 | 10 | Large cluster, no giants |
| 12 | Linear Foot Calculator | linear foot calculator | 4,400 | 11 | Weak top 10. Our own GSC shows demand |

**Pages at launch:** these 12 tools plus 5 trust pages (About with the owner's real name and photo, Editorial policy, Contact, Privacy, Terms), and the homepage and a tools list. That makes about 19 URLs.

**Batch 2** comes after launch, at 2–3 a week, each after a live SERP check:
- drywall;
- paint (prices as user input);
- concrete slab cost (prices as user input);
- paver, mulch, gravel, cinder block, retaining wall, deck and fence;
- then the epoxy, 3D-print and CNC tools from Gemini's file 02, since those competitor files show no or few giants.

**Don't build early:** everything in Gemini's file 04 blacklist, plus all health, tax, loan and finance tools (YMYL).

---

## 3. "Only target 10K+ volume?": my honest answer

**No.** Gemini is right here:
- Most 10K+ keywords in our data have Calculator.net, Omni, timeanddate, CDC or NIH in the top 10. A new domain sits at position 40–60 there and gets almost no clicks. That is exactly what happened on kkctools: 800–900 impressions a day, very few clicks.
- **The right filter:** KD ≤ 15, **a weak top 10** (few or no giants, many pages with 0–10 RD), and **cluster volume** that is high, even if the main keyword is 3–5K.
- The batch above already includes the 10K+ tools that are winnable: asphalt, cubic yard and stone.

---

## 4. New-site rules (from our own `docs/seo-safety-kkctools/01_NEVER_DO.md`)

1. **Speed:**
   - Launch the 12 tools and the trust pages.
   - Weeks 1–2: no new tools.
   - After that, at most 2–3 tools a week, and never more than 2 in a day.
2. **Content:**
   - Lead with the answer and a worked example.
   - The formula with its source.
   - At most 5 FAQs.
   - No generic "Benefits" or "Why use us" sections.
   - No unsourced "typical" prices: prices are user inputs.
3. **Dates:** only change "Last updated" when the content really changes.
4. **No fake signals:** no ratings schema, no "#1" or "most accurate" claims, no fake author.
5. **Be honest about AI:**
   - The About page says who writes the specs and which AI tools build the code and text.
   - The owner reads every page before it goes live.
6. **Templates:** each tool page needs something real of its own, such as a diagram, a worked example for that material, or that material's own waste factor. Pages that differ only by keyword are what hurt us.
7. **Copy the guard, not the content:** bring `scripts/seo-guard.mjs` (FAQ ≤ 5, no rating schema, date checks, a cadence gate) into the new project from day one.
8. **Don't link the two sites to each other, and don't copy text from kkctools.** Write each page fresh.

---

## 5. kkctools.com: what happens to it?

- **Don't delete it, don't noindex it and don't redirect it.** Leave it live and frozen. It may recover after the December core update.
- **It has one open issue.** In commit `seo-fix-5`, the answer box at the top of 42 pages was removed, along with its worked example ("1,000 characters is about 175 words", "1 cubic foot = 7.48 gallons", and others). That was useful content, not filler.
  - Restore it: `git checkout HEAD~1 -- src/app src/lib/routes.ts`
  - Then run `npm run verify`, commit and deploy.
  - **Do this before the freeze.**
- If both sites end up ranking for the same keyword, that's fine. Their text is different, and Google treats them as two separate sites.
