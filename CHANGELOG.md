# TurfPro Planner Changelog and Decision History

## 2026-12-17 — Requirements baseline and repository setup

- Confirmed target repository: `wmskillas/Turf-Pro`.
- Preserved the complete discussed product requirements, design decisions, roll assumptions, putting-green/fringe rules, materials/pricing, PDFs, project history, commercial roadmap, and miniature-golf roadmap in `documentation/PRODUCT_REQUIREMENTS.md`.
- Added phased roadmap, Phase 1 stabilization backlog, collaboration/sync workflow, and pre-build test record.
- Recorded that features in the requirements documents are not automatically implemented; roadmap labels and test evidence determine status.
- Recorded Floot pre-build results: typecheck clean; default suite reported two passing tests; hook-specific test result not conclusive.
- Desktop, iPhone-size, and iPad-size screenshot jobs completed but captured login page rather than Designer; therefore they do not verify Designer behavior.
- Floot daily build-action quota blocked full source inspection/export. Full source backup remains pending.
- No formal release created. Residential release remains gated on Phase 1 exit criteria.

## 2026-12-17 — Discussion additions preserved outside the current Floot build

- Added an explicit not-yet-verified implementation gap register so approved discussions that are not confirmed in Floot remain tracked in GitHub rather than being lost between build sessions.
- Clarified the separate **Production Recommendation Form/PDF** requirement: installation area, turf ordered by product/type, each individual roll, user-entered prices/subtotals only, production notes, and a clear distinction between installed area and ordered material. It is a handoff recommendation, never an order or checkout flow.
- Reconfirmed that all roadmap items and requirements marked unverified/planned are preserved as GitHub scope, not represented as completed Floot features.

## Decision log — key approved rules

- Use 14.5 ft usable width for roll calculations; 15 ft is nominal only.
- Max roll length is 100 ft.
- Round each physical cut length up to whole foot, then add 2 ft ordered allowance.
- Default unroll direction is toward the house; distinguish roll direction from pile/fiber direction.
- Geometry-based optimization must respect physical cuts, obstacle geometry, grain, and length limits.
- Putting-green fringe defaults to Yard Turf product and price; special Putting Green + Fringe grouping is a single user control.
- Same-product fringe may continue an existing Yard Turf roll when physically feasible; otherwise dedicated roll. Zombie Together is explicit opt-in.
- Missing prices display “Price not included,” not zero.
- Design PDF hides seams; Production PDF shows seams and cutting/roll details.
- Measurement annotations do not affect turf calculations; functional setbacks do.
- App is not a purchasing/checkout system.
- Finalize and release residential baseline before commercial and miniature-golf development.


## 2026-12-17 — Reconciled recent design/build-session additions

- Added the December 15–16 toolbar, 2D roll-layout, remnant-inventory, shape-refinement, theme, and per-section roll-direction decisions to the product requirements and implementation-gap register.
- Recorded that a prior session reported toolbar and 2D shelf-packing implementation work, but its typecheck/verification was inconclusive; current Floot source and behavior must be checked before marking complete.
- Added Phase 1 verification items for preview-first rounded/squared turf and exclusion-polygon refinement with adjustable strength, area protection, and undo/revert.
- Reaffirmed dark/light theme support and independently adjustable per-section/custom-angle roll direction, including recalculation and persistence requirements.
- These documentation updates preserve the work scope; they do not claim the features are present or tested in the current Floot build.

## 2026-12-17 — Earlier conversation-window reconciliation

- Recovered and made explicit additional earlier design decisions: natural-language plan editing with preview/approval/undo; independently draggable/resizable/rotatable furniture and plants with overlap checks; multi-area and cross-area accounting; exact Production Recommendation Form roll grouping/numbering/fallback labels; exact missing-price wording; and geometry-preserving Putting Green + Fringe reclassification with full recalculation.
- Added these to the not-yet-verified Floot register and Phase 1 acceptance coverage where applicable. These are preserved requirements, not claims of completed implementation.


## 2026-12-17 — Historical decision clarification

