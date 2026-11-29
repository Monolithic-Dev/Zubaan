# Zubaan revamp verification and current release state

Date: 2026-11-29 (Asia/Kolkata). This is a factual handoff for `fix/revamp-functional-integration`, pushed as `eb73da8b07a8e0c5e103c782c50e2ed06cde8fe1` and stacked on open PR #23's head `6757d6b331a56ff9733c6e491759d7469a7e5afa`. PR #23 remains unmerged and unstable; this work is not approved or production-ready.

## Status summary

- **R1 functional integration:** partially implemented and automated regression-tested. Voice capture, STT request cancellation, late-response protection, and TTS revision invalidation/cleanup were strengthened. Provider success is covered by labelled mocked tests only. Actual microphone and paid provider operation remain human verification.
- **R2 design:** implemented in the current branch for the marketing page, guest app shell, workspace, agreement form/read-back and responsive layouts. Further accessibility and content audit remains due before release.
- **R3 account/database extension:** deferred. There is no real account, server profile, account database, or account-backed agreement storage in this branch. Existing guest local IndexedDB behavior remains the product path.
- **R4 release evidence:** automated checks and a 40-screenshot route/theme/size matrix are available. Competition deck, demo recording, authenticated deadline confirmation, independent clone, accessibility audit, live voice worksheet, and exact PR/CI review remain incomplete.
- **GitHub state:** follow-up [PR #24](https://github.com/Monolithic-Dev/Zubaan/pull/24) is OPEN, base `docs/round2-release-evidence`, head `fix/revamp-functional-integration`, review decision unset, merge state `UNSTABLE`. At the tested code SHA `236818ac458057443d9cf0643671b885429d40eb`, both required `verify` jobs failed in 1–2 seconds with zero steps. Dependency [PR #23](https://github.com/Monolithic-Dev/Zubaan/pull/23) remains OPEN against `main`, review decision unset, also UNSTABLE; its two required jobs likewise failed before steps, consistent with the billing/spending-limit annotation already recorded on #23. Neither failure executed repository code.

## Implemented changes

### Experience and visual system

- Added an editorial two-column marketing hero, fictional term preview, daily-rate-versus-total comparison, four-step feature section, voice story, privacy boundaries, FAQ, final CTA, and linked footer.
- Added a common sticky navbar, local theme control with pre-hydration theme selection, guest state, application sidebar, mobile bottom navigation, accessible mobile drawer with Escape/focus handling, and one inline Zubaan mark.
- Added semantic light/dark tokens, responsive desktop/tablet/mobile layouts, self-hosted Manrope, Inter, and Noto Sans Devanagari fonts, Lucide icons, one-shot scroll reveals, and reduced-motion handling.
- Reworked the workspace to use actual local record counts, saved-record links, meaningful empty state, and a local-only help card; no fake chart or account state.
- Added an agreement workbench layout with a persistent terms-at-a-glance panel and explicit proposal/read-back/review/save progress. The panel derives from the existing controller state and draft fields.
- Added persistent text-size preferences (default, large, largest) that apply immediately and before app render after reload. Wired the reduced-motion setting into scroll reveals and global motion styles.
- Fixed responsive workflow grid collisions, section headline compression, secondary link contrast, and multiple stale browser-test assumptions found during screenshot review.

### Voice and safety

- Added explicit cancel behavior for microphone permission/capture and in-flight STT requests; stale async results cannot update a later turn. Capture cancellation stops media tracks and sends no audio.
- Read-back requests are tied to the current agreement revision, abort on revision changes/unmount, revoke object URLs, and do not mark playback complete on stale or cancelled media.
- Hindi agreement voice remains routed to Sarvam and English agreement voice to Deepgram by the existing gateway configuration. Provider keys stay server-side; keys were not read or included in this report.
- Existing keyless typed/sample paths, explicit consent, fictional-only language, local save choice, record cap, deletion confirmation, and domain flow were retained.

## Verification performed

Environment: Windows host Node `v26.5.0` and npm `11.17.0` (outside the repository's pinned Node `>=24.13.0 <25` / npm `11.6.2` support). CI-equivalent pinned Node 24/npm 11 execution has not yet been run; the clean Docker build must validate the pinned runtime before release.

| Command / action | Result |
|---|---|
| `npm.cmd run typecheck` | PASS |
| `npm.cmd run lint` | PASS |
| `npm.cmd run build` | PASS; Vite production build generated local font assets |
| `npm.cmd run test` | PASS; 21 Vitest files / 65 tests and 6 Node gateway tests |
| `npm.cmd run test:coverage` | PASS; 65 tests; 67.15% statements, 65.80% branches, 67.33% functions, 71.19% lines |
| `npm.cmd run eval:synthetic` | PASS; 2 deterministic evaluation tests |
| `npm.cmd run test:e2e -- --workers=3 --reporter=html` | PASS; 24 Playwright tests against Docker `http://127.0.0.1:18081`; HTML report generated |
| Browser route/theme matrix on production Docker image | PASS; 40 captures, all HTTP 200, no page errors, no document horizontal overflow in captured manifest |
| Visual screenshot inspection | Reviewed dark marketing page, light workspace, and dark mobile sample agreement; fixed heading/CTA defects found. Additional route-by-route human visual review remains. |
| `docker compose config --quiet` | PASS |
| Isolated Docker current-source rebuild | PASS; pinned Node `24.13.0`, npm `11.6.2`; keyless web + gateway images started healthy under project `zubaan-revamp-final` |
| Docker smoke | PASS; `/healthz` returned `ok`; capability endpoint returned all voice capabilities disabled with empty provider config; 3 Playwright smoke tests passed against `http://127.0.0.1:18081` |
| `gh pr view 23`, `gh pr checks 23`, `gh api repos/Monolithic-Dev/Zubaan/actions/jobs/{141268509416,141268512736}` | PR #23 OPEN / UNSTABLE; verify jobs failed with empty `steps`; no code-level CI ran |
| `gh pr view 24`, `gh pr checks 24` | PR #24 OPEN / UNSTABLE, stacked on PR #23; both `verify` checks failed before any steps; no review recorded |
| `git push --set-upstream origin fix/revamp-functional-integration` | PASS; remote branch tracks `origin/fix/revamp-functional-integration` |

Run local checks from the repository root with Node 24.13 and npm 11.6.2:

```powershell
npm ci
npm run format:check
npm run typecheck
npm run lint
npm run test
npm run test:coverage
npm run eval:synthetic
npm run build
npm run test:e2e
```

The full Playwright run and screenshot matrix used the rebuilt keyless Docker app at `http://127.0.0.1:18081`. The baseline Docker app remains isolated at `http://127.0.0.1:18080`; both Compose projects and their storage remain separate.

## Screenshot evidence and route inventory

- Baseline: `artifacts/revamp/baseline/` (40 screenshots + manifest, captured against the pre-change Docker app).
- Current: `artifacts/revamp/current/` (40 screenshots + manifest, captured against the final keyless Docker image after text-size/reduced-motion changes).
- Routes: `/`, `/app`, `/app/new`, `/app/new?demo=1`, `/app/voice`, `/app/records`, `/app/records/not-found`, `/app/settings`, `/app/settings/voice`, `/help`.
- Each route captured at 1440×1000 and 390×844 in light and dark themes with reduced motion enabled.
- Matrix script: `scripts/capture-ui-matrix.mjs`. The JSON manifest stores page title, main heading, visible links/buttons, HTTP status, widths, and JavaScript page errors.
- The `playwright-report/` directory contains the passing 24-test HTML report. `test-results/` contains traces/screenshots for failures found during implementation.

| Route | Important actions | Automated coverage |
|---|---|---|
| `/` | Guest start, sample, theme, anchors, help, voice studio, mobile menu | foundation, product-recovery responsive, speech-studio landing |
| `/app` | New flow, sample flow, recent local records | foundation; screenshot matrix |
| `/app/new` | Consent, typed proposal, capture/cancel, terms review | voice-cancellation, voice-fallback; screenshot matrix |
| `/app/new?demo=1` | Sample, read-back, corrections, roles, save | product-recovery, record-capacity |
| `/app/voice` | Locale, transcribe, synthesize, copy, clear | speech-studio |
| `/app/records` and detail | List/search, saved record, export digest, delete | product-recovery, record-capacity |
| `/app/settings` and `/app/settings/voice` | Guest preferences and diagnostics navigation | foundation; screenshot matrix |
| `/help` | Capability disclosure and limits | foundation, product-recovery |

The complete 26-scenario release matrix in the supplied R4 specification is not complete: E22–E23 depend on the deferred account mode; several negative gateway faults, 320/360/768/1024 viewports across every route, axe/manual screen reader and contrast review, real provider calls, and independent clone remain to do.

## Voice evidence and manual worksheet

Automated gateway and UI tests use mocked provider responses and do not establish real recognition accuracy, audible playback, provider credentials, latency, or user consent quality. No physical microphone or speaker measurement is claimed. No human Hindi/English/mixed utterance corpus was run.

Owner/team manual check remains: in desktop Chrome on localhost/HTTPS, use fictional phrases only, record browser/OS, locale, provider/model, expected facts, transcript, extracted values, correction, latency, playback audibility/pronunciation, and failure category. Test denial, silence, timeout, cancel, retry, Hindi Sarvam STT/TTS and English Deepgram STT. Do not retain personal audio. Do not call mocked evidence live-provider success.

## Design and package references

Pattern choices and license notes are recorded in [the component register](../design/COMPONENT_REGISTER.md). Lucide is used as the single icon family; self-hosted font packages and licenses are identified there. No 21st.dev source was installed because source license and compatibility were not confirmed. No fake waveform, fake account action, metric, social proof, or live-provider success state was added.

## Release and review gates still open

1. Confirm the authenticated submission deadline and preserve the final owner-reserved five hours for an actual demo video and selectable-text PDF if required. These assets were not produced by this implementation pass.
2. Resolve the GitHub Actions spending/billing limit at the repository/account level and rerun required checks for PR #23 and [PR #24](https://github.com/Monolithic-Dev/Zubaan/pull/24). Do not merge around protection. The owner-provided `docs/update/` files remain untracked and were not included in the implementation.
3. Run the complete suite inside a clean pinned-runtime container/clone in addition to the successful pinned Docker build and smoke tests.
4. Run the remaining R4 browser/security/accessibility scenarios; review all 40 after screenshots, capture the critical read-back/save/export states, check >=44px primary controls and keyboard/focus/contrast, and retain an HTML report.
5. Perform the human voice worksheet with explicit consent and authorized provider calls; no provider key values should enter logs or screenshots.
6. Decide separately whether to start R3 accounts. R3 needs a separate branch, real library contract review, schema/migrations, secure sessions, profile persistence, account record authorization/isolation and DB restart tests. Keep auth disabled and off the release candidate until every gate passes. The current guest application remains the only implemented storage path.
7. Review the PR diff and description as a human; merge only with review and required CI success. This report does not merge PR #23 or this branch.

## Classification

- **VERIFIED_AUTOMATED:** host build, typecheck, lint, 65 unit tests, 6 gateway tests, 24 Playwright tests, 40 Docker screenshots (HTTP status/page errors/width metadata), compose config syntax, Docker health and sample/save/export smoke.
- **VERIFIED_HUMAN:** limited source screenshot inspection of marketing, workspace, and mobile sample screens; this is not a complete accessibility or device audit.
- **BLOCKED:** both open PRs have failed GitHub required CI before any steps (billing/spending-limit blocker); human microphone/speaker and live provider checks.
- **DEFERRED:** real accounts/PostgreSQL, exact submission deadline confirmation, deck/video/PDF assets, full R4 coverage and independent signed-out clone.

## Rollback

The work is confined to UI assets/layout, voice request lifecycle handling, tests, and this evidence. No persistence schema migration was added. Roll back by reverting reviewed commits on a follow-up branch; do not reset/force-push or delete the user's local records. The default guest path and its existing IndexedDB schema remain in place.
