# TurfPlan Pro — Phased Roadmap and Status

Status key: **Active** = current focus; **Planned** = approved, not yet started; **Deferred** = explicitly postponed; **Blocked** = cannot proceed until dependency/access is available. A [Floot implementation audit](../documentation/FLOOT_IMPLEMENTATION_STATUS.md) records source-present features with checkmarks and separates implementation from QA. Checkmarks in that audit do not imply release readiness.

## Approved dependency-aware implementation order

Follow this detailed residential-first build order within the milestone roadmap below. Complete each coherent batch with typecheck/regression tests, authenticated workflow QA where available, a changelog update, and a GitHub sync before proceeding.

1. **Core stability and project data architecture.** Stabilize project state, save/open/autosave, account separation, new-project reset, reload restoration, undo/redo, zoom, and numeric validation. Establish data structures early for zones, geometry, objects, material assignments, user-entered pricing and historical price snapshots, production outputs, and revision snapshots.
2. **Residential geometry and Designer.** Complete shapes, presets, multi-area geometry, exclusions, object behavior, snapping, duplication, shape refinement, measurements, and installed-area calculations. Verify drawing-to-area integration, responsive/touch interactions, themes, zoom, undo/redo, and full-screen editing.
3. **Roll calculation and production engine.** Replace approximate lane sampling with a physically feasible optimizer using 14.5-ft usable width, 100-ft maximum roll length, per-cut whole-foot rounding plus 2-ft ordered allowance, grain, direction, obstacles, seams, and feasible cut grouping. Distinguish installed area, physical cut length, ordered length/area, waste, and compatible reusable remnants. Implement putting-green/fringe production constraints here, including same-product continuous fringe extension only when physically feasible.
4. **Materials and pricing foundation.** Build the reusable turf Material Price Library, custom project-only products, project overrides, historical price snapshots, separate supplier costs/customer prices, ancillary material definitions/quantities/pricing, and Rock Installation pricing data structures. The underlying snapshot/data structures are established in step 1; this step builds the user-facing libraries and workflows.
5. **Installation classification and estimating.** Implement Putting Green + Fringe grouping/pricing defaults, holes/kits, Rock Installation and project-only retaining-wall pricing, installation complexity, paver pricing, project labor amount, and controlled estimate components. Keep geometry/scope separate from pricing inclusion toggles and preserve excluded values.
6. **Production documents and customer proposal.** Produce separate customer Design/Rendering and operational Production Recommendation PDFs. Complete proposal scope, project total, component inclusion, payment presentation, and informational financing only after terms and assumptions are confirmed.
7. **Project management and portability.** Add named revision history, visual/numeric comparisons, restore, complete editable backup/import/export, photos, and notes. Preserve immutable revision and historical pricing snapshots.
8. **Residential acceptance testing and release.** Complete end-to-end regression, desktop/phone/tablet preview QA, authenticated save/open/autosave, full-screen, touch, geometry, production, estimator, proposal, and PDF verification. Only then create `v1.0.0-residential` with exact source commit, Floot checkpoint/version, test evidence, and known limitations.
9. **General commercial installations** — only after residential release.
10. **Miniature-golf course designer** — after the commercial foundation.
11. **Final cross-product performance and regression testing** — validate residential, commercial, and miniature-golf workflows.

**Dependency rule:** establish data structures and price-snapshot support early, but do not complete estimator calculations until geometry and production quantities are reliable. Full user-facing material libraries follow the quantity foundation; PDFs/proposal follow their production and estimate dependencies. Commercial and miniature-golf work remain gated behind the residential release.

## Phase 1 — Residential foundation stabilization
**Status: Active — partial implementation in Floot; QA and critical fixes remain**

The December 18 source audit confirms a working Designer foundation, basic shape/object editing, preliminary area/roll calculations, account-backed project save/open, and several editing controls. See the [Floot implementation checklist](../documentation/FLOOT_IMPLEMENTATION_STATUS.md) for the source-backed checkmarks. These are not Phase 1 exit approvals.

