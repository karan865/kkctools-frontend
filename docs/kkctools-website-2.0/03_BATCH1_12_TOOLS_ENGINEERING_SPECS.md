# 03 — Batch 1 Launch Tools: Full Engineering, UX & SEO Specifications (12 Tools)

> **Launch Scope:** Strictly the **12 Launch Tools** finalized in `docs/keywords analysis 2.0/05_CLAUDE_REVIEW_AND_FINAL_PLAN.md` (§2).
> **Rule #1 (Anti-Penalty):** There is no word target. Keep every tool page **at or under 1,200 words**, with no minimum, plus **2–4 sourced FAQs**. Never pad. Strip out v1's `BLUF`, `Benefits`, `Why Use`, generic `How to Use Step 1-2-3`, generic `Tips`, and 8–10 stacked FAQs.
> **Rule #2 (Sources & Prices):** Every engineering constant (`lb/ft³`, bag yield, ASTM bar weight, shingle coverage) MUST cite an opened primary `https://` URL + `checkedDate` in `src/data/sources.ts` before publishing. Local material prices initialize to `""` (empty) and compute only when entered by the user.
> **Rule #3 (Pre-Build SERP Check):** Before writing each page's final copy, check the live Google top 10 in incognito. The Semrush snapshots in this repository are from October–November 2026 and may be out of date.
> **Rule #4 (Paywalled standards):** ASTM, ACI and BS standards are paywalled. Don't cite a standard you didn't open. Cite a free page that reproduces the number and that you actually opened (CRSI's rebar chart, the QUIKRETE/SAKRETE product pages, BIA Technical Notes PDFs, the free ICC read-only IRC). Name the standard in the text only as "per ASTM A615, as reproduced by CRSI".
> **Rule #5 (Every density or yield in this file is a candidate, not a fact):** The presets below (stone, soil, sand, asphalt densities, bag yields, bundle coverage) were copied from the old build specs. Each one ships only after its `sources.ts` entry is opened and matches. If the source gives a different number, use the source's number. If no source can be found, the field becomes an empty user input.
> **Corrections log (Claude, 2026-12-05):** brick volume fixed; stairs formula fixed; stud precut explanation fixed; rafter ridge-pitfall direction fixed; pallet default removed; UK brick count made exact; IRC table reference made edition-neutral.

---

## Global Shared Engine Guarantees (All 12 Tools)

1. **Instant Unit Conversion on Toggle:** Switching `US ↔ Metric` (or `in ↔ ft ↔ m ↔ cm`) converts the user's *currently typed* input values mathematically (`Math.round(v * 1000) / 1000`) instead of wiping or misinterpreting them.
2. **Float Precision Guard (`ceilSafe`):** Any piece/bag/pallet ceiling uses `Math.ceil(val - 1e-9)` or integer percentage math `Math.ceil(subtotal * (100 + wastePct) / 100)` so `50 * 1.1` equals `55` (not IEEE-754 `56`).
3. **Optional Local Price Input:** Initialized to `""`, never pre-filled with invented city/national dollar figures or placeholder `$` estimates.
4. **URL-Safe State Sharing:** `"Share Spec"` serializes current inputs into query parameters (`?s=...`) while `<link rel="canonical">` strips query strings to `/{slug}/`.

---

## Tool 1 — Concrete Calculator (`/concrete-calculator/`)

- **Primary Keyword:** `concrete volume calculator` (US Vol 3,600 · KD 5 · CPC $0.72) — plus commercial slab/bag cluster (`concrete bags` 8,100 KD 6, `concrete footing` 4,400 KD 9 CPC $5.32, `how many yards of concrete`)
- **Cannibalization Boundary:** Owns **structural concrete** (slabs, footings, walls, round piers/columns, stairs, curbs, pre-mixed 40/50/60/80 lb bags, ready-mix yards & 1:1.5:3 / 1:2:3 site-mix option). Soil/mulch/bulk yardage goes to `/cubic-yard-calculator/`; reinforcing steel goes to `/rebar-calculator/`.
- **Competitor Mistakes & Gaps Fixed (`01_Concrete_Calculator_Competitor_Analysis.md`):**
  - *Raumlens bug:* changing unit leaves raw typed number unchanged -> **Fixed** via live input conversion.
  - *ConcreteCalPro gap:* lacks metric m³ / kg bags -> **Fixed** (`20 kg`, `25 kg`, `40 kg` bag outputs in Metric mode).
  - *Most SERP tools:* only compute 1 shape per submit -> **Fixed** via **Multi-Section Project Builder** (combine driveway slab + perimeter footing + porch stairs into one truck order).
- **Engine (`concrete-engine.ts`):**
  - **Modes / Shapes:** Slab/Patio (`L × W × T`), Footing/Wall (`L × W × H`), Round Column/Sonotube (`π × (D/2)² × H`), Curb & Gutter (`((curbH × curbW) + (flagT × flagW)) × L`), Concrete Stairs, solid fill (`width × treadD × riserH × n(n+1)/2 + platform`, where `n` = number of steps. Each step sits on top of the ones below, so `riserH × treadD × n` under-counts.)
  - **Mix Modes:** Ready-Mix (`yd³` / `m³` + quarter-yard order suggestion + estimated weight @ `150 lb/ft³` = `4,050 lb/yd³` / `2,400 kg/m³`), Premix Bags (simultaneous `40 lb = 0.30 ft³`, `50 lb = 0.375 ft³`, `60 lb = 0.45 ft³`, `80 lb = 0.60 ft³`), Site-Mix Volume Ratio (`1:1.5:3` or `1:2:3` with editable dry-volume shrinkage factor `1.54`).
  - **Waste Selector:** `0%`, `5%`, `10%` (default), `15%`, custom. Optional user-entered `Price per yd³` or `Price per bag`.
- **Live Blueprint Diagram (SVG):** Scaled isometric slab/footing/column/stair profile showing active `L`, `W`, `T`, plus dynamic cross-section cutout label and multi-section count badge.
- **Unique Engineering Content (Target ~850 words):**
  - Live Step-by-Step Math Block (mirrors exact sections & formula).
  - Table 1: **Common Slab Depths & Pre-Mix Bag Yields per Cubic Yard** (`40 lb = 90`, `50 lb = 72`, `60 lb = 60`, `80 lb = 45` bags/yd³; planning slab thicknesses labeled clearly as *"check local building code & soil bearing capacity"* — never give structural engineering stamps).
  - Pitfalls: Uneven subgrade pockets, formwork bow, ready-mix minimum short-load fees (note ranges vary by supplier—ask plant), footing size determined by code/engineer.
  - 3 Sourced FAQs (curved `’`): Bag count per yard, bags vs ready-mix crossover rule of thumb, stair waist-slab thickness pitfall.
- **Sources to Open & Cite:** PCA (Portland Cement Association) / NRMCA concrete density & volume specs; QUIKRETE published 40/50/60/80 lb bag yield technical datasheet.
- **Vitest Coverage:** Multi-section summation, stairs `n(n+1)/2` math (example: 3 steps, 7 in rise, 11 in tread, 4 ft wide = 4 × (11/12) × (7/12) × 6 = 12.83 ft³), all 4 bag yield rounding boundaries, US ↔ Metric equivalence within `1e-4`.

