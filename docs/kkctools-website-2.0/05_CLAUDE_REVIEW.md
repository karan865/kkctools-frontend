# Claude review of files 00–04 (2026-12-05)

Every claim was checked against `docs/keywords analysis/` and `docs/seo-safety-kkctools/`, and every formula was recomputed by hand. Fixes are already made in files 00–04. **If anything conflicts, this file wins.**

## Verdict

The architecture, design and launch scope are good to build from, now that the fixes below are in. The plan respects every rule in `01_NEVER_DO.md`: 12 tools in one niche, a slow cadence, no unsourced prices, ≤ 4 FAQs, an honest About page and a guard from day 1.

## What I checked and found correct

- **Keyword data:** all supporting keyword volumes and KDs in file 03 match the source (20 checked), except brick (fixed).
- **Competitor bugs:** each claim matches our competitor files:
  - the Raumlens unit switch;
  - ConcreteCalPro having no metric and near-duplicate slab pages;
  - Omni's 19 vs 21 pieces;
  - Procore's missing end bar;
  - ServiceTitan's "divide the multiplier by the area" and its 64 vs 66 bundles.
- **Formulas and test numbers recomputed:**

  | Tool | Check |
  |---|---|
  | Asphalt | 12.083 t; 1.96 t/yd³ |
  | Rebar weights | #3–#8 and 8–25 mm |
  | 40d laps | 15 / 20 / 25 in |
  | Rafter | run 11.9375 ft, diagonal 13.3466 ft, 4/12 = 18.435° |
  | Shingle | 2,236.1 → 2,459.7 ft² → 74 bundles; pitch +3.1% to +41.4% |
  | Brick | 6.857 per sq ft |
  | Linear foot | 342.9 / 218.2 / 165.5 LF per 100 ft² |
  | Cubic yard | 201.97 gal; 13.5 and 9 bags |
  | Concrete bags | 90 / 72 / 60 / 45 per yd³ |
  | Sand | ~54 bags per yd³ |
  | Stud | the 50 × 1.1 float-rounding claim is true |

- **Cloudflare redirect plan:** correct. I added the custom-domain requirement.

## What was wrong, and is now fixed

| # | File | Problem | Fix |
|---|---|---|---|
| 1 | 03 | Brick volume "12,100 / KD 20 / $0.85". This is not in any source file. | 5,400 / KD 1 / $2.19 (global 17,900) |
| 2 | 03 | Concrete stairs formula `riser × tread × steps × width`. This under-counts solid stairs. | `width × tread × riser × n(n+1)/2`, plus a test example |
| 3 | 01 | Wireframe numbers were wrong (1.36 yd³, 62 bags) | 1.63 yd³, 44 ft³, 1.25 m³, 74 / 98 bags |
| 4 | 03 | Stud precut text said the plates "subtract from 96 in" | Plates add to the stud: 97-1/8 in wall, fits a 96 in sheet |
| 5 | 03 | Rafter pitfall said skipping the ridge subtraction leaves the rafter "short" | It makes the rafter too long |
| 6 | 03 | "~500 bricks per pallet" default, with no source | Now an empty user input |
| 7 | 03 | UK brick "60/m²" | Exact 59.26/m² |
| 8 | 03 | A specific IRC table number, which differs between editions | Edition-neutral wording |
| 9 | 02 | `HowTo` and `SearchAction` schema. Google retired both rich results. | Removed |
| 10 | 02 | Audit finding numbers were wrong in several places (F4/F6/F8/F9) | Matched to `03_AUDIT` (F5/F7/F9/F11) |
| 11 | 01/02/03/04 | Word limits conflicted (400–850 vs 550–1,200), and the guard had a **minimum** | ≤ 1,200, no minimum. A minimum forces padding, the v1 mistake. |
| 12 | 02 | About text claimed the founder "verifies every constant" | Draft text names the AI tools; an honesty gate allows the claim only if REVIEW_LOG proves it |
| 13 | 02 | Tool pages all used one fixed zone order A–F, which recreates the template footprint | Only A and F fixed; B–E optional and reorderable |
| 14 | 03 | Cited ASTM, ACI and BS directly, but they're paywalled | Rule #4: cite the free page actually opened |
| 15 | 03 | All densities and presets read as facts | Rule #5: each is a candidate until its source is opened; no source means a user input |
| 16 | 04 | `sitemap-index.xml` vs 00's `sitemap.xml`; 300 KB gzip vs 150 KB; "Batches 4–9 unverified" | Made consistent: `sitemap.xml`, 150 KB; competitor files exist |
| 17 | 04 | Banned word "Benefits" anywhere in the HTML would fail normal prose | Checked in headings only |
| 18 | 00 | Pinned "Astro 5" | The latest stable version when scaffolding |

## Not fixable in docs: owner decisions before the build

1. **Domain and brand name.**
   - Don't use "kkc" or "kkctools" in the new name. Gemini's folder name `kkctools-website-2.0` is only a working name.
   - The doc uses `new-construction-calculators/` as the repo folder. Fine.
2. **Contact email** for `site.ts`. A real inbox you read.
3. **Source checking.** Will you personally open each source and tick REVIEW_LOG? The About text depends on your answer (file 02 §3.1).
4. **Founder photo and Instagram on both sites.**
   - Being the same real person on both sites is honest and fine. Just don't link the sites to each other.
   - Your call whether the Instagram link goes on the new site.
5. **Fill Dirt vs Dirt URL:** do the incognito SERP check (file 03, Tool 4) before building.

## Build order

1. Scaffold the project and the verify pipeline (guard included).
2. Build the shared components.
3. Build the 12 engines, each with tests and an opened source, one tool at a time.
4. Write the page text.
5. Owner review: REVIEW_LOG must be complete.
6. Launch all 19 URLs on one day. They are the site's first pages, so the cadence gate starts after launch.
7. Then follow the file 04 cadence.
