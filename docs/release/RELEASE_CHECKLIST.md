# Release checklist

Status: NOT_RELEASE_READY — human and submission evidence remain pending.

- [x] Pinned Docker/Node/npm configuration and loopback `127.0.0.1:8080`.
- [x] Docker images build; local Compose smoke on `127.0.0.1:8082`, static health endpoint, CSP and Permissions-Policy verified. This is not anonymous clean-clone or keyless-runtime evidence.
- [x] Local format, lint, typecheck, unit tests, synthetic evaluator, Playwright and build checks passed at `2ed20e0` (43 Vitest + 6 gateway tests; 18 Playwright tests).
- [x] `npm audit --omit=dev` and `npm audit` reported 0 vulnerabilities on 2026-11-28.
- [ ] GitHub CI has a valid passing run; PR #17 checks failed before workflow steps due to the account billing/spending-limit block.
- [ ] Core parser/domain branch coverage reaches the Phase 07 target (latest: 78.01% domain branch coverage; 60.00% overall branch coverage).
- [ ] Anonymous clean-clone verification on a second setup.
- [ ] Branded Chrome physical microphone/TTS and complete shared conversation.
- [ ] Phase 05 live benchmark evidence and measured thresholds.
- [ ] Accessibility/contrast/manual keyboard review at required widths.
- [ ] Demo video and selectable-text pitch PDF supplied and independently checked.
- [ ] Lead and peer sign-off; release tag and submission manifest authorized.
