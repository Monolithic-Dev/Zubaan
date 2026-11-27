# ZUBAAN — PHASE 07: Integration, Docker & Release Readiness

**Document baseline:** approved Architecture Freeze v1.1 | **Team:** Code Blooded | **Track:** Livelihoods and small businesses | **Status:** implementation specification, not executed software.

**Predecessor:** Phase 06 completed and reviewed. **Branch:** `release/phase-07-round2-readiness`. **Scope trace:** T-01–16 including freeze suffix regressions; T-17–19 deferred, T-20/21 future.

This standalone phase document includes normative contracts, precise tasks, test oracles, release boundaries and a complete Claude Code prompt. Read all sections and appendices before implementation. It assumes the preceding phase repository exists, not a blank repo. The phase plan is approved for documentation; execution and merge remain subject to actual gate evidence. The optional payment lifecycle is deliberately deferred by the approved freeze; it is not missing from the product roadmap.

## 1. Objective and constraints

Produce a release candidate that the judges can clone and launch with `docker compose up --build` without secret keys, verify all P0 requirements, protect the three-minute demo and PDF deliverables, document the actual system limits and hand over a single submit-ready artifact set. This phase does not add features, activate P1, change architecture or fabricate successful tests. All earlier phase handoffs and v1.1 baseline required. Check current account rubric/deadline and requirements (lead only, no automatic access claim); dashboard says Nov30 23:59 IST, public website older Nov29 date, internal readiness Nov29 evening; feature freeze Nov29 noon or earlier. Two-person final reserve 6–8 working hours, parallel build verification and asset production, both sign off. If gate fails stop submission approval and document actual blocker; do not secretly waive. Public repo and one submission controlled by lead, no autonomous publishing or credential requests. Optional HTTPS deployment only if already working reliably and explicitly approved, not required. No government/paid API, runtime key, external data import, raw audio retention or production security claims.

## 2. File plan and release artifacts

| File / directory | Contract |
|---|---|
| `README.md` | judge-first purpose, public clone, one command, tested Chrome, prerequisites, exact fallback, synthetic limits, health, stop/reset, sources |
| `LICENSE`, `THIRD_PARTY_NOTICES.md` | actual approved license and attribution, no unverified redistribution |
| `Dockerfile`, `docker-compose.yml`, `nginx/default.conf`, `.dockerignore` | verify existing Phase01 pinned build/runtime, loopback 8080, unprivileged, static health/CSP |
| `.github/workflows/ci.yml`, `package.json`, lockfile | review existing CI and real commands; no unreviewed upgrades after freeze |
| `tests/e2e/release.spec.ts` | release smoke across actual built origin deterministic workflow, keyless health, offline-after-load fallback |
| `docs/release/RELEASE_CHECKLIST.md`, `RTM_EVIDENCE.md` | all FR/NFR/T IDs and gate status, observed evidence links, signoff |
| `docs/release/CLEAN_CLONE.md`, `SECURITY_SCAN.md`, `PERFORMANCE.md` | actual peer logs, dependency review, timing, redacted |
| `docs/release/DEMO_SCRIPT.md`, `DEMO_EVIDENCE.md`, `PITCH_DECK_OUTLINE.md` | video shot list and actual evidence, PDF text/claims verification |
| `docs/release/RELEASE_NOTES.md`, `ROLLBACK.md`, `SUBMISSION_MANIFEST.md` | immutable candidate SHA/tag, checksums, URLs, actual scope, limitations, rollback |
| `docs/implementation/PHASE_07_HANDOFF.md` | final actual status, outstanding approvals, owner, no automatic submit |

No app schema migration or service/API changes; feature freeze. Only release-blocking defects corrected with peer-reviewed fix and full regression, release tag regenerated after retest. Maintain exact Phase01 runtime configuration and package pins. No secrets in repo/CI, no optional keys required. If user asks later for generated PDF/video, that is a separate asset-production action; this specification gives exact acceptance and instructions, not a claim they exist.

## 3. Clean clone and independent runtime verification

Use a second machine or clean profile/device of teammate with Docker Compose v2, Git, network for first pull/npm build. No existing `.env`, cached local app config, API keys, node_modules or browser data required. Anonymous public clone once lead has approved publication, not a private remote or local working copy masquerading public. Before public approval simulate clean clone from reviewed commit and label private/local; final gate still anonymous. Verify no hidden README commands. Use shell from clone, no secret env, inspect actual versions. Commands (Bash/WSL; PowerShell equivalents documented; use actual URL/sha from owner):

```bash
# REPO_URL and RC_SHA are nonsecret values set by lead; do not invent.
git clone "$REPO_URL" zubaan-clean
cd zubaan-clean
git checkout --detach "$RC_SHA"
git status --porcelain
node --version  # optional for host dev checks; judge runtime uses Docker
npm --version
docker version
docker compose version
test ! -f .env
docker compose config --quiet
docker compose up --build -d
for i in $(seq 1 30); do
  if curl -fsS http://localhost:8080/healthz >/dev/null; then break; fi
  sleep 2
done
curl -fsS http://localhost:8080/healthz
curl -fsS http://localhost:8080/ > /tmp/zubaan-release-home.html
curl -sSI http://localhost:8080/
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:8080/assets/missing.js
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:8080/api/anything
curl -s -X POST -o /dev/null -w '%{http_code}\n' http://localhost:8080/
docker compose ps
docker compose exec -T web id
docker compose exec -T web nginx -t
# open actual branded Chrome http://localhost:8080, run live and fallback checklist
# separate dev verification on second machine only if node is installed:
npm ci
npm run lint
npm run format:check
npm run typecheck
npm run test
npm run test:coverage
npm run eval:synthetic
npm run build
npx playwright install chromium
E2E_BASE_URL=http://localhost:8080 npm run test:e2e
npm audit --omit=dev
npm audit
docker compose down
```

Judge command is foreground `docker compose up --build` (test it separately, then Ctrl+C or down). `--wait` only if verified version supports; bounded health loop final curl must succeed, assert exact `ok\n` bytes, actual 404 assets/API and blocked POST (405/404 per config), correct headers and asset loading. No SPA catch-all pretending `/api` success. No runtime root, verify id and read-only/temp behavior from actual image. Port mapping `127.0.0.1:8080:8080`, canonical localhost; if occupied, identify issue and resolve with owner, do not silently change README. Network for image/package download separate from runtime; actual browser ASR may require internet, TTS voices availability. Health checks static only. Test offline after assets loaded (browser network block/offline), actual sample/text flow including save/reload while loaded; not a guarantee offline reload/service worker. No fake real voice. Use host Chrome not browser inside Docker or remote CI. If user opens insecure LAN IP, shell/help accessible, no fake crypto or mic. No paid provider or external service credentials. Optional deployment HTTPS only with actual permission/voice test and safe synthetic scope.

Record clone start/build times, image digest, RC commit, host/browser/OS, Docker versions, actual command output, network condition, no env and signed-out access status. Inspect startup logs no user content. Test actual browser complete real shared scenario and fallback/decline/reset, preserve no live result claim when failed. CI Chromium injected transcripts deterministic, not speech proof. Verify dependency pins exact, `npm ci` does not change lock, no vulnerable unreviewed dependency changes. No application backend/HTTP API; network panel only static assets and browser provider outside app boundary. Verify no external fonts/CDNs. Don't claim every browser provider connection captured by network panel.

