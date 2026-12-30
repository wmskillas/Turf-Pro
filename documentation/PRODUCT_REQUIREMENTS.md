# TurfPlan Pro — Complete Product Requirements & Design Decisions

**Document purpose:** Preserve all approved requirements, decisions, assumptions, and deferred ideas discussed for TurfPlan Pro, including work not yet implemented in Floot. A requirement listed here is not proof that it exists in the app. Implementation status is tracked in the roadmap and Phase 1 backlog.

## 1. Product vision and structure

TurfPlan Pro is a premium, mobile-first professional tool for artificial-turf installation planning, property/yard design, geometry-based roll optimization, materials, and internal estimates.

Primary app sections are exactly:
1. **Designer** — primary 2D overhead property and turf planning workspace.
2. **Materials** — turf products, price library, ancillary materials and assignments.
3. **Estimate** — project cost summary and estimate outputs.

The drawing is the center of the experience. Use compact contextual controls, avoid a complex layer-management panel, and support light/dark themes. Visual direction: premium outdoor living, warm natural surfaces, deep evergreen accents, clear typography, restrained shadows, and crisp measurement numerals. The UI must work on desktop, tablet, and phones.

The app is for design, estimating, and production handoff—not checkout, purchasing, or placing orders.

## 2. Residential project setup and installation areas

- New project should support residential installation first, with future separate paths for commercial installation and miniature golf.
- Installation-area presets must be exactly:
  - Front Yard
  - Back Yard
  - Side Yard
  - Whole Yard
  - Front Yard with Side Yard
  - Back Yard with Side Yard
  - Custom Area
- Support multiple installation areas on the same property drawing, each with its own boundary, exclusions, turf assignment and roll direction where appropriate.
- Individual rectangles and freeform/polygon shapes are supported for property and installation areas.
- Permit rough drawing followed by exact numeric dimensions and refinement.
- Support curved/freeform boundaries and custom circles/semicircles as turf areas.
- Preserve source geometry and allow reverting refinements. Do not silently alter measurements or calculations during visual refinement.

## 3. Designer canvas and editing

- Overhead 2D plan with the house normally shown at the top; yard extends down from the house.
- Compact Select, Draw, Add, and Measure tools; contextual selected-object inspector; functional undo/redo; full-screen/expanded editing; an options menu; zoom in/out; fit-to-view; rotation and resize; exact dimensions; duplicate/copy/paste; lock/unlock; alignment guides; snapping with temporary snap-off. Toolbar controls must perform their advertised actions, not be decorative.
- Touch behavior: deliberate object dragging/drawing, two-finger pan, pinch zoom, comfortable touch targets, portrait and landscape layouts.
- Distinguish canvas navigation gestures from drawing, selection, and object manipulation.
- Full-screen control must enter a genuine expanded editing mode, keep drawing/editing tools usable, show a clear exit, and preserve drawing state, zoom, and selection on entry/exit. This is a known Phase 1 bug.
- Temporary visibility controls for turf, landscaping, furniture, and hardscape can be used without forcing users into a complicated layer panel.
- Add objects in categories such as Pools, Landscaping, Furniture, Hardscape, Fences & Walls, and Other.
- Object labels/names must remain visible and legible. When one object overlaps another and obscures its label (for example, pool over patio), preserve the hidden object's identity using a label layer, callout, or leader. Selection must clearly communicate the selected object's type. Avoid excessive clutter for small objects.
- Add an action to duplicate user-created turf areas and yard objects. The copy retains dimensions, shape, rounded/squared style, type, turf/product assignment and applicable settings; it receives a unique identity and sensible offset, is independently selectable/movable, and participates in calculations.
- Patio should render behind other yard objects but remain selectable/editable. New objects render above the patio. This is visual ordering only; do not mutate calculation geometry or object state to achieve it.
- Support general project notes for job-wide details, customer requests, site conditions, and reminders.
- Support movable layout-note annotations placed directly on the drawing, with editable text and independent selection/repositioning.
- Notes are annotations only: keep them in a dedicated collection outside turf/exclusion/visual geometry objects. They must never add to or subtract from turf area, exclusions, roll counts/lengths, seams, waste, materials, or estimate calculations.
- Save/open/autosave and undo/redo must preserve both general notes and positioned layout notes. Before/after project photos, captions, and dates remain a later project-management enhancement.

## 4. Yard objects, exclusions, boundaries, and physical geometry

Support pools, garden beds, rock/gravel, retaining walls, fences, patios, walkways, steps, outdoor kitchens, furniture, plants, custom hardscape, and other user-defined objects.