Stabilize existing residential project before adding major new modules:
- Residential geometry and shape support (rectangles, freeform/polygons, circles, semicircles).
- Correct installed-area calculations and exclusions, including partial physical footprints.
- Geometry-based 14.5-ft usable roll optimizer, max-length enforcement, per-cut rounding + 2-ft allowance, obstacle/run logic, grain/direction.
- Numeric measurement editing and calculation transparency.
- Designer preview, responsive/touch behavior, full-screen editing, object identity, snapping, duplication, visual stacking.
- Undo/redo, project persistence, save/open/autosave and restoration.
- Regression tests and verified desktop/phone/tablet Designer previews.

Urgent known defects: the full-screen control has received a code repair (dedicated toolbar entry/exit, native fullscreen plus CSS fallback, Escape exit, and scroll lock); authenticated interactive verification is still pending. Circle/semicircle area now has automated helper-level regression coverage, alongside overlap union and exclusion-intersection tests; interactive drawing-to-roll integration remains open. Existing obstacle/run logic is an intermediate approach and is not yet a production-exact optimizer.

## Phase 2 — Materials and pricing
**Status: Planned; wait for Phase 1**

- Saved Material Price Library with manually entered product name and $/sqft.
- Search/select turf products, project price overrides, historical price snapshots, custom project-only turf.
- Ancillary material catalog and approved automatic quantity calculations.
- Installation complexity, hand-cutting, paver hand-cutting and paver ribboning prices.
- No automatic tape/adhesive quantity; no labor/payroll.
- Missing price remains “Price not included.”

## Phase 3 — Production optimizer and documents
**Status: Planned; wait for geometry and material foundations**

- Production-exact cutting/roll optimizer and production diagrams.
- Product-grouped rolls, individual roll numbers, feasible cut plans, seam/grain visualization, reusable remnants.
- Separate customer Design/Rendering PDF and Production Recommendation PDF.
- Recommended Materials / Production Requirements / Production Handoff terminology; no purchasing/checkout.

## Phase 4 — Revisions, comparison, and project portability
**Status: Planned**

- Named/versioned snapshots, chronological history, active revision.
- Compare any two revisions visually and numerically.
- Restore without mutating saved snapshots; recompute derived data.
- Preserve pricing snapshots independently.
- Export/import complete editable project backup.
- Project photos and notes for field conditions and production handoff.

## Phase 5 — Residential final QA and baseline release
**Status: Planned gate**

- Full regression and workflow testing.
- Verify residential geometry, calculations, production logic, persistence, responsive Designer, full-screen, undo/redo, and PDFs.
- Confirm source snapshot and documentation synced to GitHub.
- Create `v1.0.0-residential` GitHub release with exact Floot checkpoint and commit SHA.
- Only after this release begin the commercial roadmap.

## Phase 6 — General commercial installations
**Status: Planned**

- New Project → Commercial Installation → General Commercial Installation.
- Large properties, multiple installation zones, standalone putting greens, products/prices per zone, boundaries/exclusions, zone directions, complex shapes, roll optimization, estimates, production PDFs, and scale/performance testing.

## Phase 7 — Miniature-golf course designer
**Status: Planned**

- New Project → Commercial Installation → Miniature Golf Course.
- Indoor and outdoor course modes.
- Outdoor property/landscape layout; indoor interior plan.
- Custom contours, holes/cups, fairways, tee areas, fringe, obstacles, ramps, tunnels, bridges, decor, product assignments, estimates, and production handoff.

## Phase 8 — Final performance and regression testing
**Status: Planned**

- Validate residential, commercial, and miniature-golf workflows.
- Larger geometry/performance testing, data integrity, responsive/touch checks, backup/restore, and PDF review.

## Deferred / later

- Satellite mapping/address lookup and satellite imagery tracing. Manual drawing must remain fully functional; satellite suggestions are editable and installer-confirmed, not survey-grade.
- Playground design, deferred until commercial work is completed and tested.
- Advanced arbitrary object-shape picker/freeform object drawing.