## 4. Release acceptance and traceability

Use full frozen RTM Appendix A and phase test reports. Create `RTM_EVIDENCE.md` columns FR/NFR/P0, T test IDs, phase case IDs, command/commit, evidence path, PASS/FAIL/NOT_RUN/DEFERRED, reviewer, follow-up. Not run ≠ pass. All P0-01–10 and FR-01–14 required; FR-15–17/T-17–19 deferred; FR-18/19 future. NFR13 future; no production performance guarantee. Evidence actual, not simply copied planned targets.

| Gate | Required evidence / decision |
|---|---|
| G0 competition | lead verifies dashboard deadline/rubric, public repo and deliverables, any conflict recorded |
| Actual voice (G1) | real 40-attempt protocol and reference shared flow with real proposal/mismatch/counter-offer/both decisions + actual TTS, tested locale/OS/browser |
| G2/G3 exploratory | user/partner willingness and field research unresolved unless real evidence; no claims, no real pilot |
| Domain and trust | all tested forbidden state transitions blocked, zero silent wrong commit, exact digest/reload/personal fork, consent/reset/epoch/timeout tests |
| Evaluation | first-pass≥80%, completed post-repair≥95%, all-attempt≥80%, valid task completion≥80%, actual n and denominators; no fake threshold waiver |
| G6 release | clean anonymous clone on second setup, Docker no env, actual health+main, fallback, source labels, CI and asset URLs verified |

G4 = integrity/privacy; G5 = core real end-to-end vertical slice including save/export. Use these labels in RTM; do not invent official weights. Performance warm main usable ≤3s target, local p95 ≤250ms target; test with actual device and 100 bounded synthetic records (fixture repository seeded via controlled test, never ship auto data), separate cold build/pull and provider latency. Test record cap rejection, no storage corruption. `npm run test:coverage` ≥80% branch core parser/domain target, critical guard coverage explicit. Unit/integration/E2E all green, lint/type/format, real `eval:synthetic`, no high/critical exploitable unresolved findings; record actual audit issues/applicability, no blanket security claim. No fake pass for skipped browser. Verify UI at 320–1280, keyboard and contrast, actual print content. Use P05 benchmark if commit unchanged except nonsemantic changes with regression; any prompt/parser/provider change rerun affected live evidence and report commit distinction. Keep all failures in report. If critical gate fail, fix and retest or escalate lead; no release-ready label on blocker.

## 5. Security, original code and public repo audit

Review tracked files and history, not only working tree; no real worker personal data, raw live transcripts/audio, API credentials, `.env`, `.npmrc` token, private account screenshot, local absolute paths or unnecessary binaries. `.npmrc` only save-exact, .gitignore correct. Search known credential patterns using approved tools/grep, inspect findings manually, do not print secrets into logs. If credential exposure suspected, revoke/rotate via owner and review history cleanup before publish; do not force push without approval. Dependencies/third-party icons/fonts licenses actual, no copyrighted data distribution. Original meaningful hackathon code approximately 300+ lines; report using tracked authored source file count and reviewer exclusions (generated code, lockfile, vendored, copied template, docs not evidence); never pad. CI checks are real and branch protection/review according to owner policy; if unavailable document manual peer review, don't forge GitHub approval. README honest exact stack, no offline ASR guarantee, no government integration, no auth/identity/legality/private vault, synthetic only and no interactive payment module. All source links relevant and dated, no claims “first ever”.

## 6. Video and pitch deck production contract

Use Appendix B storyboard and pitch requirements. Three-minute YouTube public/unlisted actual product demo. No fabricated output, Figma mock or generated image labelled implementation. Record real host Chrome with fictional data, active role and source clearly visible, audible TTS, consent/procedural taps and separate role decisions; show material mismatch, repair, exact date change, invalidated approvals, new accepted v2, save/reload/export, personal alternative or labelled fallback, keyless startup and limitation. Full successful genuine take may be edited for dead time, not to replace speech with sample output or hide provenance. Mention actual tested device and results, not claim field effectiveness. Do not record personal emails, GitHub tokens or user info. Keep subtitles accurate. Check final exported duration ≤180s, audio/video clarity, signed-out playback, public/unlisted (not private). Lead uploads, no automatic posting. If no video produced mark blocker.

Pitch PDF with actual selectable text, four explicit official topics: problem/solution, users/reach, dependencies and what if costly/unavailable, launch/growth. Suggested 8 slides from frozen plan; short, premium, consistent design and real screenshots; cite dated official labour evidence, distinguish broad ecosystem registrations from TAM. Explain Vofa/prior art and narrow differentiation, no patent novelty/legality claims. Architecture browser ASR/TTS→typed deterministic validation→version/role engine→IndexedDB/export→Nginx/Compose; external provider and degraded path, first build network, no mandatory API. Actual evaluation n/results if run, otherwise mark target/not run, no inflated accuracy. Roadmap ledger/independent participant access future, not actual. `pdftotext deck.pdf -` (if installed) and manual selection verify all required text; inspect every page for clipping, contrast, alignment, readable sources, no private screenshots. Record file hash via `sha256sum` or platform equivalent, actual slide count and PDF version. Include in submission manifest and verify actual file opens. Optional HTTPS link only if reliable and no safety issue; absent link not disqualifying. Lead alone submits once after both signoff and checks actual account rubric/deadline. No automatic form submission.

## 7. Release workflow, rollback and incident handling

Create release branch from fully merged main (see common Git workflow); fix only blockers. Review peer test logs, RC manifest includes `commitSha,tag,buildVersion,packageLockHash,composeFileHash,containerPins,fixtureHash,liveReportCommit,ciRunUrl,repoUrl,videoUrl,pdfPath,pdfSha256,optionalLiveUrl,gateStatuses,reviewers,date,knownLimitations`. Values actual or explicit null with blocker, no invented URL. Use `git tag -a v0.1.0-rc.1 -m 'Zubaan Round 2 release candidate' <verified SHA>` only after lead approval; if fixes increment rc, never move tag. Final `v0.1.0` only if signoff, annotate actual final SHA; push via authorized owner. Preserve prior RC and exact demo/deck evidence. Repo link should resolve current approved release or tag, README instructions match. No release branch force push. If regression, revert reviewed squash commit using new fix/revert branch and rebuild known-good commit/tag; rollback app static files, not claim DB downgrade/restore; v1 only, export retained copy if safe, no destructive reset. If local record invalid, show recovery/reset with consent, no hidden deletion. Target rollback ≤15min after cached build only if measured; RPO unknown device dependent. If after submission, organiser rules govern changes; retain submitted SHA/assets, record transparent changelog, no silent replacement. Provider outage: degrade labelled text/sample, real gate not met; if optional live link broken remove before submission. Incident report timestamps, impact, reproducible fixture ID, sanitized evidence, mitigation/owner/status, no raw speech. No production on-call SLA.

## 8. Ordered tasks and Definition of Done

1. Lock scope, confirm deadline/rubric with lead, collect all handoffs and P05 measured evidence. Identify blockers; no P1 activation.
2. Execute full CI and independent clean-clone, real Chrome and degradation smoke, security/license/source audit; verify package/image pins and health contracts.
3. Record actual RTM, performance, regression, clean-clone evidence; fix only blockers in reviewed commits and rerun. Check code count honestly.
4. In parallel produce actual demo video and PDF using verified working build, check duration/playback/text/claims and hash. Optional hosting only if already reliable.
5. Peer review manifest and signoff, release tag/README, anonymous URL check, archive evidence. Lead decides final submission, no automatic submit.

