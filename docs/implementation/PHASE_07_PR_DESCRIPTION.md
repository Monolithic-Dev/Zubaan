## Summary

Phase 07 hardens the repository's release surface without adding product scope.

## Delivered

- Added real GitHub Actions CI for format, lint, typecheck, tests, and build.
- Added release checklist and security/dependency review documentation.
- Updated README with current keyless Docker startup, health endpoint, provider limitations, synthetic-only safety boundaries, and exact checks.
- Preserved pinned Docker images, loopback binding, CSP, permissions policy, and static-only Nginx behavior.

## Validation

- `npm run format:check`
- `npm run lint`
- `npm run typecheck`
- `npm run test` (36 tests)
- `npm run eval:synthetic` (2 tests)
- `npm run build`

## Release blockers

Anonymous clean-clone verification, physical branded-Chrome speech/TTS, the 40-attempt live benchmark, two-person live dialogue, demo video, pitch PDF, and lead release sign-off remain pending human evidence. No tag, deployment, or submission is claimed.
