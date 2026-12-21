# TurfPlan Pro — Approved Work Not Yet Verified in Floot

**Purpose:** Preserve approved additions and decisions that are not yet verified as complete in Floot. A December 18 source audit has now identified several partial/implemented foundations; see [Floot Implementation Status](FLOOT_IMPLEMENTATION_STATUS.md) for checkmarked source-present items and remaining gaps. This register remains focused on acceptance and verification, not proof that a feature is absent merely because its full workflow is unfinished.

## Status rules

- **Not verified in Floot:** No adequate current-source and test evidence is recorded.
- **Planned:** Approved for a later phase.
- **Blocked:** Cannot be verified or implemented until a dependency/access limitation clears.
- A requirement in this file is not proof of implementation or QA.

## Recent design/build additions to reconcile against Floot

These items were discussed or worked on in the December 15–16 sessions. The current source has now been inspected; partial code presence is recorded in the implementation status file. Keep these acceptance checks open until behavior and edge cases are verified.

- [ ] **Toolbar actions:** verify Undo, Redo, Full Screen, and Options controls all work. The December 15 session recorded an implementation attempt for toolbar actions; full-screen remains a known nonfunctional control in the December 17 audit. Confirm each control against current source and interactive behavior.
- [ ] **2D roll/cut layout:** verify the optimizer's progression to a true 2D layout using shelf/row packing where appropriate. Preserve each section's grain/fiber direction and user-selected roll direction; respect 14.5-ft usable width, 100-ft maximum, and per-cut whole-foot rounding plus 2-ft allowance. Earlier implementation was reported, but typecheck/verification was not conclusive.
- [ ] **Reusable remnant inventory:** the December 15 discussion identified remnant inventory as the next optimizer step. Track remnants distinctly from waste and only reuse compatible pieces when product, width, length, grain, and physical cutting layout permit. Treat this as pending until confirmed in source and tests.
- [ ] **Shape refinement:** add preview-first rounded/squared refinement with adjustable strength for both turf and exclusion polygons; protect measured area from unintended changes and provide undo/revert. Verify geometry and calculations remain consistent.
- [ ] **Theme support:** retain both dark and light modes and verify the user can switch between them without losing project state or reducing drawing/control usability.
- [ ] **Per-section roll direction:** allow roll direction to be changed independently by section, including a custom angle; recalculate seams, cuts, waste, and material requirements. Keep roll unroll direction distinct from fiber/pile direction, show direction arrows, and persist settings in saved projects and relevant PDFs.

## Immediate residential Phase 1 verification and fixes

