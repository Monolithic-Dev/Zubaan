# Rollback and recovery

Status: **DOCUMENTED PROCEDURE; NO DEPLOYMENT ROLLBACK PERFORMED**

## Current state

The application is a local static Compose deployment; no production deployment or release tag is recorded. The latest merged commit, `920d063`, changes release documentation only and has parent `8e6a71d`. It introduces no application code, database schema, or persisted-data migration.

## Revert a future merged change

1. Identify the exact offending squash commit and inspect its diff and parent. Do not reset shared history or force-push.
2. Create a named `revert/<phase-or-pr>-<reason>` branch from the current, fetched `main`.
3. Use `git revert <exact-squash-sha>` (for a normal single-parent squash commit), inspect the staged diff, run the affected regression suite and build, then open a reviewed PR.
4. Merge only after the revert PR's applicable review/check requirements are addressed. Record the revert SHA and verify the resulting main branch.

For the documentation-only PR #20 specifically, a reviewed revert of `920d063` would restore its parent documentation snapshot. It would not change app behavior.

## Local Compose stop

From the intended project checkout, `docker compose down` stops/removes that Compose project's containers and network while preserving named volumes. Do not use `down -v`, global prune, or broad container/image deletion. Confirm the Compose project name and ports first so an unrelated local service is not stopped. No production rollback or browser-data restoration is implied.

## Data and recovery limits

The browser app has no server backup or guaranteed storage recovery. Before any future schema change, preserve user-controlled exports only with explicit consent and test version compatibility. A code rollback cannot restore browser data already evicted, reset, or changed in an exported file. No secure-delete or backup guarantee is made.