| Test ID | Required result |
|---|---|
| P07-01 T-01/16a | second clean anonymous clone, exact foreground command, no .env, static home/health/assets |
| P07-02 T-02/14a | offline after load sample/text and safe errors, no live claim |
| P07-03 T-04 | actual live canonical flow on build and full evaluation documented, no mock counted |
| P07-04 T-05–13/15 | prior regression all critical guards, actual IDB/reset/export integrity |
| P07-05 T-16 | CI/lint/types/coverage/evaluator/build actual logs, pinned deps, scan and code originality review |
| P07-06 | real UI/accessibility and measured timings documented, no fabricated SLA |
| P07-07 | video ≤180s and signed-out public/unlisted playback; PDF opens/selectable covers all 4 topics |
| P07-08 | manifest exact SHA/tag, both reviewers, known limitations, rollback and cutoff verified |

DoD: actual clean-clone keyless build, complete P0 real voice and deterministic alternative, no unresolved blocking integrity/security failures, actual benchmark evidence, repository public, working video/PDF validated, one candidate manifest signed by both and lead-controlled submission. If any required item unavailable, mark NOT READY with exact blocker and recommended corrective action; do not claim complete submission. Handoff lists actual artifacts, commit/tag, tested commands and evidence, open issues and approval state, deferred P1/finale. No more phases started without new approved scope.


---

## Cross-phase delivery rules (normative)

### Source precedence, ownership and execution budget

The user has approved architecture freeze v1.1 and all general documents. The approved freeze (including normative v1.1 addenda in each source) overrides older draft prose. The phase binds implementation details but does not override product invariants. Read this entire file, its embedded appendix and prior handoff(s) before writing. The complete original seven-file baseline is also shipped in this ZIP. Copy those documents under `docs/architecture/` only after checking public-safety content; keep their bytes unchanged if possible and record any redactions. If previous implementation differs in path/name but behavior is correct, map existing exports in handoff and preserve compatibility rather than rewriting wholesale. If a conflict affects semantics, security or P0 requirements, stop and record a proposed ADR for lead approval. No code or tests are claimed to have run by this document.

Official supplied requirements: public GitHub, root `docker-compose.yml`, home without keys, about 300+ meaningful original lines, ≤3 minute YouTube public/unlisted demo, selectable-text PDF on problem/solution, users/reach, dependencies/failure/cost, launch/growth, optional working live URL, one submission. Dashboard cutoff Nov30 23:59 IST; verify authenticated rubric and date; public site older date means internal readiness Nov29 evening. Internal voice/benchmark gates not official score weights. Two-person team: SR owns systems/reliability, PV owns product/voice; agree shared interface changes before coding. Protect final 6–8 working hours, feature freeze by Nov29 noon or earlier. No parallel work on same controller/types without agreed branch owner. No extra backend, network SDK, cloud auth, hosted LLM, automatic deployment, government integration, payment gateway, real data, P1 interactive ledger or production-scale claim. P1 reopen only after P0 release candidate AND mandatory assets ready AND explicit lead approval. P0 does not depend on real speech provider keys, but actual voice depends on browser/OS/internet; fallback is not proof of speech. All synthetic data fictional, persisted only by explicit save.

### Prerequisite and build hygiene

Use actual P01 pinned Node/npm/lockfile and Docker image digests, not guessed latest versions. Before edits, check `git status --short`, branch, prior commit SHA/handoff, `node --version`, `npm --version`, `docker compose version`, actual scripts; `npm ci` must preserve lockfile. If pins, compatible toolchain, prerequisite feature or gate missing, log blocker and do not silently install unapproved versions. If no remote or credentials, complete local work and report publish/review pending, never fabricate PR or CI. Follow source repo structure. No env needed; optional public VITE_BUILD_VERSION only. No other VITE secrets. Existing CI uses Playwright Chromium deterministic adapters; actual Chrome microphone tests manual. Do not add fake tests or suppress failures. Source/labels must distinguish LIVE_ASR, TEXT, SAMPLE, MANUAL, aggregate MIXED, separate readback TTS/TEXT. Test failure and cancellation, not only happy path. If a new dependency is genuinely needed, document why existing stack insufficient, exact compatible version, licence and audit, request approval, update lock with npm and verify. No dependency drift during release.

### Verification commands (run actual results and preserve logs)

```bash
node --version
npm --version
git status --short
npm ci
npm run lint
npm run format:check
npm run typecheck
npm run test
npm run test:coverage
npm run build
npx playwright install chromium
npm run test:e2e
docker compose config --quiet
docker compose up --build -d
for i in $(seq 1 30); do
  if curl -fsS http://localhost:8080/healthz >/dev/null; then break; fi
  sleep 2
done
curl -fsS http://localhost:8080/healthz
curl -fsS http://localhost:8080/ >/tmp/zubaan-smoke.html
E2E_BASE_URL=http://localhost:8080 npm run test:e2e
# Actual host Chrome manual checks before teardown, if required for phase.
docker compose down
```

Use `set -e` for script execution; assert final health bytes `ok\n`, required status codes and visible home, not status only. CI cannot prove real voice. Run `npm audit --omit=dev` and `npm audit` when dependencies change or at trust/release gate; inspect actual advisory/applicability; no force upgrades or ignoring blockers. `npm run eval:synthetic` from P05 onward only. If tests cannot run due to missing Docker/browser/network, mark NOT_RUN with reason, owner and next verification action; never PASS. Windows equivalent PowerShell/WSL supported (curl.exe if alias conflict). Never delete user data or use global Docker prune; no `down -v`. Record command, exit code, timestamp, environment, commit, actual observed output, pass/fail/not-run and residual limits. Keep reports free of raw live transcripts/audio, secrets or private account identifiers.

### Git collaboration and PR gate

Start only after predecessor merge/signoff. `git fetch origin` and `git switch main && git pull --ff-only` if authorized remote exists; otherwise verify approved local main SHA. Clean tree or separate worktree, no unrelated changes. Create branch named below, stage explicit paths, inspect staged diff, make meaningful Conventional Commits after focused checks. Suggested commit list is ordering guidance, not an artificial commit-count target; no empty commits. Push only after owner approval, no force-push or direct main merge. Open PR against main using actual remote if authorized. PR title `feat(scope): ...` or appropriate type, body: objective, source docs and phase, predecessor SHA, FR/NFR/T trace, file list and design choices, screenshots synthetic only, tests with actual results, voice-source labels, security/privacy, migration impact, limitations, rollback, remaining time and handoff link. Reviewer (other team member) checks contracts, security, stale effects, source labels, actual startup and test evidence, approves explicitly; CI must be green or documented non-run blocker, no fake approval. Squash merge once approved, record actual merged SHA; retain meaningful branch commits in PR history. Delete branch only after merge verified. If branch not merged, mark handoff provisional. No auto submission.

### Rollback and handoff