Keep object roles distinct:
- **Installation boundary:** defines the area being considered for turf.
- **Turf exclusion:** physical footprint that should not receive turf.
- **Visual-only object:** appears in the drawing but does not automatically subtract turf.
- **Linear boundary/structure:** fences and walls do not automatically subtract area unless specifically configured as an exclusion or boundary condition.

Geometry and priority decisions:
- Never silently delete or change user objects.
- If object conflicts require a change, preview the proposed change and affected square footage/values, obtain approval, and preserve undo.
- Priority guidance: pools; fences/property boundaries; retaining walls; custom hardscape; garden beds/landscaping; decorative rock.
- Pools and true hardscape exclusions reduce installed turf area. Furniture/decor is visual-only unless explicitly marked excluded.
- Turf on both sides of a pool must be counted when physically present.

Partial footprints:
- Patio and other objects must retain their full physical dimensions even when partly outside the installation/property/installation boundary.
- Calculate only the true geometric intersection inside the installation area as excluded turf.
- If full dimensions are unknown, an optional partial-footprint measurement mode may be used, but it must be clearly labeled as partial/approximate.
- Edge snapping must not force an object fully inside the installation area or change its partial overlap.

Snapping and house behavior:
- During dragging, dynamically snap an object to the nearest relevant property or installation edge when it clearly approaches it, helping prevent thin turf slivers.
- Snapping should release naturally when moved away; avoid surprising snap behavior during ordinary movement. Repositioning should not require an undo just to escape a snap.
- Allow house/building repositioning, especially for porches and patio layouts.
- House snaps dynamically to the nearest appropriate property, patio, or deck edge based on proximity and drag direction.
- House, patio, and deck remain independent objects; moving one does not move the others.
- Moving the house visually does not affect turf calculations unless an installation boundary or exclusion is explicitly defined.
- Default turf should extend to the house wherever no patio/deck/porch/structure intervenes.
- Where an attached structure exists, turf generally begins at its outside edge. If the structure covers only part of the house frontage, turf still extends to the house along uncovered portions. Allow manual edits.

Object corner style:
- User chooses rounded or squared corners when adding objects and can change the setting later.
- The chosen style appears in the drawing and is reflected in geometry calculations.
- Shape refinement for turf and excluded polygons: provide rounded/squared corner refinement with adjustable strength; preview the proposed change before applying; protect the measured area/area calculations from unintended drift; support undo/revert. Apply consistently to turf boundaries and exclusion polygons, not only decorative objects.
- Advanced arbitrary shape picker/freeform object drawing is deferred to a later phase.

## 5. Measurements and setbacks

Keep two concepts separate:
1. **Measurement annotations:** dimension lines/labels between objects, edges, and yard positions (e.g. patio-to-house). Can be manually entered or measured. Visual reference only; must not change turf area or roll calculations.
2. **Functional setback/clearance strips:** a real no-turf or separately classified surface area with a defined distance and reference object/edge (e.g. a 1-ft mulch border). These do affect installed turf square footage, exclusions, and roll optimization.

UI must clearly identify whether a measurement is annotation-only or a functional setback.

## 6. Turf products, layout direction, and roll calculations

Critical physical assumptions:
- Nominal roll width is **15 ft**.
- Usable calculation width is **14 ft 6 in (14.5 ft)** after the typical 6-inch trimming allowance. All roll calculations and layout optimization use 14.5 ft, never 15 ft as usable width.
- Maximum roll length is **100 ft**.
- For each individual physical cut: calculate required physical cut length, round UP to the next whole foot, then add a separate **2-ft additional ordered-length allowance**. Examples: 24.2 ft required → 25 ft rounded + 2 ft = 27 ft ordered; 25.1 ft → 26 + 2 = 28 ft.
- Keep the 6-inch width trimming allowance and the 2-ft ordered-length allowance as separate rules.
- Enforce the 100-ft maximum against the applicable ordered-length rule. Flag overlength cuts; never imply that a roll longer than 100 ft can be ordered.
- Clearly distinguish installed square footage, required physical cut length, ordered length, ordered material area, waste, and reusable remnants.
- Roll unroll direction is distinct from fiber/pile direction.
- Default roll unroll direction is toward the house/primary viewing angle. In overhead view, house is at top, BACK/START at bottom, FRONT/FINISH near house; rolls unroll back-to-front toward the house.
- Allow per-area direction changes: toward house (default), away, left, right, or custom angle. Recalculate layout after change.
- Production diagrams may display seams. Customer-facing rendering and Design PDF hide seams.
- Crew determines tape/adhesive use; do not automatically calculate quantities or pricing for these items.

