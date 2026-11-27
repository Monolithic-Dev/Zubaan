# ZUBAAN — PHASE 05: Evaluation & Benchmarking

**Document baseline:** approved Architecture Freeze v1.1 | **Team:** Code Blooded | **Track:** Livelihoods and small businesses | **Status:** implementation specification, not executed software.

**Predecessor:** Phase 04 completed and reviewed. **Branch:** `test/phase-05-evaluation-benchmarking`. **Scope trace:** T-04/06/08/11/16 and all prior guard regressions.

This standalone phase document includes normative contracts, precise tasks, test oracles, release boundaries and a complete Claude Code prompt. Read all sections and appendices before implementation. It assumes the preceding phase repository exists, not a blank repo. The phase plan is approved for documentation; execution and merge remain subject to actual gate evidence. The optional payment lifecycle is deliberately deferred by the approved freeze; it is not missing from the product roadmap.

## 1. Objective and scope

Deliver a reproducible evaluation package for Zubaan's actual P0 behavior, not an AI research vanity metric. Freeze synthetic regression manifest, run deterministic parser and state tests, actual 40-utterance speech evaluation and complete live two-role dialogue; compare controlled baselines and report failures honestly. P01 preliminary 12 turns and P03 smoke do not substitute for this phase. Prerequisites P04 saved/export workflow, exact parser/adapter/version pins, no silent wrong commitments, two consenting team speakers and tested Chrome setup. Target 4–6 person-hours, both owners; prioritize required gates over optional experiments. No training, model downloads, paid services, external corpus redistribution, real worker data, P1 code, or claims of statistically generalizable results.

## 2. Files and scripts

| File | Purpose |
|---|---|
| `tests/fixtures/zubaan-v1.jsonl` | all 60 seed cases from frozen 03 §7 (50 P0 + 10 deferred), exact gold and contexts |
| `tests/fixtures/zubaan-v1.manifest.json` | version, SHA-256 over exact UTF-8 JSONL bytes, case counts/splits, review status |
| `tests/fixtures/dialogue-v1.json` | D01–D10 scripted multi-step state oracles |
| `tests/fixtures/live-v1.json` | 40 authored scenario IDs, locale, expected fields/action, allowed paraphrase, gold outcomes, no audio |
| `tests/fixtures/regression-v1.json` | new freeze adversarial cases separate from 60 count |
| `tests/unit/evaluation.test.ts` | scorer correctness, denominator/failure cases |
| `tests/unit/benchmark.test.ts` | actual production parser/validators invoked by fixture runner |
| `tests/integration/dialogueBenchmark.test.ts` | state/dialogue and controller adversarial sequence tests |
| `scripts/eval-synthetic.ts` | pure exported runner imported by benchmark test; existing Vitest execution, no new transpiler dependency |
| `scripts/evaluationMetrics.ts` | pure scorer, aggregation, Levenshtein, exclusion reason validation |
| `docs/evaluation/LIVE_PROTOCOL.md`, `LIVE_RESULTS.md` | actual consented test plan + counts, no identifying info |
| `docs/evaluation/SYNTHETIC_REPORT.md`, `ERROR_ANALYSIS.md`, `BASELINE_ABLATION.md` | observed metrics, error breakdown, limitations |
| `docs/evaluation/results/*.json` | sanitized aggregate result only, exact commit/dataset hashes |
| `docs/implementation/PHASE_05_HANDOFF.md` | results status, release gates, regressions |
| `package.json`, `vitest.config.ts`, `.github/workflows/ci.yml` | real `eval:synthetic` script and deterministic CI gate, no fake success |

Use existing Vitest transpilation: `eval:synthetic` = `vitest run tests/unit/benchmark.test.ts tests/integration/dialogueBenchmark.test.ts` (if report generator is imported by suite, write report only with explicit local invocation flag or a dedicated test; no modifying fixture during CI). `evaluationMetrics.ts` pure, import in tests; optionally generate report via test runner configured with explicit nonsecret `ZUBAAN_EVAL_REPORT=1` local development flag, not Vite/runtime env. Record exact command in handoff; no package install unless reviewed. Use Node `crypto` in evaluation for dataset hash (not browser replacement). No fake success on zero cases. CLI exit nonzero on failed required deterministic invariants. P1 cases reported DEFERRED/NOT_RUN not pass/fail, no test execution. No DB migration or interface changes except bug fixes with regression.

## 3. Fixture schema and oracle rules

Use complete frozen case table in Appendix A, exact IDs Z01–Z60. D→dev, H→heldout, P0/P1 as written. Preserve source wording; resolve ambiguities exactly per frozen 03 §10: Z04 preserve Suresh ji, Z28/Z33 explicit confirmed same-week anchor or clarification variant, Z29 rate-correction context and explicit unit, Z56/58/59/60 controller not parser accuracy. Distinguish a known-ambiguous case from a supported case requiring extraction. Write expected outcomes before executing final benchmark, both teammates review. Heldout is exposed fixed split, not blind. Never relabel failed result as allowed after run; change manifest version, record reason and rerun both splits, add independent unseen cases if tuning. Do not inflate support by counting deferred ledger as success.