---

## Tool 2 — Asphalt Calculator (`/asphalt-calculator/`)

- **Primary Keyword:** `asphalt calculator` (US Vol 22,200 · KD 14 · CPC $0.99 · SERP: 8/10 pages RD <= 10, max RD 27)
- **Supporting Cluster:** `bitumen calculator` (14,800 KD 16), `figuring asphalt` (8,100 KD 21), `pavement calculator` (1,600 KD 12), `asphalt tonnage calculator` (1,000 KD 11), `asphalt millings calculator` (720 KD 1), `asphalt overlay cost` (880 KD 9).
- **Cannibalization Boundary:** Strictly **HMA (hot mix asphalt), asphalt overlay, and asphalt millings (RAP)** tonnage/binder. Gravel road sub-base links to `/stone-calculator/`. Do NOT create standalone `/asphalt-millings-calculator/` or `/bitumen-calculator/` on launch; test GSC impressions after Week 4.
- **Competitor Mistakes & Gaps Fixed (`1. Asphalt_Calculator_Page_Spec.md`):**
  - *Most tools:* single L × W only, no millings density preset, no metric `t/m³` or binder breakdown -> **Fixed**.
  - *Critical Safety Fix:* Millings density differs across guides (`110–130 lb/ft³` compacted vs `93–107 lb/ft³` loose) and binder content varies (`4–6%`). Keep both **editable inputs with explicit "confirm with local asphalt plant/mix design" notes**, zero hard-coded installed prices!
  - Note: Keep `figuring asphalt` natural in step-by-step prose (may overlap an emerging calculator brand).
- **Engine (`asphalt-engine.ts`):**
  - **Materials (Editable Density Presets):** Hot Mix Asphalt HMA (`145 lb/ft³` / `2.32 t/m³`), Warm Mix (`142 lb/ft³`), Porous / Open-Graded (`125 lb/ft³`), Asphalt Millings / RAP (`110 lb/ft³` editable).
  - **Modes:** New Driveway / Parking Lot (Multi-Section: Rectangle, Circle, Triangle), Overlay / Resurfacing (`1.5"–2"` depth guide), Optional **Bitumen Binder Mode** (toggle showing liquid asphalt binder weight % — editable default `5%`, range note `4–6%`).
  - **Outputs:** Compacted Volume (`ft³`, `yd³`, `m³`), Exact Tonnage (`US short tons` + `metric tonnes`), Suggested Order (+ `0/5/10%` waste, rounded to `0.5 ton`), Coverage Rate (`sq ft per ton`), Optional user-entered `Price per ton` cost.
- **Live Blueprint Diagram (SVG):** Layered pavement cross-section showing Compacted Surface Lift (`HMA` thickness in inches/mm), optional Tack/Overlay boundary, and aggregate base link cue.
- **Unique Engineering Content (Target ~800 words):**
  - Table 1: **Asphalt Density & Square-Foot Coverage per Ton** across depths (`1.5"`, `2"`, `3"`, `4"`, `6"`).
  - Table 2: **Compacted Lift Planning Ranges** (Driveway, Overlay, Heavy Truck Apron — explicitly labeled *"planning ranges only, follow municipal/geotech pavement spec"*).
  - Pitfalls: Loose vs compacted lift thickness (`~20–25%` compaction during rolling—order for finished compacted depth or verify plant mix allowance), edge tapering loss on uncurbed driveways, short-load minimums.
  - 3 Sourced FAQs: Tons per yard difference (~1.96 tons/yd³), millings density variability, binder % check.
- **Sources to Open & Cite:** Asphalt Institute mix density/handbook reference or state DOT HMA density specs (~145 lb/ft³ planning constant).
- **Vitest Coverage:** `1000 ft² × 2 in @ 145 lb/ft³ = 12.083 tons` exact, `millings` custom density override, metric `kg/m³ ↔ lb/ft³` switch.

---

## Tool 3 — Cubic Yard Calculator (`/cubic-yard-calculator/`)

- **Primary Keyword:** `cubic yard calculator` (US Vol 22,200 · KD 9 · CPC $0.25 · SERP: 3× RD 0 pages + Elmwood Bark / Missoula Dirt — strong bulk-materials & soil/mulch intent)
- **Supporting Cluster:** `yardage calculator` (4,400 KD 14), `calculate cubic yards` (3,600 KD 13), `how much is a cubic yard` (3,600 KD 17), mulch/soil/compost/bark volume conversions (`ft³ ↔ yd³ ↔ m³`), bag-size helper (`2 cu ft` / `3 cu ft` mulch & soil bags).
- **Cannibalization Boundary (Crucial vs 2.0 Launch Set):**
  - Strictly targets **general bulk volume & landscaping yardage** (mulch, garden soil, bark, wood chips, topsoil, bulk beds) + pure shape volume conversions (`yd³`, `ft³`, `m³`).
  - **NO** concrete bag math (`40/50/60/80 lb`) or footing framing here -> clearly links to `/concrete-calculator/`. Links weight queries (`tons`) for stone/dirt/sand to `/stone-calculator/`, `/fill-dirt-calculator/`, `/sand-calculator/`.
- **Competitor Mistakes & Gaps Fixed (`2. Cubic_Yard_Calculator_Page_Spec.md`):**
  - *Landscape calculators:* single rectangle only -> **Fixed** with **Multi-Area Yardage Builder** (Rectangle, Circle/Tree Ring [outer diameter minus trunk diameter!], Triangle, Border Strip, Known Volume Converter).
  - *Conversion confusion:* users treat `1 yd³ = 1 ton` -> **Fixed** with explicit callout explaining volume vs bulk density.
- **Engine (`cubic-yard-engine.ts`):**
  - **Area Shapes:** Rectangle (`L × W × D`), Circle / Donut Tree Ring (`π × (R_outer² − R_inner²) × D`), Triangle (`0.5 × B × H × D`), Known `ft³`/`m³` Direct Converter.
  - **Material Modes:** Loose Landscape Bulk (`Mulch / Bark` — converts to standard `2 cu ft` and `3 cu ft` bagged equivalents!), `Topsoil / Compost` (`5–10%` waste), `Pure Volume Conversion` (no waste).
  - **Outputs:** Exact `yd³`, Order `yd³` (with waste), `ft³`, `m³`, `in³`, US Gallons (`≈ 201.97 gal/yd³`), optional bagged equivalents (`13.5` × `2 ft³` bags or `9` × `3 ft³` bags per `yd³`), Optional user `Price per yd³` or `Price per bag`.