Geometry-based optimization is mandatory; do not rely solely on total square footage divided by roll capacity and do not guess with AI. Account for actual turf shape, orientation, obstacles, widths, lengths, grain direction, and physically feasible cutting.
- The optimizer should progress from roll/run recommendations to a genuine 2D cutting/layout diagram using shelf/row packing where appropriate. The layout must preserve each section's assigned roll direction and grain/fiber direction, use the 14.5-ft usable width, obey the 100-ft maximum and per-cut rounded-length-plus-2-ft allowance, and show actual feasible cuts rather than area-only packing.
- Track reusable remnant inventory separately from waste. Remnants may be proposed for reuse only when product, width, length, grain direction, and physical fit are compatible; do not silently treat scraps as interchangeable.

Obstacle rules:
- A full-width blocking obstacle can create separate turf runs. Separate runs may share one ordered roll only if their widths, cut lengths, grain direction, total physical layout, and max length make that possible.
- A partial-width/interior obstacle (e.g. a pool) should generally be trimmed around rather than automatically splitting an otherwise continuous roll lane.
- For an obstacle at the yard edge, start/end the affected roll run at the obstacle edge; do not carry full yard length through a blocked edge segment.
- Do not sum unrelated runs just because their lengths add up; verify a real physical cutting arrangement.
- Turf on both sides of an obstacle must be counted where it exists.
- Keep waste/remnants available for reuse where compatible and physically feasible.

Known defect: custom turf areas including circles and semicircles have been reported missing from installed turf totals and roll calculations. This must be reproduced and fixed in Phase 1; it is not deferred.

## 7. Putting greens, fringe, holes, and special install classification

- Support multiple turf products in putting-green layouts.
- Provide custom square-footage inputs for putting-green surface and fringe.
- Use one combined Putting Green + Fringe control:
  - When selected, green/fringe form a special-install group. Green can have its own product and price. Fringe defaults to Yard Turf product and price; custom fringe product/price is optional.
  - When not selected, green and fringe are classified/priced as Yard Turf; geometry does not change.
- Do not create a separate fringe price input by default. The common default is fringe using Yard Turf product and entered price.
- Fringe material cost uses Yard Turf's entered price when defaulted to Yard Turf; green surface may use its own product and price.
- Default fringe production is one full dedicated roll for seam quality.
- An explicit “Zombie Together” option may assemble fringe from compatible pieces/remnants; do not do this silently.
- If fringe uses the same product as surrounding Yard Turf, optimizer may extend an existing Yard Turf roll/run as a continuous continuation where geometry, roll width/length limits, grain direction and physical cutting layout permit. Prefer this valid continuity option where it reduces seams/waste; otherwise use dedicated fringe production.
- Support multiple holes/flags, each repositionable/removable and numbered.
- One complete Hole Kit per designed hole; user can adjust extra kits.
- Residential Cup Covers are optional accessories.

## 8. Materials and pricing

Turf price library:
- Saved Material Price Library stores product name and manually entered price per square foot.
- Allow searching/selecting a saved turf product and populate its name and stored price.
- A project-specific price override must not change the shared library.
- Preserve historical pricing snapshots when the library changes; update an existing project only by explicit user action.
- “Other/Custom Turf” is project-specific, with user-entered name and price; do not silently add it to shared library.
- If no price is entered, show exactly “Price not included”; never invent $0 or an assumed price. In production recommendation rows, show only prices that were actually entered; use “Price not included” for missing values and calculate partial subtotals only from known-priced items. Do not substitute zero or imply an item is free.
- Earlier SGW product pricing integration was considered, but current preference is manual per-square-foot pricing for smoother operation and fewer background calls.

