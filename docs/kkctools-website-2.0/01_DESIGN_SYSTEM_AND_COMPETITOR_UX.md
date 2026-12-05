# 01 — UI/UX Design System & Competitor Benchmark Analysis

> **Design Objective:** Build a **clean, ultra-fast, "Architectural Blueprint & Workshop"** aesthetic that beats every Top-10 competitor on usability while bearing **zero visual or structural resemblance** to `kkctools.com` v1 (new colors, new typography, new split-panel calculator workspace, live interactive SVG diagrams, and no rigid AI page skeleton).
> **Created:** 2026-12-05

---

## 1. Competitor UI/UX Benchmark (Directly From Our SERP Files)

Before designing a single pixel, we analyzed the actual Top-10 competitors from `docs/keywords analysis/` (`Concrete`, `Rebar`, `Shingle`, `Asphalt`, `Cubic Yard`, `Rafter`, `Brick`):

### What the Best Competitors Get Right
1. **ConcreteCalPro (`concretecalpro.com` — AS 6, #4 for concrete):**
   - Multi-shape picker right at the top (6 shapes), preset waste chips (`5% / 10% / 15% / 20%`), live visual 3D/2D shape preview, bag breakdown (`40/60/80 lb`), and **Print Job Sheet / Copy / Share** buttons.
2. **Omni Calculator (`omnicalculator.com`):**
   - Clean 2-column split screen where inputs sit on the left and results remain visible/sticky without scrolling down. Per-field inline unit selectors (`ft`, `in`, `m`, `cm`).
3. **Calnovix (`calnovix.com` — AS 6, #2 for concrete):**
   - Both Imperial + Metric worked examples, clear step-by-step variables, and transparent source links (`PCA`, `NRMCA`, `QUIKRETE`) + visible reviewer/date.
4. **VibeCalc (`vibecalc.app` — AS 11, #1 for shingle cost):**
   - Shows **whole shopping units** (rounded-up bundles, bags, nail boxes) alongside exact math, plus Print/Copy output.

### Exact Competitor Bugs & UX Gaps Our 2.0 Design Exploits
| Competitor | Observed Weakness / Error in Repo SERP Files | How Website 2.0 Fixes It |
|---|---|---|
| **Raumlens (`#1` Concrete)** | Switching units (`ft` → `m`) leaves the old typed number unchanged (10 ft becomes 10 m!). | `UnitNumberInput.tsx` **auto-converts the typed value** cleanly on unit toggle (with an optional "Keep raw number" lock if needed). |
| **ConcreteCalPro (`#4` Concrete)** | **No metric units** at all (loses UK/CA/AU/global traffic); two near-duplicate slab pages. | Full **US Imperial + Metric** support (including `ft + in` compound input mode AND decimal `ft`/`m`) in one unified tool. |
| **Omni Calculator (`#1` Rebar)** | Worked example has an arithmetic error (`125.68m ÷ 6m` printed as `19 pieces` instead of `21`, while cost used `21`), and no bar weight output. | **Vitest unit test verifies every worked example** against the exact engine output; Rebar computes BOTH bar count AND steel weight (`lb` + `kg`). |
| **Procore (`#4` Rebar)** | `length ÷ spacing` skips the `+1` end bar, causing under-ordering; mixes up bar count and grid intersections. | Accurate `floor(span / spacing) + 1` per direction + lap splice length + visual grid SVG showing every bar! |
| **ServiceTitan (`#9` Shingle)** | Says "divide multiplier by area" (wrong!) and forgets eaves overhang on most calculators. | Correct `area × √(1 + (rise/12)²)` + **eaves overhang** input + separate starter strip, ridge cap & underlayment outputs. |
| **Midland / Lemon Steel (`#3/#6` Rebar)** | Bare widgets with no formulas, no US `#` bars, or lead-gated behind quote forms. | Instant zero-signup results + **US `#3–#8` AND Metric `8–40 mm`** bars side by side. |
| **All 10 Concrete / Rebar / Shingle Competitors** | Almost **0 of 10** combine: dynamic SVG dimension preview + multi-section job list + metric/US + cited standards on one fast page. | **Every Batch-1 tool gets its own dynamic live SVG Blueprint Diagram + Multi-Section Job List + Cited Reference Table!** |

---

## 2. Brand-New Visual Identity ("Drafting Table & Blueprint")

To guarantee zero visual footprint overlap with `kkctools.com` v1 (which used warm `#EBE4D6` beige + orange `#C2410C` + `Bricolage Grotesque`):

### A. Color Tokens (`src/styles/tokens.css`)
```css
:root {
  /* Crisp Architectural Paper & Blueprint Surfaces */
  --bg: #F8FAFC;               /* Cool drafting slate canvas */
  --bg-grid: #F1F5F9;          /* Subtle hero / diagram blueprint background */
  --surface: #FFFFFF;          /* Primary tool & card surface */
  --surface-muted: #F8FAFC;    /* Secondary panel / table header */
  --surface-result: #EFF6FF;   /* Highlighted Hero Answer Card */

  /* Typography Ink Hierarchy (All >= 4.5:1 WCAG AA contrast) */
  --ink: #0F172A;              /* Primary headings & result numbers */
  --ink-2: #334155;            /* Body prose */
  --ink-muted: #475569;        /* Helper text, labels, metadata */

  /* Borders & Dividers */
  --border: #E2E8F0;
  --border-strong: #CBD5E1;

  /* Blueprint Cobalt Primary + Safety Amber Accent */
  --primary: #1D4ED8;          /* Cobalt Blue — active tabs, primary badges, focus */
  --primary-hover: #1E40AF;
  --primary-soft: #DBEAFE;
  --amber: #B45309;            /* High-contrast construction amber (AA on white) */
  --amber-soft: #FEF3C7;
  --success: #15803D;
  --success-soft: #DCFCE7;
  --warning: #B91C1C;
  --warning-soft: #FEE2E2;

  /* Typography & Radii */
  --font-heading: 'Space Grotesk Variable', system-ui, sans-serif;
  --font-body: 'Inter Variable', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono Variable', ui-monospace, monospace;

  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;
  --container-max: 1140px;
}

[data-theme='dark'] {
  --bg: #0B1120;               /* Deep blueprint navy */
  --bg-grid: #111827;
  --surface: #151E32;
  --surface-muted: #1E293B;
  --surface-result: #172554;
  --ink: #F8FAFC;
  --ink-2: #CBD5E1;
  --ink-muted: #94A3B8;
  --border: #1E293B;
  --border-strong: #334155;
  --primary: #60A5FA;
  --primary-hover: #93C5FD;
  --primary-soft: #1E3A8A;
}
```

### B. Typography & Numeric Precision
- **Headings (`Space Grotesk`):** Clean geometric technical character; crisp H1 (`clamp(1.65rem, 3vw, 2.25rem)`, `letter-spacing: -0.02em`).
- **Body (`Inter`):** `1rem` (`16px`), line-height `1.65`, comfortable reading measure `65ch`.
- **Numbers & Outputs (`JetBrains Mono` with `font-variant-numeric: tabular-nums`):** Prevents layout jitter as numbers change dynamically while typing!

---

## 3. Split-Screen Calculator Workspace Layout (`CalcWorkspace.tsx`)

### Desktop Layout (≥ 960 px)
```text
┌────────────────────────────────────────────────────────────────────────────┐
│ Home › Concrete & Masonry › Concrete Calculator                            │
│                                                                            │
│ Concrete Calculator: Volume, Cubic Yards & Bag Estimator                   │
│ Calculate concrete volume in cubic yards, cubic meters, and 40/60/80 lb    │
│ bags for slabs, footings, round columns, and post holes.                   │
├─────────────────────────────────────┬──────────────────────────────────────┤
│ INPUTS PANEL (54% width)            │ LIVE PREVIEW & RESULT (46% sticky)   │
│                                     │                                      │
│ [Slab] [Footing] [Column] [Post]    │ ┌──────────────────────────────────┐ │
│ [Steps] [Curb]                      │ │   LIVE SVG BLUEPRINT DIAGRAM     │ │
│                                     │ │   ┌────────────────────────┐     │ │
│ Unit System: (US ft/in) | (Metric)  │ │   │  12 ft × 10 ft × 4 in  │     │ │
│                                     │ │   │  (updates as you type!)│     │ │
│ Length:  [ 12    ] [ft ▾]           │ │   └────────────────────────┘     │ │
│ Width:   [ 10    ] [ft ▾]           │ └──────────────────────────────────┘ │
│ Depth:   [ 4     ] [in ▾]           │                                      │
│ Quantity:[ 1     ]                  │ ┌──────────────────────────────────┐ │
│ Waste %: (0%) (5%) [10%] (15%)      │ │ HERO ANSWER (incl. 10% waste)    │ │
│                                     │ │ 1.63 cubic yards                 │ │
│ [+ Add Another Section to Job]      │ │ 44.0 ft³  |  1.25 m³             │ │
│                                     │ ├──────────────────────────────────┤ │
│ ▸ Optional: Bag Size & Local Price  │ │ • 74 bags (80 lb)  | 98 (60 lb)  │ │
│   (Empty user inputs — zero fake $) │ │ • Est. weight ≈ 6,600 lb @150pcf │ │
│                                     │ │ [Copy Job Sheet]   [Print / PDF] │ │
│                                     │ └──────────────────────────────────┘ │
└─────────────────────────────────────┴──────────────────────────────────────┘
```

### Mobile Layout (390 × 844 px — Above-the-Fold Guarantee)
1. **Top:** Compact Breadcrumb + H1 + 1–2 sentence intro.
2. **Immediately Visible:** Shape/Mode segmented pills + **Compact Sticky Result Pill** (shows live `1.63 yd³ · 74 bags` pinned gracefully or right above/below the primary dimension fields so users don't scroll 800 px to see answers!).
3. **Interactive SVG Blueprint:** Collapsible or compact `140px`-high vector schematic right above the full result card.
4. **Print-Friendly Job Sheet (`@media print`):** Clicking `Print / PDF` hides nav/footer/prose and prints a crisp 1-page contractor takeoff sheet with job dimensions, totals, and cited formula assumptions!

---

> Wireframe numbers (checked 2026-12-05): 12 × 10 ft × 4 in = 40 ft³; +10% = 44 ft³ = 1.63 yd³ = 1.25 m³; bags = 44 ÷ 0.60 → 74 (80 lb) and 44 ÷ 0.45 → 98 (60 lb). These are the yields listed in file 03; the weight uses 03's 150 lb/ft³.

## 4. Anti-Template Content Rules (Fixing v1 Findings F3 & F4)

In `kkctools.com` v1, 106 pages had identical headings (`"...Works: Formula, Defaults & Sources"`, `"Worked example"`, `"Bottom Line Up Front"`, `"Frequently Asked Questions"`) and median **2,363 words** of bloated text.

**In Website 2.0, every tool page follows natural, non-uniform engineering documentation:**

1. **Length:** no word target. Most pages will land around 500–1,000 words; **1,200 is a hard maximum, and there is no minimum.** Only include sections a user of *that specific tool* genuinely needs. Never pad to reach a length.
2. **Heading Variety (Never Copy-Paste One Skeleton):**
   - *Concrete Calculator:* `Concrete Slab Thickness & PSI Guide` → `How Concrete Volume & Bag Yield Are Calculated` → `10 × 12 ft Patio Example` → `Bagged Concrete vs. Ready-Mix Delivery`
   - *Rafter Calculator:* `Roof Pitch Multiplier & Cut Angle Chart` → `How Common Rafter Length Is Calculated` → `24 ft Span (6/12 Pitch) Framing Example` → `Plumb Cut, Seat Cut & Birdsmouth Notes`
   - *Rebar Calculator:* `US (#3–#8) & Metric (8–40 mm) Rebar Weight Chart` → `Grid Bar Count, Lap Splice & Weight Math` → `20 × 20 ft Slab Grid Example` → `Structural & Code Limits`
   - *Shingle Calculator:* `Shingle Bundles per Square by Type (GAF / Owens Corning)` → `Roof Area, Pitch & Overhang Formula` → `Gable Roof Takeoff Example` → `Starter Strip, Ridge Cap & Underlayment`
3. **BANNED Sections (Never Include):**
   - ❌ No `"Bottom Line Up Front (BLUF)"` box that repeats the intro
   - ❌ No `"Benefits of Using Our Calculator"`
   - ❌ No `"Why Choose Us"`
   - ❌ No generic `"Tips"` lists (e.g., "Measure twice", "Be ready when the truck arrives")
   - ❌ No unsourced `"typical US prices"` or `"average contractor charges $X–$Y"`
4. **Mandatory Value Blocks (Every Tool Page):**
   - **Lead Answer + Worked Example** (1 real worked example verified by Vitest unit test!)
   - **Formula + Cited Constants** (with clickable `https://` source URL + `checked YYYY-MM-DD`)
   - **Tool-Specific Reference Table** (something scannable that competitors miss or bury)
   - **0–5 FAQs Max** (only genuine questions not already answered above; visible HTML = JSON-LD exact match)
   - **Limits / Safety Disclaimer** (especially on Rebar, Rafter, Stud, Shingle, Concrete)
   - **2–4 Contextual Related Tool Links** + **Honest Attribution (`Built by Karan Kumar with AI coding tools; formulas & sources checked on <date>`)**