- **Live Blueprint Diagram (SVG):** Multi-shape bed visualizer (switches cleanly between Rectangular Bed, Circular/Ring Tree Bed, Triangular Corner Bed) showing real-time `ft³` and `yd³` callouts.
- **Unique Engineering Content (Target ~750 words):**
  - Table 1: **Cubic Yard Quick Reference (`100` / `250` / `500` / `1,000 ft²` by `1"–6"` depth)** + exact unit conversion box (`1 yd³ = 27 ft³ = 46,656 in³ = 0.7646 m³`).
  - Table 2: **Common 2 cu ft & 3 cu ft Bag Coverage per Cubic Yard** (`13.5` and `9` bags).
  - Pitfalls: Measuring depth in inches while entering feet (`2"` = `0.167 ft`, not `0.2 ft`), settling of shredded bark mulch vs double-shredded, why yards never convert blindly to tons.
  - 3 Sourced FAQs: Exact ft² covered by 1 yd³ at 2"/3"/4", how to subtract tree trunk ring area, `yardage` landscape vs fabric context.
- **Sources to Open & Cite:** NIST Handbook / SI conversion factors (`0.764554858 m³` per `yd³`, `1,728 in³/ft³`, `27 ft³/yd³`) + standard `2 cu ft` / `3 cu ft` horticultural bag packaging definitions.
- **Vitest Coverage:** Tree-ring annulus subtraction (`D_inner < D_outer`), clamping negative/zero dimensions, `ft³ ↔ yd³ ↔ m³` roundtrip accuracy.

---

## Tool 4 — Fill Dirt Calculator (`/fill-dirt-calculator/`)

> **Pre-Build Incognito SERP Decision (`4. Fill Dirt Calculator` §2.3):** Check live Google Top-10 for `dirt calculator` (12,100) vs `fill dirt calculator` (2,900) BEFORE launch. If `dirt calculator` SERP matches soil/fill estimators rather than clean-dirt/misc queries, consider `/dirt-calculator/`; otherwise keep `/fill-dirt-calculator/` canonical per `05_CLAUDE_REVIEW_AND_FINAL_PLAN.md`.

