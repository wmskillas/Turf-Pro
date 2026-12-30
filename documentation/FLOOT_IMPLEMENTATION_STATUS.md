# Floot Implementation Status — 2026-12-30

**Purpose:** Record what is present in the live Floot project source, what remains incomplete, and what still needs behavioral QA. This file is an implementation snapshot, not a release certification.

## Source audited

- Floot project: **TurfPro Planner**
- Project ID: `93a32b17-0268-4173-928f-3e721ef49b14`
- Main page: `pages/_index.tsx`
- Floot project version at this update: `1798659966298`
- Latest visible Floot checkpoint before this batch: **Document GitHub commit for new-project reset fix** (2026-12-21 17:38 UTC)
- GitHub branch: `main`
- Audit date: 2026-12-30

A current Floot source inventory and the main Designer page were inspected. The inventoried runtime source set is backed up in GitHub: 148 of 148 source paths are present. The current geometry helper, tests, and Designer integration are included in commit `48bfcd896c74dd6fa810fc7162842037add23760`. This is a source backup, not an independently deployable build or published/released app.

## Implemented in Floot source

The following have corresponding code in the inspected Floot project. A checkmark means implementation code is present; it does **not** mean every edge case or device workflow has passed QA.

- [x] Main application shell with the three primary sections: Designer, Materials, and Estimate.
- [x] Account authentication flow integration and sign-in/sign-out UI.
- [x] Per-account saved-project API workflow, project list loading, save/delete/open, and timed autosave.
- [x] Version-1 saved-project data envelope with compatibility for legacy flat project records and structured collections reserved for zones, material assignments, price snapshots, production recommendations, and revisions. Authenticated end-to-end persistence/migration QA remains open.
- [x] Designer canvas with Select, Draw rectangle, Polygon, Circle, Semi-circle, Add, Measure, and Note tools.
- [x] Yard dimension inputs and whole-yard installation mode.
- [x] Basic object creation for Pool, Garden bed, Rock area, Patio, Fence, and Retaining wall.
- [x] Basic object selection, dragging, dimension/position editing, and removal.
- [x] Turf-area union and exclusion-intersection calculations for the supported drawn shapes.
- [x] Basic roll-layout generation with lane sampling, toward-house/sideways comparison, and cut grouping.
- [x] Roll calculation constants and code path for 14.5-ft usable width, 100-ft maximum ordered length, and per-cut whole-foot rounding plus 2-ft allowance.
- [x] Roll direction controls for toward house, away, left, and right.
- [x] Undo/redo state snapshots for core Designer edits.
- [x] Full-screen/expanded-view code path with native fullscreen and CSS fallback, browser fullscreen synchronization, dedicated toolbar entry/exit control, Escape exit for fallback, and scroll locking. Interactive acceptance QA remains open.
- [x] Zoom controls and zoom persistence in saved project data; new-project reset and open-project restoration.
- [x] Light/dark theme switch component.
- [x] Basic turf product name/price input and simple material subtotal display.
- [x] General project notes and movable layout-note annotations with editable text, separate persistence, and undo/redo support. Layout notes are stored outside plan geometry and are not included in turf, exclusion, roll, seam, waste, or material calculations.

## Implemented only partially / not production-complete

- [ ] Roll optimization is still approximate. The current UI/source explicitly describes lane sampling and conservative envelopes; roll joins are not verified installed seams, and unused 100-ft capacity is not a physical remnant inventory.
- [ ] Obstacle/run planning is not yet proven production-exact for full-width blockers, partial-width obstacles, edge blockers, grain, and physically feasible multi-cut nesting.
- [ ] Full-screen behavior, undo/redo, object manipulation, save/open/autosave, and zoom persistence need authenticated interactive regression testing.
- [ ] Layout-note placement, dragging, text editing/removal, undo/redo, save/open/autosave, and phone/tablet touch behavior need authenticated interactive acceptance testing.
- [ ] Designer responsiveness and touch gestures need verified desktop, phone, and tablet Designer captures; previous captures landed on the login page.
- [ ] Circle/semicircle calculations now have automated helper-level regression coverage (circle area, semicircle area, overlapping turf union, exclusion intersection, whole-yard mode, and empty-plan behavior). Interactive drawing-to-installed-area/roll integration still needs authenticated browser verification.
- [ ] Material UI is a basic single-turf input, not the approved reusable Material Price Library or multi-product pricing system.
- [ ] Estimate UI is a placeholder summary, not the approved controlled estimator.