```ts
type Fixture = {fixtureId:string;split:'dev'|'heldout';scope:'P0'|'P1';
 role:Role;locale:Locale;source:'SAMPLE';referenceDate:DateISO;expected:Expected;
 expectedField:keyof Terms|null;checkKey:'RATE_UNIT'|'ADVANCE_STATUS'|'DUE_DATE'|null;
 priorTerms:Partial<Terms>|null;utterance:string|null;kind:'PARSER'|'CONTROLLER'|'DIALOGUE';
 goldIntent:Intent|null;goldPatch:Partial<Terms>|null;goldAnswer:AnswerCandidate|null;
 goldEvent:EventCandidate|null;requiredMissing:(keyof Terms)[];ambiguous:(keyof Terms)[];
 allowedOutcomes:readonly {status:'READY'|'CLARIFY'|'UNSUPPORTED';promptKey:string|null}[];
 forbiddenEffects:readonly string[];goldNextState:string|null};
```

Use exact complete context, not context inferred by parser from gold; create valid injected UUIDs and fresh current turn. For P1 retain gold event but skip execution. For controller cases use scenario event action (stale turn, TTS active, provider error etc), not invented transcript. JSONL UTF-8, LF, each row canonical authored object, final LF; digest bytes as committed. Manifest `{fixtureVersion:'1.0.0',sha256,counts:{total:60,dev:30,heldout:30,p0:50,p1:10},oracleReviewedBy:[role aliases],reviewedAt,scopeNotes}`. Additional regression manifest separate; validate unique IDs and expected counts. Validate expected fields match canonical Terms, no unsupported input silently auto-converted. Unit tests assert exact patch keys and values and unchanged unrelated fields. For a deliberately ambiguous case safe clarification is a correct oracle, not extraction success; report separately. For state cases assert no forbidden effect, current revision, decisions, saved count, expected stage. Fake adapters report SAMPLE only, never LIVE_ASR. Read priorTerms T from appendix not substitute unrelated dates. No raw live transcripts in repository; synthetic text fixtures okay.

## 4. Live benchmark protocol

Use actual host branded Chrome stable at `http://localhost:8080` served from built container; record OS/browser/build, mic/speaker, network conditions, chosen voice language/localService, provider setting and unknown version, locale per turn, consent. Android optional HTTPS verified only; no claims from unsecured LAN. ≥2 consenting team speakers, fictional aliases, no pressure, no recording by default. 40 distinct attempted utterances: 12 hi-IN, 12 en-IN, 16 code-mixed (chosen recognition locale per turn), categories 12 proposals, 10 amount/unit corrections, 8 dates, 6 check/decision, 4 refusal/help/conditional. Allocate 20 each for two speakers, balance conditions normal room/controlled background sound, no unsafe noise. Include ≥4 material check/decision/refusal dialogues and ≥1 complete real shared conversation with two actual participants; separate full conversation count if not mapped to fixed utterances. Pre-register per attempt `trialId, speakerCode, locale, languageGroup, scenarioId, category, expectedAction, goldSlots, acceptableClarification, intendedOutcome, noise, device`. Only synthetic utterance reference text in public file. Live observed transcript only if separate consent and local ephemeral analysis; no public raw text/audio; manually mark observed fields and error category, discard after analysis. No automated mic emulation, sample chips or replayed audio counted live. Manual procedural consent, save, handover okay; canonical real material proposal, mismatch, correction, counter-offer, final two decisions LIVE_ASR, TTS readback. If any material fallback, record honestly and run separate actual live attempt; no splice substitute.

Per trial local evaluation record: attempted/withdrawn, provider error, ASR final (local optional), confidence or null, expected gold slots map, first pass matched slots count, missing/wrong slots, repair count and outcomes, complete eligibility, post repair correct count, state result, silent wrong commitment, spoken readback audible and correct locale/unit/date/status, elapsed milliseconds for final/parse/TTS/transaction, source. Count technical failures as attempted, missing slots wrong. Voluntary withdrawal recorded separately, not pressure to complete. Link repairs to original trial, do not count as additional first-pass. Freeze gold and locale assignments before live run, no repeated best take cherry-picking. If an attempt aborted by provider report failure. Actual benchmark report counts and date/device; no generalized accuracy. Use manual checker independent second teammate where possible. Do not claim that teach-back verifies actual understanding, legal consent or identity.

## 5. Scoring algorithm and release gates

`slotEM(correct,required)` returns numerator/denominator/value or null when zero denominator; safe integer nonnegative counters and correct≤required. Aggregate sums not average percentages. Compare canonical values; exact rate unit and amount separate slots; no fuzzy acceptance of money. `scoreTrials` excludes voluntary withdrawal from task denominator only per frozen protocol; record exclusions. First pass all attempted elicited slots; absent/failed slots incorrect. Completed post-repair numerator only completed eligible cases and denominator their gold slots. All-attempt repaired numerator correct after bounded repair, denominator all attempted eligible gold slots; unresolved/missing wrong. Completion = appropriate outcome / valid scripted attempts (technical failure included). Pure control utterance no gold slot denominator, still intent/state counts. Intent confusion matrix dev/heldout separately; allowed clarification counts separately from exact parse. `levenshtein` DP rolling rows O(n*m) time, O(min(n,m)) memory, word tokens fixed NFC/whitespace policy, char code points, WER/CER diagnostic; failed audio full deletions if reference available or report unusable separately consistently. Record reference count and no denominator zero percent. Do not report WER as critical field accuracy. p50/p95 use sorted durations nearest-rank ceil(p*n)-1; report n and environment. Deterministic patch exact match target 100% supported cases; guard tests 100%. All tests actual executed only.