- **Primary Keyword:** `fill dirt calculator` (US Vol 2,900 · KD 6 · CPC $0.35 · SERP: 7/9 pages RD 0, #1 is generic circle calculator!)
- **Supporting Cluster:** `dirt calculator` (12,100 KD 10), `estimate dirt yardage` (1,300 KD 12), `soil yard calculator` (1,300 KD 6), `calculating fill dirt` (210 KD 4).
- **Cannibalization Boundary:** Earthwork, excavation backfill, grading, slope leveling, garden bed **fill dirt & topsoil**. Crushed stone/gravel -> `/stone-calculator/`; bedding sand -> `/sand-calculator/`.
- **Competitor Mistakes & Gaps Fixed (`4. Fill Dirt Calculator`):**
  - *Existing #1 ranker:* generic circular geometry tool lacking **sloped depth averaging** (`(depth_shallow + depth_deep) / 2`), **compaction/settling shrink multiplier**, or multi-section grading!
  - *Anti-Fabrication Rule:* Never invent truckload capacities (dump trucks vary from `10 yd³` single-axle to `18+ yd³` tri-axle); include an **editable Truck Capacity (`yd³` or `tons`) field**!
- **Engine (`fill-dirt-engine.ts`):**
  - **Shapes & Slope Mode:** Rectangle, Circle, Triangle, Trapezoid/Irregular (average two widths) + **Uniform Depth** vs **Sloped Grade (`Start Depth` → `End Depth`)**.
  - **Material Density Options (Editable, Loose Bulk):** Fill Dirt Dry (`~2,000 lb/yd³`), Fill Dirt Damp (`~2,400 lb/yd³`), Wet Clay/Heavy Subsoil (`~2,800 lb/yd³`), Topsoil Loose (`~1,700–2,000 lb/yd³`). *Explicitly labeled as editable planning averages—soil moisture dramatically alters haul weight.*
  - **Compaction / Settling %:** Preset buttons `0%`, `10%`, `15%` (common backfill), `20%` (loose organic soil) -> outputs Loose Bank Volume (`yd³`) needed to yield target compacted grade.
  - **Outputs:** Net Finished Volume (`yd³`), **Order Loose Volume with Settling** (`yd³`, `m³`), Estimated Weight (`tons`, `lb`, `t`), Optional Truckloads (only if user enters capacity), Optional Cost (only if user enters `$/yd³` or `$/ton`).
- **Live Blueprint Diagram (SVG):** Sloped wedge/trench profile dynamically displaying `D₁ (Shallow)` to `D₂ (Deep)` gradient line plus **Loose Order Layer** dashed swell line above finished grade!
- **Unique Engineering Content (Target ~750 words):**
  - Table 1: **Loose vs Compacted Swell/Shrinkage Guidance & Soil Weight Ranges** (Clay, Sandy Loam, Unscreened Fill, Screened Topsoil).
  - Table 2: **Project Depth Guide** (Low-spot lawn leveling, utility trench backfill, raised garden bed, structural pad warning -> *"consult geotechnical engineer for load-bearing structural fill"*).
  - Pitfalls: Ordering exact hole volume (`1:1`) and running short after rain/tamping settling, hauling wet dirt over residential driveway weight limits, clean fill vs subsoil debris differences.
  - 3 Sourced FAQs: Fill dirt vs topsoil layer order, compaction multiplier math, truckload weight vs volume cap.
- **Sources to Open & Cite:** USDA NRCS / civil engineering soil unit-weight handbook tables (loose dry/damp earth & compacted backfill factors).
- **Vitest Coverage:** Sloped depth average `(d1 + d2) / 2`, compaction swell division vs addition precision (`compacted / (1 - shrink)` vs explicit extra `%` clearly documented), empty truckload guard.

---

## Tool 5 — Sand Calculator (`/sand-calculator/`)

- **Primary Keyword:** `sand calculator` (US Vol 8,100 · KD 8 · CPC $0.08 · SERP: 6 weak pages RD 0–5, 0 strong pages)
- **Supporting Cluster:** `sand estimator` (6,600 KD 8), `paver sand calculator` (1,900 KD 13), `how much does a yard of sand weigh` (1,300 KD 4), `calculate paver sand` (880 KD 0), `polymeric sand calculator` (720 KD 10 · CPC $1.14), `sandbox sand calculator` (590 KD 13).
- **Cannibalization Boundary:** Strictly **sand applications** (bulk fill/leveling sand, sandbox sand, paver bedding sand, polymeric joint sand). Crushed aggregate paver base (#57 / crusher run) links to `/stone-calculator/`.
- **Competitor Mistakes & Gaps Fixed (`3. Sand Calculator`):**
  - *SERP tools:* force polymeric joint sand into a `1"-2"` area × depth formula (completely wrong—polymeric sand fills narrow paver gaps, measured per `sq ft` per bag by joint width/depth!). **Fixed** with **3 Distinct Calculation Modes**.
- **Engine (`sand-engine.ts`):**
  - **Tab 1 — General & Sandbox Volume:** Multi-section shapes (Rectangle, Circle, Triangle) + Quick Sandbox Presets (`4×4`, `6×6`, `8×8` ft @ `6"–12"` depth).
  - **Tab 2 — Paver Bedding Sand:** Locked recommended bedding thickness helper (`1"` standard compacted layer over base), outputs `yd³`, tons, and `50 lb` bags.
  - **Tab 3 — Polymeric Joint Sand:** Inputs `Patio Area (sq ft)`, `Joint Width (narrow 1/8"–3/16" | wide 1/4"–1/2" | flagstone)`, `Paver Thickness` -> calculates `50 lb` Polymeric Bags (editable coverage rate defaulting to typical manufacturer sq ft/bag range + *"check exact bag label"* note!).
  - **Condition Density (Editable):** Dry (`2,700 lb/yd³` / `100 lb/ft³`), Damp Masonry (`2,850 lb/yd³`), Wet/Compacted (`3,200 lb/yd³`).
  - **Outputs:** Cubic Yards, `ft³`/`m³`, Short Tons, Metric Tonnes, `50 lb` bags, Optional Cost from user input.
- **Live Blueprint Diagram (SVG):** Switches per mode: Mode 1/2 shows Sand Depth Layer over Sub-base; Mode 3 shows Paver Brick Grid highlighting **Joint Width** gaps filled with polymeric sand.
- **Unique Engineering Content (Target ~800 words):**
  - Table 1: **Sand Weight by Moisture Condition (`Dry`, `Damp`, `Wet` — `lb/ft³`, `lb/yd³`, `tons/yd³`, `kg/m³`)**.
  - Table 2: **Paver Bedding vs Polymeric Joint Coverage** (typical sq ft per `50 lb` bag by joint width, explicitly citing manufacturer range & label verification).
  - Pitfalls: Using fine play sand instead of coarse concrete/torpedo sand under pavers (causes shifting & washout), installing polymeric sand thicker than manufacturer limits on damp pavers, moisture bulking weight surprise when hauling in pickup trucks.
  - 4 Sourced FAQs: Weight of 1 yd³ sand, 50 lb bags per cubic yard (`~54` dry bags), washed play sand vs mason sand, polymeric joint depth rule.
- **Sources to Open & Cite:** ICPI / CMHA (Concrete Masonry & Hardscapes Association) Tech Spec 2 (1" paver bedding sand thickness), SAKRETE / QUIKRETE sand bag & Polymeric Sand manufacturer coverage sheet.
- **Vitest Coverage:** Polymeric bag lookup by joint tier, moisture density switch preserving area, zero-joint/zero-area safe guards.

---

## Tool 6 — Stone / Gravel Calculator (`/stone-calculator/`)

- **Primary Keyword:** `stone calculator` (US Vol 12,100 · KD 14 · CPC $0.76 · SERP: 7/10 pages RD <= 10)
- **Supporting Cluster:** `rock calculator` (9,900 KD 13), `river rock calculator` (4,400 KD 16), `landscape rock calculator` (1,900 KD 13), `crushed stone calculator` (1,900 KD 18), `how many cubic yards in a ton of rock` (1,600 KD 10), `57 stone calculator` (880 KD 9), `aggregate calculator` (1,300 KD 6), `stone calculator tons` (720 KD 17).
- **Cannibalization Boundary:** Strictly **quarried stone, gravel, #57 stone, crusher run, pea gravel, river rock, rip rap & lava rock tonnage + 50 lb bags**. Mulch/soil volume stays on `/cubic-yard-calculator/`.
- **Competitor Mistakes & Gaps Fixed (`13. Stone_Rock_Aggregate_Calculator_Full_Build_Spec.md`):**
  - *Generic gravel tools:* hardcode one `1.4 tons/yd³` constant, wildly mis-sizing porous **Volcanic Lava Rock (`0.61 tons/yd³`)** vs **Crusher Run (`1.50 tons/yd³`)** by nearly `2.5×`! **Fixed** with **8 Verified Aggregate Density Presets + Custom Density Override**.
- **Engine (`stone-engine.ts`):**
  - **Material Presets (Editable `tons/yd³` & `kg/m³`):** `#57 Crushed Stone` (`1.40 tons/yd³`), `Crusher Run / Dense Grade` (`1.50`), `Pea Gravel` (`1.40`), `River Rock` (`1.35`), `Crushed Granite` (`1.42`), `Decomposed Granite` (`1.48`), `Heavy Rip Rap` (`1.55`), `Volcanic Lava Rock` (`0.61`).
  - **Multi-Area Geometry:** Rectangle, Circle, Border/Pathway + Waste `0/5/10/15%`.
  - **Outputs:** Exact & Waste-Adjusted **Tons (`0.5 ton` suggested order)**, Cubic Yards, `lb` & `kg`, `50 lb` Landscape Bags (when weight < 1 ton), Square Feet Covered per Ton at Selected Depth, Optional User Cost (`$/ton` or `$/yd³`).
- **Live Blueprint Diagram (SVG):** Aggregate layer visualizer displaying **Rock Size / Recommended Minimum Depth Rule (`≥ 2 × max stone diameter`)** alongside `L × W × D` dimensions.
- **Unique Engineering Content (Target ~800 words):**
  - Table 1: **Aggregate Weight & 2"-Depth Coverage per Ton Across 8 Rock Types**.
  - Table 2: **Driveway vs French Drain vs Mulch-Bed Depth Benchmarks** (`2"` river rock landscape vs `4"–6"` driveway base).
  - Pitfalls: Ordering `1"` depth for `1.5"` river rock (exposes landscape fabric immediately—depth must exceed rock diameter!), crusher run compaction factor (`~15–20%`) when plate-compacting paver bases, mixing up `yd³` vs `tons` when quarry prices by weight.
  - 3 Sourced FAQs: Yards per ton of gravel (`~0.67–0.74 yd³`), crusher run vs #57 drainage difference, pickup bed weight safety warning.
- **Sources to Open & Cite:** Quarry/aggregate bulk density tables (DOT / NAPA / Federal Highway Administration loose aggregate unit weights).
- **Vitest Coverage:** `Lava Rock` vs `Crusher Run` weight ratio, `ceilSafe(tons, 0.5)` step rounding, live coverage-per-ton metric equivalence.

---

## Tool 7 — Brick Calculator (`/brick-calculator/`)

- **Primary Keyword:** `brick calculator` (US Vol 5,400 · Global 17,900 · KD 1 · CPC $2.19 · SERP: 0 giants, 6/10 open slots, AS 7–12). *Corrected 2026-12-05: the earlier "12,100 / KD 20 / $0.85" does not appear in the source files.*
- **Supporting Cluster:** `how many bricks per square foot` (2,400 KD 14), `brick wall calculator` (1,900 KD 18), `how many bricks in a pallet` (1,300 KD 12), `how many bricks do i need` (1,000 KD 15), `brick calculator sq ft` (880 KD 11), `brick mortar calculator` (720 KD 16), `how much mortar for 1000 bricks` (590 KD 9), `standard brick dimensions` (480 KD 19), `modular brick size` (390 KD 12).
- **Cannibalization Boundary:** Clay/standard masonry **bricks, double-wythe walls, door/window deductions & Type N/S mortar bags**. CMU/concrete block walls belong to Batch 2 `/cinder-block-calculator/`.
- **Competitor Mistakes & Gaps Fixed (`9. Brick_Calculator_Full_Build_Spec.md`):**
  - *Competitors:* forget mortar joint expansion (`nominal = actual + joint`), ignore door/window cutouts, or omit **running vs stack vs Flemish bond waste** and double-wythe walls. **Fixed** across all 9 BIA standard brick sizes + Custom.
- **Engine (`brick-engine.ts`):**
  - **9 Standard Brick Presets + Custom (`in` / `mm`):** Modular (`7.625 × 2.25 × 3.625"`), Standard US (`8 × 2.25 × 3.625"`), Engineer Modular, Closure Modular, Norman, Roman, Utility, Queen, King + UK Metric standard (`215 × 65 × 102.5 mm`).
  - **Mortar Joint Width:** `3/8"` (`10 mm`), `1/2"`, Custom -> `bricksPerSqFt = 144 / ((L + joint) × (H + joint))`.
  - **Multi-Wall + Opening Subtraction:** Add multiple wall runs minus Standard Doors (`3 × 6.67 ft`), Windows (`3 × 4 ft`), or custom `W × H` openings. Toggle **Single vs Double Wythe** + Waste % (`5%` running, `10%` piers/openings, `15%` herringbone patio).
  - **Outputs:** Net Wall Area, Base Bricks, Total Bricks w/ Waste, **Estimated `80 lb` & `60 lb` Pre-Blended Mortar Bags** (also site-mix sand + masonry cement ratio option), Estimated Pallets (bricks per pallet is an **empty user input**: it varies by plant, and we have no source for a default), Total Brick Weight (`lb`/`tons`/`kg`), Optional user `Price per brick`.
- **Live Blueprint Diagram (SVG):** Scaled elevation drawing of the brick wall showing running-bond courses, highlighted **mortar joint thickness**, and hatched **door/window deduction cutouts** updating dynamically!
- **Unique Engineering Content (Target ~900 words):**
  - Table 1: **Standard Brick Size Chart & Bricks Per Square Foot (`3/8"` & `1/2"` joint)**.
  - Table 2: **Pallet Counts & Mortar Yield per 1,000 Bricks** (`60 lb` vs `80 lb` Type N/S bags).
  - Pitfalls: Forgetting that a Modular brick is `7-5/8"` (not `8"`) so a `3/8"` mortar joint completes the exact `8"` module, ignoring soldier/rowlock trim waste around windows, ordering double-wythe brick ties separately.
  - 4 Sourced FAQs: Modular bricks per sq ft (`6.86`), 80 lb mortar bags per 1,000 modular bricks, double-wythe multiplier, Type N vs Type S mortar selection rule.
- **Sources to Open & Cite:** Brick Industry Association (BIA) Technical Notes 10 & 10A (Modular Brick Sizes & Estimating Tables); QUIKRETE Type N/S Masonry Mortar yield datasheet.
- **Vitest Coverage:** `Modular @ 3/8"` exact `6.857/sq ft` check, opening subtraction clamping (`netArea >= 0`), double-wythe + waste float-guard check, UK metric `(215+10) × (65+10) mm → 59.26/m²` check. The commonly quoted figure is 60/m², so show 59.26 and round only in the order total.

---

## Tool 8 — Rebar Calculator (`/rebar-calculator/`)

- **Primary Keyword:** `reinforcement steel calculator` (US Vol 4,400 · KD 0!) + `rebar calculator` (weak SERP: 4 YouTube/social slots, Procore 60 missing end bar, Omni math contradiction!)
- **Cannibalization Boundary:** Rebar grid/bar count, lap splices, footing bars, stock bar cutting (`20 ft` / `12 m`) and **ASTM A615 (Imperial #3–#11) + BS 4449 (Metric 6mm–32mm) weight totals**. Slab concrete volume links to `/concrete-calculator/`.
- **Competitor Mistakes & Gaps Fixed (`03_Reinforcement_Steel_Calculator_Competitor_Analysis.md`):**
  - *Omni Calculator bug:* calculated `125.68 m / 6 m = 21` bars in formula, then printed `"19 pieces"` in prose while costing `21`! **Fixed** via live auto-synced calculation proof block.
  - *Procore bug:* uses `Math.floor(length / spacing)` without `+ 1`, **under-ordering by 1 bar per row!** **Fixed** with `Math.floor(effectiveRun / spacing) + 1` (verified `+1` closing bar rule).
  - *All SERP tools:* ignore **Lap Splice Overlap (`40d`–`50d`)** when runs exceed stock `20 ft` / `12 m` bars, and separate US `#3–#8` from UK/metric `8–20 mm`! **Fixed** cleanly in one dual-standard tool.
- **Engine (`rebar-engine.ts`):**
  - **Modes:** Slab Grid (`L × W`, Edge Cover, Spacing OC `X` & `Y` — supports double mat toggle!), Continuous Footing / Wall (`Length × Continuous Runs × Transverse Ties/Stirrups`).
  - **Bar Standards:** US ASTM A615 (`#3 (3/8") 0.376 lb/ft`, `#4 (1/2") 0.668 lb/ft`, `#5 (5/8") 1.043 lb/ft`, `#6 1.502`, `#7 2.044`, `#8 2.670`) + Metric BS 4449 / ISO (`8mm 0.395 kg/m`, `10mm 0.617`, `12mm 0.888`, `16mm 1.578`, `20mm 2.466`, `25mm 3.853`).
  - **Lap Splice & Stock Length Engine:** Stock length (`20 ft`, `40 ft`, `6 m`, `12 m`), **Lap Splice Multiple** (editable `40× diameter` default, `30×–60×` range, `"verify structural engineer & ACI 318 splice spec"`), Edge Cover (`2"` / `3"` slab/soil-contact standard edge deduction).
  - **Outputs:** Total Net Steel Length, **Lap Splice Extra Length**, Stock Bars Required (incl. waste % & splice cuts), Total Weight (`lb`, `short tons`, `kg`, `metric tonnes`), Ties/Chairs count helper, Optional user `Price per bar` or `Price per ton`.
- **Live Blueprint Diagram (SVG):** Scaled slab perimeter showing **Edge Concrete Cover Margin**, orthogonal `#X / #Y` grid spacing, explicit **Closing `+1` Bar**, and highlighted **Lap Splice Zone**.
- **Unique Engineering Content (Target ~900 words):**
  - Table 1: **ASTM A615 (#3–#11) & Metric (6mm–32mm) Rebar Diameter, Cross-Area & Unit Weight**.
  - Table 2: **Example 40d Lap Splice Lengths** (#3 = `15"`, #4 = `20"`, #5 = `25"`, labeled *"illustration only—engineer/ACI 318 governs grade & tension lap class"*).
  - Pitfalls: Forgetting the `+1` closing bar (`Procore` mistake), placing rebar without concrete cover clearance (`≥ 3"` when cast against earth per ACI 318), omitting lap-splice waste on slabs longer than `20 ft`.
  - 3 Sourced FAQs: Difference between #4 rebar (`0.668 lb/ft`) and #5 rebar (`1.043 lb/ft`), why edge cover reduces bar length, lap splice rule of thumb.
- **Sources to Open & Cite:** ASTM A615 / CRSI rebar weight table (`w = 0.006165 × d² kg/m` & imperial unit weights); ACI 318 concrete cover & structural verification disclaimer.
- **Vitest Coverage:** Exact `+1` boundary test (`10 ft` run @ `12" OC` w/ `3"` cover on each side -> effective span `9.5 ft` -> bars check), zero lap when `barLength <= stockLength`, lap addition when `barLength > stockLength`.

---

## Tool 9 — Rafter Calculator (`/rafter-calculator/`)

- **Primary Keyword:** `rafter calculator` (US Vol 5,400 · KD 12 · CPC $2.48 · SERP: 1 strong page MyCarpentry RD 51, 6/10 weak RD 0–7, 4 YouTube slots + Image pack!)
- **Supporting Cluster:** `rafter length calculator` (3,600 KD 21), `roof pitch chart` (2,900 KD 16), `roof slope chart` (2,400 KD 20), `6/12 roof slope` (1,600 KD 12), `4/12 pitch in degrees` (1,300 KD 9), `4/12 roof pitch` (1,300 KD 4), `rafter span calculator` (720 KD 12), `rafter dimensions calculator` (590 KD 11).
- **Cannibalization Boundary:** Strictly **roof rafter geometry** (common gable & shed run/rise, pitch in `X/12` + degrees + `%`, slope factor, tail overhang, plumb/seat cut angles, birdsmouth HAP heel check, common stock lumber buy-length `8–20 ft`, rafter pair counts). Roof decking squares & shingles link to `/shingle-roof-calculator/`.
- **Competitor Mistakes & Gaps Fixed (`6. _Rafter_Calculator_SEO_Build_Spec.md`):**
  - *MyCarpentry / SERP competitors:* return diagonal length only without subtracting half ridge-board thickness (`0.75"` for `2x` ridge), without adding horizontal eave tail overhang length, or mapping exact stock buy length (`14 ft` vs `16 ft` board)! **Fixed**.
  - *Visual SERP edge:* SERP shows 4 YouTube videos + Image Pack -> make our **Live Interactive SVG Framing Triangle** crystal clear with plumb cut, seat cut, ridge thickness subtraction, and tail overhang ticks!
- **Engine (`rafter-engine.ts`):**
  - **Roof Types:** **Gable Roof** (`Run = (BuildingSpan - RidgeThickness) / 2`) vs **Shed / Lean-To Roof** (`Run = FullSpan`).
  - **Pitch Input Modes (Bidirectional):** `X/12` pitch, Degrees (`atan(pitch/12)`), Slope `%`, OR known `Total Rise`.
  - **Geometry Math:**
    - `slopeFactor = Math.hypot(1, pitch / 12)` (`√(1 + (rise/12)²)`)
    - `diagonalMain = Math.hypot(effectiveRun, totalRise)`
    - `overhangDiagonal = overhangHorizontal * slopeFactor`
    - `totalCutLength = diagonalMain + overhangDiagonal`
    - `plumbCutDeg = 90 - pitchDeg` (angle from horizontal; Framing/Speed Square readouts shown explicitly!)
    - `seatCutDeg = pitchDeg`
    - **Stock Buy Length:** Nearest standard even stock board (`8, 10, 12, 14, 16, 18, 20, 22, 24 ft` with waste flag if cut exceeds standard `24 ft` lumber -> suggest engineered I-joist/truss).
    - **Rafter Count:** Roof Length ÷ Spacing OC (`16"` / `24"`) `+ 1` × sides (`2` for gable, `1` for shed).
  - **Structural Safety Guard:** NEVER size rafter depth (`2x6` vs `2x8` vs `2x10`) without span tables—display clear IRC span table reference disclaimer (*"This tool calculates geometry only; lumber depth/grade depends on snow load, dead load & species under the IRC rafter span tables in Section R802"*). Look up the exact table number in the IRC edition you cite; it differs between editions.
- **Live Blueprint Diagram (SVG):** Precision right-triangle gable/shed roof truss profile showing **Total Span**, **Ridge Board Deduction**, **Rise**, **Slope Angle (`°`)**, **Birdsmouth Seat Cut**, **Plumb Cut**, and **Eave Tail Overhang**.
- **Unique Engineering Content (Target ~1,000 words — covers Pitch Chart & 4/12 / 6/12 high-value queries cleanly):**
  - Table 1: **Roof Pitch & Slope Chart (`1/12` to `12/12`)** — Pitch, Degrees, `%` Slope, Slope Factor (`length/ft of run`), Minimum Shingle Slope note.
  - Section: **Quick Readouts for `4/12` (`18.43°`, factor `1.054`) & `6/12` (`26.57°`, factor `1.118`) Pitches + How to Calculate Roof Pitch with a Level & Tape Measure**.
  - Pitfalls: Omitting the half-ridge-board subtraction. It makes each rafter **too long** by `0.75" × slope factor` for a `1.5"` ridge, so the birdsmouth lands off the wall plate. over-notching the birdsmouth deeper than `1/3`–`1/4` of rafter depth, forgetting eave overhang adds diagonal stock length.
  - 3 Sourced FAQs: Ridge subtraction rule, birdsmouth depth limit, `4/12` & `6/12` degree conversions.
- **Sources to Open & Cite:** IRC Chapter 8 (`R802` Wood Roof Framing geometry / birdsmouth notch limit rules) + AF&PA / AWC framing geometry principles.
- **Vitest Coverage:** `24 ft` gable span w/ `1.5"` ridge board at `6/12` pitch (`run = 11.9375 ft`, `rise = 5.96875 ft`, `diag = 13.3466 ft`), `4/12` -> `18.435°`, shed vs gable multiplier `1×` vs `2×`.

---

## Tool 10 — Stud Calculator (`/stud-calculator/`)

- **Primary Keyword:** `stud calculator` (US Vol 3,600 · KD 13 · CPC $2.99 · SERP: 6/10 pages RD 0)
- **Supporting Cluster:** `wall stud calculator` (2,400 KD 12 CPC $2.99), `framing calculator` (2,400 KD 11 CPC $2.04), `framing cost calculator` (590 KD 11), `stud wall calculator` (480 KD 13), `calculate studs` (390 KD 20).
- **Cannibalization Boundary:** Vertical **wall framing lumber** (field studs `16"`/`24"` OC, `2x4`/`2x6`, corner assemblies, T-junction tie-ins, door/window king+jack+cripple allowances, top/bottom plates, header boards). Roof rafters -> `/rafter-calculator/`; trim runs -> `/linear-foot-calculator/`.
- **Competitor Mistakes & Gaps Fixed (`14. Stud_Framing_Calculator_Full_Build_Spec.md`):**
  - *Simple `length ÷ spacing` tools:* underestimate walls by **15–30%** by dropping **L-corners (+2 each)**, **partition T-intersections (+2 each)**, **king/jack opening studs (+4 each)**, and **double top + bottom plates (`3 ×` wall length)**! **Fixed** completely.
  - *No fabricated placeholder `$` prices* (fixed from old draft!).
- **Engine (`stud-engine.ts`):**
  - **Inputs:** Total Wall Length (`ft + in` or `m`), Wall Height (`8 ft` [92-5/8" precut], `9 ft` [104-5/8"], `10 ft` [116-5/8"], `12 ft`, or Custom), Stud Spacing (`16" OC` / `24" OC` / `400mm` / `600mm`), Lumber Size (`2x4` = `1.5"×3.5"` actual vs `2x6` = `1.5"×5.5"` actual), Top Plate (`Double` [3 plates total] vs `Single`), Corners (`2`), T-Junctions (`1`), Doors (`1`), Windows (`1`), Waste % (`0/5/10/15%` via exact integer formula!).
  - **Math (`STUD_ENGINE_CONFIG`):**
    - `fieldStuds = ceil(totalLengthIn / spacingIn) + 1`
    - `cornerStuds = corners * 2` (3-stud corner assembly minus 1 already counted in field)
    - `tStuds = tJunctions * 2`
    - `openingStuds = (doors + windows) * 4` (2 king + 2 jack; note cripple studs often salvaged from cutoffs!)
    - `totalStuds = ceil((fieldStuds + cornerStuds + tStuds + openingStuds) * (100 + wastePct) / 100)`
    - `plateLf = totalLengthFt * (doubleTop ? 3 : 2)` -> `16 ft` (or selectable `8/10/12/16 ft`) plate boards
    - `headerBoards = (doors + windows) * 2` (width/depth note: header sizing depends on load/span per IRC!).
  - **Outputs:** Total Studs Breakdown (`Field + Corner + T + Opening + Waste`), Recommended Precut Stud Length (`92-5/8"` etc.), Top/Bottom Plate `LF` & `16-ft` Boards (including pressure-treated bottom plate note for concrete slabs), Header Board Count, Wall Gross Area (`ft²`), Optional User Cost (`$/stud`, `$/plate board`).
- **Live Blueprint Diagram (SVG):** Front wall framing elevation showing **Bottom Plate, Double Top Plate, Vertical `16"`/`24"` OC Stud Ticks, Corner Clusters**, and **Framed Door/Window Opening (Header + King + Jack Studs)** scaling dynamically!
- **Unique Engineering Content (Target ~850 words):**
  - Table 1: **Precut Stud Length vs Ceiling Height & Nominal-to-Actual Lumber Dimensions (`2x4`, `2x6`)**.
  - Table 2: **`16" OC` vs `24" OC` Spacing Quick Counts (`8 ft` to `40 ft` walls) + Plate & Corner Allowance**.
  - Pitfalls: Why precut studs measure `92-5/8"`: with 3 plates (`4.5"`) the framed wall is `92.625" + 4.5" = 97.125"` tall, which fits a `96"` drywall sheet and leaves `1-1/8"` for ceiling drywall and clearance. The plates are added to the stud, not subtracted from 96". omitting pressure-treated sill/bottom plate on concrete slabs, counting `0` extra studs for corners/intersections.
  - 3 Sourced FAQs: Stud count for a `10 ft` or `12 ft` wall at `16" OC`, why precuts are `92-5/8"`, `16" vs 24" OC` bearing rule note.
- **Sources to Open & Cite:** IRC Chapter 6 (`R602` Wood Wall Framing — stud spacing, top plates, header/king/jack structural disclaimers); AWC / American Lumber Standard nominal vs dressed dimensions (`PS 20`).
- **Vitest Coverage:** Exact integer waste test (`subtotal=50, waste=10% => exact 55`), precut height lookup (`8ft -> 92.625"`, `9ft -> 104.625"`), zero corners/openings baseline.

---

## Tool 11 — Shingle Roof Calculator (`/shingle-roof-calculator/`)

- **Primary Keyword:** `shingle roof calculator` (US Vol 1,300 · KD 10 · SERP: ONLY 3 readable sites, 2 dead 404s, 2 App Store, 1 empty FB, broken vCalc!)
- **Supporting Cluster:** `roofing calculator` / `roof shingle calculator` / `how many bundles of shingles do i need` / `roofing squares calculator`.
- **Cannibalization Boundary:** Strictly **asphalt shingle & component materials** (roofing squares, shingle bundles by shingle class, ridge cap bundles, starter strip linear feet, synthetic/felt underlayment rolls, drip edge, ice & water shield, roofing nails). Roof truss/rafter length -> `/rafter-calculator/`. NO unverified contractor installed cost figures!
- **Competitor Mistakes & Gaps Fixed (`05_Shingle_Roof_Calculator_Competitor_Analysis.md`):**
  - *ServiceTitan error:* wrote *"divide pitch multiplier by area"* (gives absurd tiny result instead of *multiply*!), plus contradicted `"64"` vs `"66"` bundles in the same example. **Fixed** (`pitchedArea = footprintArea × pitchFactor`).
  - *Omni Calculator gap:* zero waste factor (`10–15%`) and zero starter/ridge/drip edge outputs. **Fixed**.
  - *Most tools:* treat architectural, 3-tab, and heavyweight designer shingles as identical `3 bundles/square` (`33.3 ft²/bundle`)—overweight designer shingles drop to **4–5 bundles/square** (`20–25 ft²/bundle`), causing huge jobsite shortages! **Fixed** with selectable shingle class + editable bundle coverage.
- **Engine (`shingle-engine.ts`):**
  - **Inputs:** Multi-Section Footprint (`L × W` planes or known `Roof Area`), Eave + Rake Overhangs (optional quick adjust), Roof Pitch (`1/12` to `12/12` or degrees — toggles off if user enters pitched deck area directly!), Complexity Waste (`10%` Simple Gable, `12–15%` Hip/Valley), Shingle Type (`Standard 3-Tab [3 bundles/sq = 33.3 ft²]`, `Architectural Dimensional [3 bundles/sq]`, `Heavyweight Designer [4–5 bundles/sq editable]`), Ridge + Hip Length (`ft`), Eave + Rake Perimeter (`ft`).
  - **Outputs:** Flat Footprint vs **True Pitched Roof Area (`ft²` / `m²`)**, **Roofing Squares** (`AreaWithWaste / 100`), **Shingle Bundles** (`Math.ceil(AreaWithWaste / coveragePerBundle)`), Starter Strip Course (`Eaves` linear ft -> bundles @ manufacturer linear yield), **Ridge Cap** (`Ridge + Hip ft` -> bundles @ `~20–35 ft/bundle` depending on ridge shingle type, editable), Underlayment Rolls (nominal vs overlapping net coverage e.g. `1,000 ft²` synthetic roll / ~`900 ft²` effective with lap), Drip Edge (`10-ft` pieces), Optional User Cost (`$/bundle`).
- **Live Blueprint Diagram (SVG):** Top-down gable/hip roof plan + side pitch projection showing **Footprint Area vs Sloped Roof Plane**, highlighted **Eaves (Starter + Ice/Water)**, **Rakes (Drip Edge)**, and **Ridge Line (Ridge Cap)**!
- **Unique Engineering Content (Target ~850 words):**
  - Table 1: **Shingle Bundles per Square & Coverage by Shingle Class (`3-Tab`, `Architectural`, `Designer`)**.
  - Table 2: **Pitch Multiplier Adjustment Table (`3/12` to `12/12`)** showing true sloped area increase from flat footprint (`+3.1%` to `+41.4%`).
  - Pitfalls: Measuring attic/house footprint (`1,800 ft²`) instead of sloped pitched deck (`2,012 ft²` @ `6/12`), cutting regular 3-tab for ridge caps without checking manufacturer wind/warranty rules, ordering architectural bundles for starter rows instead of dedicated starter strip rolls, low-slope `< 2/12` shingle prohibition (`2:12–4:12` double-underlayment IRC note).
  - 3 Sourced FAQs: Bundles per square difference (`3` vs `4–5`), why pitched area > house sq ft, waste `%` for gable vs hip roofs.
- **Sources to Open & Cite:** GAF / Owens Corning Timberline / Oakridge published shingle & ridge-cap bundle coverage specification sheets; IRC Section `R905.2` (minimum roof slope `2:12` & double-underlayment `2:12–4:12` rules).
- **Vitest Coverage:** Footprint `2,000 ft²` @ `6/12` (`factor 1.11803 -> 2,236.1 ft²`), +`10%` waste (`2,459.7 ft²`) -> `25` squares / `74` standard bundles (`33.3 ft²/bundle` check!), designer `4 bundles/sq` check.

---

## Tool 12 — Linear Foot Calculator (`/linear-foot-calculator/`)

- **Primary Keyword:** `linear foot calculator` (US Vol 4,400 · KD 11 · SERP: 8/10 pages RD <= 10, median RD 4, Trestlewood RD 4 getting ~8K traffic!)
- **Supporting Cluster:** `linear foot` (6,600 KD 12), `how to calculate linear feet` (4,400 KD 10), `linear feet calculator` (4,400 KD 19), `lineal feet` (2,400 KD 19), `square feet to linear feet` (1,900 KD 11), `sq ft to linear ft calculator` (1,600 KD 10), `linear feet to square feet calculator` (1,300 KD 14), `how to figure out linear feet` (1,300 KD 8), `how to get linear feet` (1,300 KD 13 · CPC $2.04), `how to measure linear feet` (1,300 KD 11).
- **Cannibalization Boundary:** Strictly **totaling multi-unit linear runs (boards, fencing, trim, pipe, siding)** + **Area ↔ Linear Foot conversion (`LF = Area / WidthFt`)**. General 2D `L × W` room area goes to Batch 2 Square Footage; vertical framing wall studs stay on `/stud-calculator/`.
- **Competitor Mistakes & Gaps Fixed (`5. Linear Foot Calculator`):**
  - *Conversion calculators:* convert `sq ft → linear ft` by guessing a hardcoded width (`5.5"` decking or `6"` flooring), giving completely wrong material counts for `3.5"` or `7.25"` boards! **Fixed** by making **Board / Material Coverage Width (`in` or `mm`) a mandatory explicit input** with quick actual-width chips (`1x4 = 3.5"`, `1x6 = 5.5"`, `5/4x6 = 5.5"`, `3.25" flooring`, `12" siding`, Custom).
- **Engine (`linear-foot-engine.ts`):**
  - **Tab 1 — Add Linear Runs & Stock Piece Count:** Multi-row lengths (`Qty × Length` in `ft`, `in`, `yd`, `m`, `cm`), Waste `%`, plus optional **Stock Board Buy Length** (`8/10/12/16 ft` -> estimates stock boards needed, noting cut optimization variance!).
  - **Tab 2 — Sq Ft ↔ Linear Ft Conversion:** Bidirectional (`Area + Effective Material Width -> Linear Feet` and `Linear Feet + Effective Width -> Square Feet`), plus **Nominal vs Actual Coverage Width** prompt so `6"` nominal decking uses `5.5"` actual (`+ ~0.125"` gap option!).
  - **Outputs:** Total Net Linear Feet, Linear Feet w/ Waste, Inches / Yards / Meters, Equivalent Area (in Tab 2), Suggested Stock Pieces, Optional User Cost (`$/LF` or `$/board`).
- **Live Blueprint Diagram (SVG):** Mode 1 shows stacked multi-length runs + end-cut waste strip; Mode 2 shows **Strip Width (`in`) × Linear Run (`ft`) = Area (`ft²`)** grid with explicit nominal-vs-actual width callout.
- **Unique Engineering Content (Target ~800 words):**
  - Table 1: **Nominal vs Actual Lumber Widths & Linear Feet Required per 100 ft²** (`1x4 [3.5"] = 342.9 LF`, `1x6 [5.5"] = 218.2 LF`, `1x8 [7.25"] = 165.5 LF` + gap note for decking!).
  - Table 2: **Unit Conversions to Linear Feet** (`1 yd = 3 LF`, `12 in = 1 LF`, `1 m = 3.28084 LF`).
  - Section: **Linear Foot vs Square Foot vs Board Foot** (short side-by-side comparison — crisp 1-paragraph distinction without cannibalizing a future Board Foot tool!).
  - Pitfalls: Using nominal `6"` width instead of `5.5"` actual when ordering `5/4x6` decking (leaves order **~8–9% short** before waste!), ignoring decking board-to-board gap (`1/8"`), forgetting miter/butt-joint cutoff drops on `12 ft` vs `16 ft` stock lengths.
  - 3 Sourced FAQs: `lineal` vs `linear` foot spelling, square feet to linear feet width formula (`Area ÷ (WidthIn / 12)`), why nominal width under-orders lumber.
- **Sources to Open & Cite:** NIST / American Softwood Lumber Standard (`PS 20` nominal vs dressed lumber widths); U.S. Customary / SI length factors.
- **Vitest Coverage:** `100 ft²` @ `5.5"` actual (`100 / (5.5/12) = 218.18 LF`), multi-unit row sum (`3 ft + 24 in + 2 yd = 11 LF`), gap width adjustment accuracy.

---

## Pre-Launch Cross-Tool Verification Checklist (Run Before Phase 1 Deploy)

1. Zero two pages target the same primary head term (`Concrete` vs `Cubic Yard` vs `Stone` cleanly separated).
2. Every engineering constant in `src/lib/engines/*.ts` traces to a URL-verified entry in `src/data/sources.ts`.
3. Zero invented price figures in code or HTML.
4. Every tool page passes Vitest unit-switch invariance + IEEE-754 integer rounding tests.
5. Visible prose on every page is **≤ 1,200 words**, with no minimum, and `<= 4` FAQs synced 1:1 to JSON-LD.
6. Every worked example in the page text equals the engine output (Vitest), including the wireframe numbers.
