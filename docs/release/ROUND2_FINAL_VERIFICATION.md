# Round 2 final verification record

**Status:** NOT RELEASE READY
**Verification date:** 2026-11-29 (IST)
**Base:** `main` SHA `9267768450485d37e6a3e8fc38d1e4fee04beb9d`
**Working branch:** `docs/round2-release-evidence`
**Application fix commit:** `a7e8c69`; [PR #23](https://github.com/Monolithic-Dev/Zubaan/pull/23) is open, not merged. Follow-up commits update evidence only.
**Release tag / submission:** None.

This record separates current local evidence from historical repository records and remaining human/external gates. A passing test suite does not establish live speech, public-clone readiness or submission approval.

## Local automated checks on this branch

The first host run used Node `v26.5.0`, npm `11.17.0`, outside declared pins. A later clean-clone run used the pinned Node `24.13.0` / npm `11.6.2` container and completed the core CI command set successfully.

| Check | Result |
|---|---|
| Prettier format check | PASS |
| ESLint | PASS, zero warnings |
| TypeScript | PASS |
| Vitest | PASS, 65 tests across 21 files |
| Node voice-gateway tests | PASS, 6 tests |
| Coverage | PASS, 65 tests; statements 67.32%, branches 65.94%, functions 67.61%, lines 71.40%; NLP branch 91.25%, domain branch 81.81% |
| Synthetic evaluation helper | PASS, 2 tests; not live speech evaluation |
| Production build | PASS, Vite production bundle generated |
| Playwright | PASS, 19 tests against fresh local preview at `127.0.0.1:4173` |
| Responsive home-card regression | PASS at 320, 360, 390, 768, 1024 and 1440 px in both theme values; buttons remain inside cards and no horizontal spill |
| Pinned runtime | PASS in isolated clean clone: Node `24.13.0`, npm `11.6.2`, clean `npm ci` |
| Pinned format/lint/typecheck/test/coverage/eval/build | PASS in Node 24 clone; 65 Vitest + 6 gateway tests, 2 synthetic evaluator tests; NLP 91.25% / domain 81.81% / overall branch coverage 65.94% |
| Production and full `npm audit` | PASS; 0 vulnerabilities in both runs |

## Application verification

- The automated browser suite covers guest entry, help/diagnostics, voice-studio mock transcription/playback/copy/clear, consent and permission cancellation, typed and sample agreement flows, personal save/reload/export, two-role teach-back, changed revision and refreshed decisions, decline to personal path, reset, deep links and unknown record handling.
- The exact agreed fictional workflow passes automatically using deterministic/sample input. This is not evidence of a real two-person, real speech rehearsal.
- A no-cache Docker build of this pushed branch in an isolated clone used pinned Node 24/npm 11.6.2 and an empty Compose env file. It started at `127.0.0.1:8083`; `/healthz` returned `ok`; all provider capability flags were false; all 19 Playwright tests passed against that keyless clone. The clone and project were removed after testing. This remains a same-workstation run, not a second-machine result.
- The primary Compose app was rebuilt from this branch and restarted at `127.0.0.1:8082` because port 8080 is occupied. Health returned HTTP 200 / `ok`; homepage and `/app/new` returned 200; missing API and asset returned 404; POST `/` returned 405. CSP, Permissions-Policy, X-Content-Type-Options, Referrer-Policy and X-Frame-Options were present. All 19 Playwright tests passed against the rebuilt image.
- A prior full-page UI audit inspected 11 routes at six widths and both theme settings; it found and documented the home feature-grid regression. The source fix and targeted regression pass on this branch.
- The application uses optional server-side Deepgram/Sarvam credentials. No `.env` values were inspected or copied into output. Capability flags are configuration presence, not a successful provider request.
- Current voice models in code: Sarvam Saaras v4 for configured Sarvam transcription; Deepgram Nova-3 for Indian English; Sarvam Bulbul v3 for speech synthesis. No live credentials/provider calls, microphone test or audible TTS were verified in this turn.
- Sarvam's current official references list `saaras:v4` as recommended/latest and `bulbul:v4-flash` as recommended for new TTS integrations; `bulbul:v3` remains documented and supported. We did not run a controlled v3/v4-flash pronunciation, latency, cost or failure benchmark. No model upgrade is made based on recency alone. Sources: [Sarvam STT REST](https://docs.sarvam.ai/api-reference/speech-to-text/transcribe), [Sarvam TTS REST](https://docs.sarvam.ai/api-reference/text-to-speech/convert).

## Docker, CI, repository and review

| Gate | Current evidence/status |
|---|---|
| Current branch Docker build and container smoke | VERIFIED_AUTOMATED: pinned Node 24 build; Compose health/routes/security headers and 19 Playwright tests passed on port 8082. |
| Isolated keyless clone | VERIFIED_AUTOMATED on this workstation: no `.env` or provider credentials, no-cache Docker build, health `ok`, all provider capability flags false, 19 Playwright tests passed. Independent second-machine/public clone remains NOT VERIFIED; repository is private and no visibility change is authorized. |
| Current GitHub Actions result | Last recorded result: BLOCKED; PR #23 was `UNSTABLE`; both workflows failed with zero steps. GitHub's check annotation said recent account payments failed or the Actions spending limit needs to increase. No code ran. Current remote state could not be refreshed during this verification because GitHub API access was denied by the local network policy. |
| Human PR review | Last recorded state: no review decision. Current remote state could not be refreshed during this verification because GitHub API access was denied by the local network policy. |
| Actual microphone/STT/TTS | NOT VERIFIED; no hardware/provider run. |
| Complete live two-person flow | NOT VERIFIED; only deterministic Playwright simulation passed. |
| Manual accessibility | NOT VERIFIED; automated names/layout/theme checks are not keyboard, screen-reader, contrast or target-size review. |
| Public demo/PDF | MISSING; only a draft script and pitch outline exist. |
| Final submission/sign-off | NOT VERIFIED; no release tag or submission recorded. |

## Corrected defect

The final `.feature-grid` style override forced four columns on all viewport widths, overriding an earlier mobile media rule. The home page's four process cards became unreadable on narrow screens and the Voice Studio button could visually escape its card. `src/styles.css` now uses two columns through 900px and one column through 540px, with mobile card padding/min-height adjustments. The new Playwright test exercises the layout across six widths and both themes. The previously stale Compose image was rebuilt from this branch and passed all 19 Playwright tests.

## Release blockers

1. Resolve the GitHub account payment/spending-limit blocker reported on PR #23, then obtain a real successful CI run and human review.
2. Have an independent second machine clone and run keyless; the current workstation's isolated clone does not satisfy that gate.
3. Run real, consented Hindi and Indian English microphone/STT and audible TTS scenarios, including provider errors, denial, silence and cancellation. Record exact attempts and benchmark denominator.
4. Rehearse the full two-role workflow with two consenting people using the exact candidate.
5. Complete manual keyboard, screen reader, contrast, focus and target-size review.
6. Create/review the <=180 second demo video and selectable-text deck PDF against the final SHA; verify competition dashboard and submission links.
7. Obtain explicit approval before making the private repository public or submitting/publishing.

## Asset inventory

- Demo script: `docs/release/DEMO_SCRIPT.md` (rehearsal plan only; not a video).
- Pitch content: `docs/release/PITCH_DECK_OUTLINE.md` (outline only; not a PDF).
- Submission manifest: `docs/release/SUBMISSION_MANIFEST.md` (not ready).
- Implementation audit: `docs/release/IMPLEMENTATION_REAUDIT.md`.
- Future product proposal: `docs/product/FINALE_ENTERPRISE_EVOLUTION_PROPOSAL.md` (not implementation authorization).

No Phase 08, login, PostgreSQL, server-side accounts, cross-device sync, language expansion for agreement interpretation, or payment ledger was added. Keep the approved seven-phase freeze.
