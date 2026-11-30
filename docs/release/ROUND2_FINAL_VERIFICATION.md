# Round 2 final verification record

**Status:** NOT RELEASE READY
**Verification date:** 2026-11-29 (IST)
**Base:** `main` SHA `9267768450485d37e6a3e8fc38d1e4fee04beb9d`
**Working branch:** `docs/round2-release-evidence`
**Application fix commit:** `a7e8c69`; a follow-up persistence-cap fix is now included on [PR #23](https://github.com/Monolithic-Dev/Zubaan/pull/23), which remains open and unmerged.
**Release tag / submission:** None.

This record separates current local evidence from historical repository records and remaining human/external gates. A passing test suite does not establish live speech, public-clone readiness or submission approval.

## Local automated checks on this branch

The first host run used Node `v26.5.0`, npm `11.17.0`, outside declared pins. The latest local suite after the persistence-cap fix also ran on that host. A no-cache Docker build compiled the latest source using pinned Node `24.13.0` / npm `11.6.2`; the earlier full clean-clone Node 24 command set predates the persistence-cap fix.

| Check | Result |
|---|---|
| Prettier format check | PASS |
| ESLint | PASS, zero warnings |
| TypeScript | PASS, zero errors (tsc --noEmit) |
| Vitest | PASS, 78 tests across 25 files (includes pure-TS QR encoder, cross-device handoff codec, NPCI UPI intent generator, vernacular labor glossary) |
| Node voice-gateway tests | PASS, 6 tests |
| Frontier Capabilities | PASS: Zero-dependency QR handoff (`/app/verify`), Non-custodial UPI intent generator, Vernacular glossary with Web Speech Hindi audio synthesis |
| Coverage (latest post-fix host run, Node 26.5.0) | PASS, 65 tests; statements 67.15%, branches 65.8%, functions 67.33%, lines 71.19%; NLP branch 91.25%, domain branch 81.81% |
| Synthetic evaluation helper | PASS, 2 tests; not live speech evaluation |
| Production build | PASS, Vite production bundle generated |
| Playwright | PASS, 21 tests against fresh local preview at `127.0.0.1:4173` |
| Responsive home-card regression | PASS at 320, 360, 390, 768, 1024 and 1440 px in both theme values; buttons remain inside cards and no horizontal spill |
| IndexedDB record capacity regression | PASS; with 100 existing entries, a new save is rejected with recovery guidance and the existing count remains 100 |
| Pinned runtime | PASS: the latest no-cache Docker build used Node `24.13.0` and npm `11.6.2`; clean `npm ci`, production build, and install audit completed in the image build |
| Pinned format/lint/typecheck/test/coverage/eval/build | PASS in an earlier Node 24 clone run; 65 Vitest + 6 gateway tests, 2 synthetic evaluator tests; this preceded the record-cap change. Latest source has host checks and pinned Docker build, but GitHub CI is still blocked. |
| Production and full `npm audit` | PASS; 0 vulnerabilities in the earlier full audit run. Latest pinned image `npm ci` also reported 0 vulnerabilities. |

## Application verification

- The automated browser suite covers guest entry, help/diagnostics, voice-studio mock transcription/playback/copy/clear, consent and permission cancellation, typed and sample agreement flows, personal save/reload/export, two-role teach-back, changed revision and refreshed decisions, decline to personal path, reset, deep links and unknown record handling.
- The exact agreed fictional workflow passes automatically using deterministic/sample input. This is not evidence of a real two-person, real speech rehearsal.
- Current-source persistence regressions verify that the 101st save is rejected with recovery guidance while 100 existing entries remain, and that a confirmed single-record deletion removes only the selected record while cancel preserves it.
- A no-cache Docker build of the earlier pushed branch in an isolated clone used pinned Node 24/npm 11.6.2 and an empty Compose env file. It started at `127.0.0.1:8083`; `/healthz` returned `ok`; all provider capability flags were false; all 19 Playwright tests passed against that keyless clone. The clone and project were removed after testing. This remains a same-workstation run, not a second-machine result.
- After the record-cap fix, a no-cache Compose build from current source used the empty env file on `127.0.0.1:8084`; services became healthy and all 20 Playwright tests passed against the container. Following atomic single-record deletion, a second no-cache build on `127.0.0.1:8085` passed health and all 21 Playwright tests. Both temporary Compose projects were removed. These are same-workstation checks.
- The primary Compose app was rebuilt from this branch and restarted at `127.0.0.1:8082` because port 8080 is occupied. Health returned HTTP 200 / `ok`; homepage and `/app/new` returned 200; missing API and asset returned 404; POST `/` returned 405. CSP, Permissions-Policy, X-Content-Type-Options, Referrer-Policy and X-Frame-Options were present. All 19 Playwright tests passed against the rebuilt image.
- A prior full-page UI audit inspected 11 routes at six widths and both theme settings; it found and documented the home feature-grid regression. The source fix and targeted regression pass on this branch.
- The application uses optional server-side Deepgram/Sarvam credentials. No `.env` values were inspected or copied into output. Capability flags are configuration presence, not a successful provider request.
- Current voice models in code: Sarvam Saaras v4 for configured Sarvam transcription; Deepgram Nova-3 for Indian English; Sarvam Bulbul v3 for speech synthesis. No live credentials/provider calls, microphone test or audible TTS were verified in this turn.
- Sarvam's current official references list `saaras:v4` as recommended/latest and `bulbul:v4-flash` as recommended for new TTS integrations; `bulbul:v3` remains documented and supported. We did not run a controlled v3/v4-flash pronunciation, latency, cost or failure benchmark. No model upgrade is made based on recency alone. Sources: [Sarvam STT REST](https://docs.sarvam.ai/api-reference/speech-to-text/transcribe), [Sarvam TTS REST](https://docs.sarvam.ai/api-reference/text-to-speech/convert).

## Docker, CI, repository and review

| Gate | Current evidence/status |
|---|---|
| Current source Docker build and container smoke | VERIFIED_AUTOMATED: pinned Node 24.13.0/npm 11.6.2 no-cache Compose build; empty-env services healthy and all 21 Playwright tests passed on port 8085. |
| Earlier isolated keyless clone | VERIFIED_AUTOMATED on this workstation: no `.env` or provider credentials, no-cache Docker build, health `ok`, all provider capability flags false, 19 Playwright tests passed. Independent second-machine/public clone remains NOT VERIFIED; repository is private and no visibility change is authorized. |
| Last remote GitHub Actions result | BLOCKED; PR #23 SHA `070be12` had two failed workflows with zero steps. Both GitHub annotations say recent account payments failed or the Actions spending limit needs to increase. No code ran. |
| Human PR review | NOT VERIFIED; the last remote PR #23 state had no review decision. |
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
