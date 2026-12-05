# 00 — Astro Static Architecture, Folder Structure & Technical SEO Blueprint

> **Project Codebase Target:** Brand-new standalone Astro 5 repository (`kkctools-website-2.0` — new domain, new codebase, **zero copy-paste** from `kkctools.com`).
> **Architecture:** 100% Static Frontend (`output: 'static'`) + **Preact Interactive Islands** + Cloudflare Workers Static Assets (Zero Backend, Zero Database, Zero Network Calls in Tool Logic).
> **Governing Policy:** Built strictly from `docs/keywords analysis 2.0/05_CLAUDE_REVIEW_AND_FINAL_PLAN.md` and `docs/seo-safety-kkctools/01_NEVER_DO.md` + `02_MUST_DO.md`.
> **Created:** 2026-12-05

---

## 1. Why Astro 5 Static + Preact Islands Beats Next.js (Fixing v1's Technical Weaknesses)

In `kkctools.com` (v1), Next.js App Router static export shipped **1,188 KB HTML on the homepage** (692 KB RSC JSON payload + 308 KB inline SVGs) and **380–629 KB** on tool pages, plus forced hydration on text sections.

Switching to **Astro 5 (`output: 'static'`) + Preact Islands** solves every performance and bloat issue structurally:

| Layer | kkctools v1 (Next.js Export) | Website 2.0 (Astro 5 Static + Preact) | SEO & CWV Benefit |
|---|---|---|---|
| **Static Page HTML** | React + huge RSC payload (`1.19 MB` home) | Pure semantic HTML, **0 KB JS** on Home, Tools Index, About, Editorial, Contact, Privacy, Terms | Target **15–45 KB HTML**; instant LCP & FCP |
| **Interactive Tool** | Full React page hydration | **Single Preact Island** (`client:load`, ~3 KB runtime vs React 45 KB) | Fast INP (< 50 ms) on mobile devices |
| **Prose / Tables / FAQ / Schema** | Inside React component tree | Pure `.astro` components (zero client JS shipped!) | Zero hydration overhead, super clean DOM |
| **SVG Artwork** | 300+ inline SVGs repeated in HTML | External `<svg>` sprite / crisp `1.5px` stroke icons + 1 interactive blueprint SVG inside the tool island | Eliminates HTML bloat completely |
| **Redirects (307 → 301)** | Cloudflare default `307` on trailing slash | Astro `trailingSlash: 'always'` + Cloudflare Bulk/Single **301** Redirect Rule | Clean permanent canonicals (fixes v1 Finding F9) |
| **SEO Enforcement** | Added late after Nov 24 drop | `scripts/seo-guard.mjs` + `scripts/verify.mjs` active from **Commit #1** (incl. **G5 Cadence Gate**) | Impossible to accidentally deploy > 3 tools/week or > 5 FAQs |

---

## 2. Allowed Tech Stack & Minimal Dependencies

Keep dependencies ultra-minimal and auditable:
- **Core Framework:** `astro` (latest stable when the project is scaffolded: 5.x or newer, `output: 'static'`), `@astrojs/preact`, `preact`. Check the Astro upgrade notes on day 1 rather than pinning a version from this doc.
- **Fonts (Zero Network / Self-Hosted):** `@fontsource-variable/space-grotesk`, `@fontsource-variable/inter`, `@fontsource-variable/jetbrains-mono`
- **Dev / Testing / Verification:** `typescript` (strict), `vitest`, `eslint`, `prettier`, `cheerio` (for `seo-audit` & `seo-guard` HTML validation), `wrangler` (Cloudflare deploy)
- **CSS:** Plain CSS (`tokens.css`, `global.css`) + Astro Scoped `<style>` + CSS Modules (`.module.css`) for Preact islands. **No Tailwind, no heavy UI component libraries, no external CDN fonts/scripts.**
- **Zero Backend / Zero Network Calls:** Every calculation engine runs 100% locally in the browser. Zero `fetch`, `XMLHttpRequest`, `sendBeacon`, `WebSocket`, or third-party trackers.

---

## 3. Complete Astro Project Folder Structure

When creating the brand-new Astro project repository, use this exact layout:

```text
new-construction-calculators/           # Brand-new standalone Git repo (NOT inside 5.kkctools!)
├── astro.config.mjs                    # output: 'static', trailingSlash: 'always', build.format: 'directory'
├── wrangler.jsonc                      # Cloudflare Workers Static Assets (directory: './dist', not_found_handling: '404-page')
├── package.json                        # verify pipeline: check, test, check:no-network, build, seo:audit, seo:guard
├── tsconfig.json                       # strict: true, path aliases (@/lib, @/data, @/components)
├── vitest.config.ts                    # unit test config for all src/lib/engines/*.test.ts
├── docs/
│   ├── REVIEW_LOG.md                   # Human owner review sign-off for EVERY page & source before deploy
│   ├── CHANGELOG.md                    # Every SEO/content/route/Cloudflare change logged with commit & date
│   └── PUBLISH_GATE_CHECKLIST.md       # Mandatory checklist before any new tool goes live
├── public/
│   ├── robots.txt                      # Allow all crawlers + explicit Sitemap URL
│   ├── favicon.svg                     # Brand SVG icon
│   ├── icons/sprite.svg                # Shared 1.5px stroke engineering icon sprite (zero inline SVG bloat)
│   └── images/
│       └── founder.webp                # Real founder photo for /about/ (honest E-E-A-T trust signal)
├── scripts/
│   ├── verify.mjs                      # Master gate: astro check -> lint -> test -> check:no-network -> build -> seo:audit -> seo:guard
│   ├── check-no-network.mjs            # Scans src/lib/ and src/components/islands/ — fails on fetch/XHR/WebSocket/beacon
│   ├── seo-audit.mjs                   # Checks H1 count, canonical, meta lengths, robots, 404.html, HTML size <= 150 KB
│   └── seo-guard.mjs                   # Ports ALL v1 gates G1–G11 + strict G5 Cadence Gate (<= 3 routes / 7 days after launch)
├── src/
│   ├── config/
│   │   └── site.ts                     # SITE_URL, BRAND_NAME, FOUNDER (real name, bio, email), EDITORIAL_DISCLOSURE
│   ├── data/
│   │   ├── routes.ts                   # Single source of truth: path, title, description, published, updated, updateNote, faqs (<=5)
│   │   ├── catalog.ts                  # Tool registry: slug, category, shortSummary, iconId, featured, launchBatch
│   │   └── sources.ts                  # Typed source registry: id, title, publisher, url, checkedDate (every constant cites an ID!)
│   ├── styles/
│   │   ├── tokens.css                  # Brand-new "Drafting Table" light & dark tokens (NO #EBE4D6 beige!)
│   │   └── global.css                  # Typography, prose, tables, print job-sheet styles, accessibility focus rings
│   ├── lib/
│   │   ├── units.ts                    # Shared precision unit conversion (ft/in/yd/m/cm/mm) — converts typed values seamlessly!
│   │   ├── storage.ts                  # Safe localStorage wrapper (saved job items / unit preference)
│   │   └── engines/                    # Pure 0-dependency TypeScript math engines + Vitest unit tests
│   │       ├── concrete-engine.ts
│   │       ├── concrete-engine.test.ts
│   │       ├── asphalt-engine.ts
│   │       ├── asphalt-engine.test.ts
│   │       ├── cubic-yard-engine.ts
│   │       ├── cubic-yard-engine.test.ts
│   │       ├── fill-dirt-engine.ts
│   │       ├── fill-dirt-engine.test.ts
│   │       ├── sand-engine.ts
│   │       ├── sand-engine.test.ts
│   │       ├── stone-engine.ts
│   │       ├── stone-engine.test.ts
│   │       ├── brick-engine.ts
│   │       ├── brick-engine.test.ts
│   │       ├── rebar-engine.ts
│   │       ├── rebar-engine.test.ts
│   │       ├── rafter-engine.ts
│   │       ├── rafter-engine.test.ts
│   │       ├── stud-engine.ts
│   │       ├── stud-engine.test.ts
│   │       ├── shingle-engine.ts
│   │       ├── shingle-engine.test.ts
│   │       ├── linear-foot-engine.ts
│   │       └── linear-foot-engine.test.ts
│   ├── components/
│   │   ├── astro/                      # Zero-JS static layout & UI components
│   │   │   ├── Header.astro            # Sticky clean top bar + category nav + Search trigger (/) + Theme toggle
│   │   │   ├── Footer.astro            # Structured 4-column footer (Categories, Popular Tools, Company & Policy, Contact)
│   │   │   ├── Breadcrumbs.astro       # Semantic breadcrumbs + BreadcrumbList JSON-LD
│   │   │   ├── AdSlot.astro            # Inert 0-CLS placeholder (renders nothing unless PUBLIC_ADS_ENABLED=true)
│   │   │   ├── WorkedExample.astro     # Highlighted real-numbers example box (verified against engine unit test!)
│   │   │   ├── MethodAndSources.astro  # Formula, defaults, cited links (URL + checkedDate) & safety/code limits
│   │   │   ├── ReferenceTable.astro    # Clean responsive data table (thickness, pitch chart, rebar weights, etc.)
│   │   │   ├── FaqSection.astro        # 0–5 real Q&As + exact-match FAQPage JSON-LD (never mismatches visible DOM!)
│   │   │   ├── RelatedTools.astro      # 2–4 contextual cross-links with descriptive anchor text
│   │   │   └── PageTrustFooter.astro   # Honest MadeBy (Karan Kumar + AI disclosure link), LastUpdated & Report Error link
│   │   ├── seo/
│   │   │   ├── BaseHead.astro          # Title, meta, self-canonical, OG/Twitter, Organization + WebApplication JSON-LD
│   │   │   └── JsonLd.astro            # Safe JSON-LD script injector
│   │   └── islands/                    # Preact client islands (client:load ONLY on interactive tool & search modal)
│   │       ├── ToolSearch.tsx          # Lightweight `/` keyboard catalog search (loaded client:idle on Home & /tools/)
│   │       ├── shared/                 # Reusable accessible Preact calculator UI primitives
│   │       │   ├── CalcWorkspace.tsx   # Split-screen layout: Inputs left, Sticky Result + SVG Preview right
│   │       │   ├── UnitNumberInput.tsx # Number input + inline unit pill (auto-converts typed number on unit switch!)
│   │       │   ├── HeroResultCard.tsx  # Primary answer display + secondary metrics + Copy & Print Job Sheet buttons
│   │       │   └── CostOptionalBox.tsx # Empty user-input local unit/labor cost calculator (NEVER unsourced defaults!)
│   │       ├── ConcreteCalculator.tsx  # + Live SVG slab/footing/Sonotube/post-hole preview
│   │       ├── AsphaltCalculator.tsx   # + Live SVG driveway/lot cross-section preview
│   │       ├── CubicYardCalculator.tsx # + Live SVG prism/cylinder/slope preview
│   │       ├── FillDirtCalculator.tsx  # + Live SVG loose vs compacted fill preview
│   │       ├── SandCalculator.tsx      # + Live SVG bedding layer preview
│   │       ├── StoneCalculator.tsx     # + Live SVG aggregate layer preview
│   │       ├── BrickCalculator.tsx     # + Live SVG running-bond wall preview (shows openings)
│   │       ├── RebarCalculator.tsx     # + Live SVG rebar mat grid preview (bars + edge cover!)
│   │       ├── RafterCalculator.tsx    # + Live SVG roof triangle (rise, run, overhang, plumb/seat cuts!)
│   │       ├── StudCalculator.tsx      # + Live SVG framing elevation (16"/24" OC + window/door kings/jacks!)
│   │       ├── ShingleCalculator.tsx   # + Live SVG gable/hip roof plane + pitch multiplier preview
│   │       └── LinearFootCalculator.tsx# + Live SVG board run / width-conversion preview
│   └── pages/                          # Exact 19 indexable routes at Launch + 404 + sitemap.xml.ts
│       ├── index.astro                 # Homepage (/)
│       ├── tools.astro                 # Full Tool Directory (/tools/)
│       ├── about.astro                 # About Karan Kumar + AI workflow + photo (/about/)
│       ├── editorial-policy.astro      # How tools & formulas are built, tested & corrected (/editorial-policy/)
│       ├── contact.astro               # Contact & calculation error reporting (/contact/)
│       ├── privacy-policy.astro        # Honest static-site privacy policy (/privacy-policy/)
│       ├── terms.astro                 # Terms of use & engineering disclaimer (/terms/)
│       ├── 404.astro                   # Custom 404 (noindex, nofollow)
│       ├── sitemap.xml.ts              # Dynamic static endpoint generated from routes.ts (lastmod = route.updated)
│       ├── concrete-calculator.astro
│       ├── asphalt-calculator.astro
│       ├── cubic-yard-calculator.astro
│       ├── fill-dirt-calculator.astro
│       ├── sand-calculator.astro
│       ├── stone-calculator.astro
│       ├── brick-calculator.astro
│       ├── rebar-calculator.astro
│       ├── rafter-calculator.astro
│       ├── stud-calculator.astro
│       ├── shingle-calculator.astro
│       └── linear-foot-calculator.astro
```