- Earlier recovered context had removed the custom/manual estimate builder. The user has now clarified that the controlled Estimate tool should be retained, with separate turf purchase cost and customer selling price, plus an internal buffer that is not exposed as a “Buffer” customer line item. This supersedes the earlier blanket removal of the estimator, but does not authorize an unrestricted arbitrary line-item builder.
- Added estimator inputs for Base in cubic yards and Infill in bags, with product choices EnviroFill, CleanFill, Silica Sand, and ZeoFill; the first three have sizing choices 16/30, 12/20, and 30/50.
- Clarified the exclusion boundary: no wages, pay, payroll, labor rates, or other company-tool financial calculations.
- Standardized the exact missing-price display to **“Price not included”**. This supersedes an earlier draft phrase, “N/A — Pricing not entered”; unpriced items are never treated as zero/free, and partial subtotals include only known-priced items.
- Reconfirmed approval of the saved Material Price Library and project revision/change tracking with historical pricing snapshots, and production cutting diagrams with numbered rolls, physical cuts, seams, grain direction, and compatible reusable remnants.
- These updates reflect recovered decisions, not verification of implementation in Floot. Full original transcripts for all user-supplied ChatGPT links were not accessible during this review.


## 2026-12-18 — Controlled estimator and ancillary material inputs

- Reinstated the controlled Estimate tool after the user clarified that it should be retained; this supersedes the earlier blanket removal of the estimator/custom-estimate-builder direction.
- Separated turf purchase cost (for ordering/internal cost analysis) from customer-facing turf selling price.
- Added Base quantity entry in cubic yards and Infill quantity entry as a user-entered number of bags.
- Added infill product choices: EnviroFill, CleanFill, Silica Sand, and ZeoFill. EnviroFill, CleanFill, and Silica Sand offer 16/30, 12/20, and 30/50 sizing; ZeoFill has no sizing selector under the current requirement.
- Preserved the guardrail against an unrestricted arbitrary line-item builder. An internal buffer may be included in the estimator but must not appear to the customer under a “Buffer” label; its customer-facing allocation/presentation is still awaiting clarification.
- These are approved requirements, not claims that the Floot app has been updated or that the estimator is implemented.


## 2026-12-18 — Ancillary estimator pricing and nails

- Added user-entered ancillary pricing for Base (price per cubic yard), Infill (price per bag, by selected product/size), and Nails (price per box).
- Added Nails to the ancillary estimator list with quantity entered as number of boxes.
- Ancillary estimate totals use the entered quantity and applicable unit price; missing prices remain clearly marked “Price not included.”
- These are requirements recorded in GitHub; Floot implementation has not yet been verified.


## 2026-12-18 — Project proposal pricing and payment presentation

- Added a separate estimator/proposal design addendum covering editable main-yard and optional putting-green project prices, a simple inclusion slider, custom project scope of work, and a simplified customer-facing proposal.
- Customer proposal defaults to job name and total price, turf type, scope of work, and putting-green inclusion rather than a receipt-style itemized material price list.
- Added the preferred payment presentation: green cash/check card with inset white price box, blue credit-card option, and visually distinct lavender financing panel with selectable monthly-payment offers.
- Removed the customer-facing explanatory phrase “Includes a 3% payment adjustment.” The credit-card rate is provisional/configurable because the user has not confirmed that 3% is correct.
- Recorded financing offers as 12 months at 0%, 5 years at 7.99%, and 10 years at 8.99%, with monthly payment estimates subject to lender-term confirmation before production use.
- Added custom project-level labor amount and preserved the distinction between internal purchase costs and user-entered customer prices.
- Margin control (proposed 15%–40%) and its calculation base remain to be confirmed; do not apply margin twice to materials already priced for the customer.
- These are documented design requirements only. Floot implementation and lender/payment-term verification remain pending.


## 2026-12-18 — Financing is informational and arranged externally

- Clarified that TurfPlan Pro only displays financing offers, terms, and estimated monthly payments.
- Customer offer selection is informational; applications, approval, agreements, and payment arrangements occur separately with the financing provider.
- Explicitly excluded lender integrations, credit applications/data collection, loan origination, approval, servicing, and financing payment processing from app scope.
- Updated main requirements and Floot verification checklist. Implementation remains unverified.


## 2026-12-18 — Rock installation pricing library

- Added a saved Rock Installation pricing library entry with separate internal base cost per square foot and customer price per square foot.
- Documented rock-bed pricing by measured square footage and customer price, with retaining walls remaining custom project-priced.
- Recorded library selection, project override isolation, inclusion slider, component scope of work, and customer-facing privacy requirements.
- Documentation only; Floot implementation remains pending verification.


## 2026-12-18 — Retaining wall pricing is project-specific

