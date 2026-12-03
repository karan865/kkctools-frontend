# SEO Safety for kkctools.com: kya hua, kyun hua, ab kya karna hai

**Date:** 3 Dec 2026. **Status:** documents only; nothing implemented yet.

This folder answers the owner's questions:

1. Google policy ke hisaab se kya kabhi nahi karna hai.
2. Site me kya kami hai, aur kya badalna padega.
3. Impressions kyun gaye.
4. Isi domain par kaam karein ya naya domain lein, aur impressions wapas aayenge ya nahi.

It mirrors `docs/seo-safety-mrmatch/`, adapted to kkctools.

---

## Seedhi baat (owner ke liye)

- **Kya hua:**

  | Date | Impressions | Note |
  |---|---:|---|
  | 23 Nov | 695 | |
  | 24 Nov | 88 | |
  | 25 Nov | 10 | Sirf homepage, position 72 |

  24 Nov 06:03 PST par **Google ka November 2026 core update complete hua** tha. Drop usi din aaya.

- **⚠️ Meri pichhli galti ka sudhaar:** maine 29 Nov ko kaha tha ki December core update 24 Nov ko shuru ho gaya. **Ye galat tha.** Google ne 24 Nov ko December update sirf *pre-announce* kiya tha ("scheduled to be released in December 2026"). 3 Dec tak wo shuru nahi hua.

- **Penalty hai kya?**
  - Manual penalty ka koi sabut nahi hai. GSC me check karna baaki hai (owner check O1).
  - Site index me hai, bas bahut neeche rank ho rahi hai.
  - Ye **algorithmic demotion** lagta hai: Google ne poori site ki quality dobara aanki.

- **Asli nuksaan kitna?**
  - 8–24 Nov me **sirf 7 clicks** aaye.
  - Wo 800–900 impressions zyaadatar position 35–60 (results ke pages 4–6) ke the.
  - Matlab site ne abhi kamaana shuru hi kiya tha. Google test kar raha tha, aur update ke end me site test me fail hui.

- **Wajah (hamara analysis; Google kisi site ke liye wajah confirm nahi karta):**
  1. **17 din me 128 pages, 10 alag topics.** Ye "scaled content" jaisa pattern hai. Sirf 24–25 Nov ko 35 pages bane.
  2. **Har page same AI template:**
     - 117 pages par FAQ, kul **1,191 sawaal** (median 11 per page);
     - median **2,363 words** ek chhote calculator ke around;
     - 106 pages par same headings.
     
     Nov update me GSQi ne bilkul aisi sites girte dekhi: stacked AI FAQs aur page ke neeche AI fluff.
  3. **"Who / how" kamzor aur galat:**
     - About page purana hai ("mostly construction");
     - AI ka zikr nahi hai;
     - About kehta hai Karan har calculator ka code khud likhte hain.
  4. **Dates aage badhayi gayi:** 58 pages ki "Last updated" date publish ke baad badhi. 18 pages ki 25 Nov ko, ek aise commit me jo zyaadatar CSS tha.
  5. **Chhoti cheezein:**
     - 2 pages par FAQ schema ke jawab page par dikhte nahi;
     - bina source ke "typical" prices (jaise paint pro rate);
     - 307 redirects;
     - 1.19 MB homepage;
     - low-quality paste aur bookmark backlinks.

- **Isi domain par ya naya domain? → kkctools.com par hi raho aur ise theek karo.**
  - Naya domain + wahi tools = wahi signals.
  - Mueller (2022) ne ek aisi site ke baare me kaha: "that hints very much at a bigger quality issue".
  - GSQi (Nov 2026): "changing domains will not magically fix a huge drop".
  - Poori comparison: `05_DOMAIN_DECISION.md`.

- **Impressions wapas aayenge?**
  - Guarantee koi nahi de sakta.
  - Core update ka demotion permanent nahi hota. Google kehta hai sudhaar ke baad recovery me "several months" lag sakte hain, aksar agle core update tak.
  - December update shayad bahut jaldi hai. Asli fixes ka asar uske baad wale update par dikhega.

- **Aaj se:** **naye tools band (freeze).** Pehle Phase 0 (owner checks), phir Phase 1 (false signals hatao), phir Phase 2 (content saaf, 10 pages per week).