---

## 4. Exact Core Configurations

### A. `astro.config.mjs`
```js
import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import { SITE_URL } from './src/config/site';

export default defineConfig({
  site: SITE_URL, // e.g. 'https://www.<newdomain>.com'
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory', // Outputs dist/<slug>/index.html cleanly
  },
  integrations: [preact()],
  compressHTML: true,
});
```

### B. `wrangler.jsonc` + Cloudflare 301 Redirect Fix
```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "construction-calc-v2",
  "compatibility_date": "2026-12-01",
  "assets": {
    "directory": "./dist",
    "html_handling": "auto-trailing-slash",
    "not_found_handling": "404-page"
  }
}
```
**CRITICAL FIX from v1 Audit Finding F9 (`03_AUDIT_2026-12-03.md`):**
Cloudflare's built-in `auto-trailing-slash` returns **307 Temporary Redirect** for `/concrete-calculator` → `/concrete-calculator/` and `/index.html` → `/`.
Redirect Rules run at the edge before the Worker, so a 301 rule wins over the asset handler's 307. They need the site on a **custom domain in your Cloudflare zone**; they don't apply on `*.workers.dev`. In Cloudflare Dashboard (**Rules → Redirect Rules**), add these two zone-level rules on Day 1:
- **Rule 1 (`Trailing slash 301`):** When URI path does NOT end with `/`, does NOT contain `.` (skips `.css`, `.js`, `.svg`, `.xml`, `.txt`), redirect **301 Permanent** to `concat(http.request.uri.path, "/")`.
- **Rule 2 (`index.html 301`):** When URI path ends with `/index.html`, redirect **301 Permanent** to path without `index.html`.
- **Bot Settings Check (Finding F13):** Ensure Cloudflare **Bot Fight Mode** is OFF (or verified search bots skip rule active), and **"AI Training = Block"** does NOT block Googlebot. Always run **GSC → URL Inspection → Test Live URL** on Day 1!

