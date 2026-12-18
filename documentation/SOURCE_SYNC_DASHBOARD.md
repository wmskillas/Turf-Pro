# GitHub ↔ Floot Source Synchronization Dashboard

Last reconciled: 2026-12-18
Project: TurfPro Planner
Floot project ID: 93a32b17-0268-4173-928f-3e721ef49b14
GitHub repository: https://github.com/wmskillas/Turf-Pro (main)

## Current source parity

**Application source mirrored Floot → GitHub: 0% (0 of inspected Floot application source files).**

**Application source mirrored GitHub → Floot: N/A — no deployable application source files currently exist in GitHub.**

Eleven unique GitHub project-control documents have been copied into Floot's private development-only folder, including requirements, estimator/proposal design, implementation status, verification register, workflow, roadmap, Phase 1 backlog, changelog, README, pre-build check, and this dashboard. Documentation does not count as application source synchronization.

Latest Floot documentation-sync checkpoint: `3905e75f-e6c9-4c95-ab41-352320b19aa3`. Hosting is currently undecided; Heroku paused by user.

Hosting decision: Heroku paused by user on 2026-12-18; no provider selected. No deployment authorized.

Floot documentation-sync checkpoint: `bde4edda-70cb-403a-b5ed-42ccc1aa2266` (project version `1797629360866`). Typecheck was clean. Three default spec files passed, and both hook specs passed when run explicitly (5 total passed, 0 failed).

## Evidence

- Floot inventory inspected at project version 1797524024405 before documentation uploads.
- Floot application source includes pages/_index.tsx, pages/login.tsx, components, authentication/project endpoints, helpers, and specs.
- GitHub main tree contains documentation and project planning but no application React/TypeScript source, backend endpoints, dependency manifest, or deploy configuration.
- Five documents copied to Floot:
  - static/__dev/implementation-status.md
  - static/__dev/approved-work-not-yet-verified.md
  - static/__dev/development-workflow.md
  - static/__dev/roadmap.md
  - static/__dev/phase-1-backlog.md
- Floot project title changed to TurfPro Planner.
- These copies are not a complete code export, source backup, or deployment-ready synchronization.

## Calculation rules

- Floot → GitHub source parity = current Floot app source files with verified identical GitHub counterparts ÷ total current Floot app source files × 100.
- GitHub → Floot source parity = current GitHub app source files with verified identical Floot counterparts ÷ total current GitHub app source files × 100.
- Exclude docs from app-source percentages. Track code, configuration, tests, and runtime assets separately when useful.
- If a denominator is zero, report N/A, not 100%.
- Update percentages only after comparing paths and contents/hashes. Never infer parity from file counts alone.
- Record last sync commit SHA and Floot project version. Mark partial/failed copies explicitly.

## Next source-sync order

1. Export/read and inventory complete Floot application source, dependencies, configuration, assets, auth, database schema, and tests.
2. Create GitHub application source tree, preserving imports and comments; audit Floot-only runtime dependencies before claiming portability.
3. Verify copied files by path and content/hash; update both direction percentages.
4. Run typecheck/tests in Floot and repository checks; record exact outcomes.
5. Reconcile portability changes required for Heroku/Render. Do not deploy a placeholder or assume Floot backend APIs work unchanged elsewhere.

## Current limitations

- No complete Floot source export has been committed to GitHub.
- No Heroku or Render deployment has been created.
- Do not copy database contents, environment secrets, or credentials into GitHub.
- Floot private development documentation is not part of the published app.