## Files

| File | What it is |
|---|---|
| `01_NEVER_DO.md` | **The rules file.** 34 practices never to do, each with its Google source and whether kkctools did it |
| `02_MUST_DO.md` | What every new tool, every page and the whole site must have; measurable gates G1–G10 |
| `03_AUDIT_2026-12-03.md` | Deep scan of all 128 live pages: GSC baseline, findings F1–F14 with evidence and severity, what's good, owner checks |
| `04_WHY_IT_DROPPED.md` | Timeline and every possible cause checked (H1–H9), with the correction about the December update |
| `05_DOMAIN_DECISION.md` | Stay vs new domain vs a separate project; recovery scenarios |
| `06_FIX_PLAN.md` | Phases 0–5: what to do, in which order, and what not to do now |
| `07_MONITORING_AND_RESPONSE.md` | Weekly and monthly routine, drop checklist (Cloudflare, crawl stats), core update and manual action protocols |
| `08_BACKLINK_SAFETY.md` | kkctools link rules: stop, start, keep (full rules in `docs/seo-safety-mrmatch/06_BACKLINK_SAFETY.md`) |
| `09_PUBLISH_GATE_CHECKLIST.md` | Copy-paste checklists before building, publishing, editing and deploying |
| `CHANGELOG.md` | SEO-relevant history since launch (pre-filled from git and GSC); log every change from now on |
| `REVIEW_LOG.md` | Owner questions Q1–Q5, page review log, unsourced numbers list |
| `prompts/ANTIGRAVITY_SEO_RECOVERY_PROMPT.md` | Antigravity prompt for Phases A–D, with STOP points for owner review |

## Order of work

1. **Owner, today (no code):**
   - Run owner checks O1–O6 (`03_AUDIT_2026-12-03.md` §5, steps in `07_MONITORING_AND_RESPONSE.md` §2): manual actions, crawl stats, URL Inspection, indexing, Cloudflare bot settings, Core Web Vitals.
   - Answer Q1–Q5 in `REVIEW_LOG.md`.
   - Pause all Batch build prompts.
2. **Antigravity Phase A:** `seo:guard` baseline. It changes nothing on the site.
3. **Antigravity Phase B1:**
   - FAQ schema fix on 2 pages;
   - date model (owner decides which dates stay);
   - list of unsourced numbers (owner decides the fix).
4. **Antigravity Phase B2:** honest About page + new `/editorial-policy/`, after Q1–Q5.
5. **Antigravity Phase C:** cleanup pilot on 5 top pages, then ~10 pages a week.
6. **December core update:**
   - Phase C may continue during the rollout.
   - **No** mass noindex, deletions or URL changes until the rollout ends + 7 days.
7. **Phase 3, data review (owner):** decide the site focus; value-test every page; review the writing and developer tools first.
8. **Phase D + Cloudflare redirect rule:** page weight, home vs /tools/, 307 → 301.
9. **Ongoing:** slow cadence (≤ 2 new pages a week), real links only, weekly monitoring.

## What I still need from the owner

- Screenshots or numbers from checks **O1–O6**. These confirm or rule out a penalty and a Cloudflare block.
- Answers to **Q1–Q5** in `REVIEW_LOG.md`.
- The GSC **Indexing → Pages** count (indexed vs not indexed) today, and a rough number for 20 Nov if GSC shows it.

## Main sources (read 29 Nov – 3 Dec 2026)

- Google: Spam policies: https://developers.google.com/search/docs/essentials/spam-policies
- Google: Creating helpful, reliable, people-first content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Google: Guidance on using generative AI content: https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
- Google: Core updates: https://developers.google.com/search/updates/core-updates
- Google Search Status Dashboard: https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history
- GSQi, November 2026 core update case studies: https://www.gsqi.com/marketing-blog/twas-the-core-before-core-google-november-2026-core-update-analysis-case-studies/
- Search Engine Roundtable, Mueller on a domain switch that didn't fix quality: https://www.seroundtable.com/site-quality-google-ranking-migration-33100.html

The full list (S1–S20) is at the end of `01_NEVER_DO.md`.