Before merge revert specific failing commit or fix in branch, never reset unrelated work or force push; after merge create `revert/phase-NN-<reason>` from current main and `git revert <actual-squash-sha>` via reviewed PR, rebuild and retest. On DB/schema change don't assume downgrade: preserve retained exported synthetic data where safe, review version compatibility, no silent deletion. P02 introduces schema v1; later phases keep it. Restore prior verified static build only; no guaranteed device data restore. If provider outage, honest degraded mode with no release gate bypass. Document impact, cause, owner, evidence and follow-up. Handoff `docs/implementation/PHASE_NN_HANDOFF.md` must include baseline and merged SHA, dependency pins/lock hash, phase scope and status, actual exported API/file paths, schema migration status, test IDs/results/commands and evidence, actual live checks if applicable, known blockers, security caveats, rollback command/known-good SHA, remaining time, next-phase prerequisites, reviewer and merge status. No fabricated links or counts. At phase end stop; do not automatically execute next phase. User may hand next file to Claude Code only after review.

## Phase-specific Git commits and merge evidence

Branch `release/phase-07-round2-readiness` from reviewed predecessor main. Suggested ordered commits:

- `test(release): verify clean-clone and offline fallback smoke`
- `docs(release): record RTM evidence and dependency review`
- `docs(readme): finalize judge startup and limitations`
- `docs(delivery): validate demo and pitch asset manifest`
- `chore(release): prepare reviewed round 2 release candidate`

Review scope trace T-01–16 including freeze suffix regressions; T-17–19 deferred, T-20/21 future. Require the phase-specific minimum test matrix, predecessor regressions and actual verification output. Do not merge an unresolved critical blocker. Record the squash commit and update `docs/implementation/PHASE_07_HANDOFF.md`; no automatic next phase.


---

## Appendix A — Frozen requirements traceability and gate definitions

The following is reproduced from the approved v1.1 source (or explicitly named Phase 01 contract) for independent execution. Original section numbering is retained; apply the normative freeze clarifications where older prose differs. It is not a request to implement excluded or future modules.

## 7. Consolidated requirements traceability matrix

All references are stable original IDs; appended test variants are new review requirements, not executed tests. PV=product/voice; SR=systems/reliability. Modules are design names from 02 §4, not existing code. Status for all P0 rows: **planned, unverified**. P1 rows deferred by default; F future. Acceptance evidence is expected artifact, not a link to a nonexistent result.

| FR | Scope / story | Design owner / module | Verification and objective oracle | Evidence / status |
|---|---|---|---|---|
| FR-01 | P0-01 US-01 | SR app/deploy | T-01/02/16a: clean clone no env, render, health, offline-after-load sample | clean clone log, screenshot / planned |
| FR-02 | P0-02/09 US-02 | PV voice/controller | T-03: no consent no start, cancel/hide no stale state | consent test and live observation / planned |
| FR-03 | P0-02/03 US-03 | PV adapters | T-04/05/05a: real voice suite, drained final once, current TTS | live report + callback tests / planned |
| FR-04 | P0-04 US-03/04 | SR nlp/validate | T-06: canonical digits/date/unit, missing unknown, reject unsafe | fixture report / planned |
| FR-05 | P0-07 US-04/08 | SR revision/reducer | T-07/07a: exact field diff, no-op/cancel unchanged | state tests / planned |
| FR-06 | P0-06 US-05 | PV dialogue | T-08: wrong unit mismatch, explicit unit, check ≠ assent | scripted + live example / planned |
| FR-07 | P0-05 US-06 | Both controller/store | T-09/09a: refusal, fresh personal fork, discard no save | E2E / planned |
| FR-08 | P0-05/07 US-07 | PV dialogue | T-10: separate voluntary handover, no role spoof as security claim | E2E and live roleplay / planned |
| FR-09 | P0-07 US-08/09/10 | SR reducer | T-11/11a: stale/wrong role/session/version/conditional rejected | invariant suite / planned |
| FR-10 | P0-08 US-11 | SR persistence | T-12/12a: commit only, reload, conflict/reset ordering, no resurrection | browser IDB tests / planned |
| FR-11 | P0-08 US-11 | SR export | T-13/13a: canonical vectors, exact snapshot, expected digest mismatch | export vectors / planned |
| FR-12 | P0-09 US-12/13 | PV voice | T-14/14a: denied, network, silence, TTS absence, insecure origin, bounded retries | failure tests / planned |
| FR-13 | P0-09 US-14 | Both privacy | T-15/12a: no audio/logging, reset, hostile text, notice | privacy checklist / planned |
| FR-14 | P0-10 | Both CI/delivery | T-16/16a: CI, public repo, real demo, PDF and deadline | release checklist / planned |
| FR-15 | P1-01 US-15 | SR ledger | T-17: distinct acknowledged whole-day dates | deferred |
| FR-16 | P1-02 US-15 | SR ledger | T-18: actual vs proposed, partial/excess/duplicate | deferred |
| FR-17 | P1-03 US-16 | SR ledger | T-19: terminal dispute excluded | deferred |
| FR-18 | F-01 US-17 | Future | T-20: exact ledger closure both roles | future |
| FR-19 | F-02 | Future | T-21: independent auth and safe access | future |

| NFR | Gate / measurable target | Evidence |
|---|---|---|
| 01 reproducibility | G6 clean second machine public clone, compose, no secrets | T-01, release log |
| 02 performance | warm main usable ≤3 s target; p95 local operation ≤250 ms target; record device, separate build/pull | T-12/16a timings, no production SLA |
| 03 voice | 40 real attempts, ≥80% first-pass, ≥95% completed post-repair, ≥80% all-attempt post-repair and valid task completion, zero silent wrong | T-04 manual report; not mock |
| 04 state integrity | 100% tested forbidden transitions rejected; safe integer | T-05/07/08/11/12/13 |
| 05 availability | text/sample after assets loaded independent of provider, clear degradation | T-02/14 |
| 06 privacy/security | synthetic only, no app raw audio, no high/critical exploitable unresolved findings | T-03/15, dependency review |
| 07 accessibility | keyboard, focus, labels, large touch targets, contrast goals, widths 320–1280 | T-16 manual checklist |
| 08 maintainability | lint/type/format, ≥80% branch coverage target plus explicit critical guards | T-16 CI |
| 09 data durability | committed reload, conflict/reset, no automatic save, no backup guarantee | T-12/12a |
| 10 observability | sanitized counts only, no audio/transcript in logs | T-15/16 |
| 11 safety | no identity/signature/secure vault/wage recovery claim | T-09/10/15/16 |
| 12 demo | ≤180 s real voice, actual screenshots and readable PDF | T-16, video/PDF links when produced |
| 13 future scale | no claimed production scale; pre-pilot authz/backup/load review | deferred |

### Added regression cases (extend existing T IDs)

| Test | Setup and oracle |
|---|---|
| T-05a | interim changes then multiple final fragments and end → one joined final; duplicate end ignored; cancel before end → no dispatch; drain timeout → failure; no overlapping TTS/ASR |
| T-07a | identical normalized patch → no new revision; cancel when one or both roles accepted preserves old valid decisions; material change resets both |
| T-09a | enter shared review, decline after counter-offer → fresh personal ID/digest, worker explicitly confirms, no shared decision/consent/history copied |
| T-11a | same decision turn reused, session mismatch, withdrawn consent, interrupted readback, CHECK answer 'yes', role switch or old crypto response → rejected, no approval |
| T-12a | save/reset ordering both ways, stale response hidden, old epoch cannot resurrect, no fake success on quota/abort |
| T-13a | exact canonical snapshot, fresh timestamp different, unknown keys, duplicate key input, noncanonical whitespace/UTF-8 cap → refuse; retained expected digest mismatch explicit |
| T-14a | insecure LAN context lacks crypto/mic → shell accessible, no fake record; voice absent → TEXT delivery only; no-speech/network retry bounded |
| T-16a | actual built app branded Chrome with selected CSP/permissions, home assets not 404, real mic/TTS and clear offline fallback, clean clone without env |