## Not yet implemented in the inspected Floot source

- [ ] Saved turf Material Price Library with search/select, project overrides, historical price snapshots, and custom project-only turf.
- [ ] Full ancillary material pricing/quantity workflow (base, infill product/size and bags, nails boxes, barrier/mesh/geotextile, and related rules).
- [ ] Putting Green + Fringe grouping, multiple putting-green products, holes/kits, and fringe production/pricing rules.
- [ ] Rock Installation pricing library for rock beds, including separate internal base cost/sq. ft. and customer price/sq. ft.
- [ ] Project-specific retaining-wall internal/base cost and separate customer price inputs. Retaining walls must not be saved in or selected from the Rock Installation library.
- [ ] Rock Installation component inclusion slider, preserved excluded amount, component total, and customer-facing scope of work.
- [ ] Approved project estimate architecture: main-yard, putting-green, and rock component prices; project labor amount; inclusion behavior; internal/customer price separation.
- [ ] Customer proposal with project name, turf type, editable scope, overall project total, cash/check, credit-card option, and informational financing display.
- [ ] Customer proposal privacy rules and financing-provider boundary.
- [ ] Separate customer Design PDF and Production Recommendation PDF.
- [ ] Production-exact 2D cutting diagrams, compatible remnant inventory, and verified seam/grain production plans.
- [ ] Named revision snapshots, visual/numeric revision comparisons, restore, complete editable backup/import/export, and project photos.
- [ ] Commercial and miniature-golf project modes.

## Verification evidence and limitations

- [x] December 21 Floot typecheck reported clean after the full-screen repair.
- [x] December 21 default test suite: 4 spec files passed, 0 failed, including new planGeometry regression coverage.
- [x] December 21 explicit hook tests: 2 spec files passed, 0 failed.
- [x] Six spec files total passed, 0 failed.
- [x] December 30 typecheck clean after versioned project-data foundation.
- [x] December 30 standard tests: 5 spec files passed, 0 failed; explicit hook tests: 2 passed, 0 failed (7 total).
- [ ] Authenticated interactive full-screen entry/exit and state-preservation test. Hosted browser lacked the app user's sign-in session; no interactive pass is claimed.
- [ ] Authenticated end-to-end Designer workflow tested.
- [ ] Desktop Designer screenshot inspected.
- [ ] Phone-size Designer screenshot inspected.
- [ ] Tablet-size Designer screenshot inspected.
- [ ] Physical-device testing (not performed in the recorded session).
- [x] December 30 project-data foundation source and tests synced to GitHub; the runtime source backup now includes 150 of 150 inventoried paths. Latest sync commit: `d6fc1b09e6aca31d0354e6b7bb2c916844e891e2`.
- [x] December 30 notes implementation: typecheck clean; standard suite 5 spec files passed, 0 failed; explicit hook suite 2 spec files passed, 0 failed. GitHub sync for the notes batch is pending verification.
- [ ] Formal residential release created.

## Status policy

- Use **[x]** only for implementation that is present in the inspected Floot source, or for a test that has an explicit recorded passing result.
- Keep implementation and QA separate: code presence does not close a regression or acceptance test.
- Keep planned features unchecked until they are actually implemented and inspected in Floot.
- After each implementation batch, update this file, the Phase 1 backlog/roadmap, the changelog, and the source-sync record. Record the Floot version/checkpoint and Git SHA.
   88