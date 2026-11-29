# Release checklist

Status: **NOT RELEASE READY** — human evidence, GitHub CI and submission gates remain open.

## Automated and local environment evidence

- [x] Pinned Docker images, Node 24.13.0 / npm 11.6.2, loopback Compose port 8080 are defined.
- [x] Current PR branch images built and Compose app was refreshed on `127.0.0.1:8082` (8080 was occupied). Health returned `200` / `ok`; homepage and `/app/new` returned 200; missing API/asset returned 404; POST `/` returned 405. CSP, Permissions-Policy, X-Content-Type-Options, Referrer-Policy and X-Frame-Options were present.
- [x] All 19 Playwright tests passed against the rebuilt Compose app, including responsive checks at 320/360/390/768/1024/1440 and both themes.
- [x] Isolated clone of the pushed PR branch built with `docker compose build --no-cache`, pinned Node 24/npm 11.6.2 and an empty Compose env file. On `127.0.0.1:8083`, health returned `ok`, all STT/TTS capability flags were false, and all 19 Playwright tests passed. Clone/project were removed afterward. This is a same-workstation clean clone, not the required second-machine/public clone.
- [x] Pinned Node 24.13.0/npm 11.6.2 commands passed in the isolated clone: format, lint, typecheck, tests (65 Vitest + 6 gateway), coverage, synthetic evaluator (2 tests), and build.
- [x] `npm audit --omit=dev` and full `npm audit` both reported 0 vulnerabilities on 2026-11-29.
- [x] Responsive home card layout fixed and covered by a regression test across six widths and both themes.
- [x] IndexedDB save enforces the documented 100-record maximum atomically; a Playwright regression verifies the 101st save is rejected without changing the existing 100 records.
- [x] Saved records can be removed one at a time after explicit confirmation; delete checks the current storage epoch and record version atomically. Browser tests cover cancel and successful removal.
- [x] Post-fix no-cache Compose build used pinned Node 24.13.0/npm 11.6.2 with an empty provider environment. Health passed and all 20 Playwright tests passed against the isolated stack on `127.0.0.1:8084`; the temporary project was removed.
- [x] After atomic single-record deletion was added, a second no-cache pinned Compose build passed health and all 21 Playwright tests on `127.0.0.1:8085` with an empty provider environment; the isolated project was removed.

## Open release gates

- [ ] GitHub Actions runs actual steps and passes. At the last remote check on PR #23 SHA `03c8199`, `CI` and `Phase 01 checks` failed before any steps; both annotations identify failed recent account payments or an insufficient Actions spending limit. No code-level CI result exists.
- [ ] Human review decision for PR #23 (last checked: none).
- [ ] Independent second-machine anonymous clone. Repository remains private; obtain explicit owner approval before any visibility change.
- [ ] Physical microphone, live Hindi/English STT, audible TTS, provider failure/cancel cases and complete two-person rehearsal.
- [ ] Frozen 40-attempt live benchmark and performance measurements.
- [ ] Manual keyboard, screen reader, contrast, focus and target-size review.
- [ ] <=180-second demo video and selectable-text pitch PDF; both remain plans only.
- [ ] Lead sign-off, release tag and submission manifest authorization.

## Evidence documents

- [x] Historical clean-clone record: `CLEAN_CLONE.md`.
- [x] Current implementation audit: `IMPLEMENTATION_REAUDIT.md`.
- [x] Current branch verification: `ROUND2_FINAL_VERIFICATION.md`.
- [x] Dependency/configuration review: `SECURITY_SCAN.md`.
- [x] Performance protocol: `PERFORMANCE.md` (measurements not run).
- [x] Demo script, pitch outline, release notes, rollback and submission manifest are drafts/status records, not completed assets or approval.