- Clarified that retaining walls are excluded from the saved Rock Installation pricing library.
- Each project has independently editable internal/base cost and customer-facing price amounts for retaining-wall work.
- Added Floot verification items to ensure retaining-wall prices are not saved or reused as library entries.


## 2026-12-18 — Floot implementation audit and GitHub status tracking

- Inspected the current Floot project file inventory and main Designer source; recorded the Floot project version and latest visible checkpoint in `documentation/FLOOT_IMPLEMENTATION_STATUS.md`.
- Added checkmarks for source-present implementation foundations, including the Designer shell/tools, basic shape/object editing, preliminary area and roll calculations, account-backed project save/open, editing history controls, fullscreen code path, zoom persistence, and theme switch.
- Kept acceptance/QA boxes open where behavior has not been verified; source presence is not treated as a passing test or release approval.
- Recorded major incomplete areas: production-exact roll optimization, reusable material library, full estimator, putting-green and rock-pricing workflows (including project-only retaining-wall pricing), customer proposal, PDFs, revision management, and commercial/minigolf modes.
- Updated README, roadmap, Phase 1 backlog guidance, and the not-yet-verified register to point to the audited implementation status.
- Full Floot source export/sync to GitHub remains pending; no formal release or complete source backup is claimed.


## 2026-12-18 — GitHub and Heroku development workflow decision

- Confirmed **TurfPro Planner** as the project/application name for the new development workflow.
- Selected **Heroku** as the planned host for the live, full-stack development/testing deployment; GitHub remains the source of truth for application code, configuration (excluding secrets), tests, and documentation.
- Established a user-approval checkpoint: whenever changes are prepared for upload/push to GitHub, ask whether the same changes should also be deployed to Heroku. Do not deploy without an affirmative response for that upload.
- Required meaningful code changes to be documented with what changed, why, affected requirements/features, and relevant commit; add concise comments for non-obvious logic and important implementation decisions.
- Require exact test outcomes and explicit unverified status; source presence alone is not proof of working behavior.
- Plan to add password protection after the first Heroku deployment, protecting backend/API access and data as well as the visible site.
- This records the agreed workflow only. No Heroku app has been created or deployed, and the complete Floot application source has not yet been synchronized to GitHub.


## 2026-12-18 — Free hosting alternatives reviewed

- Reviewed alternatives to the previously selected Heroku development host for a $0 live testing environment.
- Recorded Render as the first alternative to evaluate for a full-stack Node application, with its free-service sleep behavior and free Postgres retention limitations treated as material tradeoffs.
- Recorded Cloudflare Workers as a possible serverless option that would require checking runtime compatibility and adapting backend code; Vercel Hobby as a possible frontend/serverless option with usage and project-scope constraints; and GitHub Pages as unsuitable for the current full-stack application because it is static hosting only.
- No hosting decision was changed: **Heroku remains the previously approved direction; Render is an alternative to investigate, not an approved replacement.**
- No platform is considered unlimited. Before selecting a free tier, verify current build/deploy, file/asset size, storage, bandwidth, CPU/runtime, database lifetime, sleeping, and commercial-use restrictions.
- Keep GitHub as the source of truth. Prefer Git-connected deployment over manual uploads, but do not describe this as removing provider-side deployment or artifact limits.
- No application source was deployed and no hosting app/database was created as part of this review.


## 2026-12-18 — Floot/GitHub sync baseline and progress dashboard

- Renamed the Floot project metadata to **TurfPro Planner**.
- Copied five current GitHub project-control documents into Floot's private `static/__dev/` folder: implementation status, approved work not yet verified, development workflow, phased roadmap, and Phase 1 backlog. These are internal development references and are not published app features.
- Added a bidirectional source-parity dashboard in GitHub and Floot. It counts only verified application-source counterparts, not documentation.
- Baseline: **Floot → GitHub application source parity is 0%** because none of the inspected Floot app source files have been mirrored. **GitHub → Floot is N/A** because GitHub currently has no deployable app source files. Five documentation files are synced separately and do not inflate the code percentage.
- Next work order: inventory and export complete Floot source, reconcile runtime/backend dependencies, sync code and tests to GitHub, verify hashes, then update parity and test evidence. No deployment was performed.


## 2026-12-18 — Hosting decision paused

- User asked to pause the Heroku decision and defer hosting-provider selection while better options are considered.
- Updated the development workflow, README, and source-sync dashboard to remove Heroku as the currently selected/approved deployment direction.
- No hosting configuration, deployment, database provisioning, or password-gate implementation was performed. GitHub remains the source of truth; any future provider will require an explicit decision before deployment.


