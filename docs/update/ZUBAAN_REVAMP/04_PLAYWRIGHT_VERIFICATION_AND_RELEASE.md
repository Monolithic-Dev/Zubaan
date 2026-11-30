# R4 — Actual browser verification, quality gates and release

## Stop counting documentation as completion

Handoff reports 65 Vitest, 6 mocked gateway, 21 Playwright tests and local keyless Compose. These are baseline, not current proof. PR #23 was open, CI billing failure before jobs, repo private, no actual live voice or independent clone. Recheck each. The official public event https://hackos.scaler.com/wispr/ emphasizes voice-first; supplied authenticated requirements require public repo, Compose, secret-free main screen, original code ~300 lines, <=180 sec YouTube, selectable-text PDF <=10MB, optional live link. Earlier deadline discrepancy 29 vs 30 Nov: verify immediately. Retain previously selected Livelihoods/small business track unless actual dashboard requires different label. No guaranteed win.

## Test execution protocol

Run current pinned Node/npm via Docker or supported host, `npm ci`, inspect package scripts then run actual format/lint/typecheck/unit/gateway/coverage/synthetic/build/e2e commands. Do not invent scripts. `docker compose config --quiet`, `docker compose up --build -d`, `docker compose ps`, health endpoint on discovered port. Use isolated project and storage, clean clone/no env/provider keys, avoid destroying existing volumes. Record exact SHA, runtime, browser, provider config presence not values, commands, exit codes, durations. Retest after changes. Run `npx playwright test --trace on` (use existing config) and open HTML report; retain screenshots/video/traces for failed and critical paths, redact sensitive data. Official https://playwright.dev/docs/trace-viewer ; https://playwright.dev/docs/test-snapshots ; https://playwright.dev/docs/accessibility-testing . Use accessible locators, assert actual effects, no arbitrary sleeps or forced clicks to hide defects. Do not change tests merely to pass. No mock state injection for core user journeys; mock provider only in labelled automated integration cases. Use browser console/pageerror/requestfailed listeners, check unexpected 4xx/5xx, allow expected errors in negative tests. Run axe where compatible, manual check still required.

## Required scenario matrix

| ID | Actual browser interaction and assertion |
|---|---|
| E01 | Fresh keyless guest landing, CTA, /app/new reachable and no auth wall |
| E02 | Public nav anchors, sticky header, mobile menu, theme persists and no clipping |
| E03 | Guest alias/language/motion edit and reload reflect saved values |
| E04 | Typed full proposal -> structured terms; exact planned total and proposed advance |
| E05 | Sample path clearly labelled; same domain path, no fabricated live source |
| E06 | Missing and ambiguous amount/date/units require clarification |
| E07 | Wrong teach-back cannot approve; repair and correct amount/unit |
| E08 | Counter-offer diff, revision increment, old decisions invalidated; cancel/no-op unchanged |
| E09 | Separate role handoff/decisions, exact revision, no automatic approval |
| E10 | Decline shared -> fresh personal record, no counterpart history copied |
| E11 | Explicit save, reload, search/filter, detail, export and digest altered/original |
| E12 | Delete cancel retains; confirm removes; cap 101 rejected and existing data intact |
| E13 | Storage failure reports unsaved, no saved status or fake digest |
| E14 | Consent gate, denied mic, cancel, silence, unsupported browser, language switch |
| E15 | Mocked gateway success/error through actual UI capture path; no fake real evidence |
| E16 | Timeout/429/invalid key/no key, clear retry and explicit fallback |
| E17 | Late ASR/TTS callbacks cannot mutate newer turn; media tracks stopped |
| E18 | Dynamic readback exact terms, playback state linked to actual events, no overlap |
| E19 | Voice studio locale, transcript, copy, clear, no implicit agreement save |
| E20 | Deep link record/not found/help, refresh, no dead controls |
| E21 | Account feature disabled -> no dead auth controls, guest unaffected |
| E22 | Account enabled signup/signin/profile/logout, persistence and two browser isolation (if approved) |
| E23 | Account stale mutation, authorization, CSRF, expired session and DB restart (if approved) |
| E24 | All primary routes at 320/360/390/768/1024/1440, both themes, reduced motion; no overflow |
| E25 | Keyboard navigation, dialogs focus trap/restore, screen reader status, contrast and 44px targets |
| E26 | Independent keyless Docker clone, health, actual core sample and export |

Maintain route/action inventory: route, control label, handler file, expected effect, test ID, evidence path, result. Include all visible links/buttons; no placeholder. Test screenshots at desktop and mobile for each route and critical interaction state. Review visual diff before accepting snapshots. Check animations offscreen and reduced motion; measure warm workflow <3s, persistence p95 target 250ms with 100 synthetic records using documented protocol; record misses honestly. No actual benchmark claims unless measured.

## Human voice worksheet — owner/team required

Agent cannot infer audibility or physical mic quality from fake media. Ask owner to use branded Chrome over localhost/HTTPS, consent with fictional phrases, run actual Hindi and English through Sarvam/Deepgram, dynamic Bulbul readback. For each attempt record locale/provider/model, browser/OS, expected semantic facts, transcript, actual latency, extracted fields, correction, audible yes/no, pronunciation issues, failure category. Two speakers complete frozen 40 utterances (12 Hindi, 12 English, 16 mixed), report denominator, first-pass >=80%, completed repaired >=95%, all-attempt repaired >=80%, task completion >=80%, zero silent incorrect critical commits, all tested forbidden transitions blocked. Targets not results. Separate provider API test with synthetic WAV from physical mic test. Test denial, silence, cancel, retry, quota/timeout (mock fault injection acceptable as labelled automated evidence, not real provider failure observation). Actual full two-person scenario with rate misunderstanding and counter-offer, saved revision/export. Keep no raw personal audio. If human unavailable, mark blocked, continue other fixes and do not label release ready.

## Security/release

Scan tracked files/history for secrets before owner-approved public visibility. Do not publish private repo or deploy/spend without owner permission. Resolve GitHub billing/runner through owner; rerun checks, no bypass. Independent teammate signed-out public clone with no env; run same sample path and export. Keep live hosted link optional; if providing, HTTPS, no exposed provider credentials, rate limits and cost cap, no real personal data. Keyless judges can use sample/typed path; real voice demo uses team configured server. README exact setup, supported browser, provider setup, limits, source labels, screenshots, architecture, test evidence, demo video and scope. Video <=180s actual voice and saved record, not landing tour. Suggested timeline 0–15 problem, 15–65 proposal/extraction, 65–105 mismatch/repair, 105–145 counter-offer/review, 145–165 save/export, 165–180 limits/launch. PDF selectable text <=10MB, problem/solution, users/reach with sourced evidence, dependencies/cost/failure alternatives, launch plan, real screenshots and exact metrics. No fake claims. Verify signed-out links and exact submission SHA; owner submits once. Preserve final hours for these tasks.

## Completion report

Produce `docs/release/REVAMP_VERIFICATION.md` plus actual Playwright artifacts and before/after image contact sheet, route/action inventory, provider worksheet, test results, PR status, exact run commands and port, release tag only after gates. Classify VERIFIED_AUTOMATED, VERIFIED_HUMAN, BLOCKED, DEFERRED. If test fails fix and rerun; if external blocker persist, provide exact owner action, not another generic audit. Commit `test(e2e): verify complete product interactions`, `fix(ui): resolve visual and accessibility regressions`, `docs(release): record exact candidate evidence`. PR review and rollback per 00. No production-ready or winning guarantee.
