# 02 — Site Map & Complete Specification of the 19 Launch Pages

> **Purpose:** Exact inventory, route boundaries, anti-cannibalization rules, and wireframe section blueprints for every URL deployed on **Day 1** (`19 indexable URLs + /404.html`).
> **Inputs Applied:** `docs/keywords analysis 2.0/05_CLAUDE_REVIEW_AND_FINAL_PLAN.md` (§2 Launch Scope), `docs/seo-safety-kkctools/03_AUDIT_2026-12-03.md` (Findings F1–F14), and `src/config/site.ts` (verified founder profile).

---

## 1. Complete Day-1 URL Map (`19` Indexable URLs)

Astro builds with `trailingSlash: 'always'` and `build.format: 'directory'`, paired with a Cloudflare **301** rule redirecting non-trailing-slash paths to trailing-slash canonicals (fixing v1's `307` redirects, audit F9. A 307 is not a penalty, but a 301 is the correct permanent signal).

### 1.1 Launch URL Table

| # | URL Path | Page Type | Primary Target Intent | Schema (`@graph`) | Priority |
|---:|---|---|---|---|---|
| 1 | `/` | Homepage | Brand + construction job-phase launchpad | `Organization`, `WebSite` (no `SearchAction`: Google retired the sitelinks search box in Nov 2024, and the site has no search-results URL) | Core |
| 2 | `/tools/` | Tools Directory | Searchable technical index by unit, formula & material | `CollectionPage`, `ItemList`, `BreadcrumbList` | Core |
| 3 | `/concrete-calculator/` | Batch 1 Tool #1 | `concrete volume calculator`, slabs, footings, columns, stairs, bags | `WebApplication`, `BreadcrumbList` (no `HowTo`: Google no longer shows HowTo rich results) | Tool |
| 4 | `/asphalt-calculator/` | Batch 1 Tool #2 | `asphalt calculator`, `bitumen calculator`, driveway tonnage & compacted thickness | `WebApplication`, `BreadcrumbList` | Tool |
| 5 | `/cubic-yard-calculator/` | Batch 1 Tool #3 | `cubic yard calculator`, multi-shape volume & bulk soil/mulch conversion | `WebApplication`, `BreadcrumbList` | Tool |
| 6 | `/fill-dirt-calculator/` | Batch 1 Tool #4 | `fill dirt calculator`, `dirt calculator`, loose vs compacted embankment fill | `WebApplication`, `BreadcrumbList` | Tool |
| 7 | `/sand-calculator/` | Batch 1 Tool #5 | `sand calculator`, `sand estimator`, paver bedding, polymeric & play sand | `WebApplication`, `BreadcrumbList` | Tool |
| 8 | `/stone-calculator/` | Batch 1 Tool #6 | `stone calculator`, `rock calculator`, crushed gravel tonnage by stone type | `WebApplication`, `BreadcrumbList` | Tool |
| 9 | `/brick-calculator/` | Batch 1 Tool #7 | `brick calculator`, running/Flemish/stack bonds, mortar bags & openings | `WebApplication`, `BreadcrumbList` | Tool |
| 10 | `/rebar-calculator/` | Batch 1 Tool #8 | `reinforcement steel calculator`, rebar grid, lap splice & ASTM/BS weights | `WebApplication`, `BreadcrumbList` | Tool |
| 11 | `/rafter-calculator/` | Batch 1 Tool #9 | `rafter calculator`, common roof rafter run, pitch, plumb/seat cuts & overhang | `WebApplication`, `BreadcrumbList` | Tool |
| 12 | `/stud-calculator/` | Batch 1 Tool #10 | `stud calculator`, 16"/24" OC framing, plates, corners, T-wall & header lumber | `WebApplication`, `BreadcrumbList` | Tool |
| 13 | `/shingle-roof-calculator/` | Batch 1 Tool #11 | `shingle roof calculator`, pitch-adjusted squares, bundles, ridge cap & underlayment | `WebApplication`, `BreadcrumbList` | Tool |
| 14 | `/linear-foot-calculator/` | Batch 1 Tool #12 | `linear foot calculator`, board feet, deck/fence lumber runs & stock optimization | `WebApplication`, `BreadcrumbList` | Tool |
| 15 | `/about/` | Trust Page | Founder identity, engineering approach & AI coding disclosure | `AboutPage`, `Person` (`#founder`), `BreadcrumbList` | Trust |
| 16 | `/editorial-policy/` | Trust Page | Primary source verification, zero-fake-price rule & changelog policy | `WebPage`, `BreadcrumbList` | Trust |
| 17 | `/contact/` | Trust Page | Direct owner contact & structured calculator bug-report template | `ContactPage`, `BreadcrumbList` | Trust |
| 18 | `/privacy-policy/` | Trust Page | Zero-upload browser math disclosure, analytics/ad state & user rights | `WebPage`, `BreadcrumbList` | Trust |
| 19 | `/terms/` | Trust Page | Structural/engineering disclaimer, liability limits & permitted jobsite use | `WebPage`, `BreadcrumbList` | Trust |
| — | `/404.html` | System Page (`noindex`) | Clean navigation back to `/` and `/tools/` + instant tool jump | None (`robots: noindex, follow`) | Utility |

### 1.2 Explicitly NOT Built on Day 1

- **No empty or thin category hubs** (`/concrete-calculators/`, `/masonry/`, `/roofing/`): Adding hub pages before a cluster has >=5 tools dilutes authority and recreates v1's "10 categories in 25 days" footprint (Audit F2). Hubs open only in Batch 3+ once a vertical crosses 5 shipped calculators.
- **No blog/article folder** (`/blog/`, `/guides/`): Pure calculator utility only; avoids competing against high-DR editorial blogs on informational queries.
- **No unrelated tools** (business, finance, health, name generators): Single construction/jobsite niche from Day 1.
- **No tag, author-archive, or search-result parameter pages indexed**: Query parameters (`?q=...`, `?l=...`) are stripped cleanly via `<link rel="canonical" href="https://<domain>/{slug}/" />`.

---

## 2. Homepage (`/`) vs Tools Directory (`/tools/`) — Anti-Cannibalization Spec

In v1, `/` and `/tools/` had a **0.69 Jaccard text overlap** (Audit F11) and nearly identical card grids, causing Google to treat `/tools/` as redundant boilerplate. In 2.0, **Jaccard overlap between `/` and `/tools/` prose MUST stay < 0.25** (enforced automatically by `npm run seo:guard`).

### 2.1 Homepage (`/`) Blueprint

*Target Role:* **Brand Entry + Phase-Based Jobsite Launchpad** (Fastest possible click from domain arrival to the right tool).

1. **Header Bar (64px sticky):**
   - Left: Brand SVG mark (`<svg>` geometric caliper/square icon, <= 1 KB) + site name (`<span>`, never `<h1>`).
   - Center/Right Nav: `Calculators` (`/tools/`), `Methodology` (`/editorial-policy/`), `About` (`/about/`), plus compact dark/light theme switch. Max 4 top-level nav links (clean, scannable, mobile drawer below `768px`).
2. **Blueprint Hero Section (No heavy raster banners):**
   - Subtle CSS CSS-gradient blueprint grid background (`1px` engineering grid lines, `0` external image requests).
   - `<h1>`: Concise 6–9 word domain headline positioning the site strictly as **Construction, Earthwork & Framing Material Calculators**.
   - Lead line (<= 22 words): *"Browser-based material, concrete, aggregate, and framing calculators with unit conversion and transparent formulas—inputs never leave your device."*
   - **Instant Jump Search Island (`SearchJump.tsx`, Preact `< 3 KB`):**
     - Supports keyboard shortcut `/`.
     - Searches tool name, target unit (`yd³`, `tons`, `bundles`, `lf`), and common job keywords (`driveway`, `slab`, `deck`, `roof`).
     - Zero server calls; instant keyboard Up/Down + Enter navigation.
   - **Quick Job-Phase Filter Pills:** `Site Prep & Dirt` · `Concrete & Paving` · `Masonry & Steel` · `Framing & Roof`.
3. **Phase-Grouped Tool Launch Grid (`12` Cards in 4 Groups):**
   - Each card has: **Blueprint Category Eyebrow** (`EARTHWORK`, `CONCRETE & PAVING`, etc.), **Tool Name**, **3–5 word scope tag** (e.g., *"Slabs, footings, piers & bags"*), and **Primary Output Chips** (`yd³ · Bags · Metric`).
   - **Zero** copy-pasted sentences from `/tools/`.
4. **3-Card Engineering Standards Strip:**
   - Card 1: **Local Browser Execution** — Explains that calculations run deterministically in TypeScript inside the tab with zero form uploads.
   - Card 2: **Opened Primary Standards** — Names actual standards used across the 12 tools (PCA/NRMCA bag yields, Asphalt Institute densities, ASTM A615 rebar weights, BIA brick sizes, AF&PA span/lumber geometry) with link to `/editorial-policy/`.
   - Card 3: **Optional Cost Estimation** — Explicitly notes no invented city averages are hardcoded; users enter local supplier quotes (`$/yd³`, `$/ton`, `$/bag`) directly.
5. **Minimal Dark Drafting Footer (`#0B1120`):**
   - Brand summary (1 sentence), 2 columns (`Launch Tools` top 6 + `/tools/`, `Trust & Docs` 5 links), Founder attribution (`Built by Karan Kumar`), copyright & build notice.
   - **Strict Rule for `/`:** Zero ads, zero FAQ accordion, zero fabricated user counters.

### 2.2 Tools Directory (`/tools/`) Blueprint

*Target Role:* **Technical Engineering Index & Formula Lookup Matrix** (Built for returning contractors, bookmarking, and comparing output units).

1. **Compact Index Header:**
   - Breadcrumb (`Home / Calculators`).
   - `<h1>`: *"Technical Index: All Construction & Material Calculators"*.
   - 1-sentence factual count note generated automatically from `routes.ts`: *"All {N} static browser calculators indexed by physical material, output unit, unit system, and underlying specification."*
2. **Interactive Unit & Material Filter Bar (`ToolsDirectoryFilter.tsx`, Preact):**
   - Filter pills by **Output Unit**: `All` | `Volume (yd³ / m³)` | `Weight (Tons / kg)` | `Count (Bags / Pieces / Bundles)` | `Linear / Framing (ft / in)`.
   - Toggle button: `Grid View` | `Spec Matrix Table` (default **Spec Matrix Table** above cards to sharply differentiate UX from `/`).
3. **Engineering Spec Matrix Table (`12` Rows):**
   - Columns: `Calculator` | `Material / Trade` | `Shape / Job Modes` | `Outputs Returned` | `Unit Systems` | `Reference Standard`.
   - Clicking a row navigates straight to `/{slug}/`.
4. **Compact Cross-Tool Unit Cheat Sheet (Below Table):**
   - Small, high-value static reference strip (`1 yd³ = 27 ft³ ≈ 0.7646 m³`, `1 Short Ton = 2,000 lb`, `1 Roofing Square = 100 ft²`) verified across engines—gives `/tools/` unique utilitarian density without overlapping `/` prose.

---

## 3. Five Trust Pages Specification (`/about/`, `/editorial-policy/`, `/contact/`, `/privacy-policy/`, `/terms/`)

Every trust page shares a crisp `ReadingLayout.astro` (`max-width: 72ch` content + right sticky TOC on desktop, clean `BreadcrumbList` JSON-LD, visible `Last verified` date, zero ads).

> **Standing Anti-Fabrication Rule:** Only facts verified in `src/config/site.ts` or literally true of the static Astro build may appear on these pages. **Never** write `TODO(owner)` inside rendered HTML; any domain-specific variables (`BRAND_NAME`, `SITE_URL`, `CONTACT_EMAIL`) are populated in `src/config/site.ts` before the production build runs.

### 3.1 `/about/` — About the Project & Founder

- **Verified Founder Block** (from `src/config/site.ts` — keep strictly factual):
  - **Name:** Karan Kumar
  - **Role:** Founder & developer — Senior software engineer
  - **Photo:** `/karan-kumar.webp` (real cropped photo already approved by owner on 2026-12-03, with crisp `alt="Karan Kumar, Founder and developer"`).
  - **Profile link:** Instagram (`https://www.instagram.com/karankryadav3/`) + site contact email configured in `site.ts`.
  - **What NOT to claim:** Do NOT invent engineering degrees, PE/contractor licenses, construction years of experience, or fake co-authors. Frame accurately as a senior software engineer building deterministic, fast, source-backed jobsite calculators and checking every equation against published material & building-code specs.
- **Why This Site Exists (3 Concrete Bullets):**
  1. Existing SERP calculators drop typed values when switching US ↔ Metric, forget pitch/lap/waste multipliers, or bury simple math under popups.
  2. Every formula runs strictly on your device in tested TypeScript modules—no paywalls, lead forms, or slow backend round-trips.
  3. Built-in transparent step-by-step math lets estimators audit every number before calling a concrete plant or lumber yard.
- **Mandatory AI Assistance Disclosure (`H2: How Calculators & Pages Are Built`):**
  - Directly satisfies Audit Finding F5 (`03_AUDIT_2026-12-03.md`).
  - Name the tools, as the owner chose on kkctools (answer Q2): Google Gemini (Antigravity) and Claude.
  - Draft text: *"Karan Kumar writes the specification for each calculator. The code, tests and explanatory text are written with AI tools (Google Gemini via Antigravity, and Claude). Before a calculator goes live, Karan opens every source linked on the page, checks that each constant in the calculator matches it, and reads the final page."*
  - **Honesty gate:** the sentence "opens every source … checks each constant" may only go live if the owner really does this. REVIEW_LOG must hold one ticked row per constant. If the owner won't do it, use the kkctools wording instead: "reads every page; numbers come from the linked sources". Never claim more checking than happens.

### 3.2 `/editorial-policy/` — Calculation Verification & Content Standards

Structured into 5 clean numbered engineering sections:
1. **Source Hierarchy (`H2`):** Ranked list of acceptable citations:
   - Tier 1: Trade standards & codes (ACI 318 / ACI 302, ASTM A615 / BS 4449 rebar specs, Brick Industry Association Tech Notes, AF&PA / IRC framing geometry, Asphalt Institute). ASTM, ACI and BS are paywalled: cite the free page actually opened (for example CRSI for rebar weights). See 03 Rule #4.
   - Tier 2: Manufacturer published technical datasheets (QUIKRETE, SAKRETE, GAF, Owens Corning) checked at explicit `checkedDate`.
   - Tier 3: Never used—competitor calculators, SEO blogs, unverified forum averages.
2. **Code & Unit-Test Gate (`H2`):** Explains that every calculation engine separates pure math (`src/lib/engines/*.ts`) from Preact UI (`src/components/islands/*.tsx`) and must pass edge-case unit tests (`0`, fractions, unit-switch equivalence, max bounds) before build.
3. **Cost & Local Price Policy (`H2`):** Clear guarantee that the site does **not** publish made-up regional dollar averages or "national average cost" guesses—cost calculations activate strictly from numbers the user enters.
4. **Update & Correction Policy (`H2`):** Distinguishes cosmetic formatting fixes (which do NOT bump the visible `updated` date) from material formula or table updates, which record an explicit `updated` date and plain-English `updateNote` right under the page attribution.
5. **AI Transparency Policy (`H2`):** Cross-links concisely to `/about/` disclosure without duplicating full paragraphs.

### 3.3 `/contact/` — Direct Contact & Bug Reporting

- **Direct Owner Email Card:** Links cleanly (`mailto:` configured from `site.ts` `OWNER_EMAIL`) with a one-click copy email button (zero third-party form SaaS scripts).
- **Interactive Bug Report Template Builder (Optional tiny Preact helper or copyable preformatted text box):**
  - Prompts reporters to include:
    1. Calculator URL
    2. Unit system & exact input numbers entered
    3. Result shown vs expected formula/manual calculation
    4. Standard or datasheet reference (if reporting a bag yield / density mismatch)
- **What NOT to put:** Fake "Support team replies within 2 hours" SLA, fake office street address, or broken server `<form action="/api/contact">`.

### 3.4 `/privacy-policy/` — Static Privacy Policy

- **Core Technical Fact:** Hosted as a 100% static website on Cloudflare. Every calculation runs locally in browser RAM (`useState` / URL query params only when clicking "Share"). **We have no backend database and never log, upload, or sell your job dimensions, quotes, or estimates.**
- **Conditional Analytics / Ads Clauses (Driven by Config Flags in `site.ts`):**
  - If `GA_ID` is empty at Day-1 launch -> Explicitly state: *"No third-party analytics or advertising tracking scripts are loaded on this site at this time. Cloudflare provides privacy-preserving aggregate edge security and request metrics."*
  - If `GA_ID` / `ADS_ENABLED` are turned on later in Phase 2 -> Swap exact clause cleanly via `site.ts` flags so privacy copy and actual `<head>` scripts NEVER contradict each other (zero hidden trackers).
- **Local Browser Storage (`localStorage`):** Only used optionally for UI theme preference (`light`/`dark`) and unit preference (`US`/`Metric`)—clearable anytime via browser settings.

### 3.5 `/terms/` — Terms of Use & Engineering Disclaimer

- **Non-Licensed Estimation Notice:** Prominent, plain-English callout stating calculators provide preliminary material planning estimates only—they do **not** replace stamped structural engineering calculations, geotechnical soil reports, local IRC/IBC building code inspections, or ready-mix plant yield tickets.
- **Permitted Use:** Free for homeowners, estimators, students, and contractors on personal or commercial bids.
- **Restrictions:** Automated bulk scraping/mirroring of pages is prohibited; calculation verification disclaimers apply (`"as-is"` without warranty of exact batch yield due to site grading variance, compaction, trench over-dig, or waste).

---

## 4. Standard Tool Page Anatomy (`/{slug}/`) — Modular Utility-First Layout

This completely replaces v1's bloated 2,363-word AI template (Audit F3). **Visible prose per tool page: at most 1,200 words, with no minimum and no target.** Write crisp reference explanations, dense data tables and short pitfalls. A short page is fine if it answers the job.

**Keep the zone order flexible.** Zones A (the tool) and F (sources, byline, links) are fixed. B–E appear only if the tool needs them, and can be reordered or renamed per tool, so the 12 pages don't share one skeleton (audit F3).

```text
┌────────────────────────────────────────────────────────────────────────────┐
│ Breadcrumb: Home > [Tool Name]                                             │
│ H1: Exact Primary Keyword Tool Name (e.g., "Concrete Volume Calculator")   │
│ Subtitle (1 short sentence): Scope + outputs + local-browser trust note    │
├──────────────────────────────────────────┬─────────────────────────────────┤
│ ZONE A: CalcWorkspace (Preact island)    │ Sticky Answer Panel + Live SVG  │
│  [Tabs / Shapes]   [US ↔ Metric Switch]  │  ● Primary Hero Answer (mono)   │
│  Numeric Steppers + Inline Validation    │    e.g. 4.82 yd³ (w/ 10% waste)  │
│  Waste % Preset Chips (0/5/10/15/20)     │  ● Breakdown Chips (Bags / Tons)│
│  Optional Local Quote Input ($ — empty)  │  ● Live Scaled Blueprint SVG    │
│                                          │  [Copy Spec] [Print] [Share]    │
├──────────────────────────────────────────┴─────────────────────────────────┤
│ ZONE B: Exact Formula & Live Step-by-Step Math (uses user's current values)│
├────────────────────────────────────────────────────────────────────────────┤
│ ZONE C: Tool-Specific Engineering Reference Table (1–2 dense data tables)  │
├────────────────────────────────────────────────────────────────────────────┤
│ ZONE D: 3–4 Real Jobsite Pitfalls Competitors Miss (concrete, non-generic) │
├────────────────────────────────────────────────────────────────────────────┤
│ ZONE E: 0–4 Specific Sourced FAQs (<details>, zero fluff, ’ apostrophes)   │
├────────────────────────────────────────────────────────────────────────────┤
│ ZONE F: Verified Primary Sources (with https:// + checkedDate)             │
│         Founder Byline (Karan Kumar · Published YYYY-MM-DD · Update Note)  │
│         Related Jobsite Tools (max 3–4 links, anchor text varies naturally)│
└────────────────────────────────────────────────────────────────────────────┘
```

### 4.1 Strict Rules for Every Tool Page Section

1. **Zero Banned AI Skeleton Sections:** NEVER generate `BLUF`, `Benefits`, `Why Use Our Calculator`, generic `How to Use Step 1/2/3`, or `Check your measurements twice` tips. Every H2 heading must name the real engineering topic (e.g., *"Concrete Slab Depth & PSI by Application"*, *"Why Wall Stud Counts Add Corners & T-Intersections"*).
2. **Instant Unit Switch Conversion:** Switching `ft / in ↔ m / cm` MUST preserve and convert the number currently typed inside each input (fixing a critical UX bug observed on live SERP competitors like Raumlens).
3. **User-Entered Prices Only:** Any material cost field (`Price per yd³`, `Price per ton`, `Price per bag`) initializes to `""` (empty) with clean helper text (*"Optional: enter your local supplier quote to estimate total material cost"*). Cost result cards render `"Enter a local price above to calculate"` until supplied.
4. **Visible FAQ = JSON-LD FAQ (1:1 or 0:0):** On v1, Audit F7 caught 2 pages having FAQ JSON-LD with no visible FAQ DOM. In 2.0, `ToolLayout.astro` only generates `FAQPage` JSON-LD items dynamically from the exact `faqs[]` array rendered in Zone E—so 0 FAQs = 0 FAQ schema, 3 FAQs = 3 matching schema items! Even better: keep FAQs between **2 and 4** genuinely useful long-tail questions (max 4, never 8–10 stacked boilerplate Q&As).
5. **Ad Placement Safety (Pre-Monetization):** Zero ad placeholders inside Zone A (the calculator), zero ads above H1, zero sticky footer overlay banners. Max 1 zero-CLS (`min-height` collapsed to `0` until `ADS_ENABLED === true`) horizontal slot **below Zone C/D**, strictly gated behind `ADS_ENABLED` in `src/config/site.ts`.
6. **Semantic Visual Diagram (1 per tool, SVG <= 15 KB):** Dynamically updates dimension labels (`L × W × T`, pitch triangle rise/run, stud OC ticks, rebar grid spacing) directly from Preact state—visually superior to all top-10 static SERP competitors while keeping total page SVG weight ~50× lighter than v1.

---

## 5. Cross-Document Verification Matrix

| Rule Source | Check Implemented in 19 Launch Pages |
|---|---|
| `05_CLAUDE_REVIEW_AND_FINAL_PLAN.md` §2 | Exact 12 Batch-1 tools + 5 trust pages + `/` + `/tools/` = 19 URLs |
| `03_AUDIT_2026-12-03.md` F1/F2 | Zero rapid page bloat; zero empty category hubs on Day 1 |
| `03_AUDIT_2026-12-03.md` F3/F4/F11 | Varied page structure; tool prose ≤ 1,200 words; max 4 FAQs; `/` vs `/tools/` Jaccard < 0.25 |
| `03_AUDIT_2026-12-03.md` F5/F14 | Truthful Karan Kumar bio + named AI disclosure on `/about/` & `/editorial-policy/`; REVIEW_LOG from day 1 |
| `03_AUDIT_2026-12-03.md` F6/F7/F8 | Dates move only with real changes; JSON-LD `FAQPage` built from the rendered FAQ; zero invented prices |
| `03_AUDIT_2026-12-03.md` F9/F10/F13 | Cloudflare 301 trailing-slash rule; static HTML < 150 KB; Cloudflare bot settings checked on day 1 |
