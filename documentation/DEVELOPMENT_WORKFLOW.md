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


## Hosting alternatives reviewed — 2026-12-18

- Heroku remains the approved planned deployment direction unless the user explicitly changes that decision.
- Render is an alternative to evaluate for free full-stack development/testing. It is not yet selected or approved as a replacement. Its free service sleep behavior and free database retention must be considered.
- Cloudflare Workers may be considered only if the application/backend is adapted to its serverless runtime and limits. Vercel Hobby may be considered for a frontend/serverless split, subject to its usage and project-scope rules. GitHub Pages is not a suitable host for the full-stack app.
- Do not promise unlimited uploads or hosting. Check current provider limits for builds/deployments, artifact/file size, storage, bandwidth, runtime/CPU, database retention, sleep/idle behavior, and permitted use before committing to a platform.
- Prefer connecting the GitHub source repository to a host rather than manually uploading build files. GitHub remains the source of truth and provider limits still apply.
- No platform switch, deployment, or database provisioning is implied by this evaluation.

## Resume-work review checkpoint

At the start of the next TurfPro Planner work session, before implementing new features or declaring progress complete:

1. Review documentation/FLOOT_IMPLEMENTATION_STATUS.md, especially **Implemented only partially / not production-complete**, **Not yet implemented**, and **Verification evidence and limitations**.
2. Review documentation/NOT_YET_VERIFIED_IN_FLOOT.md and the active Phase 1 backlog. Prioritize items previously identified as approximate, incomplete, risky, or requiring more development/behavioral QA.
3. Reconfirm the known Phase 1 defects and acceptance checks, including production-exact roll/obstacle planning, full-screen editing, circle/semicircle calculations, authenticated project persistence, and responsive/touch behavior.
4. Reconcile the current Floot project and GitHub state before making changes. Do not infer completion from source presence.
5. Keep a clear record of what is implemented, what still needs development, what was tested, and what remains unverified.