## 2026-12-18 — Project documentation synchronized into Floot

- Pushed the latest hosting-decision updates to GitHub: Heroku paused, no hosting provider currently selected, and no deployment authorized.
- Copied current GitHub project documentation into Floot's private development folder, including product requirements, estimator/proposal design, implementation and verification status, workflow, roadmap, backlog, changelog, README, pre-build check, and source-sync dashboard (11 unique project-control documents total).
- Re-ran Floot typecheck (clean) and tests: all 5 spec files passed, 0 failed (3 default specs plus 2 hook specs run explicitly).
- Created Floot checkpoint `3905e75f-e6c9-4c95-ab41-352320b19aa3`.
- No application behavior was changed in this documentation synchronization batch; application-source parity remains 0% Floot → GitHub and N/A GitHub → Floot until code files are synchronized and verified.


## 2026-12-18 — Floot application source backed up to GitHub

- Read the current Floot project source inventory at project version `1797629532360`.
- Committed **146 of 146 inventoried runtime source files** to GitHub, preserving their original paths and file contents. This includes app pages and styles, shared component implementations and styles, authentication and project endpoints, backend helpers, and all project spec files.
- Excluded seeded component showcase/demo files (`.example.tsx` and `.example.module.css`) from the runtime-source denominator; tracked the Floot dependency inventory separately in `documentation/FLOOT_DEPENDENCIES.json`.
- Verified the GitHub recursive tree contains every one of the 146 inventoried source paths (no missing paths).
- Added the dependency inventory as a reference only; it is not a standalone package manifest and does not establish runtime portability.
- Updated the source-sync dashboard to report 100% Floot → GitHub and GitHub → Floot application-source path coverage for this 146-file set.
- No app behavior was changed by this backup. No hosting provider was selected and no deployment was performed.
- Important remaining work: audit Floot-specific auth/database/routing/runtime dependencies and establish an independently reproducible build before considering any external host.

- Updated the README to reflect the verified 146-file source backup and clarify that source completeness does not yet establish external deployment portability.


## 2026-12-21 — Phase 1 full-screen editor repair

- Added a dedicated, always-visible Enter/Exit Full Screen toolbar control; kept the separate Fit to View action distinct.
- Hardened full-screen behavior: use native browser fullscreen when available and a fixed CSS-expanded editor when native fullscreen is unavailable or denied.
- Added Escape-key exit for the CSS fallback and page-scroll locking while expanded.
- Preserved the existing editor DOM and React state during expansion so drawing, selection, and zoom are not reset by entering or leaving the mode.
- Added code comments explaining the fallback state and why fullscreen-change events must not collapse it.
- Floot typecheck: clean. Default tests: 3 passed. Explicit hook tests: 2 passed. Total: 5 passed, 0 failed.
- Authenticated interactive entry/exit and device-specific Designer verification remain open; the hosted browser did not have the app user's sign-in session, so no successful interaction test is claimed.
- Floot source version: `1797874120827`. GitHub source commit: `403f4a684634cbc2fd9c96c958b7dbc72711f5c8`.


## 2026-12-21 — Extracted turf geometry calculations and added regression coverage

- Moved polygon area, turf-union area, turf/exclusion intersection, and installed-area selection into the reusable `helpers/planGeometry.tsx` module.
- Kept the Designer's existing calculation behavior while making the geometry functions directly testable and reusable.
- Added `helpers/planGeometry.spec.tsx` coverage for circle area, semicircle area, overlapping turf union without double-counting, true exclusion intersection, whole-yard net area, and an empty custom plan.
- Floot typecheck: clean. Default suite: 4 spec files passed. Explicit hook suite: 2 passed. Total: 6 passed, 0 failed.
- Floot source version: `1797874297988`. GitHub source commit: `48bfcd896c74dd6fa810fc7162842037add23760`.
- Interactive draw-to-area/roll integration and obstacle/persistence regression cases remain open; passing helper tests do not close those workflows.


## 2026-12-21 — Simplified GitHub development tracking

- Removed the percentage-completion/source-parity dashboard from the active GitHub workflow at the user's request.
- The changelog is now the single ongoing record for development updates, source-sync notes, relevant commits, test results, and remaining verification.
- Removed dashboard links from the README and removed the dashboard file; removed the duplicate dashboard copy from Floot's private development folder.
- Kept application source, product requirements, roadmap, and Phase 1 backlog. These remain scope/reference documents, not percentage-completion trackers.
- No application behavior or source code was changed in this documentation cleanup.

