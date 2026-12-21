# GitHub ↔ Floot Source Synchronization Dashboard

Last reconciled: 2026-12-21
Project: TurfPro Planner
Floot project ID: 93a32b17-0268-4173-928f-3e721ef49b14
GitHub repository: https://github.com/wmskillas/Turf-Pro (main)

## Current source parity

**Floot → GitHub application source path coverage: 100% (148 of 148 inventoried runtime source files committed).**

**GitHub → Floot application source path coverage: 100% (148 of 148 committed application source files correspond to Floot paths).**

The 146-file source set includes the app pages and styles, shared components and styles, authentication and project endpoints, backend helpers, and all six project spec files. Source files were read from Floot and written as Git blobs while preserving their original paths and contents. The recursive GitHub tree was then checked: no inventoried source paths were missing.

The seeded component showcase files ending in `.example.tsx` or `.example.module.css` are intentionally excluded from the runtime application-source denominator. Floot's private `static/__dev/` project-control files are tracked separately as documentation, not app source. The Floot dependency inventory is captured in `documentation/FLOOT_DEPENDENCIES.json`; it is not a standalone package manifest.

**This is source backup/path coverage, not deployment portability.** Floot-specific auth, database, routing, storage, and runtime services still need an explicit portability audit before the app can be built or deployed outside Floot.

## Latest source backup

- Latest application-source commit: `48bfcd896c74dd6fa810fc7162842037add23760` (geometry helper, regression tests, and Designer integration).
- Latest dependency-inventory commit: `c85c345bd7ce3d44e734abad395fd72821db0963`
- Floot project version read: `1797874297988`.
- Floot source SHA-256 values were supplied by the Floot file reader; each file's contents were passed directly to GitHub blob creation, preserving source text.
- GitHub recursive tree verification: 148/148 inventoried source paths present; no missing paths.
- Updated `pages/_index.tsx` and added `helpers/planGeometry.tsx` plus `helpers/planGeometry.spec.tsx` directly from current Floot source; paths and file contents were committed to GitHub.

## Documentation synchronization

Eleven unique project-control documents have been copied into Floot's private development-only folder, including requirements, estimator/proposal design, implementation status, verification register, workflow, roadmap, Phase 1 backlog, changelog, README, pre-build check, and this dashboard. Documentation does not count as application source synchronization.

Latest Floot documentation-sync checkpoint: `3905e75f-e6c9-4c95-ab41-352320b19aa3`. Hosting is currently undecided; Heroku paused by user. No deployment is authorized.

## Calculation rules

- Floot → GitHub source parity = current Floot app source files with verified identical GitHub counterparts ÷ total current Floot app source files × 100.
- GitHub → Floot source parity = current GitHub app source files with verified identical Floot counterparts ÷ total current GitHub app source files × 100.
- Exclude docs from app-source percentages. Track code, configuration, tests, and runtime assets separately when useful.
- If a denominator is zero, report N/A, not 100%.
- Update percentages only after comparing paths and contents/hashes. Never infer parity from file counts alone.
- Record last sync commit SHA and Floot project version. Mark partial/failed copies explicitly.

## Next source-sync order

1. Audit Floot-specific runtime dependencies and determine what must be adapted for a portable Node/Postgres app.
2. Add a reproducible package manifest/build/test configuration only after confirming the correct external runtime and versions; do not invent a deployable setup from Floot's dependency inventory.
3. Verify database migrations/schema, auth/session behavior, project persistence, and environment-variable requirements outside Floot.
4. Add CI checks and compare behavior across Floot and any future portable build.
5. Keep hosting undecided until the user selects a provider. Do not deploy without explicit authorization.

## Current limitations

- The full inventoried runtime source tree is now backed up in GitHub; this does not mean it is ready to deploy independently.
- Floot-specific runtime services and managed resources are not automatically portable.
- No Heroku or Render deployment has been created.
- Do not copy database contents, environment secrets, or credentials into GitHub.
- Floot private development documentation is not part of the published app.