- [ ] Full-screen editing: real expanded mode; all drawing/editing tools remain usable; clear exit control; preserve drawing, zoom, and selection entering/exiting; verify Designer on desktop and phone/tablet previews. Physical-device testing must be reported separately.
- [ ] Custom turf areas: circles and semicircles must contribute to installed sqft, material assignments, roll direction/count/length, exclusions, orientation, combined layouts, and production diagrams.
- [ ] Save/open/autosave: persist and restore drawing, zoom, selection as appropriate, project state, and calculated values; verify new-project reset and reopening. Source fix added 2026-12-21 to reset turf/grid visibility when starting a new project; interactive acceptance remains open.
- [ ] Undo/redo: verify geometry, object edits, numeric edits, zoom-related dirty state, and restoration behavior.
- [ ] Dynamic edge snapping: snap toward relevant boundaries when appropriate, release naturally, avoid slivers, and never force partially-outside objects fully inside.
- [ ] Object identity labels: overlapping objects must retain readable identity through labels/callouts/leader lines; selected-object type must be obvious.
- [ ] Partial physical footprints: retain full object dimensions and subtract only the true intersection with the installation area; unknown partial dimensions must be labeled approximate.
- [ ] Movable house/building: reposition and snap appropriately; house, patio, and deck remain independent; visual movement alone does not alter turf calculations.
- [ ] Default house-edge turf boundary: turf reaches the house where no attached structure intervenes; structures block only their actual frontage; allow manual edits.
- [ ] Rounded/squared object corners: choose on creation and change later; drawing and geometry must agree.
- [ ] Measurement annotations vs functional setbacks: annotations are visual-only; real clearance strips/no-turf surfaces affect area and rolls.
- [ ] Duplicate action: duplicate user-created turf areas and objects with settings/materials/style intact, unique identity, independent editing, and calculation inclusion.
- [ ] Patio visual stacking: patio behind other objects but remains selectable/editable; newly added objects above it; no calculation side effects.
- [ ] Numeric-input validation and exact measurement editing.
- [ ] Roll accounting: 14.5-ft usable width (15-ft nominal less 6-in trim), 100-ft maximum, and for each physical cut round required length up to a whole foot then add a separate 2-ft ordered allowance.
- [ ] Obstacle-aware roll production: full-width blockers can create separate runs; partial-width interior obstacles are trimmed around where feasible; edge blockers start/end affected runs at the obstacle edge; combine cuts only when the physical layout, grain, widths, lengths, and max length genuinely permit it.
- [ ] Verify zoom persistence (60–150% clamp, reset/new project behavior, save/open, autosave, fit/reset controls) with regression coverage.
- [ ] Touch interaction: deliberate draw/select/object drag; two-finger pan; pinch zoom; comfortable targets; portrait/landscape support; avoid disabling useful page scrolling or confusing canvas gestures.

## Materials, pricing, and installation complexity — later phase

- [ ] Saved Material Price Library with product name and manually entered price per sqft.
- [ ] Search/select saved turf products; populate name and price.
- [ ] Project-level price overrides do not mutate shared library; preserve historical pricing snapshots; explicit user action required to update a project from changed library pricing.
- [ ] Project-only Other/Custom Turf; do not silently add it to shared library.
- [ ] Missing prices display exactly **Price not included**; never invent a price or treat missing as $0. Production rows show this exact text for unpriced items; subtotals include only known-priced items.
- [ ] Manual per-sqft turf pricing is preferred over background SGW pricing API calls.
- [ ] Weed barrier and gopher mesh quantity/coverage calculations based on actual turf installation area, excluding pools/patios/beds/non-turf surfaces and accounting for coverage/waste/roll count.
- [ ] Optional geotextile with user-defined coverage portion.
- [ ] Manual quantities for tape, adhesive, nails/staples, infill, base, edging/perimeter restraints, and drainage. Do not auto-calculate tape or adhesive quantities.
- [ ] Installation complexity: slope/grading, trees/beds/pools/obstacles, hand cutting/detail trimming, paver trimming; count where possible and allow manual adjustments.
- [ ] Distinguish hand-cut pavers from paver ribboning; optional separate user-entered business prices.
- [ ] No wages, pay, payroll, labor rates, or other company-tool financial calculations.

## Putting green, fringe, and hole accessories — later phase

- [ ] Multiple putting-green turf products and custom sqft inputs for green and fringe.
- [ ] One combined **Putting Green + Fringe** control. When selected, green/fringe are a special-install group; when unselected, both classify as Yard Turf without changing geometry.
- [ ] Green surface may have its own product/price. Fringe defaults to Yard Turf product/price; no separate fringe price by default; custom fringe product/price remains optional.
- [ ] Fringe material cost uses Yard Turf's entered price when defaulted to Yard Turf.
- [ ] Default fringe production is one dedicated full roll for seam quality.
- [ ] **Zombie Together** is explicit opt-in for compatible remnant assembly; never silently combine pieces.
- [ ] Same-product fringe may continue an existing Yard Turf roll/run when geometry, roll limits, grain, and actual cutting layout make it physically feasible; prefer this valid continuous option when it reduces seams/waste, otherwise use a dedicated roll.
- [ ] Multiple numbered, movable/removable holes/flags; one complete Hole Kit per designed hole; user can adjust extras.
- [ ] Optional Residential Cup Covers.