Ancillary materials and estimator inputs:
- Weed barrier, gopher mesh, and optional geotextile.
- Automatically calculate appropriate coverage/quantities for barrier and mesh based on turf installation area excluding pools, patios, beds, and non-turf surfaces; account for coverage and waste, and derive roll count.
- Geotextile is optional and may cover a user-defined portion.
- The controlled Estimate tool must allow users to add **Base**, with quantity entered in **cubic yards**, **Infill**, with quantity entered as a custom number of **bags**, and **Nails**, with quantity entered as a number of **boxes**.
- Infill product choices: **EnviroFill**, **CleanFill**, **Silica Sand**, and **ZeoFill**.
- For EnviroFill, CleanFill, and Silica Sand, provide sizing choices **16/30**, **12/20**, and **30/50**. Do not show these sizing choices for ZeoFill unless a product-specific sizing option is approved later.
- Allow the user to enter a price for Base, each infill product/size selection, and Nails. Use the relevant unit basis: price per cubic yard for Base, price per bag for Infill, and price per box for Nails. Calculate estimator totals from the user-entered quantity and price. Do not invent quantities, coverage rates, or prices; show “Price not included” when a price is missing.
- Ancillary material prices are user-configurable estimator inputs and must be included in the estimate when supplied. Keep them distinct from turf purchase cost and turf customer selling price.
- Other materials may have manually entered quantities: tape, adhesive, edging/perimeter restraints, and drainage. Do not auto-calculate tape or adhesive quantities.
- The estimator may include an internal buffer cost. It must not be exposed to the customer as a line item called “Buffer”; customer-facing presentation must use legitimate applicable ancillary categories. The exact method for allocating/presenting this amount remains to be confirmed.
- Allow a custom user-entered project-level labor amount in the controlled estimator. This is not an hourly wage, employee-pay, payroll, or labor-rate calculator; do not add payroll or employee compensation calculations.

Installation complexity/pricing:
- Slope/grading complexity, trees/beds/pools/obstacles, hand cutting/detail trimming, and paver trimming may affect estimate pricing.
- Count applicable objects from the drawing where possible; allow manual adjustments.
- Complexity must not change square footage or roll quantities unless the actual geometry is edited.
- Distinguish paver hand cutting from paver ribboning (multiple pavers arranged together).
- Allow separate optional business-entered prices for hand-cut pavers and paver ribboning.
- Missing prices display “Price not included.”

## 9. Estimates, production handoff, and PDFs

- Retain the Estimate tool as a controlled estimator. It calculates customer-facing estimates from approved project inputs and user-configured material/ancillary pricing; it is not a purchasing/checkout system.
- Separate internal material acquisition cost from customer-facing selling price. Turf must support a purchase cost per square foot for ordering/cost analysis and an independent customer selling price per square foot for estimating. The optimized ordered quantity informs purchase cost; installed quantity informs customer turf pricing unless a specific estimate rule is configured.
- Permit an internal buffer cost in estimator calculations, but do not display “Buffer” as a customer-facing line item. Present any allocated amount under appropriate legitimate ancillary categories; allocation/presentation behavior requires confirmation before implementation.\n- A margin tool with a proposed 15%–40% target range is under consideration. Its calculation base must be confirmed before implementation; do not apply margin twice to materials whose entered prices are already customer-facing selling prices. Keep internal margin/profit details private from the customer.
- Keep the estimator controlled and input-driven; do not introduce an unrestricted arbitrary line-item/custom-charge builder.
- Rock Installation: provide an optional component with an inclusion slider, editable component price, and project-specific scope of work. Excluding it removes its amount from the project total but preserves its saved amount/details.
- Saved Rock Installation pricing library: users can create/name/save/search/select pricing entries containing both an internal **base cost per sq. ft.** and a separate **customer price per sq. ft.** Selecting an entry populates both values into the estimator; project overrides do not silently change the library. Use the customer price for rock-bed estimate pricing; keep base cost internal and hidden from customer proposals.
- Rock beds are priced by measured square footage × selected customer price per sq. ft. Retaining walls are not part of the saved pricing library. For each project, the user enters both a custom internal/base cost amount and a separate customer-facing price amount for the retaining-wall work. Both amounts are project-specific and independently editable because pricing varies by wall size, location, and site conditions; do not save or reuse retaining-wall prices as library entries. Customer proposal identifies the combined component as **Rock Installation** and can include the user's rock-installation scope of work.
- No purchasing/checkout.
- Preferred labels: “Recommended Materials,” “Production Requirements,” “Production Handoff.” Avoid “Place Order” / “Purchase Materials.”
- Two separate PDFs:
  1. Customer Design/Rendering PDF: property, installed turf, exclusions, clean presentation, no seams.
  2. Production Recommendation PDF: operational layout and materials.
- Production PDF should include project/customer information; installation areas and installed sqft; turf product groupings; individual roll IDs and dimensions; nominal and usable width; physical cut and ordered lengths; ordered quantity/area; prices/subtotals/partial totals; accessories; notes; cutting diagram; seams; grain direction; reusable remnants.
- Number rolls. Group fringe with Yard Turf when the same product is used.
- Keep installed sqft separate from ordered material.
- Ground preparation is separate.
- Do not fabricate missing prices, tape/glue quantities, or labor/payroll/company financial calculations. Missing prices display exactly “Price not included.”

