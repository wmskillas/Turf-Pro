# TurfPro Planner

A professional artificial-turf installation planning, 2D design, roll-optimization, materials, and estimating application. **TurfPro Planner** is the current project name; **TurfPlan Pro** is the former working name used in earlier project records.

## Current project status

- **Development stage:** Residential Phase 1 stabilization.
- **Active development environment:** Floot project formerly titled TurfPlan Pro — `93a32b17-0268-4173-928f-3e721ef49b14`.
- **GitHub repository:** [wmskillas/Turf-Pro](https://github.com/wmskillas/Turf-Pro).
- **Current code sync:** The complete inventoried runtime source set is backed up in GitHub: **146 of 146 source files** copied from Floot and checked in the recursive GitHub tree. See the [source synchronization dashboard](documentation/SOURCE_SYNC_DASHBOARD.md) for scope and verification. This is a source backup, not yet an independently deployable build; Floot-specific backend/runtime services still need portability work. The [Floot dependency inventory](documentation/FLOOT_DEPENDENCIES.json) is reference data, not a package manifest.
- **Deployment:** Hosting decision is currently open. The user has paused Heroku and wants to consider better options later. Render remains a possible free-testing candidate, not a selected provider. No deployment has occurred.
- **Formal release:** None. The first stable residential release will be created only after Phase 1 is finalized and verified, before commercial and miniature-golf development.

## Start here

- [Complete product requirements and design decisions](documentation/PRODUCT_REQUIREMENTS.md)
- [Estimator, proposal, and payment presentation design](documentation/ESTIMATOR_PROPOSAL_AND_PAYMENT_DESIGN.md)
- [Approved work not yet verified in Floot](documentation/NOT_YET_VERIFIED_IN_FLOOT.md)
- [Floot implementation status and completed-item checklist](documentation/FLOOT_IMPLEMENTATION_STATUS.md)
- [GitHub ↔ Floot source synchronization dashboard](documentation/SOURCE_SYNC_DASHBOARD.md)
- [Phased roadmap and feature status](roadmap/ROADMAP.md)
- [Phase 1 bug and stabilization backlog](roadmap/PHASE_1_BACKLOG.md)
- [Development, collaboration, and sync workflow](documentation/DEVELOPMENT_WORKFLOW.md)
- [Changelog and decision history](CHANGELOG.md)
- [December 17, 2026 pre-build check](testing/2026-12-17-pre-build-check.md)

## Collaboration and sync policy

Before every implementation batch, inspect both Floot and GitHub for work by other editors. Reconcile before editing; never overwrite unseen work. Group roughly 2–3 meaningful additions into a source-and-documentation sync. Update the changelog, test notes, and backlog with each sync. Create a formal version/release when the residential foundation is complete and verified.

## Product boundary

TurfPro Planner is a design, estimating, and production-handoff tool. It does not place material orders or perform checkout. Use terms such as “Recommended Materials,” “Production Requirements,” and “Production Handoff.”
