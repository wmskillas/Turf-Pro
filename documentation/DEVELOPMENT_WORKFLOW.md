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
- Update documentation, changelog, tests, backlog, and checkpoint references in the same batch.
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

## Current sync limitation

Floot daily build-action quota was reached during the December 17, 2026 session. Floot reads/exports are blocked until the quota resets. Requirements and planning documents can be committed from the preserved project discussion; source files must wait for a verified fresh Floot export.

## TurfPro Planner GitHub-to-Heroku workflow

- **Project name:** Use **TurfPro Planner** consistently for the application, development environment, documentation, and deployment identity. Preserve historical references to the former working name where needed to explain prior decisions.
- **GitHub is the source of truth:** All application code, configuration (excluding secrets), tests, documentation, and change history must be committed to the repository. A deployment is not a substitute for a GitHub commit.
- **Heroku is the planned live development host:** Deploy the full-stack application from the GitHub-managed source after the source has been synchronized and its runtime/backend dependencies are understood. Do not assume the existing Floot backend can be copied unchanged; verify authentication, project persistence, and database behavior in the Heroku environment.
- **Ask before every Heroku deployment:** When preparing a GitHub upload/push, explicitly ask the user whether the same changes should also be deployed to Heroku. Do not deploy without the user's affirmative choice for that upload.
- **Change documentation:** For each meaningful code change, update the changelog with what changed, why it changed, affected requirements/features, and the relevant commit. Keep implementation status and testing evidence current.
- **Code comments:** Add concise, useful comments for non-obvious algorithms, business rules, geometry/roll constraints, data transformations, and significant decisions. Comments should explain intent and rationale, not restate obvious syntax.
- **Verification:** Record exact tests and outcomes, including failures and unverified areas. Never claim a feature works solely because source code exists.
- **Private preview access:** The development deployment is intended to be access-restricted. Add password protection after the initial Heroku deployment, as requested by the user. Protect backend/API routes and data as well as the visible page; do not rely on a front-end-only password screen.
- **Deployment safety:** Keep Heroku configuration secrets in Heroku config vars or another secret manager, never in Git. Use a separate development database/environment from any future production data. Verify rollback/redeploy options before changing the live preview.