## 11. Implementation readiness checklist

| Gate | Required evidence | Status at review |
|---|---|---|
| G0 scope and official requirements | user approves v1.1, check authenticated rubric/cutoff | pending; product approved, freeze not yet approved |
| Architecture/data contract | six revised docs plus this report, decisions reviewed | design prepared, approval pending |
| G1 speech feasibility | reference browser real ASR/TTS, 40 live utterances and actual full conversation | **not run** |
| Technology pins | supported Node, package lock, image digests, tested compose | not selected/tested |
| Parser oracle | reviewed bilingual lexicon/fixtures and tests | specification only |
| G2/G3 | safe exploratory interviews/comparative roleplay if possible | not run; do not claim |
| G4 integrity/privacy | all mandatory invariant and consent/reset/export tests | not run |
| G5 core vertical slice | real mic→repair→counter-offer→two role decisions→save/reload/export | not built |
| G6 submission | anonymous clone, Docker, original source, ≤180 s video, extractable PDF, exact deadline | not prepared |
| P1 reopen | all P0 gates, assets and buffer + explicit lead approval | **deferred** |
| Finale | separate approval and safety/auth design | future |

### Required sign-off questions

1. Accept P0 freeze with P1 ledger deferred by default (full product vision unchanged)?
2. Accept branded Chrome desktop reference, internet/provider-dependent speech and explicit text/sample path, without offline/all-language promises?
3. Accept stricter role/session/version contracts, personal fork, completion metrics and synthetic-only privacy boundary?
4. Accept internal readiness by Nov 29 and no optional hosting/features until mandatory submission assets protected?

Approving this report authorizes subsequent preparation of phase-wise implementation specifications only as separately requested. It is not evidence of built or tested software. Do not write application code yet.



---

## Appendix B — Approved demo, deck, dependency and startup requirements

The following is reproduced from the approved v1.1 source (or explicitly named Phase 01 contract) for independent execution. Original section numbering is retained; apply the normative freeze clarifications where older prose differs. It is not a request to implement excluded or future modules.

## 6. Judge-ready demo and dependency story

### 6.1 Startup and README contract