### C. `src/data/routes.ts` — Strict Anti-Penalty Schema
Every route MUST declare:
```ts
export interface FaqItem {
  question: string;
  answer: string; // Plain text with curly apostrophe (’) — rendered identically in DOM & JSON-LD
}

export interface RouteMeta {
  path: `/${string}/` | '/';
  title: string;           // <= 60 chars, honest, no "#1", "Best", "100% accurate"
  description: string;     // 120–158 chars
  published: string;       // YYYY-MM-DD (NEVER changed after publish)
  updated: string;         // YYYY-MM-DD (ONLY updated for real content/formula/source changes!)
  updateNote: string;      // Required if updated !== published
  type: 'home' | 'directory' | 'tool' | 'trust';
  indexable: boolean;
  faqs?: readonly FaqItem[]; // Max 5 enforced at type/guard level!
}
```

### D. `src/data/sources.ts` — Zero Unsourced Numbers Rule
Every constant, bag yield, material density, rebar bar weight, and framing rule in `src/lib/engines/` MUST reference an entry in `src/data/sources.ts` with a real URL that the owner or reviewer actually opened:
```ts
export interface VerifiedSource {
  id: string;
  label: string;       // e.g. "ACI 318 / ASTM A615 Standard Rebar Size & Weight Chart"
  publisher: string;
  url: string;         // MUST be a real https:// URL opened & verified
  checkedDate: string; // YYYY-MM-DD
}
```
> **Rule:** If no verified source URL exists for a price, rate, or local assumption (such as $/yd³ of ready-mix concrete or $/gallon of paint), **DO NOT put a default number in code or copy**. Provide an empty optional user input box (`CostOptionalBox.tsx`) that calculates cost ONLY when the user enters their local price.

---

## 5. Automated Day-1 Verification Gates (`npm run verify`)

Port `scripts/seo-guard.mjs` and `scripts/verify.mjs` from `kkctools` **on Day 1** (`05_CLAUDE_REVIEW_AND_FINAL_PLAN.md` §4 Rule 7):

| Step | Script | Pass Condition |
|---|---|---|
| 1 | `astro check` | 0 TypeScript / Astro template errors |
| 2 | `eslint` | 0 lint errors |
| 3 | `vitest run` | 100% of engine & worked-example unit tests pass |
| 4 | `check:no-network` | 0 occurrences of `fetch`, `XMLHttpRequest`, `sendBeacon`, `WebSocket` in `src/lib/` or `src/components/islands/` |
| 5 | `astro build` | Clean static build into `dist/` |
| 6 | `seo:audit` | Every indexable URL has 1 H1, valid `<title>` (≤ 65 chars), meta description, self-canonical, valid `sitemap.xml`, `404.html` (`noindex`), HTML size **≤ 150 KB** |
| 7 | `seo:guard` | Copy the **guard script** from kkctools; never copy kkctools page content. **G1:** FAQ ≤ 5 (ERROR; the design rule is ≤ 4) · **G2:** Every FAQ JSON-LD answer visible in HTML (ERROR) · **G3:** Zero `AggregateRating`/`Review` schema (ERROR) · **G4:** `sitemap.xml` `lastmod === route.updated` & non-empty `updateNote` when `updated !== published` (ERROR) · **G5 Cadence Gate:** 0 new tools in Weeks 1–2 post-launch; max **3 new routes in any 7-day window** and max **2 in any single day** after launch (ERROR!) · **G7:** Zero banned phrases (`#1`, `most accurate`, `100% accurate`, `trusted by`, `expert-approved`) (ERROR) · **G8:** Warn on any "typical/average/national average" next to a number without a cited source link · **G10:** Organization + Founder schema matches `site.ts` · **G11:** Visible "Last updated" text matches `route.updated` |