## Production handoff, estimates, and PDFs — later phase

- [ ] Separate customer Design/Rendering PDF (no seams) and Production Recommendation Form/PDF (production seams/cuts visible).
- [ ] Production form/PDF includes installation area; turf ordered grouped by product/type; every individual roll and dimensions; nominal vs usable width; physical cut and ordered lengths; ordered quantity/area; entered prices/subtotals/partial totals only when supplied; accessories; notes; cutting diagram; grain direction; reusable remnants.
- [ ] Clearly distinguish installed sqft from ordered material area/length.
- [ ] Use **Recommended Materials**, **Production Requirements**, and **Production Handoff** terminology.
- [ ] No purchasing, checkout, supplier ordering, or automatic order placement.
- [ ] Ground preparation remains separate.
- [ ] No fabricated missing prices, tape/glue quantities, or labor/payroll.
- [ ] Automatic estimate calculation from area, product prices, configured materials, and complexity only. The custom/manual estimate builder was explicitly removed; do not add manual estimate charges or a build-your-own line-item estimate workflow.
- [ ] Calculation transparency, production warnings/review checklist, and explicit manual production overrides.

## Projects, revisions, backup, and portability — later phase

- [ ] Per-user sign-in and saved projects.
- [ ] Named/versioned snapshots with timestamps, active/current state, and chronological history.
- [ ] Compare any two revisions visually and numerically: installed sqft, sqft by product, rolls/lengths, waste/remnants, seams, and costs.
- [ ] Distinguish geometry/design changes from pricing-only changes.
- [ ] Restore a revision as active without mutating the saved snapshot; recompute derived values; preserve per-revision price snapshots.
- [ ] Complete editable project backup/export/import: geometry, editable objects, assignments, measurements, pricing snapshots, revisions, and production recommendations.
- [ ] Project photos and notes for pre-install conditions, difficult areas, drainage/grading, production instructions, internal notes, and handoff.

## Commercial and future product paths

- [ ] New Project → Residential Installation or Commercial Installation.
- [ ] Commercial Installation → General Commercial Installation or Miniature Golf Course.
- [ ] General commercial: large properties, multiple zones, standalone greens, per-zone products/prices/directions, complex shapes/exclusions, production optimization, estimates/PDFs, scale/performance.
- [ ] Miniature golf: indoor/outdoor course modes; outdoor property/landscape and indoor interior layout; custom contours, holes/cups, fairways, tee areas, fringe, obstacles, turf products, ramps, tunnels, bridges, decorative features, estimates, and production handoff.
- [ ] Playground design remains deferred until commercial work is completed and tested.
- [ ] Satellite mapping/address lookup/tracing remains later roadmap work; manual drawing stays fully capable, and satellite suggestions must be editable and installer-confirmed, not treated as survey-grade.

## Release gate

Do not create the first formal residential release until Phase 1 exit criteria are tested and verified. Record the exact Floot checkpoint/project version and Git commit SHA. Release the residential baseline before starting commercial and miniature-golf implementation.

See also:
- [Complete product requirements](PRODUCT_REQUIREMENTS.md)
- [Phased roadmap](../roadmap/ROADMAP.md)
- [Phase 1 backlog](../roadmap/PHASE_1_BACKLOG.md)
- [Development workflow](DEVELOPMENT_WORKFLOW.md)

## Additional earlier-window requirements to reconcile against Floot

The following requirements were recovered from earlier TurfPlan Pro design conversations and must be checked against the current Floot implementation. Their presence in this register does not establish that they are implemented:

- [ ] Natural-language plan editing: conversational change request, preview of proposed geometry and affected measurements/calculations, explicit approval, undo, and synchronized update of drawing/measurements/roll optimization.
- [ ] Furniture and plant objects: drag, resize, rotate independently; overlap checking; visual-only by default unless explicitly marked as turf exclusions.
- [ ] Multi-area setup: exact named presets, multiple areas, exclusions, per-area and combined square footage, cross-area roll optimization, and no double-counting.
- [ ] Production Recommendation Form: group by turf name/type, number each roll, show quantity, 14.5-ft usable width, length, area, and entered price; default unnamed groups to “Putting Green Turf” or “Yard Turf.”
- [ ] Exact missing-price treatment: **“Price not included”** (this supersedes the earlier draft wording “N/A — Pricing not entered”); show only known-priced subtotals/partial totals and never treat missing price as zero/free.
- [ ] Putting Green + Fringe checkbox reclassifies without changing/deleting geometry; selected/unselected states move area between special-install and Yard Turf classification without double-counting and trigger recalculation of quantities, pricing, totals, roll recommendations, and production PDF.


## 2026-12-18 — Estimator, proposal, and payment features awaiting Floot verification

- [ ] Separate internal turf purchase cost from user-entered customer turf price; use customer prices for proposal calculations.
- [ ] User-entered customer prices for ancillary products and a custom project-level labor amount.
- [ ] Editable main-yard and optional putting-green project prices; inline editing; inclusion slider; excluded putting-green amount persists and is restored when re-included.
- [ ] Editable project Scope of Work, project name, turf type, and putting-green inclusion appear correctly in customer proposal.
- [ ] Customer proposal defaults to project details and one overall total rather than a receipt-style itemized material-price list.
- [ ] Cash/check total, configurable/provisional credit-card adjustment (currently 3%, not confirmed), and financing totals calculate correctly.
- [ ] Financing offers show monthly payments and allow customer-side switching: 12 months at 0%, 5 years at 7.99%, 10 years at 8.99%; verify lender terms/disclosures before production.
- [ ] Customer view does not expose supplier purchase costs, internal buffer, margin, or profit.
- [ ] Payment UI follows approved visual direction: green cash/check panel with white inset price box; blue credit-card section; distinct lavender/purple financing panel.
- [ ] Margin control proposed at 15%–40%; calculation base still requires confirmation and must avoid double-counting margin on already customer-priced materials.


## 2026-12-18 — Financing is display-only; external provider handles financing

- [ ] Verify financing offers are informational display only: 12-month 0%, 5-year 7.99%, and 10-year 8.99%, with estimated monthly payments and terms.
- [ ] Customer may switch/highlight offers to review details, but no application or financing transaction occurs in TurfPlan Pro.
- [ ] No lender/API integration, credit application/data collection, loan origination, approval, servicing, or financing payment processing.
- [ ] Customer-facing language clearly states financing must be applied for and arranged separately with the provider, subject to provider terms/approval.


## 2026-12-18 — Rock installation pricing library awaiting Floot verification

- [ ] Saved Rock Installation pricing entries support a name and separate internal base cost per sq. ft. and customer price per sq. ft.
- [ ] Users can save, search, and select entries; selection populates both prices in the estimator.
- [ ] Project-level overrides do not mutate the saved library entry.
- [ ] Rock bed estimate uses measured square footage × customer price per sq. ft.; internal base cost remains private.
- [ ] Retaining wall remains separately custom-priced as a project amount.
- [ ] Rock Installation inclusion slider, preserved excluded price, editable component amount, and project-specific scope of work function correctly.
- [ ] Customer proposal identifies the component as “Rock Installation” and does not expose internal base cost.


## 2026-12-18 — Retaining wall project-specific pricing correction

- [ ] Retaining walls are not saved in or selectable from the Rock Installation pricing library.
- [ ] Each project allows a custom internal/base retaining-wall cost amount and a separate customer-facing retaining-wall price amount.
- [ ] Both retaining-wall amounts are independently editable per project and do not become reusable library entries.
- [ ] Customer proposal uses the customer-facing retaining-wall amount only; internal/base cost remains private.
