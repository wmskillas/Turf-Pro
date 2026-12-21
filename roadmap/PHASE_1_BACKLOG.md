# Phase 1 — Residential Stabilization Backlog

This is the working bug/feature and acceptance checklist for the active phase. The source-present implementation inventory is tracked separately in [Floot Implementation Status](../documentation/FLOOT_IMPLEMENTATION_STATUS.md). Keep acceptance/QA boxes unchecked until the corresponding behavior is verified; a source-level implementation checkmark does not close a test.

## P0 — Critical correctness and editor defects

- [ ] Verify custom turf area calculations: circles and semicircles must count toward installed sqft and roll calculations. Helper-level regression tests now cover circle/semicircle area, overlapping turf union, and exclusion intersections; keep acceptance open until interactive drawing is verified through the Designer and roll outputs.
- [ ] Verify the repaired full-screen control: true expanded editing mode; controls remain usable; clear exit; preserve drawing state, zoom, and selection. Code repair committed 2026-12-21: dedicated toolbar entry/exit, native fullscreen plus CSS fallback, Escape exit, and scroll lock. Keep acceptance open until authenticated interactive verification.
- [ ] Validate project save/open/autosave and restoration after recent zoom persistence changes.
- [ ] Validate geometry-based production layout; current obstacle/run logic is an intermediate approach, not production-exact.

## Geometry and turf calculations

- [ ] Verify rectangles, freeform/polygon, circles, semicircles, multiple installation areas, and combined layouts.
- [ ] Verify object/exclusion intersections and partial physical footprints outside installation boundaries.
- [ ] Verify pools reduce only actual intersecting turf area; turf on both sides remains counted.
- [ ] Verify functional setbacks reduce turf and roll planning; measurement annotations do not.
- [ ] Verify visual-only objects never alter calculations.
- [ ] Verify house/frontage logic: turf reaches uncovered house frontage; attached patios/decks/porches block only covered frontage.
- [ ] Verify custom geometry and rounded/squared object edges produce consistent visual and calculated geometry.
- [ ] Shape refinement for turf and exclusion polygons: preview-first, adjustable rounded/squared strength, area protection, undo/revert; verify geometry and area calculations remain consistent.
- [ ] Verify light/dark theme switching preserves drawing usability and project state.
- [ ] Verify Undo, Redo, Full Screen, and Options toolbar controls all perform their advertised actions.

## Roll and production calculations

- [ ] Use 14.5-ft usable roll width, not 15 ft.
- [ ] Enforce 100-ft maximum roll length.
- [ ] For each physical cut, round length up to a whole foot, then add 2-ft ordered allowance.
- [ ] Keep width trim and ordered-length allowance separate.
- [ ] Distinguish physical cut length, ordered length, installed area, ordered area, waste, and reusable remnants.
- [ ] Full-width blockers create separate runs; combine only if a physically valid cutting layout fits.
- [ ] Partial-width interior obstacles should generally be trimmed around rather than automatically splitting continuous rolls.
- [ ] Edge obstacles should start/end affected runs at obstacle edges.
- [ ] Verify grain direction, roll direction, and roll grouping independently.
- [ ] Verify per-section roll direction and custom-angle controls; confirm recalculation of seams, cuts, waste, and material requirements, plus persistence in projects/PDFs.
- [ ] Verify the 2D shelf/row-packed roll layout reflects physically feasible cuts and preserves grain/fiber direction, 14.5-ft usable width, 100-ft maximum, and per-cut rounding plus 2-ft allowance.
- [ ] Verify reusable remnant inventory is distinct from waste and only proposes physically/product/grain-compatible reuse.
- [ ] Verify same-product fringe continuation with Yard Turf where physical layout permits; otherwise dedicated fringe. Zombie Together remains explicit opt-in.

## Designer interaction and objects

- [ ] Always-visible object labels/callouts when overlaps obscure names.
- [ ] Clear selected-object identity/type.
- [ ] Dynamic edge snapping that does not unexpectedly lock or force containment.
- [ ] Preserve full physical footprints for partly out-of-boundary objects; only intersection is excluded.
- [ ] Movable house; house, patio, deck move independently; appropriate edge snapping.
- [ ] Default turf reaches house where no attached structure intervenes.
- [ ] Rounded/squared corner choice for added objects, editable after creation.
- [ ] Duplicate turf areas and yard objects with independent identities and preserved settings.
- [ ] Patio rendered behind other objects but remains selectable; no calculation mutation from visual stacking.
- [ ] Distinguish measurement annotations from functional setbacks.
- [ ] Touch pan, pinch zoom, selection, object drag, draw gesture, and comfortable hit targets.
- [ ] Full-screen Designer QA at desktop, iPhone-size, and iPad-size viewports.

## Persistence and project workflow

- [ ] Verify new project/reset does not leak prior project state.
- [ ] Verify save/open restores drawing, dimensions, object/product settings, roll direction, and zoom.
- [ ] Verify undo/redo around geometry edits, object moves, duplicate, and settings changes.
- [ ] Verify numeric editing and invalid/partial input behavior.
- [ ] Verify saved project data survives refresh/reopen.

## Testing and evidence

- [x] Typecheck clean in the December 17 pre-build check.
- [x] Default test suite reported 2 passing tests in the December 17 pre-build check.
- [ ] Explicit hook-specific test outcome confirmed (not conclusive in preserved record).
- [ ] Capture and inspect Designer (not login page) on desktop.
- [ ] Capture and inspect Designer on iPhone-size preview.
- [ ] Capture and inspect Designer on iPad-size preview.
- [ ] Physical-device test only if actually performed; do not infer from viewport emulation.
- [ ] Add remaining regression tests for obstacle layouts and persistence. Circle/semicircle area, overlapping turf union, exclusion intersection, whole-yard mode, empty-plan behavior, and per-cut roll rounding now have automated coverage.

## Phase 1 exit criteria

All supported residential geometry calculates correctly; exclusions and partial footprints use true intersections; roll recommendations obey physical width/length/cut constraints and can be explained; Designer full-screen/touch/object editing works; undo/redo and persistence are verified; critical regression tests pass; source and documentation are synchronized to GitHub. Only then create the residential baseline release and start commercial/miniature-golf development.

## Earlier-window regression/acceptance coverage

- [ ] Natural-language editing previews proposed changes, requires approval, supports undo, and synchronizes drawing, measurements, and roll optimization.
- [ ] Furniture/plants can be dragged, resized, and rotated independently; overlap conflicts are checked; visual-only objects do not alter turf quantities unless explicitly classified as exclusions.
- [ ] Multiple installation areas, named presets, exclusions, per-area/combined sqft, and cross-area optimization avoid double-counting.
- [ ] Production form groups and numbers rolls by turf name/type and shows quantity, 14.5-ft usable width, ordered length, area, and entered price; unnamed groups use the approved fallback labels.
- [ ] Missing-price text is exactly “Price not included”; partial totals include only known-priced items. This supersedes the earlier draft wording “N/A — Pricing not entered.”
- [ ] Putting Green + Fringe toggle reclassifies without geometry changes or double-counting and refreshes all dependent calculations and production outputs.