## 10. Projects, persistence, revisions, and portability

- Each project is saved under the user's personal sign-in.
- Persist all project information and drawings.
- Save/export project information and drawings as PDF.
- Named/versioned project snapshots with timestamp, active/current indicator, and chronological history.
- Compare any two revisions visually and numerically.
- Track installed sqft, sqft by product, rolls/lengths, waste/remnants, seams, and costs.
- Distinguish geometry/design changes from pricing-only changes.
- Restore a historical revision as active without mutating the saved snapshot; recompute derived calculations from restored inputs.
- Preserve pricing snapshots per revision independently of later price-library changes.
- Future full project backup/portability should preserve editable data, geometry, object assignments, measurements, pricing snapshots, revisions, and production recommendations.
- Project photos/notes: before-install conditions, difficult areas, drainage/grading, production instructions, internal notes, and handoff details.

## 11. Future commercial and miniature-golf work

Commercial work starts only after the residential foundation is finalized, tested, and versioned.

Project creation paths:
- Residential Installation
- Commercial Installation
  - General Commercial Installation
  - Miniature Golf Course

General Commercial Installation:
- Large properties and multiple installation zones.
- Standalone putting greens and larger commercial areas.
- Per-zone turf products, pricing, boundaries, exclusions, and roll directions.
- Complex shapes, multi-zone roll optimization, estimates, production handoff, PDFs, and performance at larger scale.

Miniature Golf:
- Indoor and outdoor course types.
- Outdoor course supports property boundaries/landscape; indoor course supports interior layout.
- Custom contours, multiple holes/cups, fairways, tee areas, fringe, obstacles, turf products, and course estimates.
- Ramps, tunnels, bridges, decorative features, and other course elements.
- Hole/course material and production recommendations.

Playground design is deferred until commercial phases are completed and tested. Satellite mapping/address lookup and satellite tracing are later roadmap work; manual drawing remains fully capable and users can switch workflows. Satellite suggestions must be editable and confirmed by installer, not treated as survey-grade measurements.

## 12. Small enhancements / quality-of-life ideas

- Calculation transparency: explain area and roll math.
- Production warnings and review checklist.
- Manual production overrides with explicit visibility.
- Project photos and notes.
- Complete editable project backup/portability.

## 13. Scope guardrails

- Do not silently change geometry, delete objects, change prices, or change production choices.
- User approval and undo are required for impactful geometry changes.
- Visual-only elements must not affect calculations.
- A measurement annotation is not a setback.
- A suggested production arrangement is not a confirmed physical cut unless its geometry is feasible.
- Missing prices remain missing, not zero.
- A completed test is not the same as physical-device validation.
- Requirements in this document include planned work; check roadmap status before describing any feature as implemented.

## 14. Earlier conversation-window requirements recovered and made explicit

- Natural-language in-app editing: allow a user to describe a desired plan change conversationally. Before applying a change, show a preview and the affected geometry/measurements/area/roll results; require user approval; support undo. An approved edit must update the drawing, measurements, classifications, and roll optimization consistently. Never silently apply a destructive or calculation-changing interpretation.
- Furniture and plant objects: provide visual furniture and plant objects that can be dragged, resized, and rotated independently. Check for overlaps and communicate conflicts without silently moving or deleting objects. Visual-only furniture/plants do not subtract turf unless the user explicitly classifies them as exclusions.
- Installation-area presets and combinations remain exactly as listed in Section 2; allow multiple installation areas, exclusions, per-area and combined square footage, and cross-area roll optimization without double-counting shared/overlapping geometry.
- Production Recommendation Form detail: group rolls under the turf product/name; individually number every roll; show quantity, 14.5-ft usable width, ordered length, area, and price where entered. If a group has no user-entered name, use “Putting Green Turf” or “Yard Turf” as appropriate. Missing pricing must read **“Price not included”** and must not be represented as $0. Show known-priced subtotals/partial totals without implying unpriced materials are free. This exact wording supersedes earlier draft wording.
- Special-install classification control: selecting the combined **Putting Green + Fringe** option reclassifies the relevant area into the special-install group; clearing it returns the area to Yard Turf. This is a classification/pricing/production change only: do not delete or redraw geometry, do not double-count area, and immediately recalculate product quantities, prices, totals, roll recommendations, and the production document.
