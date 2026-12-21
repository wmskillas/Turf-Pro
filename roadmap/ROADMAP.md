# TurfPlan Pro — Phased Roadmap and Status

Status key: **Active** = current focus; **Planned** = approved, not yet started; **Deferred** = explicitly postponed; **Blocked** = cannot proceed until dependency/access is available. A [Floot implementation audit](../documentation/FLOOT_IMPLEMENTATION_STATUS.md) records source-present features with checkmarks and separates implementation from QA. Checkmarks in that audit do not imply release readiness.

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
