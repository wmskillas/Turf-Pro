# Development, Collaboration, and GitHub Sync Workflow

## Systems

- **Floot** is the active development environment and current application source.
- **GitHub — wmskillas/Turf-Pro** is the durable source snapshot, requirements archive, collaboration history, changelog, and milestone/release record.

## Before every work batch

1. Inspect current Floot project version, file inventory, project history/checkpoints, and relevant files.
2. Inspect GitHub default branch, recent commits, changed files, branches, tags/releases, and open pull requests when relevant.
3. Determine whether another editor changed either side since the last sync.
4. Compare same-file changes before editing. Reconcile deliberately; never blindly overwrite or force-push.
5. Record the starting Floot version/checkpoint and Git commit SHA for the batch.

## Implementation cadence

- Work in small, testable increments.
- Group approximately 2–3 meaningful recommendations/additions into a GitHub sync; sync critical bug fixes or explicit user requests sooner.
- Sync current source from Floot, not a hand-recreated approximation.
- Record each meaningful implementation or documentation batch in `CHANGELOG.md`, including what changed, why, affected areas, GitHub commit, Floot checkpoint/version when available, exact tests, and anything still unverified.
- The changelog is the single ongoing development-update log. Do not maintain percentage-completion dashboards, source-parity percentages, or duplicate progress checklists.
- Clearly label features as implemented, in progress, planned, deferred, blocked, or known defect.
- Record exact test outcomes and limitations. Do not describe viewport emulation as physical-device testing.

## Source integrity

- Never call a partial source export a complete backup.
- Do not replace newer GitHub work with older Floot content. If a conflict exists, review both versions and merge/reconcile.
- Preserve existing repository files such as LICENSE.
- Keep secrets, credentials, tokens, private keys, and environment files out of Git.
- Include project configuration and lockfiles where appropriate, but exclude generated secrets, local caches, build artifacts, and user/customer data.
- After upload, verify file list, representative file contents, and commit diff.

## Release policy

- No formal release until residential Phase 1 exit criteria are satisfied.
- Suggested first stable release: `v1.0.0-residential`.
- Tag/release notes must state exact Git commit SHA, Floot checkpoint/project version, included features, test evidence, known limitations, and upgrade notes.
- Create the residential baseline before beginning commercial and miniature-golf implementation.
- Keep general commercial and miniature-golf work as separately identifiable milestones/branches or commits.

## TurfPro Planner GitHub and hosting workflow

- **Project name:** Use **TurfPro Planner** consistently for the application, development environment, documentation, and deployment identity. Preserve historical references to the former working name where needed to explain prior decisions.
- **GitHub is the source of truth:** All application code, configuration (excluding secrets), tests, documentation, and change history must be committed to the repository. A deployment is not a substitute for a GitHub commit.
- **Hosting decision is open:** The user has paused the Heroku decision. Do not configure or deploy to Heroku for now. Evaluate better alternatives later, including free/low-cost full-stack hosts, with current pricing, resource limits, persistence, and operational tradeoffs.
- **No automatic host deployment:** A GitHub push is not permission to deploy anywhere. Ask before deploying to any hosting provider once a provider has been selected.
- **Change documentation:** For each meaningful code change, update `CHANGELOG.md` with what changed, why it changed, affected requirements/features, the relevant commit, exact test outcomes, and remaining verification. The changelog is the single ongoing progress record; do not maintain percentage-completion dashboards or duplicate progress trackers.
- **Code comments:** Add concise, useful comments for non-obvious algorithms, business rules, geometry/roll constraints, data transformations, and significant decisions. Comments should explain intent and rationale, not restate obvious syntax.
- **Verification:** Record exact tests and outcomes, including failures and unverified areas. Never claim a feature works solely because source code exists.
- **Private preview access:** Any future shared development deployment is intended to be access-restricted. Decide the hosting and access-control approach before deployment. Protect backend/API routes and data as well as the visible page; do not rely on a front-end-only password screen.
- **Deployment safety:** Keep all hosting secrets in provider config vars or another secret manager, never in Git. Use a separate development database/environment from any future production data. Verify rollback/redeploy options before changing a live preview.


## Hosting alternatives reviewed — 2026-12-18

- The user has paused the Heroku decision. Heroku is not currently selected for deployment.
- Render remains one possible alternative to evaluate for free full-stack development/testing, not a selected provider. Its free service sleep behavior and free database retention must be considered.
- Cloudflare Workers may be considered only if the application/backend is adapted to its serverless runtime and limits. Vercel Hobby may be considered for a frontend/serverless split, subject to its usage and project-scope rules. GitHub Pages is not a suitable host for the full-stack app.
- Do not promise unlimited uploads or hosting. Check current provider limits for builds/deployments, artifact/file size, storage, bandwidth, runtime/CPU, database retention, sleep/idle behavior, and permitted use before committing to a platform.
- Prefer connecting the GitHub source repository to a host rather than manually uploading build files. GitHub remains the source of truth and provider limits still apply.
- No platform switch, deployment, or database provisioning is implied by this evaluation.

## Resume-work review checkpoint

At the start of the next TurfPro Planner work session, before implementing new features:

1. Review documentation/FLOOT_IMPLEMENTATION_STATUS.md, especially **Implemented only partially / not production-complete**, **Not yet implemented**, and **Verification evidence and limitations**.
2. Review documentation/NOT_YET_VERIFIED_IN_FLOOT.md and the active Phase 1 backlog. Prioritize items previously identified as approximate, incomplete, risky, or requiring more development/behavioral QA.
3. Reconfirm the known Phase 1 defects and acceptance checks, including production-exact roll/obstacle planning, full-screen editing, circle/semicircle calculations, authenticated project persistence, and responsive/touch behavior.
4. Reconcile the current Floot project and GitHub state before making changes. Do not infer completion from source presence.
5. Record the work batch and verification results in `CHANGELOG.md`.
## Approved dependency-aware implementation order — 2026-12-21

Use the detailed sequence in `roadmap/ROADMAP.md`: (1) core stability and project data architecture; (2) residential geometry and Designer; (3) physically feasible roll/production engine; (4) materials and pricing foundation; (5) installation classification and controlled estimating; (6) production PDFs and customer proposal; (7) revision history, comparison, and portability; (8) residential acceptance testing and `v1.0.0-residential`; (9) general commercial; (10) miniature golf; and (11) final cross-product performance/regression testing.

Introduce data structures early for zones, product assignments, historical pricing snapshots, production outputs, and revision snapshots. Make production quantities and physical cutting reliable before completing estimator calculations. Build the full user-facing material libraries after the geometry/quantity foundation, then build estimate logic and dependent documents. Putting-green/fringe physical production rules belong with the production engine. Commercial work starts only after the residential release; miniature golf follows the commercial foundation.

For every batch, inspect current Floot and GitHub state, implement one coherent dependency group, run typecheck and relevant regression tests, perform authenticated interactive QA when possible, update `CHANGELOG.md`, sync to GitHub, and record exact test outcomes and unverified behavior. Source presence is not behavioral verification. No hosting configuration or deployment without explicit renewed user authorization.
