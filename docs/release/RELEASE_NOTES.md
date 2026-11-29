# Release notes

Status: **NO RELEASE CANDIDATE — internal main snapshot only**

Snapshot reviewed: `920d063` (`docs(release): record clean-clone smoke evidence`), 2026-11-29. No version tag, deployment, public release, or submission was created.

## Included in the current prototype

- A React/TypeScript browser application for fictional short daily-rate work conversations.
- Typed/sample paths and optional browser/provider speech integrations, with explicit consent and source labels.
- Local review, revision, persistence, export, and change-detection flows covered by deterministic automated tests.
- Docker Compose static delivery and a health endpoint. The Compose startup does not require provider credentials.
- Dark/light themes, responsive layouts, and accessibility-oriented interaction behavior.

## Verification snapshot

The recorded local implementation checks include format, lint, typecheck, unit/gateway tests (65 Vitest + 6 gateway tests), synthetic evaluation (2 tests), coverage, production build, and 18 Playwright tests. The local-clone Docker build and 18 E2E tests are recorded in `CLEAN_CLONE.md`. GitHub Actions checks on PRs #17–#20 failed before any job steps ran; remote CI has not passed.

## Known limitations

Live speech reliability, actual provider output, physical-device accessibility, independent/public clone behavior, performance targets, complete two-person live flow, and competition assets remain unverified. See `RELEASE_CHECKLIST.md` and `RTM_EVIDENCE.md`. This snapshot must not be described as release-ready.