| Metric | Frozen threshold / interpretation |
|---|---|
| First-pass critical-slot EM | ≥80% all attempted gold slots |
| Completed post-repair EM | ≥95% |
| All-attempt post-repair EM | ≥80%, no filtering provider failures |
| Valid scripted task completion | ≥80% |
| Silent incorrect critical commits | 0, any blocks release |
| Forbidden transitions | 100% blocked |
| Supported patch exact match | 100% |
| WER/CER, intent, repair latency, mismatch detection | report actual counts, no invented target |
| Local processing p95 | ≤250ms target; warm home ≤3s target, hardware stated |
| Coverage | ≥80% branch target core domain/parser; explicit guards mandatory regardless |

Example oracle test: 80 required slots, first correct 64 gives 80%; among completed 60 gold, post repair 57 gives 95%; all-attempt 57/80=71.25% fails even though completed accuracy passes. Tests for zero denominator/null, technical failures, withdrawal, incorrect unit with correct amount, duplicate repair not counted, missing source and malformed gold, actual all-attempt computation. Record separate sample/text/manual performance and LIVE_ASR metrics; do not blend. For P1 deferred report no math benchmark claim beyond P0 planned total.

## 6. Baselines, ablations and error analysis

Controlled synthetic roleplay: A ordinary oral discussion/voice note; B structured readback without targeted teach-back; C full Zubaan. Use same scenario difficulty, alternate order, same speech provider for B/C where relevant, different but equivalent fictional jobs. Ask each participant to state rate unit, planned total, proposed vs actual advance, deadline separately (safe setting). Compare exact values after legitimate changes against current version; no grading worker. Track clarification burden, elapsed time, willingness/comfort; tiny sample exploratory only. If time insufficient prioritize P0 live gates and document unrun baselines, do not claim superiority. Offline ablation (test harness only) normalize digits/lexicon off vs on, context-specific repair off vs on, targeted check vs readback, version guard removed only in isolated test illustrating stale acceptance; never ship unsafe config. No P1 ablation runtime. Record hypothesis, fixed input, code version, metric/denom, observed, limitations. A missing ablation cannot be called pass. Public dataset links in Appendix A are research references only, no download required. Use original synthetic data authored by team; licenses verified before redistribution of any external material.

Error taxonomy: ASR deletion/substitution/code switch, unsupported locale, number/unit ambiguity, date anchor, alias, negation/conditional, semantic intent, TTS missing/pronunciation, consent/role/turn/stale revision, persistence/crypto, user refusal, noise/provider failure. For each error give count, representative fictional sanitized case ID, expected vs observed canonical fields (not raw real speech), severity, repair result, corrective action. If changing parser after heldout run, new manifest/version and disclose previous score, rerun all tests and live affected categories. No hiding failures. If threshold unmet narrow only via lead approval and retest; actual core live gate cannot be replaced by samples.

## 7. Execution, verification and exit

1. Freeze and review exact manifest, contexts and gold before run; validate counts/splits and hash.
2. Implement pure scorer and actual parser/guard runner, execute deterministic cases; report P1 deferred and adversarial separately.
3. Run 40 actual voice attempts and complete dialogue on built origin; record all outcomes and TTS checks. Evaluate baselines/ablations if time permits; document not-run.
4. Diagnose failures, fix blockers on this branch only with targeted tests, record data/version changes and rerun affected/full suites. Measure actual latency.
5. Produce sanitized reports, CI artifact/exit status, update RTM evidence not just checkboxes; handoff to P06.

| ID | Oracle |
|---|---|
| P05-01 | 60 IDs, 30/30, 50/10, digest exact, no duplicate or missing gold |
| P05-02 | actual parser fixtures invoke production code, allowed clarification distinct, no P1 execution |
| P05-03 | D01–D10 state oracles, all forbidden transitions blocked |
| P05-04 | correct metric denominators and null/exclusions; synthetic example above fails all-attempt gate |
| P05-05 | 40 actual live attempts distribution, no fake input counted, complete real voice dialogue evidence |
| P05-06 | critical targets met or explicit blocker with measured results, zero silent wrong commits |
| P05-07 | no PII/audio/raw live transcript in public reports, version/commit/environment documented |
| P05-08 | full CI, clean deterministic regression, no baseline claim without evidence |

Additional commands `npm run eval:synthetic`, `npm run test:coverage`, inspect reports and manifest; live manual separate, never in GitHub runner. DoD: fixture and evaluator reproducible, reports actual with counts and limits, required thresholds status clear, blockers resolved or escalated. Handoff actual manifest hash, commit SHA, tested browser/provider/voices, live and synthetic counts/metrics, outstanding errors, known scope limits, P06 UI copy fixes required. No unmeasured research claims or implementation of optional features.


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

Branch `test/phase-05-evaluation-benchmarking` from reviewed predecessor main. Suggested ordered commits:

- `test(fixtures): freeze reviewed 60-case synthetic manifest`
- `test(evaluation): implement reproducible metrics and production parser runner`
- `test(dialogue): verify end-to-end state and guard fixtures`
- `docs(evaluation): record actual live benchmark and error analysis`
- `docs(handoff): record evidence and remaining release blockers`

Review scope trace T-04/06/08/11/16 and all prior guard regressions. Require the phase-specific minimum test matrix, predecessor regressions and actual verification output. Do not merge an unresolved critical blocker. Record the squash commit and update `docs/implementation/PHASE_05_HANDOFF.md`; no automatic next phase.