## 2026-12-21 — Reset canvas visibility for new projects

- Fixed `startNewProject` in `pages/_index.tsx` to reset turf visibility and grid visibility to their standard defaults when creating a blank project.
- Why: these view toggles are project state; carrying them from the previous plan made a new project inherit a potentially hidden turf or grid canvas.
- Added an inline code comment documenting the reset and its purpose.
- Floot typecheck: clean. Standard tests: 4 passed. Explicit hook tests: 2 passed. Total: 6 passed, 0 failed.
- Save/open and full new-project workflow acceptance remain open pending interactive verification.
- Floot source version: `1797874654489`. GitHub source commit: `2ac000a8a1ec75dceed09a52c85abdd1389f1086`.
## 2026-12-21 — Approved dependency-aware build order

- Reorganized the detailed residential build sequence to reduce rework and respect feature dependencies while retaining the existing milestone roadmap.
- Approved order: (1) core stability and project data architecture, (2) residential geometry/Designer, (3) physically feasible roll and production engine, (4) materials/pricing foundation, (5) installation classification and controlled estimating, (6) production PDFs and customer proposal, (7) revision history/comparison/portability, (8) residential acceptance testing and release, (9) general commercial, (10) miniature golf, and (11) final cross-product performance/regression testing.
- Establish zone, geometry, product-assignment, historical-price-snapshot, production-output, and revision-snapshot data structures early. Require reliable geometry and production quantities before completing estimator calculations; build full user-facing material libraries after the quantity foundation.
- Keep putting-green/fringe physical production rules with the production engine; complete proposal/PDF workflows after their production and estimate dependencies. Preserve residential release gating before commercial and miniature-golf work.
- Updated `roadmap/ROADMAP.md` and `documentation/DEVELOPMENT_WORKFLOW.md` to make this the active build-order reference. Documentation/planning only: no application code, Floot state, checkpoint, or tests changed or run.


## 2026-12-30 — Versioned project-data foundation

- Added a version-1 project-data envelope with dedicated collections for installation zones, material assignments, historical price snapshots, production recommendations, and revision snapshots.
- Added a compatibility adapter that keeps legacy flat project fields readable and preserves them inside the versioned `state` payload when an existing project is next saved.
- Updated the authenticated project-list endpoint to expose the legacy Designer state shape to the current UI while reading versioned records.
- Updated the save endpoint to migrate legacy payloads on save and reject writes that would downgrade data created by a newer schema version. Existing per-user ownership checks remain in place.
- Added helper regression coverage for legacy migration, v1 round-tripping, missing collection defaults, future-version downgrade protection, and legacy reads.
- Floot typecheck: clean. Standard tests: 5 spec files passed, 0 failed. Explicit hook tests: 2 spec files passed, 0 failed. Total: 7 passed, 0 failed.
- Floot project version after implementation: `1798659428042`.
- Authenticated end-to-end save/open/autosave and real legacy-record migration remain unverified in the interactive app; no database rows were migrated by this code change.
- This batch establishes data structure and compatibility only; zones, material library, production recommendation, and revision UI/behavior are not implemented yet.


## 2026-12-30 — General project notes and movable layout annotations

- Added a General Project Notes field for overall job details, customer requests, site conditions, and reminders.
- Added a Note canvas tool: click the drawing to place a sticky-note annotation, drag it to reposition, edit its text in the inspector, and remove it when no longer needed.
- Kept layout annotations in a dedicated `layoutNotes` collection, separate from turf/exclusion/visual plan objects. They are deliberately excluded from geometry, installed-area, roll-layout, seam, waste, and material calculations.
- Added project save/open/autosave persistence for general notes, layout notes, and the next note identifier. Included notes in the Designer undo/redo snapshots and reset behavior for new projects.
- Added regression coverage that confirms both note types survive the versioned project-data adapter without entering structured geometry collections.
- Floot typecheck: clean. Standard tests: 5 spec files passed, 0 failed. Explicit hook tests: 2 spec files passed, 0 failed.
- Authenticated interactive placement/drag/edit/save-open and mobile touch acceptance remain to be verified in the live Designer; source and unit-test results do not claim those browser workflows passed.
- GitHub sync: pending verification for this batch.
