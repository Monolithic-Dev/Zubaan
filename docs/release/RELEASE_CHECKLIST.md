# Release checklist

Status: NOT_RELEASE_READY — human and submission evidence remain pending.

- [x] Pinned Docker/Node/npm configuration and loopback `127.0.0.1:8080`.
- [x] Docker images build; configured local Compose smoke on `127.0.0.1:8082`, static health endpoint, CSP and Permissions-Policy verified.
- [x] Keyless local-clone Compose smoke on isolated port `8083`; Docker `--no-cache` build completed `npm ci` and production build in pinned Node 24, health returned `200` / `ok`, STT/TTS capabilities were unavailable without secrets, and all 18 Playwright tests passed. This is not anonymous second-machine evidence. Host `npm ci` could not be used because workstation Node is 26.5.0 (outside the supported range) and npm cache access was denied.
- [x] Local format, lint, typecheck, unit tests, synthetic evaluator, Playwright and build checks passed on `docs/round2-release-evidence` (65 Vitest + 6 gateway tests; 19 Playwright tests). Host Node 26.5/npm 11.17 is outside pinned versions. The 19 E2E tests ran against fresh Vite preview, not Docker. This branch has not been staged, committed, pushed, or reviewed.
- [x] `npm audit --omit=dev` and `npm audit` reported 0 vulnerabilities on 2026-11-28.
- [ ] GitHub CI has a valid passing run. Historical PR #17–#20 checks failed before workflow steps; current status is unavailable because the local GitHub CLI token is invalid.
- [x] Phase 07 core branch-coverage target is enforced and passes: NLP/parser 91.25%; domain 81.81%.
- [ ] Anonymous clean-clone verification on a second setup.
- [ ] Branded Chrome physical microphone/TTS and complete shared conversation.
- [ ] Phase 05 live benchmark evidence and measured thresholds.
- [ ] Accessibility/contrast/manual keyboard review at required widths.
- [ ] Demo video and selectable-text pitch PDF supplied and independently checked.
- [ ] Lead and peer sign-off; release tag and submission manifest authorized.

## Evidence documents

- [x] Local clean-clone run recorded with its limits in `CLEAN_CLONE.md`.
- [x] Requirements/test status and non-passing gates recorded in `RTM_EVIDENCE.md`.
- [x] Dependency/configuration review recorded with scope limits in `SECURITY_SCAN.md`.
- [x] Performance targets and measurement protocol recorded; measurements remain not run in `PERFORMANCE.md`.
- [x] Demo plan, evidence status, pitch outline, release notes, rollback procedure, and submission manifest drafted in the corresponding files. These documents do not represent completed video/PDF assets or approval.
- [x] Current branch implementation audit and verification record updated; rebuilding its Docker image is blocked by Docker Desktop access.