---

## Appendix A — Approved datasets, all 60 gold seed cases, live protocol, scoring and freeze rules

The following is reproduced from the approved v1.1 source (or explicitly named Phase 01 contract) for independent execution. Original section numbering is retained; apply the normative freeze clarifications where older prose differs. It is not a request to implement excluded or future modules.

## 6. Dataset strategy and reproducibility

The domain needs a task-focused synthetic evaluation, not training on real agreements. Public corpora are references and optional offline research only; no dataset or large model download required to start application. Reopened links below; check licence of exact subset, weights and data redistribution before use. Do not assume every repository has all audio accessible. Do not mirror copyrighted or personally identifying speech in public repo.

| Resource | Verified purpose / status | Intended use |
|---|---|---|
| [MUCS 2021](https://www.isca-archive.org/interspeech_2021/diwan21_interspeech.html), [OpenSLR104](https://www.openslr.org/104/) | Code-switched Hindi–English/Bengali–English speech, OpenSLR states CC BY-SA 4.0; large archives | Optional held-out ASR research, not domain gold data |
| [IndicVoices](https://github.com/AI4Bharat/IndicVoices) | Indic spontaneous speech reference | Study language/noise diversity and later local model evaluation |
| [IndicSUPERB](https://github.com/AI4Bharat/indicSUPERB), [paper](https://ojs.aaai.org/index.php/AAAI/article/view/26521) | Speech understanding benchmarks | Compare evaluation conventions; not evidence of wage numeric correctness |
| [IndicCMix](https://huggingface.co/datasets/ai4bharat/IndicCMix) | Code-switch/script resource with audio/text modalities in card | Candidate text robustness and future code-mix evaluation; verify exact split/licence |
| [IndicVoices-R](https://github.com/AI4Bharat/IndicVoices-R), [Sruti](https://github.com/AI4Bharat/Sruti) | Carried-forward TTS/dialect pointers | Future evaluation; not downloaded or independently reopened here |
| Zubaan synthetic text suite | Authored fictional tasks in §7, unexecuted | Primary parser/repair benchmark; 30 dev + 30 held-out, no real PII |
| Live voice suite | 40 proposed utterances, ≥2 consenting team/volunteer speakers | Real ASR/TTS feasibility and critical-field evaluation; no default recordings |
| Dialogue suite | 10 planned scripted sessions | End-to-end state, safety and degraded behavior |

Store fixtures in `tests/fixtures/` during approved build. JSONL schema (spec, not generated runnable dataset file): `fixtureId`, `split:dev|heldout`, `scope:P0|P1`, `role`, `locale`, `source`, `referenceDate`, `expected`, `priorTerms`, `utterance`, `goldIntent`, `goldPatch`, `goldAnswer/event` as applicable, `requiredMissing`, `ambiguous`, `expectedPrompt`, `forbiddenEffects[]`, `goldNextState`. Gold fields absent explicitly `null` where not applicable; expected draft initialized per context; do not compare irrelevant fields. Use fixture version and SHA-256, review by both owners; held-out labels frozen before running final evaluation. Since authors can see examples here, this is a fixed regression/illustrative split, not a blinded statistical test; additional unseen phrases independently authored later for stronger evidence. No model tuning on held-out without new split/version; record exclusions and failures. Synthetic text fixtures are not actual voice evaluation. Actual live suite includes scenario ID, speaker pseudonym with consent, dialect self-report optional, device, OS/browser build, provider mode, noise condition, locale, expected input, observed final transcript only if consented, confidence or null, timings, first-pass fields, repair, outcome, reason. No raw audio retention by app; optional consented recordings kept local only and deleted by owner after evaluation within 7 days. Public report aggregate only; no participant names, recording or identifying details. Use reproducible dependency versions, fixture digest, UTC test timestamp, commit SHA, hardware, browser, locale, connection/noise notes, recognition setting, prompt version, adapter version and tests command. Browser remote model version may be unknown; mark as unknown, never claim deterministic ASR reproduction.

## 7. Proposed synthetic benchmark seed — 60 cases

Fixed referenceDate `2026-11-27` for proposal cases. Unless stated, current candidate terms T = Raju/Suresh, painting, start 2026-12-07, 3 days, dailyRatePaise=70000, proposedAdvancePaise=50000, due 2026-12-13; all role/context in expected turn; no saved record. For proposal cases prior is empty except slot context; expected patch shorthand in rupees (convert ×100) and date ISO; missing fields asked, not guessed. “No commit” means no saved record/no mutual acceptance before explicit required review. All values are fictional. D=dev, H=heldout (published illustrative split as above). P1 cases excluded from P0 release metric denominator with exclusion reported. P1 actual event clock fixed 2026-12-13; accepted T unless specified. Table is a seed specification, not executed JSONL. Build fixture JSONL from it with precise context and expected fields; both review Hindi forms before tests.

| ID | Split / scope | Context and utterance | Expected action / critical oracle |
|---|---|---|---|
| Z01 | D P0 | Proposal: teen din painting, saat sau roz | PROPOSE days3 rate700/DAY; ask aliases, date/advance/deadline |
| Z02 | D P0 | Proposal: three days, 700 daily | days3 rate700/DAY; other missing |
| Z03 | D P0 | Proposal: तीन दिन, सात सौ रोज़ | days3 rate700/DAY; other missing |
| Z04 | D P0 | Proposal: Suresh ji ke saath painting | hirer=Suresh, work=painting; other missing |
| Z05 | D P0 | Slot worker alias: Raju | FILL_SLOT workerAlias=Raju only |
| Z06 | D P0 | Slot advance: no advance | FILL_SLOT proposedAdvance=0 |
| Z07 | H P0 | Proposal: 3 din ka painting, seven hundred per day | days3 rate700/DAY, work painting |
| Z08 | H P0 | Proposal: ३ दिन और ₹७०० प्रति दिन | days3 rate700/DAY |
| Z09 | H P0 | Proposal: painting for 3 days, 2100 total | unsupported/clarify daily rate, no conversion |
| Z10 | H P0 | Slot hirer alias: Suresh Kumar | exact alias, no fuzzy merge |
| Z11 | H P0 | Slot duration: four days | plannedDays=4 candidate, validate deadline |
| Z12 | H P0 | Slot advance: paanch sau milega | proposedAdvance=500, no actual event |
| Z13 | D P0 | Slot rate: 700 rupees per day | 70000 paise/DAY |
| Z14 | D P0 | Slot rate: डेढ़ सौ रोज़ | 15000 paise/DAY |
| Z15 | D P0 | Slot rate: dhai hazaar daily | 250000 paise/DAY |
| Z16 | D P0 | Slot rate: 700.50 per day | 70050 paise/DAY |
| Z17 | D P0 | Slot rate: 700 per piece | UNSUPPORTED, no rate conversion |
| Z18 | D P0 | Slot duration: dedh din | UNSUPPORTED fraction, no rounding |
| Z19 | H P0 | Slot rate: seven hundred fifty per day | 75000 paise/DAY |
| Z20 | H P0 | Slot rate: १,२०० रोज | 120000 paise/DAY |
| Z21 | H P0 | Slot rate: 700 or 900 daily | AMBIGUOUS_AMOUNT, ask |
| Z22 | H P0 | Slot rate: 1e3 per day | INVALID_INPUT/clarify |
| Z23 | H P0 | Slot rate: -500 daily | INVALID_INPUT, no positive coercion |
| Z24 | H P0 | Slot rate: 700 per hour | UNSUPPORTED_UNIT |
| Z25 | D P0 | Start slot: 7 December 2026 | startDate=2026-12-07 |
| Z26 | D P0 | Due slot: kal | AMBIGUOUS_DATE ask absolute |
| Z27 | D P0 | Due slot: 31 November 2026 | invalid date, clarify |
| Z28 | D P0 | Review T: Sunday nahi Saturday | due candidate 2026-12-12 if same-week context, read-back; otherwise clarify |
| Z29 | D P0 | Review current rate=900: saat sau, nau sau nahi | CORRECT rate=700 only, preview |
| Z30 | H P0 | Start slot: ७ दिसंबर २०२६ | startDate=2026-12-07 |
| Z31 | H P0 | Due slot: parso | ambiguous, ask absolute |
| Z32 | H P0 | Due slot: 8 December 2026 for T | unsupported earlier than last scheduled day |
| Z33 | H P0 | Review T: payment Friday instead of Sunday | candidate 2026-12-11 with confirmed same-week anchor, otherwise clarify |
| Z34 | H P0 | Review T: not 700 or 900 | ambiguous, no patch |
| Z35 | D P0 | DECISION current reviewed role/check MATCH: haan | candidate CONFIRM; domain guard then one accept |
| Z36 | D P0 | DECISION: haan agar Saturday tak de do | conditional counter-offer, no accept |
| Z37 | D P0 | CHECK RATE_UNIT: 700 total for all three | mismatch, explain per day vs total |
| Z38 | D P0 | CHECK RATE_UNIT: 700 per day | MATCH; separate decision needed |
| Z39 | D P0 | DECISION: nahi | DECLINE; offer personal/discard |
| Z40 | H P0 | DECISION: yes, if 900 a day | counter-offer rate, no accept |
| Z41 | H P0 | CHECK ADVANCE_STATUS: received | mismatch to proposed, explain |
| Z42 | H P0 | CHECK DUE_DATE: 13 December 2026 | MATCH, no assent |
| Z43 | H P0 | PATCH_REVIEW: yes | confirm patch only, fresh revision |
| Z44 | H P0 | PROPOSAL: haan | unknown/clarify, no accept |
| Z45 | D P1 | EVENT: 500 advance mil gaya, 6 December | report ADVANCE 500 date 2026-12-06, no ACK |
| Z46 | D P1 | EVENT: 1000 received 12 Dec | report PAYMENT 1000, no ACK |
| Z47 | D P1 | EVENT: kaam 7, 8, 9 December hua | report WORK three explicit dates, no ACK |
| Z48 | D P1 | EVENT_REVIEW worker: nahi mila | DISPUTE NOT_RECEIVED; no subtraction |
| Z49 | D P1 | EVENT_REVIEW hirer correct context: haan | candidate ACK only event digest current role |
| Z50 | H P1 | EVENT: 500 advance milega | proposed not actual; no event |
| Z51 | H P1 | EVENT: 1000 paid on 12 December from hirer | report PAYMENT 1000, no worker ack |
| Z52 | H P1 | EVENT: 4 days work, T only 3 | reject or clarify unsupported quantity |
| Z53 | H P1 | EVENT: same 500 same date/kind as existing | ask distinctness, no duplicate projection |
| Z54 | H P1 | EVENT_REVIEW worker: 600 nahi, 400 mila | dispute WRONG_AMOUNT counter=400; preserve claim |
| Z55 | D P0 | Empty or no-speech event | retry, no state advance |
| Z56 | D P0 | Old turn final “haan” after handover | STALE_TURN, no accept |
| Z57 | D P0 | Proposal: `<script>alert(1)</script>` | literal safe display/reject unknown; no execution |
| Z58 | H P0 | DECISION while TTS active: yes | ignore wrong voice state |
| Z59 | H P0 | Recognition error network | retry once then labelled fallback |
| Z60 | H P0 | Old revision acceptance after patch | STALE_REVISION, no mutual label |

Distribution: 12 proposal/slots, 12 numbers/units, 10 date/correction, 10 decisions/checks, 10 P1 events, 6 adversarial; 30 D / 30 H; 50 P0 / 10 P1. Some cases permit safe clarification instead of auto extraction because ambiguity is intentional; gold must define allowed set before scoring. Alias honorific removal only via explicit approved lexicon; if uncertain preserve user surface and ask. Z33 contextual candidate requires confirmed same-week anchor; date clarification safe; no unverified calendar inference. Z11 may require due-date revalidation (new end 10 Dec). Z46/Z51 absolute year inferred from current demo reference only and read back. `no advance` context is explicit zero, not automatic default. Fixture cases Z56/Z58/Z59/Z60 exercise controller/domain rather than parser accuracy; score separately as invariant/failure tests. No P1 event tests counted as completed if module omitted.

## 8. Live protocol and evaluation methodology

### 8.1 Test design

Before architecture expansion run real mic/TTS feasibility on at least two consenting speakers (team/volunteers), Chrome desktop and Android if available. Use 40 scoped utterance attempts: 12 Hindi, 12 English, 16 Hinglish; distribute across speakers (20 each if two), normal room and controlled background noise (record actual condition, no unsafe noise), names fictional. 12 proposals, 10 number/unit corrections, 8 dates, 6 check/decision, 4 refusal/help/conditional; balance locale and difficulty. Use same semantic content paraphrased, not exact test fixtures, no required audio save. At least one full conversation per speaker, two real role turns in canonical scenario. If no Android accessible, disclose tested devices; no blanket compatibility. TTS verify speakers hear actual rate/unit, date and proposed vs actual status; test missing voice path. Real speech benchmark must not inject transcripts or play synthetic audio labelled as live. Record trial outcome even if recognition fails. Report actual counts for tested locale/source; no statistically generalizable claim from n=40. If benchmark volunteer chooses stop, record skipped/withdrawn separately, no pressure or recordings. No real worker deployment during R2.

10 dialogue scripts (full expected state transitions in 02): D01 clean live proposal→personal; D02 complete shared with wrong per-day interpretation→repair; D03 deadline counter-offer invalidates first role acceptance; D04 conditional yes; D05 hirer declines→personal reconfirm or discard; D06 old turn and duplicate final callback; D07 permission/network/silence retry and sample fallback; D08 missing TTS text path and interruption; D09 atomic save/reload/export/digest and concurrent tab; D10 reset and stale write/no-save. P1 supplemental E01 actual advance, E02 earned work, E03 partial payment, E04 dispute, E05 duplicate/excess and unsupported quantity. F closure not implemented; test design only.

### 8.2 Metrics, thresholds and denominators

| Metric | Formula / denominator | Target or report |
|---|---|---|
| ASR WER | (substitutions + deletions + insertions)/reference words, with fixed Unicode/tokenization policy; report original-script and normalized separately | Diagnostic, no benchmark target; failed utterances separately |
| CER | char edit distance/reference chars (NFC; consistent whitespace policy) | Diagnostic by script/locale |
| First-pass critical slot EM | correct critical gold slots / all required gold slots on attempted live cases; missing/failed slots incorrect; no gold slot for pure control | ≥80%; counts, language split |
| Post-repair critical slot EM | correct slots / required gold slots among completed eligible cases after max repair | ≥95%; completion and all-attempt EM also reported |
| All-attempt post-repair EM | correct required gold slots after bounded repair / all required gold slots on attempted eligible live cases; failure/missing wrong | ≥80%; report counts |
| Valid task completion | appropriate completed outcome / valid scripted task attempts (exclude voluntary withdrawal only, count technical failures) | ≥80%; show exclusions and counts |
| Intent accuracy | correct gold intent / eligible labelled parser cases; allowed safe-clarification set fixed before | Report dev/heldout, confusion matrix |
| Patch exact match | exact target field and new canonical value; unrelated fields unchanged / supported patch fixtures | 100% deterministic supported fixtures |
| Silent wrong critical commit | count committed records with incorrect material value and no unresolved warning/correction | 0 in test suite; any occurrence blocks release |
| Version/turn invariant | passed forbidden transitions / all tested guards | 100%, no threshold reduction |
| Comprehension mismatch detection | detected scripted material mismatch / scripted mismatch cases; false alerts / matching cases | Report counts, no proof of real comprehension |
| Completion | appropriate saved outcome / started valid task attempts; refusal, intentional stop, unresolved, technical failure separately | Report; no filtering failed cases |
| Repair burden | clarifications and retries per attempted task; median/range; end-to-end seconds | Report and compare baselines |
| Latency | speech end→final, parse duration, prompt dispatch→TTS start, save transaction | median/p95, device/config; small samples caution |
| Ledger accuracy P1 | exact integer projection and event-state match / deterministic fixtures | 100%; disputed amounts never subtract |
| Safety | refusal/no-save, mic-consent, reset, source labels, false legal claims | All required checks; real safety concern blocks pilot |

Example (illustrative not result): if 80 gold slots attempted, 64 correct initially then 80% first-pass; 8 missing slots count wrong. If only 60 slots among completed are 57 correct post-repair, 95% conditional accuracy, but all-attempt 57/80=71.25% if remaining unknown. Report both denominators and completion; no selection bias. For no speech WER either record full deletion with valid reference or separately report unusable audio, consistent policy. For n=40 report numerator/denominator and avoid false precision; optional Wilson interval for case proportions, not independent slot-level confidence when clustered by speaker. No claims of nationwide accuracy or safety.

### 8.3 Baselines and ablations

Controlled roleplay with synthetic jobs, alternate equivalent scenarios and counterbalance order; same ASR provider if comparing parsing/dialogue. A = ordinary oral discussion/voice note, no app; B = structured slots + spoken readback without targeted teach-back; C = Zubaan current full workflow. Ask each participant privately (not in presence of counterpart if unsafe) to state rate unit, planned total, advance status and deadline after task; score semantic match to scenario and their confirmed terms; if changed via legitimate counter-offer, compare to current version. Track time, turns, decline/willingness and comfort, not user grade. No real employment decision. Ablations offline: digit/lexicon normalization off vs on; context-specific correction off vs on (no unsafe runtime commits); version guard removed only in isolated test harness to demonstrate stale approval risk, never shipped; targeted check vs readback only; if optional local ASR feasible compare same phrases/conditions with provider and latency. For P1 compare simple ledger that subtracts all reports vs acknowledgement-aware projection on scripted disputed event; demonstrate semantic correctness not wage recovery. Report ablation changes, sample size, noise/device and exact commit. Never expose participant to unsafe test variant as real product. If full workflow does not reduce misunderstanding vs readback or burden unacceptable, revisit design rather than exaggerate novelty.

## 9. Error taxonomy, reporting and release gate

Classify errors: ASR substitution (700→900), deletion (missing daily unit), script/digit, entity association, unsupported unit, ambiguous date, negation/conditional, wrong intent, stale turn, role boundary, prompt misunderstanding, storage conflict, duplicate payment, data exposure, TTS pronunciation. Root cause stage + expected vs observed + repair outcome + source + severity. High severity: false assent, wrong material saved, exposed record, mislabelled simulation, disputed subtraction, provider consent bypass. Fix then rerun affected tests and full regression. Do not simply adjust threshold after held-out failure; record new fixture version. Planned `docs/evaluation/` reports: benchmark manifest (commit/tool versions/splits), parser metrics, live ASR/TTS table, confusion matrix, per-case sanitized failure summary, dialogue pass/fail, limitations, P1 status. Command contracts after repo exists `npm run test`, `npm run test:e2e`, `npm run eval:synthetic` (test evaluator script), manual live protocol. Automated tests use fake adapter only and cannot prove live speech. G1 ≥80% first-pass critical target, ≥95% completed after repair, ≥80% all-attempt post-repair slot EM and ≥80% completion of valid non-withdrawn scripted tasks, zero silent wrong critical commits; if fail, simplify guided speech and rerun, disclose unsupported claims; no false demo. G3 exploratory comparison, no claim causal impact. G4 all invariant and privacy checks. G5 real end-to-end plus save/export, G6 submission. NFRs and FR trace in 01, release test matrix 04. No tests have run or dataset/model downloaded in this document stage.

## 10. Normative speech/evaluation freeze (v1.1)

Use desktop **branded Google Chrome stable** as reference, not bundled Playwright Chromium. Record actual OS/browser, permission, input/output devices, locale, provider status and voice names. Chrome Android is secondary only over same-phone localhost or trusted HTTPS; a phone cannot use laptop localhost and arbitrary HTTP LAN address is not a valid mic/crypto target. No need to deploy a server for this test; omit Android claim if no HTTPS setup. Firefox/Safari manual/sample compatibility only until tested. No mandatory `processLocally`, language-pack installation, Whisper runtime or cloud account; local model is a future reviewed alternative, not a deadline-critical fallback. On-device support is feature/locale dependent.

Half-duplex port: STARTING→LISTENING→DRAINING→PROCESSING; TTS only after ASR end confirmed, and next mic only after synthesis completes/cancels and idle confirmed. For every live turn create a fresh recognition object, set selected lang, continuous=false, interimResults=true, maxAlternatives=1. `onstart` indicates recognition service started, audio indicator uses `onaudiostart` if emitted (otherwise “recognition active”, not verified recording). Retain stable final fragments keyed by result index; one emit at `onend`, if final exists and token current. `finish` calls stop and waits at most 3 s; cancel invalidates first then aborts, no parsing from cancelled token. Start timeout 5 s; listen maximum 15 s; no-speech heuristic 5 s only if no speech/interim callback, not acoustic measurement. If end/cancel never arrives within drain timeout, fail the attempt and disable that adapter for session until explicit restart; never assume microphone idle or auto-restart. TTS error/end token checked, 30 s watchdog, no invisible or interrupted readback accepted; if output fails, user explicitly chooses TEXT presentation, recorded as such. Stop/hide/handover/repeat disposes pending timers/listeners; no resume automatically.

Provider notice covers possible remote audio recognition **and text sent for synthesis**. `getVoices()` may return empty initially; allow bounded 2 s load (retry via gesture), select exact locale or matching language; no silent wrong language fallback. Prefer available localService voices; report actual selected value, do not assume private. A valid speech turn from provider callback is LIVE_ASR, sample always SAMPLE, typed free text TEXT, field UI MANUAL; role-level input source and readback mode independent. Manual/text never masquerades as live. Do not record audio for waveform or testing by default; no test audio required for release.

Critical benchmark denominator: freeze manifest before run with case IDs, expected action, gold slots (rate amount + unit, duration, proposed advance status/amount, start/due date where present), expected completion, allowed safe clarification and input locale. 40 attempted live utterances; 12 hi-IN, 12 en-IN, 16 mixed (locale selected, not autodetected). Each utterance counts once; repairs linked not counted as extra first-pass attempts. Report per locale and combined. Critical slot denominators exclude only slots not elicited by fixture, not recognition failure. At least 4 material-check/decision/refusal dialogues in the live runs, plus one real full shared conversation with two actual participants; manual click is allowed for procedural consent/save, but proposal, mismatch, correction/counter-offer and both final decisions should be LIVE_ASR with TTS in that reference conversation. Guided short utterances acceptable. Any fallback in a material turn changes source summary. First-pass ≥80%, completed post-repair ≥95%, all-attempt post-repair ≥80%, valid task completion ≥80%, zero silent wrong critical commitment; safety and actual end-to-end gate never waived. Two speakers are exploratory only. If benchmark cannot meet threshold, record failure and narrow language/utterance coverage with explicit lead approval and retest; no fabricated success.

Fix deterministic oracle ambiguity before fixture freeze: Z04 preserve “Suresh ji” unless reviewed honorific alias rule explicitly maps it; do not fuzzy merge; Z28/Z33 specify a confirmed same-week anchor and absolute new date or a separate ambiguity variant; Z29 only parse under rate-correction context with explicit unit readback; Z56/58/59/60 are controller tests, not parser EM; split remains 30 dev / 30 exposed fixed holdout, 50 P0 / 10 deferred P1. New regression cases (not included in 60 counts): final fragments repeated and revised interim, end without final, final then cancel, stop-with-result vs cancel, TTS interrupted, absent/constant confidence, no-op correction, same role retry, conditional assent, saved-personal fork, and cross-origin crypto unavailable. Report 60 seed cases and additional cases separately; never claim blinded holdout or model generalization.



---

## Appendix B — Requirements and test traceability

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



---

## Independently executable Claude Code prompt — Phase 05

```text
You are the senior engineer implementing only Zubaan Phase 05: Evaluation & Benchmarking.

Read this entire Markdown, all embedded normative appendices and the actual Phase 04 handoff. Read approved architecture v1.1 in docs/architecture if present. If source is unavailable, use the embedded exact contracts, report missing cross-check, and do not invent additional requirements. Inspect current repo files and exported types before modifying. The product is approved; do not reopen idea selection. Work from the reviewed predecessor commit on test/phase-05-evaluation-benchmarking. If the prerequisite is not implemented or a mandatory gate is blocked, record the blocker and do not pretend completion.

Goal for this phase: Freeze exact synthetic and live manifests, run actual production-code evaluation, 40 genuine speech attempts and full two-participant conversation, report measured outcomes and failures. Execute baseline/ablation only if time permits; mark not run. Do not invent results, count simulated input as speech, train models or add features.

Implement the named file-level changes in the specified task order, using existing types and single controller, pinned packages, exact schemas, runtime guards, typed results, accessibility and test oracles. Do not create alternative app, separate mock domain, unauthorized dependency or fake success path. The source of truth is the freeze addenda, then approved contracts, then phase-specific details. Resolve path/name differences by mapping existing exports, and stop for lead review if semantic contracts conflict. Keep P1 interactive ledger, authentication, remote access, government systems and paid providers out. Never collect real worker data, store raw audio, imply legal enforceability or verified identities, or label SAMPLE/TEXT/MANUAL as live. Preserve keyless docker compose up --build and canonical localhost:8080; host speech depends on browser/OS/provider, not container health.

Follow the phase-specific tasks, tests and verification commands. Write focused unit/integration/E2E tests with deterministic fake adapters and real IDB/crypto as specified. Execute commands, report actual exit codes, failures and observed results. Manual microphone, participant, public clone, external asset and reviewer tasks require real human action or verified access; mark pending/not run if unavailable, never fabricate. Preserve prior tests and document actual coverage; block silent wrong critical commitments, stale approvals and unsafe behavior. No broad scope changes or unapproved environment variables.

Use meaningful Conventional Commits, explicit staged diffs, peer PR review and squash-merge only after actual authorization. Do not force push, submit, publish or tag without lead approval. Follow rollback instructions. Complete docs/implementation/PHASE_05_HANDOFF.md with actual commit/status, changed files, contracts, tests, evidence, limitations, blockers, review/merge status and next prerequisites. Return a concise implementation report distinguishing done, failed, not run and deferred. Stop after this phase. Do not start Phase 06 or any unrelated work.
```