Root public repo, meaningful original hackathon code ~300+ lines (organisers' approximate requirement; no generated padding), root docker-compose.yml. README opening: purpose, fictional example, `docker compose up --build`, open `http://localhost:8080`, prerequisites Docker/Compose v2, network for first image/package download, tested browser/OS/locale, keyless shell, actual mic permission and browser speech dependency, text/sample fallback labelled, P0/P1 status, stop command, reset, known limits. No `.env` required or private account. No claim offline speech. Health `GET /healthz` returns ok, not speech test. Peer fresh clone on second device/profile verify exactly README, no hidden commands. Main screen seeded synthetic state/home, no auto listening. Demo help includes actual test instructions: choose Hindi/English, give consent, tap mic, speak sample fictional proposal; if mic blocked choose explicit text/sample. No mandatory live cloud deployment. Optional HTTPS link only after reliable check, synthetic-only and no real data promotion; otherwise omit, per official brief no penalty beyond missing small bonus. Do not send actual employment records or secrets to public repo/video.

### 6.2 Three-minute video storyboard and evidence checklist

| Time | Shot / narrative | Evidence shown |
|---|---|---|
| 0:00–0:20 | Why informal work terms are misunderstood; fictional painter example | concise problem/target, no invented interview or wage recovery claim |
| 0:20–0:55 | Real mic proposal and extraction, one targeted missing field, read-back | actual listening/source state, material values/units |
| 0:55–1:30 | Scripted comprehension mismatch, explanation, counter-offer | ₹700 total vs/day detected, change Sunday→Saturday exact date |
| 1:30–2:00 | New revision, independent role decisions, save/reload/export | prior approval invalidated, correct self-declared label, local persistence |
| 2:00–2:20 | Personal option or P1 if truly implemented | decline/personal or bounded dispute projection, no fake screen |
| 2:20–2:40 | Keyless compose and degraded path | show fresh startup evidence; clearly sample/text input, not real voice |
| 2:40–2:55 | Dated problem evidence, launch, dependency story | verified source labels and honest scope |
| 2:55–3:00 | Brand/team/repo closing | final URL or repo name; no unsupported claims |

Total ≤180 s; public/unlisted YouTube, not private; verify duration and signed-out playback. Keep voice audibly clear and subtitles accessible; subtitles should match actual interaction and not replace evidence. Scripted roleplay is labelled synthetic; do not manipulate footage to suggest failed ASR succeeded. If timing tight omit P1 and extra animation before cutting teach-back and version-bound review. Show actual app, not Figma/AI images as implementation. A selected successful real run is acceptable demonstration but report failure rates and tested configuration separately. Do not claim demo validates all dialects or field adoption. Code count source report and clean-clone proof separate repository evidence. No actual video recorded in this documentation stage.

### 6.3 Pitch deck content specification (future PDF asset, not generated here)

Official deck must be PDF and key points must be actual text. Four required categories explicitly visible: problem/solution; users/reach; dependencies and what happens if costly or unavailable; launch and growth. Suggested 7–8 slides with concise professional typography, editable architecture diagram and real app screenshots only after built. Include citations and actual test results or label targets. Avoid decorative slides, screenshots containing all important text, generic market TAM or inflated novelty.

| Slide | Heading | Required text / visual |
|---|---|---|
| 1 | Zubaan | one-sentence value prop, team, track, working scope |
| 2 | The spoken work problem | fictional before/after, labour study and limits, target segment |
| 3 | Voice as the workflow | proposal→clarify→repair→counter-offer→confirm→record, why not forms/voice notes |
| 4 | Core differentiator | show exact version and role-turn acceptance; compare ordinary voice note, Vofa, worker ledgers; prior art acknowledged |
| 5 | Working prototype and evidence | actual screenshots, supported languages/device, measured metrics with denominators, P1 status; no unrun result |
| 6 | Technical architecture and dependencies | browser ASR/TTS→bounded parser→deterministic domain→IndexedDB/export; keyless Docker; provider costs/failures and alternatives |
| 7 | Users, launch and growth | narrow initial worker/hirer segment; dated ecosystem context ≠ TAM; safe pilot plan, distribution/payer hypothesis |
| 8 | Trust and roadmap | synthetic/identity/legal caveats, safety, future independent access and ledger, ask/closing |

Verify PDF text selectable and extractable (`pdftotext deck.pdf -` if installed; inspect output and manually check all four official topics), contrast and alignment, no truncated text, accessible source links, exact feature scope at release tag. Keep source numbers dated and attributed. PDF and YouTube URLs tested logged out, repo public anonymous clone, optional live URL only stable. Lead submits once after both sign-off. Exact authenticated judging rubric not available in supplied screen; requirements official, strategic preferences inferred. Check account details and Wispr building/submission requirements before final entry; no assumption runtime API mandated. Do not add private account screenshots with email/user IDs into deck.

Dependency slide content:

| Layer | Current choice | Failure/cost mitigation | Honest boundary |
|---|---|---|---|
| ASR | Browser SpeechRecognition | keyless shell, short prompts, retry, labelled text/sample; optional local whisper.cpp after tests | browser may send audio remotely; internet and support vary |
| TTS | Browser SpeechSynthesis | locale check, text + replay, future local model | missing Hindi voice means degraded mode, not full spoken output |
| NLP | Local deterministic parser | no paid model, narrower controlled vocab, clarification | limited phrases; no general understanding claim |
| State and storage | Pure domain + IndexedDB | export, explicit reset, bounded records; no backend required | not secure vault or sync; storage loss possible |
| Integrity | Web Crypto digest | compare retained copy, export | not independent timestamp/signature |
| Host | Docker Compose/Nginx | first pull/build network, no runtime keys, optional HTTPS link | health does not verify voice; no mandatory live link |

If future provider cost changes, replace adapter after consent/licence/accuracy review; cost formula `sessions × average speech minutes × ASR rate + TTS units × rate + storage + support`. No numeric unit economics until usage and actual pricing established. R2 uses no mandatory paid API; do not describe browser service as guaranteed free/offline forever.



---

## Appendix C — Frozen deployment, CI, testing and release operations

The following is reproduced from the approved v1.1 source (or explicitly named Phase 01 contract) for independent execution. Original section numbering is retained; apply the normative freeze clarifications where older prose differs. It is not a request to implement excluded or future modules.

## 6. Docker, configuration, build and deployment contract

Root `docker-compose.yml` defines single service `web`, build from root Dockerfile, port `127.0.0.1:8080:8080`, no env_file, secret, runtime volumes, backend or model dependency. Multi-stage: builder official Node LTS compatible pinned digest, copy package files, `npm ci`, copy source, `npm run build`; runtime non-root Nginx-compatible pinned image serving dist at `/usr/share/nginx/html` (actual chosen image path verified), listen 8080. Prefer unprivileged Nginx image or explicit non-root config and writable temp/pid paths; read-only FS with `/tmp` tmpfs if tested. `healthcheck` calls `http://127.0.0.1:8080/healthz` inside container using available wget/curl; verify executable exists. `interval:10s`, `timeout:3s`, `retries:3`, `start_period:10s` proposed defaults. No `depends_on`; static health not speech test. `restart: unless-stopped` optional local convenience, not required. .dockerignore excludes node_modules, dist, .git, local recordings, exports and secrets. First build needs package/image registry network; secret-free ≠ offline first install. After loaded assets, text/sample processing uses local logic; no fresh offline load guarantee. No heavy optional model downloads on start. Do not require judge to run separate seed/migration/secret command.

Conceptual compose contract (illustrative, not written as implementation file):

```yaml
services:
  web:
    build: {context: ., dockerfile: Dockerfile}
    ports: ["127.0.0.1:8080:8080"]
    healthcheck:
      test: ["CMD-SHELL", "wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1"]
      interval: 10s
      timeout: 3s
      retries: 3
      start_period: 10s
```

Select health command based on actual image; no claim it exists until verified. Config in `src/app/config.ts`: `SYNTHETIC_ONLY=true` (hardcoded, no disabling in R2), `ENABLE_LEDGER=false` for R2 freeze; explicit lead-approved reopening required even if P0 passes, `DEFAULT_LOCALE='hi-IN'` or explicit selector before speech, `SCHEMA_VERSION=1`, `DEMO_REFERENCE_DATE='2026-11-27'`, `ASR_START_TIMEOUT_MS=5000`, `LISTEN_TIMEOUT_MS=15000`, `SILENCE_TIMEOUT_MS=5000`, `TTS_TIMEOUT_MS=30000`, `ASR_DRAIN_TIMEOUT_MS=3000`, `MAX_FAILED_ATTEMPTS=2`, `PROVIDER_LOW_CONFIDENCE=0.6` heuristic only for meaningful calibrated-on-dev scores; unknown otherwise, `MAX_RECORDS=100`, caps per 02, `BUILD_VERSION` injected from tag/commit (nonsecret). Clock mode visible. No runtime secrets/config required. If changing timeout/threshold document and re-evaluate. Feature flag only whole ledger module, never disable integrity or consent checks.

### 6.1 Command contracts (planned, not run now)

```bash
# development / verification after source is implemented
npm ci
npm run lint
npm run format:check
npm run typecheck
npm run test          # vitest run, deterministic unit/integration
npm run test:coverage # domain/parser branch coverage target
npm run build
npx playwright install chromium
npm run test:e2e      # synthetic/fake input browser flows
npm run eval:synthetic # deterministic fixture evaluator

# judge path, no .env
# from public repo root
docker compose config --quiet
docker compose up --build
# separate terminal
curl -fsS http://localhost:8080/healthz
curl -fsS http://localhost:8080/ >/dev/null
docker compose ps
# stop after testing
docker compose down
```

For Windows use `curl.exe` or browser/cmd equivalent; README gives explicit expected `ok` and URL. Actual package scripts must match names; no fake claims from placeholder scripts. Clean clone verification on second machine: fresh clone at candidate tag, no .env, no preexisting app DB (new browser profile), fresh build/pull; check no secret prompt, home/seed/help/health, sample and real voice on supported setup, reload/export, reset, stop. Capture sanitized logs and exact commit; record OS/CPU/browser/Docker versions and build time. Use `docker compose up --build -d --wait` in CI if supported by verified Compose version; otherwise poll health with bounded timeout. Smoke check index content and correct JS/CSS load via browser, not just 200. Test no network to ASR *after loaded assets* and confirm text/manual mode. Initial clone/build network intentionally required.

### 6.2 CI/CD workflow design

```mermaid
flowchart LR
  B[Feature branch] --> PR[Pull request + trace IDs]
  PR --> V[lint / format / typecheck]
  V --> U[unit + invariant + fixture tests]
  U --> C[coverage + static build]
  C --> E[Playwright synthetic E2E]
  E --> D[Docker build / health / main screen smoke]
  D --> S[dependency + secret + image review]
  S --> M[peer approval / squash merge]
  M --> R[release candidate tag]
  R --> L[manual live voice + clean clone + safety review]
  L --> F[release tag / optional HTTPS deploy]
```

Run on PR and main push. Use Node version from verified pin, cache npm downloads keyed by lockfile (not untrusted outputs), `npm ci`, checks above; no cloud credentials. Parallel unit/static and E2E only if simpler; Docker smoke bounded timeout, teardown always. Artifact: test XML/JSON and sanitized Playwright trace/screens for failed synthetic cases only, no real voice/PII, short retention. Require green checks and teammate review before merge; GitHub protections if available, otherwise enforce manual checklist with documented evidence. Build from release commit, never deploy arbitrary branch or unreviewed artifact. Optional deploy static dist at HTTPS host after smoke, public synthetic-only; no forced cloud integration. Prefer manual deployment with documented build hash; public host does not satisfy judge Docker requirement by itself. Never commit credentials, sensitive screenshots or worker audio. CI automation verifies mocks and shell, cannot verify human speech. Manual live results separate.

## 7. Version control, collaboration and release management

One repository, `main` releasable; short-lived branches `feat/<topic>`, `fix/<topic>`, `docs/<topic>`, `test/<topic>`, `chore/<topic>`. No long develop/release branch overhead for two people. Branch from latest main, keep PRs small and focused on requirement IDs; do not have both owners rewrite shared domain types without coordination. Squash merge with meaningful Conventional Commit title; retain useful review history; avoid force-push main. Use commit messages `feat(dialogue): add revision-bound review`, `fix(domain): reject stale role decision`, `test(nlp): cover mixed numeric units`, `docs(ops): document keyless startup`, `chore(deps): pin tested versions`. Conventional types `feat`, `fix`, `docs`, `test`, `refactor`, `chore`, `ci`, `build`, `perf`; optional `BREAKING CHANGE` only with explicit schema migration. Never create artificial commits/line padding to meet originality. Track authored meaningful code created during hackathon; vendor/generated/lockfile/template excluded from own-source count. `git log --oneline --decorate` and reviewed source diff support evidence; count meaningful authored source with documented method (e.g. cloc filtered `src`, tests separately), no guarantee of organiser's count.

PR template (specification): title Conventional Commit, scope IDs FR/NFR, problem/solution, data/state changes, evidence/commands/results, screenshots synthetic only, privacy/security impact, dependencies/licences, backwards compatibility, rollback, unresolved risks. Reviewer checks guard invariants, no direct UI write, no hidden service/key, no unsupported language/identity claims, source labels, test coverage, build and scope. Both review approval before merging; if branch conflicts, rebase only own branch then rerun tests. No approve-your-own high-risk change; if time emergency, peer review and log exception, no bypass safety. Review contract changes update all affected docs/fixtures. Release candidate `v0.1.0-rc.1`, final `v0.1.0` tag (proposed), changelog list P0/P1 status, known limitations, commit, tested devices, exact dependency pins, benchmark outcomes; only tag actual checked commit. If P1 incomplete turn flag off and remove misleading UI, rerun P0 regression. No implementation/branch/tag created by this document.

Rollback: previous known-good Git tag/revert PR, build and serve matching static image; no destructive DB migration R2. If future schema higher unsupported, older build shows schema error/export or explicit reset choice; never auto-delete or corrupt saved data. Snapshot export before migration (synthetic only). Browser origin stable across release; verify reload with existing data; if schema incompatible, do not promise automatic downgrade. Optional live link rollback to previous verified dist, remove if unreliable. If incident after submission, verify organiser rules before changing public artifact; preserve submitted tag and transparent change log. Do not silently replace demo video/deck claims. Single submission; lead final review only. RTO/RPO not enterprise SLA: target static rollback ≤15 min after known-good build cached, measure dry run; user data local no backup guarantee, RPO unknown/device dependent. No production monitoring or 24×7 on-call commitment.

## 8. Test strategy and requirements verification

Use testing pyramid: pure unit tests for normalization/date/numeric parser, candidate semantics, state transitions, hashing, ledger math; integration tests for IndexedDB CAS/abort/epoch and adapter events (real browser IDB for critical integration; fake IDB optional for unit); Playwright Chromium deterministic E2E with fake adapter source SAMPLE, supported browser live manual tests; manual accessibility/security checks; Docker clean clone. Coverage branch target ≥80% core domain/parser (NFR-08), but all critical guards explicitly tested regardless coverage. Property tests (or bounded exhaustive cases) for accepted revision uniqueness, no unrelated field mutation, balance conservation and idempotency. Test fake clock and fixed UUIDs injected, no external provider in CI. Do not use snapshots alone to prove behavior. No financial arithmetic in UI. Test real Web Crypto digest vectors and canonical ordering/Unicode, expected retained digest mismatch, altered parent refs, unknown schema, safe error. Test `storageVersion` conflict, duplicate command, reset old epoch, abort leaves no partial save; multi-tab test. Test microphone callbacks start/end/error/stale, TTS cancellation, context binding, repeat and visibility change. Live provider benchmark 03 separate.

| Test ID | Requirement | Test procedure / oracle | Type / blocking |
|---|---|---|---|
| T-01 | FR-01 NFR-01 | Fresh public clone, compose without .env, health=ok, home/help/seed renders, no key prompt | Docker/manual P0 |
| T-02 | FR-01 NFR-05 | After load disable network, use sample/text to produce local record; no live success claim | Browser P0 |
| T-03 | FR-02 | No consent→mic not called; grant→explicit click, stop/handover/hide cancels; deny no retry spam | Unit/E2E/live P0 |
| T-04 | FR-03 NFR-03 | 40 real utterances and spoken readback, hi/en/Hinglish tested subset; critical metrics and actual device report | Manual live P0 |
| T-05 | FR-03 | Interim no mutation; final consumed once; old token callback ignored after stop/handover | Unit/integration P0 |
| T-06 | FR-04 | Z01–34 and valid/invalid range/date/unit, no guessed missing field; gold patch/oracle | Unit P0 |
| T-07 | FR-05 | rate correction and deadline patch; only exact keys changed; preview cancellation preserves revision | Unit/E2E P0 |
| T-08 | FR-06 | 700 total vs 700/day mismatch→repair; match still needs explicit decision; two misses→personal/discard | Unit/E2E P0 |
| T-09 | FR-07 | contractor decline; personal only after own terms confirmed, discard no persistence; unsafe phone warning | E2E P0 |
| T-10 | FR-08 | two separate role opt-ins/turns/readbacks; same role cannot accept twice for mutual; no identity claim | E2E P0 |
| T-11 | FR-09 NFR-04 | stale revision/digest, conditional yes, wrong role/turn, duplicate callbacks, patch resets pending, concurrent saved CAS | Unit/integration P0 |
| T-12 | FR-10 NFR-09 | save transaction completion, reload exact terms/decisions, quota/abort, version mismatch, max cap; no false saved | Browser integration P0 |
| T-13 | FR-11 | export preview, recompute canonical digest, compare known digest, tamper detects mismatch, self-consistent rewrite caveat | Unit/E2E P0 |
| T-14 | FR-12 | no mic/unsupported/no-speech/network/TTS missing/timeout, retry twice total, clear source label, stop | Unit/E2E/manual P0 |
| T-15 | FR-13 NFR-06/07/11 | reset/delete cancels turns and rejects stale epoch, no audio/real data, hostile text escapes, privacy notice, accessible controls, no automatic export | Security/manual/E2E P0 |
| T-16 | FR-14 NFR-01/08/10/12 | CI green, coverage target, smoke, peer clean clone, scan/line count/repo, live evidence, video+PDF checks | Release P0 |
| T-17 | FR-15 | acknowledged distinct work dates within scheduled range; overlap/extra days rejected; report not earned until both ack | Unit/E2E conditional P1 |
| T-18 | FR-16 | proposed advance zero receipt; actual 500 ack, work 2100, payment1000, net600; duplicate idempotent; negative net label | Unit/E2E conditional P1 |
| T-19 | FR-17 | disputed 600 outside shared projection; separate claim/counter; no resolution or verdict; repeat not double count | Unit/E2E conditional P1 |
| T-20 | FR-18 | future closure exact digest both roles, no unresolved/zero net; invalidated on ledger change | F not implemented |
| T-21 | FR-19 | future authz across users/devices, share expiry/revocation, backup/restore, real privacy/harm review | F not implemented |

Additional acceptance tests: at 320/360/768/1280 width no clipped main controls, contrast, keyboard/visible focus, accessible names and live status, no color-only meaning. At 100 synthetic records measure warm load/save (NFR-02), cap reject. Verify field-level input provenance, personal/shared decision source, and readback mode in exported record and demo recording; sample-derived field remains SAMPLE after manual/live assent. All test outcomes initially NOT RUN. Test report fields: ID, scope, commit, environment, input scenario, expected, observed, pass/fail/not run, evidence path, reviewer, date, follow-up. Blocker cannot be waived silently. Optional module off counts not run, not passed. Real voice tested on actual browser, no mocked result in performance figures. Test coverage targets not claims. 03 evaluation logs separate, no volunteer raw audio in CI.

## 10. Release acceptance, handoff and source references

Release candidate checklist: P0-01–10 and T-01–16 pass with evidence; no silent wrong critical commitment, no unresolved relevant high/critical security finding, no false source/identity/legal claims; actual voice benchmark and known limitations published; all P1 off or entire T-17–19 pass; docs and README match commit; meaningful original code, public anonymous clone, clean keyless startup on second machine, source/licence checks; PDF text and ≤180 s public/unlisted video tested signed out; optional HTTPS link safe/working or omitted. Verify account deadline and authenticated rubric if available. Lead and teammate approve exact commit/tag, video URL, PDF, optional live URL; submit once by confirmed deadline, buffer Nov 30. No submission in this documentation stage. Handoff artifacts planned: test matrix, live benchmark report, known limitations, release checklist, tag/build hashes, repo instructions, source citations, rollback notes. Phase specs only after general baseline approved.

Technical references checked in current comparison: [OWASP HTML5 Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html), [Docker Compose startup/health](https://docs.docker.com/compose/how-tos/startup-order/), [GitHub Actions](https://docs.github.com/en/actions), [Playwright](https://playwright.dev/docs/intro), [Vitest](https://vitest.dev/guide/), [MDN IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API), [Web Crypto digest](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest), [SpeechRecognition](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition), [getUserMedia](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia). Additional reference pointers: [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/), [OWASP Authorization](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html), [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/), [Docker multi-stage](https://docs.docker.com/build/building/multi-stage/), [GitHub Actions secure use](https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions). Not all auxiliary links reopened; no claim of formal certification. Package pins, scans, tests, actual clean clone, voice results and operational drills are still pending.


## 11. Architecture freeze release addendum (v1.1)

- Default port `127.0.0.1:8080:8080` and canonical URL `http://localhost:8080`. Document host browser (not inside Docker), user mic and speakers, internet for browser ASR, first build registries and local TTS availability. A healthy container cannot prove mic, TTS, crypto, storage or language support. On insecure origin home/help still loads; secure-only actions fail visibly. Optional HTTPS deployment is not a release dependency. No live link if unreliable.
- Use Node supported LTS meeting Vite requirements, select exact compatible dependencies and image digest during first approved build, commit lockfile, `npm ci`. Prefer unprivileged Nginx image, correct /tmp pid/temp paths, port 8080, verify actual executable for health check (curl or wget), static config and GET/HEAD only; no broad catch-all returning index for missing `/assets` or `/api`. Test CSP and permissions under actual built app; avoid weakening for ASR; browser-managed remote speech outside app fetch path disclosed. No runtime model install. Do not use `--wait` unless Compose version supports; human command remains `docker compose up --build`.
- No audio/identifiable transcripts in telemetry, CI, or public files; no actual worker data. Consent is per role/session and current turn checked. TTS text may be processed remotely; notice includes that fact, not just ASR. Reset cancels current effects, rotates epoch transactionally, waits before new session and clears in-memory views; other tabs with stale epoch cannot write. No secure deletion guarantee or deletion of exported/provider copies. No claim of encryption/private vault. Personal fork strips shared history and obtains fresh explicit confirmation.
- CI Playwright fake adapter only; actual branded Chrome human speech test separate. Run test additions T-05a fragment/drain, T-07a no-op/cancel preview preserves valid decisions, T-09a fresh personal fork, T-11a review context and same-session consent, T-12a save-reset ordering, T-13a canonical export verification, T-14a insecure origin and TTS unavailable, T-16a actual Chrome build smoke with CSP. T-17–19 only if lead reopens P1. Freeze feature development by Nov 29 noon or earlier if required; reserve final 6–8 working hours for clean clone, regression, video, PDF and submission. P1 is deferred unless a P0 release candidate AND submission assets are ready and lead explicitly approves reopening. No optional infrastructure added during hardening.



---

## Independently executable Claude Code prompt — Phase 07

```text
You are the senior engineer implementing only Zubaan Phase 07: Integration, Docker & Release Readiness.

Read this entire Markdown, all embedded normative appendices and the actual Phase 06 handoff. Read approved architecture v1.1 in docs/architecture if present. If source is unavailable, use the embedded exact contracts, report missing cross-check, and do not invent additional requirements. Inspect current repo files and exported types before modifying. The product is approved; do not reopen idea selection. Work from the reviewed predecessor commit on release/phase-07-round2-readiness. If the prerequisite is not implemented or a mandatory gate is blocked, record the blocker and do not pretend completion.

Goal for this phase: Freeze features; execute all CI, anonymous public clean clone, keyless Compose and host Chrome live tests, verify privacy/security and actual original code; coordinate ≤180s video and text-readable PDF, prepare signed-off manifest. Do not publish, tag or submit without lead authorization; do not fabricate readiness or missing assets.

Implement the named file-level changes in the specified task order, using existing types and single controller, pinned packages, exact schemas, runtime guards, typed results, accessibility and test oracles. Do not create alternative app, separate mock domain, unauthorized dependency or fake success path. The source of truth is the freeze addenda, then approved contracts, then phase-specific details. Resolve path/name differences by mapping existing exports, and stop for lead review if semantic contracts conflict. Keep P1 interactive ledger, authentication, remote access, government systems and paid providers out. Never collect real worker data, store raw audio, imply legal enforceability or verified identities, or label SAMPLE/TEXT/MANUAL as live. Preserve keyless docker compose up --build and canonical localhost:8080; host speech depends on browser/OS/provider, not container health.

Follow the phase-specific tasks, tests and verification commands. Write focused unit/integration/E2E tests with deterministic fake adapters and real IDB/crypto as specified. Execute commands, report actual exit codes, failures and observed results. Manual microphone, participant, public clone, external asset and reviewer tasks require real human action or verified access; mark pending/not run if unavailable, never fabricate. Preserve prior tests and document actual coverage; block silent wrong critical commitments, stale approvals and unsafe behavior. No broad scope changes or unapproved environment variables.

Use meaningful Conventional Commits, explicit staged diffs, peer PR review and squash-merge only after actual authorization. Do not force push, submit, publish or tag without lead approval. Follow rollback instructions. Complete docs/implementation/PHASE_07_HANDOFF.md with actual commit/status, changed files, contracts, tests, evidence, limitations, blockers, review/merge status and next prerequisites. Return a concise implementation report distinguishing done, failed, not run and deferred. Stop after this phase. Do not start Phase 08 or any unrelated work.
```
