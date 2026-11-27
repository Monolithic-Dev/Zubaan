# ZUBAAN — PHASE 03: Multilingual Voice Intelligence

**Document baseline:** approved Architecture Freeze v1.1 | **Team:** Code Blooded | **Track:** Livelihoods and small businesses | **Status:** implementation specification, not executed software.

**Predecessor:** Phase 02 completed and reviewed. **Branch:** `feat/phase-03-multilingual-voice-intelligence`. **Scope trace:** T-03/04 preliminary full-flow/05/05a/06/07/08/10/11/11a/14/14a.

This standalone phase document includes normative contracts, precise tasks, test oracles, release boundaries and a complete Claude Code prompt. Read all sections and appendices before implementation. It assumes the preceding phase repository exists, not a blank repo. The phase plan is approved for documentation; execution and merge remain subject to actual gate evidence. The optional payment lifecycle is deliberately deferred by the approved freeze; it is not missing from the product roadmap.

## 1. Objective, prerequisites and boundary

Deliver the full live voice-first vertical slice on top of P02's exact domain engine, replacing none of its guards. This phase implements bounded Hindi/English/Hinglish recognition and semantic interpretation, guided slot repair, read-back, teach-back, targeted counter-offer and distinct fresh role decisions. Actual ASR/TTS through P01 ports. All four input sources feed the same domain validation. Preserve P02 manual/sample path and its actual persisted record. No custom ASR model training, LLM, remote API, telephony or additional language claims. Do not modify persistence schema, revision types or hash algorithm. P04 adds full export verifier/security regression, not authorization after the fact.

Prerequisite P02 handoff + verified deterministic save/reload, P01 real provider gate evidence; if gate failed no claim live ready. Two-person schedule target 7–10 person-hours, split PV controller/prompts and SR parser/fixtures; merge contracts early. If constrained, shorten utterances and guide single slots; never silently reduce live requirement or turn/sample labels. Review actual phase 01 provider behavior on host Chrome. Preserve all Phase 01 timing/resource constraints. Check actual browser audio before implementation integration, not CI fake.

## 2. File-level plan

| File | Change / owner | Responsibility |
|---|---|---|
| `src/nlp/normalize.ts` | add SR | Unicode normalization, span tokens, rejection bounds |
| `src/nlp/lexicon.ts` | add SR/PV | reviewed Hindi/English/romanized words, scale, marker, weekday, command tables |
| `src/nlp/numbers.ts` | add SR | exact integer/rupee parsing and ambiguity candidates |
| `src/nlp/dates.ts` | add SR | explicit date/relative date candidate with fixed reference; reuse P02 Gregorian helpers |
| `src/nlp/extract.ts` | add SR | pure contextual candidate extraction, no side effects |
| `src/dialogue/{policy,prompts,comprehension}.ts` | extend PV | ordered slots, localized speech generation, typed answer compare and repair |
| `src/voice/turnManager.ts` | extend PV | reuse P01 lifecycle as shared turn coordinator with exclusive owner; preflight stays functional |
| `src/app/sessionController.ts` | extend PV | bind voice events, semantic candidate application and current effect tokens; live, text, sample route same parser |
| `src/voice/types.ts` | reuse | no enum changes; P01 port events preserved |
| `src/domain/reducer.ts` | minimal extension SR | typed candidate->existing commands; never parser directly edits state |
| `src/ui/{Conversation,Review,ErrorNotice}.tsx` | extend PV | mic, finish, cancel, partial transcript, actual spoken state, explicit fallback |
| `src/i18n/{hi-IN,en-IN}.ts` | extend PV | aligned keys, Hindi native-script speech, localized values |
| `tests/unit/{normalize,numbers,dates,extract,policy,comprehension}.test.ts` | add/extend | supported and hostile fixtures |
| `tests/integration/{voice-dialogue,sessionController}.test.ts` | add/extend | callback timing, one semantic dispatch, review gates |
| `tests/e2e/{voice-fallback,vertical-slice,live-contract}.spec.ts` | extend/add | injected fake only; real Chrome separately |
| `tests/fixtures/phase03-dev.json` | add | development cases Z01–Z60 restricted to D/P0 and controller fixtures as per Appendix B |
| `docs/evaluation/phase-03-live-smoke.md` | add | actual two-role live run, locale/device/caveats, no audio |
| `docs/implementation/PHASE_03_HANDOFF.md` | add | interfaces, rules coverage, results, limitations |

No mandatory dependency change. Keep npm/Compose contracts. Optional local models and future LLM described only as interface possibilities; no env keys, no API requests, no model download. Browser speech is a provider dependency; no guarantee offline.

## 3. Parser API and data contract

Use frozen `Candidate`, `AnswerCandidate`, `Intent`, `InputEvent`, `TurnContext` definitions (Appendix A); add to one authoritative file if not present in P02. Do not create another Terms/Source. Public APIs:

```ts
export type Token = {raw:string; normalized:string; start:number; end:number};
export type ParsedSpan<T> = {value:T; start:number; end:number};
export type ParseValue<T> = {status:'MATCH';value:T;span:ParsedSpan<T>}
 | {status:'AMBIGUOUS'|'UNSUPPORTED'|'MISSING';reason:string};
export function normalize(text:string): Result<{normalized:string;tokens:Token[]}>;
export function parseMoney(tokens:readonly Token[], expectedUnit:'RUPEES'): ParseValue<number>;
export function parseWholeDays(tokens:readonly Token[]): ParseValue<number>;
export function parseDateCandidate(tokens:readonly Token[], referenceDate:DateISO, anchor:DateISO|null): ParseValue<DateISO>;
export function extract(input:InputEvent,draft:Readonly<Partial<Terms>>,context:TurnContext):Candidate;
export function evaluateCheck(checkKey:'RATE_UNIT'|'ADVANCE_STATUS'|'DUE_DATE',answer:AnswerCandidate|undefined,terms:Terms):'MATCH'|'MISMATCH'|'UNKNOWN';
```

Token offsets refer to normalized UTF-16 string (explicitly no claim of original alignment); raw token as normalized slice before case folding; no offset/log persistence. Raw `InputEvent` is ephemeral. Reject >500 Unicode code points before processing; strip only allowed whitespace; reject control characters/invalid Unicode; NFC first, convert Devanagari ०१२३४५६७८९ and Arabic-Indic digits only via explicit mapping, normalize common curly quotes/dashes, lowercase Latin case, preserve negation and amount separators. No stripping arbitrary words, HTML interpretation, transliteration by guessing, or global replacement of number words inside names. Split tokens with Unicode-aware regex, recognize numeric grouped strings as a unit and dates; bound token count ≤500. Longest phrase lexical match for number/date markers; preserve original alias/label casing where possible. No fuzzy merging names; ask if unclear. Currency and unit are not fabricated. Candidate patch lists exactly explicit fields, fieldSources same input source for supplied keys; validated inferred date or confirmed fixed currency tagged according to input. No mutation of draft; controller verifies context before parser and before commit. `isFinal:false` never reaches parser state; returns harmless UNKNOWN if direct unit invocation. Missing and ambiguous arrays sorted lexically, no duplicates, READY only when intent actionable and its needed fields valid; for incomplete proposal candidate CLARIFY with extracted safe fields, not saved revision. Candidate reason uses finite message codes from frozen spec, not raw transcript. Domain still validates every proposed field and complete revision.

### 3.1 Numerical normalization and financial semantics

Implement dictionary for English zero–nineteen/tens and reviewed Hindi 0–99 native forms plus exact romanized variants; use explicitly reviewed dictionary, never compositional guessing for irregular Hindi numbers. At minimum all gold development terms: zero/shunya/शून्य, ek/do/teen/chaar/paanch/chhe/saat/aath/nau/das, bees, pachaas, sau, hazaar, lakh and their reviewed spelling variants; digit forms. If no speaker can verify extended list, flag unsupported and use guided digits, report release blocker if gold required. Numeric grouping validation: no commas or Western `1,234,567` or Indian `12,34,567`; reject malformed grouping; decimal max 2 digits; no +/- exponent. Convert paise via integer part*100+right-padded fractional digits, safe integer and range check; do not multiply a floating rupee. Whole days integer only; no fractional/dedh days. Support scale groups descending (coefficient*scale+remainder), `dedh sau=150`, `dhai hazaar=2500`, exact `saat sau=700`, `seven hundred fifty=750`; avoid unsupported fractions without explicit scale, double scales or conflicting amounts. `saat` with no explicit context is not 700; bare rate slot may produce candidate ₹7 only with explicit rupee/unit readback, never auto-infer multiplier. `700 or 900` ambiguity. Rates daily only; per hour/piece or total unsupported. Explicit no advance→0; actual received (`mil gaya`, `received`) is not proposed and no P0 ledger event. Clarify proposed vs actual; never subtract ₹500 from earned wage in P0. No legal wage-floor assumptions.

### 3.2 Dates and corrections

Use `parseDateISO`, `addCalendarDays` from P02; month aliases explicit, English/Hindi Gregorian. Fixed demo anchor `2026-11-27`, no implicit system timezone. Explicit year preferred, missing year only if exactly one in allowed horizon; all relative interpretations need absolute read-back, `kal/parso` ask absolute unless explicit supported future marker and then still confirm. Weekday alone asks absolute if ambiguous; “Saturday not Sunday” only propose adjacent Dec12 if current due Dec13 and same-week anchor explicit; otherwise ask absolute. No `Date.parse` on free text. Check start/last/due and horizon via validator. Correction grammar: old→new patterns `X nahi Y`, `Y not X`, `not X, Y`, “instead”, “actually”; context determines field; old mismatch with current asks clarify, multiple numbers without marker asks. Preview exact diff, no edit until separate PATCH_REVIEW approval. `haan agar Saturday...` conditional candidate counter-offer; never accept. Counter-offer can be rejected/cancelled without change. Preserve no-op rule and accepted unchanged role history from P02.

### 3.3 Example request and response

`extract` called with fresh PROPOSAL SAMPLE context, empty draft, text `Raju, Suresh ji, painting, 3 days from 7 December 2026, 700 rupees per day, 500 advance, pay by 13 December 2026` → typed candidate with only unambiguously labelled fields; if alias role unspecified ask `workerAlias`/`hirerAlias` rather than assume order; explicit fixture may label both roles. For canonical supported labelled proposal expect:

```json
{"intent":"PROPOSE","patch":{"workerAlias":"Raju","hirerAlias":"Suresh ji","workLabel":"painting","startDate":"2026-12-07","plannedDays":3,"dailyRatePaise":70000,"rateUnit":"DAY","currency":"INR","proposedAdvancePaise":50000,"paymentDueDate":"2026-12-13"},"fieldSources":{"workerAlias":"SAMPLE","hirerAlias":"SAMPLE","workLabel":"SAMPLE","startDate":"SAMPLE","plannedDays":"SAMPLE","dailyRatePaise":"SAMPLE","rateUnit":"SAMPLE","currency":"SAMPLE","proposedAdvancePaise":"SAMPLE","paymentDueDate":"SAMPLE"},"missing":[],"ambiguous":[],"status":"READY","source":"SAMPLE","reason":null}
```

CHECK `700 total` → CHECK_ANSWER, patch `{}`, answer `{amountPaise:70000,unit:'TOTAL'}`, compare MISMATCH; CHECK `700` → UNKNOWN; `700 per day` → MATCH only, no assent. DECISION `haan agar 900 roz` → COUNTER_OFFER with rate patch 90000 and explicit review; pure `haan` in DECISION → CONFIRM candidate only, domain independently checks context. `haan` in PROPOSAL → UNKNOWN; `yes` in PATCH_REVIEW confirms exact preview only, not final role. In P0 EVENT intent unsupported, no payment data. Explicit commands STOP/HELP/REPEAT precedence only whole command, not substring in arbitrary label. Decline separate and safe even if voice unavailable. Queries display/speak existing deterministic terms only.

## 4. Voice lifecycle integration and dependency contracts

Use exact `AsrAdapter`, `TtsAdapter`, `InputEvent`, `TurnContext`, `EffectToken` from P01 (embedded Appendix C); do not alter signatures. `createSessionController` owns one active current session and role, coordinates exclusive ASR/TTS via reused turnManager; at most one active recognition instance across home/preflight/conversation. On route exit dispose and release or quarantine. No second independent microphone instance. User gesture creates turn, verified current role MIC consent, current secure context, available provider, no active resources. Role change/locale change/cancel/hide/repeat increments generation, invalidates before abort/cancel; active unfinished review delivery invalidated, accepted historical terminal decisions remain if same revision. Use P01 `start/stop/abort`, collect final fragments by index at `onend`, emit exactly one FINAL semantic event and wait ENDED/confirmed idle before TTS. Interim display only, never parse or store. STARTING 5s, max listening 15s, silence 5s only if no speech/interim, DRAINING 3s, TTS 30s, voices load 2s, max two failed attempts per expected action. Clear timers at every terminal event. `finish` stops and drains; cancel aborts, no final consumption. If no end after drain timeout, quarantine for session, allow labelled fallback without new speech, require explicit restart/refresh if cannot confirm idle. Do not auto-listen after TTS or background resume. No MediaRecorder/mic for waveform; `onaudiostart` only if emitted; otherwise recognition active not raw audio proof.

TTS `speak(text,locale,token)` takes plain text reviewed prompt, selected voice matches exact locale or language; prefer localService, no silent wrong-language voice; TTS remote text disclosure before action. Bind current readbackId to completed current utterance token; error/interruption not delivered, explicit TEXT presentation path required. UI cannot dispatch READBACK_PRESENTED from animation/timeout. Distinct CHECK then DECISION turns. At every async step compare all token fields against current owner state; hash/save tokens from P02 still fenced. Never use stale closures capturing revision. Async callbacks cannot write directly or set accepted state. No network/provider secret, no auth service. Confidence score null/outside [0,1] invalid→unknown; use heuristic <.6 only for provider meaningful numeric score after preflight, constant/unvalidated zero unknown; at most one retry then fallback. Log only flags/counters, never raw text/audio. Unknown language ask supported locale, no claims auto code-switch detection; one locale selected per turn; parser supports mixed transcript subset.

## 5. Conversation policy and localized prompts

`nextPrompt(state):{key:string;locale:Locale;text:string;expected:Expected;expectedField:keyof Terms|null;checkKey:...}` pure, controller delivers after gesture. Ordered missing fields: worker alias, hirer alias, work label, start date, days, rate+unit+currency, proposed advance, due date. Prefer one question per turn, no multi-slot guesses. Use localized dictionary keys, no LLM-generated legal advice. All material readback includes absolute date, rate unit, planned days, planned total, proposed advance explicitly not received, due date; numbers use Intl display for INR but speak known phrase e.g. “सात सौ रुपये प्रति दिन” or numeric TTS verified by speakers. Native Devanagari TTS, Romanized hints optional display; do not use Roman-only Hindi voice text. `hi-IN` locale selected per participant, no cross-device identity. Same canonical material terms across translation; unfamiliar work label repeat as entered, do not mistranslate. TTS unavailable explicit text/help; can't pass live gate with text only.

| Context | English prompt | Hindi prompt (verify pronunciation in P05) |
|---|---|---|
| Consent | This demo uses fictional details. Browser speech may send audio or text to a provider. Choose whether to speak. | यह डेमो काल्पनिक जानकारी के लिए है। ब्राउज़र आवाज़ या टेक्स्ट सेवा को भेज सकता है। बोलना आपकी पसंद है। |
| Rate | How much per day, in rupees? | एक दिन के कितने रुपये तय हैं? |
| Advance | Is an advance proposed? How much, or zero? | कितनी अग्रिम राशि तय है, या शून्य? यह मिली हुई रकम नहीं है। |
| Check | Tell me the amount for one full day, not all days. | पूरे एक दिन की रकम बताइए, सभी दिनों की नहीं। |
| Mismatch | Maybe I was unclear. 700 rupees per day, 3 days would total 2100. Please say the daily rate again. | शायद मेरी बात साफ़ नहीं थी। सात सौ रुपये प्रतिदिन, तीन दिन में इक्कीस सौ रुपये। एक दिन की दर फिर बताइए। |
| Decision | Do you accept these exact terms, decline, or want a change? | क्या आप इन्हीं शर्तों को मानते हैं, मना करते हैं, या बदलाव चाहते हैं? |
| Patch | Payment date changes from 13 December to 12 December; other terms unchanged. Confirm this change? | भुगतान की तारीख तेरह दिसंबर से बारह दिसंबर होगी। बाकी शर्तें वही हैं। यह बदलाव ठीक है? |
| Refusal | You can stop, discard, or review your own account again if safe. | आप रुक सकते हैं, मिटा सकते हैं, या सुरक्षित होने पर अपना विवरण फिर देख सकते हैं। |

Canonical real reference conversation: worker states bounded Hinglish proposal with explicitly labelled roles, missing dates asked; complete v1 → worker read-back personal confirmation → worker shared opt-in, hirer handover and opt-in → hirer hears same terms, answers 700 total (misunderstanding), repair asks daily rate, correct answer; either role proposes Dec12 instead of Dec13, patch preview, explicit change approval, v2 new digest, both roles fresh read-back and explicit unit check, each separate voice decision; worker deliberate save; actual reload verifies saved v2. Procedural consent/save/handover can be click; proposal/mismatch/correction/counter-offer/both final decisions real LIVE_ASR + TTS to meet gate. Optional guide short single-slot utterances. Personal route remains available after decline, P02 fork guard. No automation that says yes for either participant. No claim actual legal assent or authentication.

## 6. Execution order and tests

1. Freeze development lexicon and P02 context signatures; implement normalization, money/date parsing and unit tests, then extract candidate types. Use only D/P0 fixtures for tuning; P05 fixed heldout separate. Do not touch ledger cases.
2. Implement policy, material checks and prompt catalog; verify unit/conditional semantics independently. Review Hindi copy with speaker; note unverified text.
3. Reuse provider lifecycle in controller, replace manual/sample bypass with same typed candidate pipeline where applicable. Manual typed field values still directly validated; provenance MANUAL; do not masquerade as parser. Add stale ASR/TTS/reducer effect tests before UI.
4. Wire controls to actual microphone and prompt playback, explicit fallback. Verify source summary persists correctly. Keep sample route and prior deterministic E2E.
5. Run real host Chrome canonical flow on Docker origin, record actual source/device/provider/locale/failed attempts, not raw speech. Fix blocking errors, no fabricated successful demo. If speech gate fails, lead decision and explicit retest required.

| Test / trace | Required oracle |
|---|---|
| P03-01 T-06 | digits, Indian grouping, Devanagari, scale phrases exact paise; invalid/overflow rejected |
| P03-02 T-06 | relative ambiguity, leap/date bounds, same-week anchor, due-before-end clarification |
| P03-03 T-06 | labelled roles, missing fields, ambiguous amount, unsupported units, actual advance not proposed |
| P03-04 T-07 | field-specific correction only, preview cancel no mutation, conditional yes not assent |
| P03-05 T-08 | TOTAL/missing unit mismatch/unknown; explicit DAY + amount match; CHECK not ACCEPT |
| P03-06 T-11 | `haan` proposal/patch/check contexts never shared accept; stale revision fails |
| P03-07 T-05/05a | duplicate fragments/end, cancelled final, finish vs abort, out-of-order callback, no overlapping resources |
| P03-08 T-14 | timeout, permission, no speech, network, absent voices, bounded retry, explicit fallback |
| P03-09 T-11a | TTS interrupted/missing cannot establish readback; explicit TEXT allowed and labelled |
| P03-10 T-10 | handover and locale changes current owner, consent per role; no automatic restart |
| P03-11 T-09a | decline after counter-offer then fork personal, no shared history; no auto save |
| P03-12 T-12 | real browser deterministic E2E with persisted revision and source MIXED as needed |
| P03-13 T-15 | >500 chars, hostile text, unknown source, no transcript storage/log |
| P03-14 T-04/16a | actual two-person live smoke on Chrome/Docker, audible localized readback and both LIVE_ASR decisions; record actual pass/fail |

Tests fake adapters only for automated assertions; real speech test manual. Don't retitle fake Chromium as Chrome. Measure parse p95 local target 250ms in reference setup but no claimed result. P05 full 40 attempts and synthetic manifest still pending. Preserve phase 1 and 2 regression suites. DoD: actual integrated real voice workflow demonstrated or explicit blocking failure, keyless deterministic path still complete; all critical guards and no silent wrong commit; exact source labels, no ledger, no invented claims. Handoff records parser supported subset and lexicon version, development fixtures, active port ownership, test counts and actual live evidence, remaining risks and P04 export/security interfaces. Do not proceed if real core fails without lead decision.

### 7. Controller binding extension

Extend P02 controller API, not a new instance: `beginMic():Result<void>`, `finishMic():void`, `cancelVoice():void`, `submitText(text:string):Result<void>`, `playReadback():Promise<Result<void>>`, `selectLocale(locale:Locale):Result<void>`, `repeat():Result<void>`. `beginMic` creates context with LIVE_ASR only through real adapter; `submitText` creates TEXT; `runSample` SAMPLE; manual field/check/decision MANUAL. `playReadback` captures revision/role and effect token; on actual completion dispatch readback delivery with fresh readbackId and TTS mode; if unavailable offer explicit `confirmReadback` TEXT presentation. All semantic returns are candidates, not raw mutation. `cancelVoice` invalidates current generation before stopping; keeps stable stage/terms, re-review incomplete current role if required. Role/locale changes invalidate pending callbacks and current unfinished review; do not change revision simply due to language. Source summary includes each field, decision/check and revision input, not procedural consent taps. Clear ephemeral input after parse and on cancellation.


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

Branch `feat/phase-03-multilingual-voice-intelligence` from reviewed predecessor main. Suggested ordered commits:

- `feat(nlp): normalize bilingual numeric and date expressions`
- `feat(nlp): extract contextual proposals and exact field amendments`
- `feat(dialogue): add rate-unit teach-back and repair prompts`
- `feat(voice): integrate guarded ASR and TTS with agreement controller`
- `test(voice): verify stale turns, fallback and live-source boundaries`
- `docs(handoff): record real voice smoke and language limitations`

Review scope trace T-03/04 preliminary full-flow/05/05a/06/07/08/10/11/11a/14/14a. Require the phase-specific minimum test matrix, predecessor regressions and actual verification output. Do not merge an unresolved critical blocker. Record the squash commit and update `docs/implementation/PHASE_03_HANDOFF.md`; no automatic next phase.


---

## Appendix A — Frozen candidate and local API contract

The following is reproduced from the approved v1.1 source (or explicitly named Phase 01 contract) for independent execution. Original section numbering is retained; apply the normative freeze clarifications where older prose differs. It is not a request to implement excluded or future modules.

## 6. API / interface contracts

### 6.1 HTTP surface actually shipped

| Method/path | Contract | Expected status |
|---|---|---|
| GET `/` | HTML bootstrap, no secrets, home and help; cache revalidate | 200 |
| GET `/assets/*` | build fingerprinted static CSS/JS; immutable cache | 200 or 404 |
| GET `/healthz` | static text `ok\n`; no model or DB probes | 200 |
| Others | no mutation/API endpoints, `/api/*` returns 404, unknown methods blocked | 404/405 |

No JWT, CORS API, database passwords or actual auth service. `/healthz` measures static availability only. Separate voice capability indicator probes browser availability, permission, locale voices and runtime errors. F-02 remote HTTP API contract sketch (NOT to implement): authenticated `/v1/records`, `/v1/records/{id}/revisions`, `/v1/records/{id}/decisions`, `/v1/events/{id}/reviews`; server verifies membership, scoped capability, expected revision/ETag and idempotency token; return 409 stale, 403 unauthorized, 422 invalid, no voice identity inference. Full OpenAPI required only with approved future architecture, not a fake current API.

### 6.2 Local service interface and error envelope

```ts
type ErrCode = 'INVALID_INPUT'|'UNSUPPORTED_TERMS'|'MISSING_FIELD'|'AMBIGUOUS'|
 'NO_CONSENT'|'WRONG_ROLE'|'STALE_TURN'|'STALE_REVISION'|'INVALID_STATE'|
 'NEEDS_READBACK'|'NEEDS_CHECK'|'CONFLICT'|'DUPLICATE'|'RESET_OCCURRED'|
 'STORAGE_UNAVAILABLE'|'LIMIT_EXCEEDED'|'INTEGRITY_FAILED'|'UNSUPPORTED'|
 'PERMISSION_DENIED'|'NETWORK'|'NO_SPEECH'|'TIMEOUT'|'TTS_UNAVAILABLE'|'ABORTED';
type Result<T> = {ok:true; value:T}|{ok:false; code:ErrCode; messageKey:string;
  retryable:boolean; field?:keyof Terms};
type TurnContext = {sessionId:UUID; generation:number; turnId:UUID; role:Role; locale:Locale;
  revisionId:UUID|null; revisionDigest:Digest|null; expected:Expected; source:Source;
  expectedField:keyof Terms|null; checkKey:'RATE_UNIT'|'ADVANCE_STATUS'|'DUE_DATE'|null;
  eventId:UUID|null; eventDigest:Digest|null; referenceDate:DateISO};
type Expected = 'PROPOSAL'|'SLOT'|'PATCH_REVIEW'|'PERSONAL_CONFIRM'|'CHECK'|'DECISION'|'EVENT'|'EVENT_REVIEW'; // READBACK is a delivery effect, not input
type InputEvent = {context:TurnContext; text:string; confidence:number|null; isFinal:boolean};
type Intent = 'PROPOSE'|'FILL_SLOT'|'CORRECT'|'COUNTER_OFFER'|'CONFIRM'|'DECLINE'|
 'CHECK_ANSWER'|'QUERY'|'REPEAT'|'HELP'|'STOP'|'REPORT_WORK'|'REPORT_PAYMENT'|
 'ACK_EVENT'|'DISPUTE_EVENT'|'UNKNOWN';
type AnswerCandidate = {amountPaise?:number; unit?:'DAY'|'TOTAL'; date?:DateISO;
 advanceStatus?:'PROPOSED'|'RECEIVED'};
type EventCandidate = {kind:'WORK';workDates:DateISO[]}|
 {kind:'ADVANCE'|'PAYMENT';amountPaise:number;paymentDate:DateISO;direction:'HIRER_TO_WORKER'}|
 {kind:'DISPUTE';reasonCode:'NOT_RECEIVED'|'WRONG_AMOUNT'|'WRONG_DATE'|'OTHER';counterAmountPaise:number|null};
type Candidate = {intent:Intent; patch:Partial<Terms>; fieldSources:Partial<Record<keyof Terms,Source>>; missing:(keyof Terms)[];
  ambiguous:(keyof Terms)[]; status:'READY'|'CLARIFY'|'UNSUPPORTED'; source:Source;
  reason:string|null; answer?:AnswerCandidate; event?:EventCandidate}; // ephemeral candidate, never a write
```

Expected state and role never read from transcript text; provided by controller. Limit one turn input to 500 Unicode chars after final transcript; raw input discarded after parsing, no logging. `confidence` 0–1 or null; invalid provider value becomes null. All service calls return typed result or catch unexpected failures at controller boundary (show generic retry). UI cannot set internal accepted state directly.

| API (local interface) | Inputs → result | Guards / side effects |
|---|---|---|
| `startSession(clock, locale, epoch)` | → session | In-memory only, worker active, synthetic notice |
| `grantConsent(session, role, scope, turnId)` | → consent | explicit current opt-in, no mic if absent |
| `beginTurn(session, expected)` | → TurnContext | fresh UUID; role, rev/digest, locale from state; one active turn |
| `asr.start(ctx,onEvent)` / `asr.stop()` / `abort()` | interim/final/error callbacks | capability + consent + no TTS; epoch fence; final once |
| `tts.speak(text,locale,token)` / `cancel()` | Promise result | stop ASR and await/reconcile end; bounded timeout |
| `extract(input, draft, context)` | → Candidate | pure; final only; no mutation; 03 rules |
| `validateTerms(partial, referenceDate)` | → Terms or errors | complete strict schema, absolute dates, unit/bounds |
| `previewPatch(state,candidate)` | → diff | explicit allowlist; preserve other fields |
| `commitRevision(state,patch,turnId,clock)` | → next state | confirmed patch, full validation, create digest outside store; invalidates approvals |
| `recordReadback(state,revisionId,readbackId,role,readbackMode)` | → next state | current revision, prompt presented, TTS success or explicit manual mode; no assent |
| `recordCheck(state,input,expectedQuestion)` | → next state | current turn, compare typed values/unit; mismatch→repair |
| `decide(state,role,revId,digest,turnId,outcome)` | → next state | explicit current review, consent, match and readback for ACCEPT; decline always allowed in active role review |
| `confirmPersonalReadback(state,role,revId,digest,turnId)` | → next state | worker only, explicit current readback response; record PersonalReview, not mutual assent |
| `savePersonal(state,consent)` / `saveShared(state,consent)` | → RecordCandidate | worker deliberate safe save; complete branch-specific invariants |
| `repo.save(candidate:RecordCandidate,expectedVersion,epoch,commandId)` | → saved aggregate | atomic CAS above, no actual save claim before commit |
| `repo.get/list/delete/reset` | → result | validate returned records; delete epoch and CAS; reset all |
| `makeExport(savedRecord)` / `verifyExport(json,expectedDigest?)` | → preview / verification | stable format; no persistence/import; external expected digest needed for retained-copy claim |
| `reportEvent` / `reviewEvent` / `projectLedger` | → aggregate candidate / projection | P1 only, exact current accepted terms and event digest; atomic save |

### 6.3 State machine and sequence (core)

Conversation state in memory; persistent status derived from aggregate/path, not a mutable UI flag. Separate orthogonal voice state IDLE/SPEAKING/LISTENING/PROCESSING/ERROR. State changes must obey both. Each live or manual input consumes a turn; next question requires new turn UUID. Two review decisions must be separate role turns; no background ASR accepted. `Repeat` cancels current turn and creates fresh turn without changing terms. `Stop` cancels all effects; offer discard/save eligible personal only. Do not restore active consent on reload.

```mermaid
stateDiagram-v2
  [*] --> Consent
  Consent --> Draft: voluntary input choice
  Draft --> Clarifying: missing / ambiguous
  Clarifying --> Draft: answer
  Draft --> Readback: complete valid terms
  Readback --> Draft: correction confirmed
  Readback --> PersonalReady: worker confirms own account
  PersonalReady --> PersonalSaved: explicit save succeeds
  PersonalReady --> Reviewing: worker opts in / hirer opts in before own turn
  Reviewing --> Repairing: check mismatch
  Repairing --> Reviewing: repeat readback and check
  Reviewing --> PatchPreview: counter-offer
  PatchPreview --> Reviewing: confirm new revision / invalidate
  PatchPreview --> Reviewing: cancel before first accept
  PatchPreview --> OneAccepted: cancel after first accept
  PatchPreview --> BothAccepted: cancel after both accept
  Reviewing --> OneAccepted: first current role accept
  OneAccepted --> PatchPreview: amendment
  OneAccepted --> BothAccepted: second current role accept
  BothAccepted --> SharedSaved: explicit save succeeds
  BothAccepted --> PatchPreview: before save, change
  Reviewing --> Readback: decline / fork worker account
  OneAccepted --> Readback: decline / fork worker account
  Repairing --> Readback: unresolved / fork worker account
  Consent --> Discarded: exit
  Draft --> Discarded: exit
  PersonalReady --> Discarded: discard
  Reviewing --> Discarded: discard
  BothAccepted --> Discarded: discard
  SharedSaved --> [*]
  PersonalSaved --> [*]
  Discarded --> [*]
```

| Transition guard | Required behavior |
|---|---|
| DRAFT → READBACK | Complete valid draft; initial revision generated; no saved state |
| READBACK → PERSONAL_READY | Worker confirms displayed/spoken exact revision; no counterpart label |
| REVIEWING → REPAIRING | Missing/unknown/mismatch answer; cannot accept; short retry then alternate path |
| REVIEWING → PATCH_PREVIEW | Candidate diff explicit; cancel any active review turn |
| PATCH_PREVIEW → REVIEWING | Confirm material edit, new immutable revision; fresh readback/check/consents (shared scope consent stays unless withdrawn); prior decisions historical |
| REVIEWING → ONE_ACCEPTED | Correct role/readback/check, explicit unconditional accept, current revision/digest/turn |
| ONE_ACCEPTED → BOTH_ACCEPTED | Other role, same current revision/digest, separate review with readback/check; no decline |
| ANY review → personal/discard | Voluntary refusal; no auto-save; if returning personal account reconfirm own terms |
| BOTH_ACCEPTED → SHARED_SAVED | explicit save consent; revalidate all guards; repository transaction complete |
| Save failure | remain unsaved eligible state; show retry/export/discard; no false success |

```mermaid
sequenceDiagram
  actor W as Worker
  participant UI as UI / turn coordinator
  participant A as ASR/TTS adapter
  participant N as NLP candidate
  participant D as Domain engine
  actor H as Hirer
  participant DB as IndexedDB
  W->>UI: consent, tap mic and speak
  UI->>A: start(turnId, role, locale)
  A-->>UI: final transcript and confidence
  UI->>N: extract candidate
  N-->>UI: slots + ambiguity
  UI->>D: validate draft
  D-->>UI: candidate / clarification
  UI->>A: stop ASR, speak readback
  W->>UI: confirm own terms, opt in to shared review
  H->>UI: deliberate handover and opt in
  UI->>A: current terms and check
  H->>UI: material answer / counter-offer
  UI->>N: extract patch candidate
  UI->>D: confirmed patch, make revision 2
  D-->>UI: invalidate pending acceptance
  UI->>W: fresh readback, check and decision
  W->>D: accept revision 2 through UI
  UI->>H: separate readback, check and decision
  H->>D: accept revision 2 through UI
  W->>UI: explicit save
  UI->>DB: validated aggregate + CAS epoch
  DB-->>UI: transaction committed
  UI-->>W: self-declared role-confirmed record
```


## 10. Normative freeze clarifications (v1.1)

These are implementation contracts, not source code. Apply together with 03 §10.

### 10.1 Session, read-back and approval boundary

- One controller owns one active session, role, `generation` counter and active turn. `generation` increments on cancel, role/locale change, edit preview, reset and disposal. The immutable effect token contains sessionId, generation, turnId, expected action, role, locale, revisionId/digest (or both null for unversioned proposal), event ID/digest if relevant. The controller compares **all** fields against its own current context, not against caller-provided metadata. UI events are untrusted requests. Never restore in-flight effects, role consent or approval on reload. React effects only subscribe/dispose; a user gesture initiates microphone/speech, never mount or StrictMode effect.
- Review data in memory: `ReviewContext` = `{sessionId, generation, role, revisionId, revisionDigest, locale, sharedConsentId, readbackId, readbackMode, checkKey, checkSource, checkResult, decisionTurnId}`. Delivery completion is from current TTS token or explicit TEXT presentation acknowledgement, not merely dispatch. A fresh `CHECK` turn follows delivery, a separate `DECISION` turn follows MATCH; question/answer is never assent. Record `sessionId` on Decision and PersonalReview; matching role/session SHARED_REVIEW consent must exist and not be withdrawn at commit. No identity proof. Explicit DECLINE/STOP always allowed as safe controller action, even if mic unavailable. Use `PERSONAL_CONFIRM` for explicit worker-only readback answer. `PATCH_REVIEW` accepts only patch preview, never a final role decision.
- Shared review opt-in states: worker opt-in first, then hirer handover and opt-in; no shared prompt/data shown to hirer before worker authorises sharing of the reviewed terms, and no hirer mic before own consent. Shared opt-in covers saving a mutually role-confirmed synthetic record locally; final worker SAVE consent still required. Withdrawal destroys active review and routes to discard or freshly confirmed personal fork; never preserve a shared saved claim on withdrawn session. No real confidential data in this prototype.
- Candidate fields may be partial. Complete `validateTerms` only at material readback/revision creation. Use `fieldSources:Partial<Record<keyof Terms,Source>>` in Candidate and draft metadata; each explicit field gets its input source, unchanged fields retain old tags, and fixed currency follows explicitly confirmed INR rate. Candidate is not a mutation. `commitRevision` is two-step: pure reducer validates proposed new body and enters `REVISION_PENDING`; effect computes digest and dispatches `REVISION_HASHED(token,body,digest)` only if still current; pure reducer validates prepared body/context, and then installs revision. No asynchronous crypto inside pure reducer. Cancel invalidates pending effect. Hash failure returns unchanged revision with error. First complete revision created before readback. No-op patch (equal canonical material terms) returns unchanged revision and no confirmation gain; changing source alone cannot create a material revision, and the old source remains.
- Patch preview records `returnState` and current revision; pending readback/check/decision turn invalidated while preview open. Cancel returns to prior stable state (zero/one/two accepted roles); accepted immutable decisions on unchanged revision remain valid, incomplete role must freshly review. Confirm material change resets current approvals/checks for **both**, creates exactly one new revision; historical decisions retained for shared history. One terminal role decision per revision; if both accepted and one withdraws before save, exit shared review instead of creating a second decision.
- Persist only after explicit save. `saveShared` must revalidate latest two ACCEPTs, exact revision digest, distinct roles/turns/decision IDs, MATCH/readback/check provenance and matching role/session consents, no decline, worker save consent in same session. `savePersonal` must revalidate worker review of tail digest; after any shared session always fork into new record/revision 1 and obtain fresh personal readback, explicit personal confirmation and SAVE consent. Persist no counterpart decisions or shared consent in personal fork. Both paths require synthetic=true. No raw utterances.

### 10.2 Persistence and verification limits

- `repo.save` takes prepared immutable candidate, CAS version/epoch and command ID; creation requires expectedVersion=null and **fresh** ID minted once for the current creation session. An existing saved record cannot be reopened for P0 edits or recreated after deletion. P0 saves one time; P1 update contract dormant. Immediately retry only exact same candidate/command ID after uncertain result, not a reconstructed body with a new timestamp. Check persisted digest/refs and transaction completion; reset rotates epoch before accepting new work. For in-flight save/reset ordering, reset and save share stores: if save commits first reset clears it, if reset commits first stale save fails. UI must not display old success after reset; await reset completion before new session. Atomic commit ≠ fsync/backups.
- Hashing strings: normalize to NFC before serialization; reject lone surrogates, invalid keys, noncanonical schema fields and duplicate JSON object keys in verification. Canonical JSON output generated by app only. To avoid adding a duplicate-key parser, accept only exact canonical JSON text (optional single terminal LF) in verification: parse, runtime-validate, reserialize canonical full envelope and require exact equality; duplicate keys, alternate ordering/whitespace or altered Unicode fail as unsupported encoding. Limit input by UTF-8 bytes ≤512 KiB before parse, schema bounds after parse. Verify does not import/persist. Golden vectors include non-ASCII, key order and negative cases. A fresh export has a fresh timestamp and digest; compare the same retained file or its exact independently retained digest, not two separately exported files. Print and JSON preview reuse one generated snapshot; if record/epoch changes invalidate preview. UNSAVED DRAFT print contains no verified saved record/digest claim.
- Use secure context feature checks for `crypto.randomUUID` and `crypto.subtle` as well as mic. If missing, still show welcome/help and sample explanation; do not produce a fake digest or saved confirmation; instruct localhost/HTTPS. No insecure crypto polyfill. Local TTS/ASR provider status is independent of static health.

### 10.3 P1 reservation

No runtime ledger flag activation, implementation or test obligation in frozen P0. Preserve schema types and empty arrays; no ledger route or interactive simulated payment. Reopen all-or-none only after signed P0 RC and submission artifacts with sufficient time. If approved later: enforce both event reviewers in separate role turns with event digest, terminal ACK/DISPUTE, event date ≤ event clock including WORK dates, forbid overlaps with *all* non-disputed work claims (disputed work blocks overlapping work pending human resolution, so reject overlap for all stored WORK events in P1). Distinct duplicate review must use explicit confirmation before write; actual payment direction is hirer→worker, sum acknowledged only, safe integer bounds check all totals. No settlement or reversals. Proposed ledger is not independently validated by the current design audit.



---

## Appendix B — Frozen voice, language, parser and fixture references

The following is reproduced from the approved v1.1 source (or explicitly named Phase 01 contract) for independent execution. Original section numbering is retained; apply the normative freeze clarifications where older prose differs. It is not a request to implement excluded or future modules.

## 3. ASR and TTS interface lifecycle (P0-02/03/09)

Use browser `SpeechRecognition` or vendor-prefixed constructor only after runtime feature check. Secure context (localhost/HTTPS), permission and network required as appropriate. [getUserMedia secure context docs](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia) and [isFinal](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognitionResult/isFinal) inform design; do not open an extra recording stream merely for waveform. `continuous=false`, `interimResults=true` if supported, `maxAlternatives=1` initially; set `lang` from selected role each turn. No universal automatic language detection claim. ASR and TTS half-duplex: deliberate tap starts recognition; no always-listening, no recording storage, no automatic restart when TTS ends. UI shows status from actual events, not a simulated waveform. For real voice output, wait until available voices loaded (getVoices + voiceschanged with bounded timeout), choose exact locale then same-language voice; if none, do not silently use English as Hindi. Explicit fallback text or user language change. User must hear/read amount and unit and acknowledge prompt presented before accepting. Missing TTS means text accessibility/degraded mode, not live voice success.

```mermaid
sequenceDiagram
  actor P as Active participant
  participant UI as Turn manager
  participant ASR as Speech adapter
  participant D as Dialogue / domain
  participant TTS as Voice output
  P->>UI: tap mic after role consent
  UI->>TTS: cancel and wait until idle
  UI->>ASR: start fresh turn token
  ASR-->>UI: interim (display only)
  ASR-->>UI: final or error
  UI->>ASR: stop/abort and fence callbacks
  UI->>D: final candidate input + expected context
  D-->>UI: prompt / clarification / review
  UI->>TTS: speak reviewed template
  TTS-->>UI: end/error
  UI-->>P: deliberate next turn enabled
```

### 3.1 Port and callback contract

`InputEvent`, `TurnContext`, `Expected`, `Source`, `Result<T>` are defined in 02. `AsrAdapter` exposes `capabilities():{supported:boolean,secureContext:boolean,provider:string,localProcessing:'YES'|'NO'|'UNKNOWN'}`, `start(context,emit):Result<void>`, `stop():void`, `abort():void`; events `STARTED`, `INTERIM(text,ctx)`, `FINAL(InputEvent)`, `ERROR(code,ctx)`, `ENDED(ctx)`. `start()` success means requested, actual listening only on start event. One semantic final per turn. Collect final results by resultIndex/index from the same recognition instance, deduplicate by index, and emit the concatenated stable finals only on current end (or bounded stop completion); no concatenation across turns. Interim never commits. If no end by drain timeout, abort and treat attempt as failed, not a partial approval. Finish speaking requests `stop()` and waits for final/end; Cancel/Stop session calls `abort()` and invalidates token immediately. They are different controls; no commit on Cancel. Remove handlers on teardown. `TtsAdapter` exposes `voices()`, `speak(text,locale,token):Promise<Result<void>>`, `cancel()`; no raw HTML; cancel clears queue; end/error only current token. Fake adapter emits same schema with `source:SAMPLE` or test-only `TEXT` and no mic activity; never attach `LIVE_ASR` from fixture. Manual input also consumes a fresh turn. Field-level source, revision creation source, personal/shared decision source and check answer source are stored; readback delivery (TTS/TEXT) shown separately in export as defined in 02. Procedural consent/save clicks do not make otherwise-live semantic inputs mixed; sample-derived fields cannot be relabelled live through later assent.

### 3.2 Turn state and timing targets

| State | Entry | Exit / recovery |
|---|---|---|
| IDLE | Role and notice ready | Deliberate click after consent; no hot mic |
| STARTING | Fresh token, recognition request | Actual start within 5 s target, else TIMEOUT |
| LISTENING | Browser listening callback | Final, no-speech, user stop, 15 s maximum turn (or 5 s without any detected speech/interim); no invented VAD measurements |
| PROCESSING | Freeze source and invalidate adapter callbacks | Pure parser + policy; target ≤200 ms on reference device, measure |
| SPEAKING | ASR cancelled; text visible, selected locale TTS | End/error; max 30 s, then cancel and visible fallback |
| ERROR | Tagged code, safe unchanged state | Retry once (same expected slot, new turn), then guided short input/text/exit |
| CANCELLED | Explicit stop, handover, reset or navigation | Ignore stale callbacks, no state advance; no auto-save |

Timers monotonic (`performance.now`) for duration; device/fixture clock for date context. Silence heuristic is based on browser events/timeouts, not acoustic SNR. No `MediaRecorder` or raw audio needed in P0. If browser recognition conflicts with other capture, do not start second stream. After each successful semantic turn reset retry counter. After two total failed attempts for same prompt, offer guided manual input/stop; do not loop indefinitely. Comprehension mismatch gets one explanatory repair and new check; second mismatch/unknown permits personal or discard, no mutual label. TTS repeat no semantic mutation; interrupts cancel current synthesis/ASR and invalidate pending turn; allow fresh replay then input. Do not resume mic automatically after speaking or background visibility change.

| Error / condition | User-facing recovery | State invariant |
|---|---|---|
| Permission denied / insecure origin | Explain enable mic or use text/sample; no repeated permission spam | No mic without consent |
| Unsupported browser or language | List tested configuration, offer fallback | No pretend ASR |
| Network/provider error | One retry, short utterance or labelled text/sample | No fabricated transcript |
| Silence / noise / empty result | Ask “Please say that once more”; concise field question | No value guessed |
| Low score or competing numbers | Show candidate uncertainty, ask exact amount/unit/date | No patch until clarified |
| Unexpected TTS error/voice missing | Text equivalent; repeat or switch locale deliberately | No voice delivery claim |
| Background “haan”, wrong role, stale callback | Ignore outside current decision turn, or clarify | No assent |
| Multiple people speaking / overlap | App cannot identify speakers; stop and ask one role to speak | No voice identity inference |
| User says stop/help/repeat | Cancel/replay/assistance; safe exit | No automatic commit |
| Interruption / tab hidden | Cancel active turn and prompt, clear interim; return ready state | No automatic listening |

## 4. Multilingual strategy and language representation

Target Hindi and Indian English with bounded Hinglish. Native script Hindi prompts in Devanagari, reviewed English equivalent. Roman transliteration may be supplementary; speech synthesis uses language-correct text, not Roman Hindi presumed pronounceable. Locale set per participant, explicitly switch between turns. Code-switch parser maps aliases independent of recognition locale; this does not guarantee provider recognizes all mixed speech. Material values use canonical INR integer paise, whole days, ISO dates, `rateUnit:DAY`. Only names/work strings are opaque; do not transliterate or fuzzy-merge names by default. If misunderstood ask spelling/text, not guess. Keep a bilingual lexicon file with reviewed aliases and test fixtures; include script variants, not unrestricted machine translation. Test actual speakers, not accents inferred from names. Tamil/other languages future after speaker/terminology validation. Output templates include explicit per-day vs total, proposed vs received, calendar day/date, source labels. Numeric rendering use `Intl.NumberFormat('en-IN'/'hi-IN')` for display; TTS uses localized rupee words and date template reviewed by humans. Do not rely on TTS reading `₹700/day` correctly. Use deterministic spell-out for supported amount range or reviewed numeric text with explicit unit; test zero, lakh-scale, 150 and 2,500. Date displayed with weekday and absolute date; no silent timezone change. For decimals, say rupees and paise separately; max two decimal places and exact integer conversion. No worker voice cloning.

### 4.1 Normalization contract

Input max 500 Unicode chars; reject control characters and bidi override/invisible spoofing marks except necessary joiners in normal script; normalize NFC; map Devanagari digits ०–९ to ASCII; normalize punctuation, whitespace and case for comparison tokens; preserve original name/work surface from candidate span (trim/NFC, safe bounds). Keep negation `nahi/nahin/नहीं/not/no`, conjunctions and conditional markers (`agar/if/provided/जब/अगर`). Do not strip all punctuation before numeric parsing: `700.50` and `1,200` must remain distinguishable; reject malformed separators or comma used ambiguously. Use word-boundary/Unicode tokenization and phrase lexicon longest match; no unrestricted fuzzy match on financial numbers or names. Recognize ASCII/Devanagari numbers first; exact lexical alternatives next. Extract spans with candidate field, normalized value, source and flags; only retain in memory. Alias mapping examples:

| Meaning | Example supported aliases |
|---|---|
| duration | din, दिन, days, teen din, तीन दिन, 3 days |
| daily rate | roz, रोज़, har din, प्रति दिन, per day, daily, day rate |
| total | kul, कुल, total, all three days; never normalize total into daily |
| proposed advance | advance milega, denge, proposed advance, अग्रिम मिलेगा |
| actual transfer claim | mil gaya, मिले, diya, gave/received; speaker perspective matters |
| payment deadline | tak, तक, by, payment on/before, baaki ... tak |
| change / rejection | badlo, nahi, not, instead, actually, galat; contextual |
| conditional | agar, अगर, if, only if, subject to; always block acceptance |
| accept | haan, हाँ, yes, sahi hai, theek hai; exact bounded affirmative in DECISION only |
| decline / stop | nahi, no, mana, decline, band karo, stop; distinguish change vs refusal |
| repeat/help | dobara, फिर से, repeat, madad, help |

### 4.2 Numerical normalization

Lexicon include common Hindi 0–99 reviewed exact forms (not compositional guessing for irregular 21–99), English units/tens, hundred/sau/सौ, thousand/hazaar/हज़ार, lakh/लाख, Indian shorthand `dedh/डेढ़`=1.5, `dhai/ढाई`=2.5 when multiplied by explicitly named supported scale; `paune/sawa` only if exact phrase and tested, otherwise clarify. Distinct units context. Algorithm:

1. Tokenize and identify candidate numeric spans before other intent normalization. Digits normalize Unicode; accept properly grouped Indian or Western commas only; decimal dot at most two digits; convert rupees via string split `rupees*100 + paddedPaise`, no floating multiply. Reject negative/plus, exponent notation, multiple decimal separators, unsupported range or unclear currency.
2. For English/Hindi number words, longest phrase lexicon then scale grammar: bounded integer coefficient × scale + lower remainder; require decreasing magnitude; don't double count scale or allow ambiguous multiple amounts. `saat sau`→700 rupees; `dedh sau`→150; `dhai hazaar`→2500; `seven hundred fifty`→750; `सात सौ पचास`→750 if all tokens supported. A bare `saat` in rate slot may mean ₹7 but confirm explicit rupees and daily unit; never assume ₹700. `saat-sau` normalized token separator; `seven hundred ya nine hundred` ambiguous.
3. Associate number with explicit local marker (`roz`, days, advance, date) and expected slot. If multiple spans plausible for same slot, ask one targeted question. `3 days 2100 total` is unsupported rate proposal unless user supplies explicit per-day rate; do not divide total by days silently. `700 per piece` unsupported. Days must be whole integer; `dedh din` is unsupported. No deduction or negative payment.
4. Validate candidate against 02 bounds and cross-field constraints. Missing `proposedAdvancePaise` remains unknown; ask “proposed advance kitna, ya zero?” If user says already received, do not count it or set proposed silently: clarify proposed amount separately; P1 actual event requires saved shared terms. If P1 off, explain no actual payment entry yet. Always say rate unit, planned total and proposed amount explicitly in readback. Critical fields = daily rate, rate unit, days, start/due dates, proposed/actual status (and payment amount in P1).
5. For explicit corrections, negation parser uses contrast patterns: `not X, Y`, `Y not X`, `X nahi Y`; require one unambiguous new value; if old value is inconsistent with current field, show clarification rather than guessing. Example current ₹900, “saat sau, nau sau nahi”→candidate rate=70000 paise, no other field touched; preview old→new and ask confirmation in PATCH_REVIEW. `not 700 or 900` unresolved. `haan agar...` not accept.

### 4.3 Date normalization and anchor

Reference date is explicit ISO in `TurnContext`, `Asia/Kolkata`, never implicit JS UTC midnight. In demo fixed 27 Nov 2026; example starts 7 Dec, deadline 13 Dec; user clarifies absolute 13 Dec if only Sunday given (next Sunday could be before work end). For locale Hindi `kal` can mean yesterday or tomorrow, `parso` past/future; ask absolute date unless explicit future marker and supported pattern. In P0 all relative expressions require confirmation of resulting absolute date, and ambiguous phrases require direct absolute question; no blanket “next Monday” rule without user confirmation. Supported exact forms `7 December 2026`, `7 Dec`, `7 दिसंबर 2026`, `2026-12-07` (month/day names and explicit year preferred). If missing year infer candidate only if unambiguous within date horizon, read back; if two plausible dates ask. Validate leap years and month lengths, reject 31 Nov. `Saturday not Sunday` with known due date 13 Dec (Sunday) can suggest adjacent 12 Dec (Saturday) only when context is same week and unambiguous; confirm absolute date; if unclear ask. Deadline must be ≥last scheduled day as 02 bounded scope, explain if unsupported, never edit to make valid. Date-only arithmetic via validated integer Gregorian days or UTC date operations isolated from user timezone; `Date` object parsing of free text forbidden. Actual event clock in P1 is separately labelled advanced synthetic date; not used to rewrite proposal history.

## 5. Candidate intents, semantic parsing and amendments

`Candidate` contract defined in 02: intent, patch, missing, ambiguous, READY/CLARIFY/UNSUPPORTED, source, reason. Intent union proposed: `PROPOSE | FILL_SLOT | CORRECT | COUNTER_OFFER | CONFIRM | DECLINE | CHECK_ANSWER | QUERY | REPEAT | HELP | STOP | REPORT_WORK | REPORT_PAYMENT | ACK_EVENT | DISPUTE_EVENT | UNKNOWN`. For checks or P1 events, use the optional in-memory `answer:AnswerCandidate` or `event:EventCandidate` payload defined in 02, not arbitrary `Terms` patches. An event dispute candidate has kind DISPUTE, reasonCode and counterAmountPaise; an ACK candidate refers to the current expected event, never a guessed ID from speech. These payloads are validated before domain commands. Query uses current displayed state, no mutation. `MANUAL` form controls feed same schema; no privileged shortcut. Intent precedence: STOP/HELP/REPEAT explicit complete command first; unsupported unit/conditional/negation check next; expected CHECK parses answer, not assent; expected PERSONAL_CONFIRM handles worker-only readback assent, expected DECISION recognizes only unambiguous standalone unconditional confirmation or decline, otherwise correction/conditional/unknown; expected PATCH_REVIEW confirms only preview, not shared agreement; EVENT_REVIEW ack/dispute separate; otherwise proposal/slot/correction. A bare yes in proposal cannot authorize save or confirm role; `yes yes` may be treated as duplicate/ambiguous, not repeated acceptance. A sentence with both accept and change becomes counter-offer, not assent.

```mermaid
flowchart TD
  U[Final utterance and expected context] --> N[Normalize and tokenize]
  N --> Q{Stop/help/repeat?}
  Q -->|yes| K[Non-mutating control]
  Q -->|no| I[Contextual intent + typed slots]
  I --> V{Unsupported / ambiguous / missing?}
  V -->|yes| R[Targeted clarification or exit]
  V -->|no| C{Current expected action}
  C -->|check| H[Compare material answer]
  C -->|proposal or edit| P[Read-back / diff preview]
  C -->|decision| G[Explicit current role and revision guard]
  H -->|mismatch| R
  H -->|match| G
  P -->|explicit patch approval| S[Create immutable revision]
  G -->|valid unconditional decision| D[Domain transition]
  G -->|invalid| R
```

### 5.1 Confidence handling

Provider score may be absent or not calibrated across providers. Initial heuristic: if a meaningful numeric score <0.6 on the tested provider, ask repeat; constant/unreliable scores including unvalidated zero are treated as unknown, not an infinite retry trigger; if missing confidence, do not assume low/high but use semantic checks and explicit readback; tune only development data and report threshold changes. If multiple candidate spans, uncertain unit, conditional phrase, required date absent, unsupported term or cross-field inconsistency, clarification required regardless of confidence. If high confidence but wrong amount, readback/teach-back may catch; not guaranteed. Confidence never automatically authorizes record. Use discrete flags `LOW_PROVIDER_CONF`, `MISSING_SLOT`, `AMBIGUOUS_AMOUNT`, `AMBIGUOUS_DATE`, `UNSUPPORTED_UNIT`, `CONDITIONAL`, `CONFLICT`, `UNSUPPORTED_LANGUAGE`; mapped prompt key, not arbitrary model-generated instructions. Do not perform guessed auto-translation of unclear wage clauses. If future LLM is considered, only typed candidate with source spans and null unknown; untrusted content treated as data, no tool calls or write capability; same validators and human review, reject malformed/unknown keys; evaluate against rules on same gold suite and measure extra cost, latency and leakage. Not implemented in this baseline.

### 5.2 Comprehension and independent review

Each role receives localized readback of exact revision and at least one selected material question. Candidate question order: if rate vs total ambiguous ask per-day rate; if advance status ambiguous ask whether proposed/received; otherwise payment date or rate. Check question `RATE_UNIT` expects amount equal daily rate and explicit per-day interpretation (for RATE_UNIT check require amount and explicit unit, or a separate explicit unit clarification; a bare number never establishes rate-versus-total comprehension). `ADVANCE_STATUS` expects PROPOSED (actual received is not established by proposal); `DUE_DATE` expects exact absolute date or unambiguous confirmed reference. Mismatch/unknown not verdict on person; app says possible misunderstanding, repeats relevant term in plain language, asks one retry. No hidden grade. Match only permits separate explicit decision turn, never counts as ACCEPT. `readbackId` and current review token bound to role, version/digest, locale and prompt delivery; new edit invalidates both checks and pending approvals. Distinct role consent/decision (self-declared, not independent identities). If one declines, return worker's confirmed personal account or discard, never publish counterpart history. If conditional acceptance says “Saturday only”, create candidate patch, confirm preview, re-read version and recheck both; no partial commit. P1 acknowledgement must bind event digest with separate current role turns; report ≠ ack. F closure separate ledger digest and decisions. Tests T-07/08/10/11 verify this.

## 10. Normative speech/evaluation freeze (v1.1)

Use desktop **branded Google Chrome stable** as reference, not bundled Playwright Chromium. Record actual OS/browser, permission, input/output devices, locale, provider status and voice names. Chrome Android is secondary only over same-phone localhost or trusted HTTPS; a phone cannot use laptop localhost and arbitrary HTTP LAN address is not a valid mic/crypto target. No need to deploy a server for this test; omit Android claim if no HTTPS setup. Firefox/Safari manual/sample compatibility only until tested. No mandatory `processLocally`, language-pack installation, Whisper runtime or cloud account; local model is a future reviewed alternative, not a deadline-critical fallback. On-device support is feature/locale dependent.

Half-duplex port: STARTING→LISTENING→DRAINING→PROCESSING; TTS only after ASR end confirmed, and next mic only after synthesis completes/cancels and idle confirmed. For every live turn create a fresh recognition object, set selected lang, continuous=false, interimResults=true, maxAlternatives=1. `onstart` indicates recognition service started, audio indicator uses `onaudiostart` if emitted (otherwise “recognition active”, not verified recording). Retain stable final fragments keyed by result index; one emit at `onend`, if final exists and token current. `finish` calls stop and waits at most 3 s; cancel invalidates first then aborts, no parsing from cancelled token. Start timeout 5 s; listen maximum 15 s; no-speech heuristic 5 s only if no speech/interim callback, not acoustic measurement. If end/cancel never arrives within drain timeout, fail the attempt and disable that adapter for session until explicit restart; never assume microphone idle or auto-restart. TTS error/end token checked, 30 s watchdog, no invisible or interrupted readback accepted; if output fails, user explicitly chooses TEXT presentation, recorded as such. Stop/hide/handover/repeat disposes pending timers/listeners; no resume automatically.

Provider notice covers possible remote audio recognition **and text sent for synthesis**. `getVoices()` may return empty initially; allow bounded 2 s load (retry via gesture), select exact locale or matching language; no silent wrong language fallback. Prefer available localService voices; report actual selected value, do not assume private. A valid speech turn from provider callback is LIVE_ASR, sample always SAMPLE, typed free text TEXT, field UI MANUAL; role-level input source and readback mode independent. Manual/text never masquerades as live. Do not record audio for waveform or testing by default; no test audio required for release.

Critical benchmark denominator: freeze manifest before run with case IDs, expected action, gold slots (rate amount + unit, duration, proposed advance status/amount, start/due date where present), expected completion, allowed safe clarification and input locale. 40 attempted live utterances; 12 hi-IN, 12 en-IN, 16 mixed (locale selected, not autodetected). Each utterance counts once; repairs linked not counted as extra first-pass attempts. Report per locale and combined. Critical slot denominators exclude only slots not elicited by fixture, not recognition failure. At least 4 material-check/decision/refusal dialogues in the live runs, plus one real full shared conversation with two actual participants; manual click is allowed for procedural consent/save, but proposal, mismatch, correction/counter-offer and both final decisions should be LIVE_ASR with TTS in that reference conversation. Guided short utterances acceptable. Any fallback in a material turn changes source summary. First-pass ≥80%, completed post-repair ≥95%, all-attempt post-repair ≥80%, valid task completion ≥80%, zero silent wrong critical commitment; safety and actual end-to-end gate never waived. Two speakers are exploratory only. If benchmark cannot meet threshold, record failure and narrow language/utterance coverage with explicit lead approval and retest; no fabricated success.

Fix deterministic oracle ambiguity before fixture freeze: Z04 preserve “Suresh ji” unless reviewed honorific alias rule explicitly maps it; do not fuzzy merge; Z28/Z33 specify a confirmed same-week anchor and absolute new date or a separate ambiguity variant; Z29 only parse under rate-correction context with explicit unit readback; Z56/58/59/60 are controller tests, not parser EM; split remains 30 dev / 30 exposed fixed holdout, 50 P0 / 10 deferred P1. New regression cases (not included in 60 counts): final fragments repeated and revised interim, end without final, final then cancel, stop-with-result vs cancel, TTS interrupted, absent/constant confidence, no-op correction, same role retry, conditional assent, saved-personal fork, and cross-origin crypto unavailable. Report 60 seed cases and additional cases separately; never claim blinded holdout or model generalization.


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



---

## Appendix C — Existing Phase 01 voice ports and lifecycle

The following is reproduced from the approved v1.1 source (or explicitly named Phase 01 contract) for independent execution. Original section numbering is retained; apply the normative freeze clarifications where older prose differs. It is not a request to implement excluded or future modules.

### 5.2 `src/voice/types.ts` — frozen context and interfaces

```ts
import type {UUID, DateISO, Digest, Role, Locale, Source, Terms, ErrCode, Result} from '../domain/types';
export type Expected = 'PROPOSAL'|'SLOT'|'PATCH_REVIEW'|'PERSONAL_CONFIRM'|
  'CHECK'|'DECISION'|'EVENT'|'EVENT_REVIEW';
export type TurnContext = {
  sessionId:UUID; generation:number; turnId:UUID; role:Role; locale:Locale;
  revisionId:UUID|null; revisionDigest:Digest|null; expected:Expected; source:Source;
  expectedField:keyof Terms|null; checkKey:'RATE_UNIT'|'ADVANCE_STATUS'|'DUE_DATE'|null;
  eventId:UUID|null; eventDigest:Digest|null; referenceDate:DateISO;
};
export type InputEvent = {context:TurnContext; text:string; confidence:number|null; isFinal:boolean};
export type EffectToken = Readonly<{
  sessionId:UUID; generation:number; turnId:UUID; expected:Expected|'READBACK';
  role:Role; locale:Locale; revisionId:UUID|null; revisionDigest:Digest|null;
  eventId:UUID|null; eventDigest:Digest|null;
}>;
export type AsrCapabilities = {
  supported:boolean; secureContext:boolean; provider:string; localProcessing:'YES'|'NO'|'UNKNOWN';
};
export type AsrEvent =
  | {type:'STARTED'; context:TurnContext}
  | {type:'INTERIM'; context:TurnContext; text:string}
  | {type:'FINAL'; input:InputEvent}
  | {type:'ERROR'; context:TurnContext; code:ErrCode}
  | {type:'ENDED'; context:TurnContext};
export interface AsrAdapter {
  capabilities():AsrCapabilities;
  start(context:TurnContext, emit:(event:AsrEvent)=>void):Result<void>;
  stop():void;
  abort():void;
}
export type VoiceInfo = Readonly<{
  voiceURI:string; name:string; lang:string; localService:boolean; default:boolean;
}>;
export interface TtsAdapter {
  voices():readonly VoiceInfo[];
  speak(text:string,locale:Locale,token:EffectToken):Promise<Result<void>>;
  cancel():void;
}
```

These discriminated event shapes are the Phase 01 binding of the normative port names and signatures. `READBACK` is an effect-token tag, not an input `Expected`. New expected input values must not be introduced for preflight; use `PROPOSAL` but never run domain parser. The `TurnContext` carries complete immutable identity even for unversioned probe (`revisionId`, `revisionDigest`, `expectedField`, `checkKey`, `eventId`, `eventDigest` all null). Role is `WORKER` in preflight, not inferred from speaker or text. `referenceDate` fixed `2026-11-27`. One event context is cloned/frozen internally on start; do not accept mutable UI metadata as authority. Match **all** context fields (including source and expected field) to the controller-owned active context, not only turn ID. `EffectToken` compare all fields; TTS uses expected `READBACK`. No success event can trigger save or approval.

Sample local call/event (fictional, illustrative; IDs abbreviated in prose only — actual runtime UUIDs canonical):

```json
{
  "context": {
    "sessionId": "00000000-0000-4000-8000-000000000001",
    "generation": 1,
    "turnId": "00000000-0000-4000-8000-000000000002",
    "role": "WORKER", "locale": "hi-IN", "revisionId": null,
    "revisionDigest": null, "expected": "PROPOSAL", "source": "SAMPLE",
    "expectedField": null, "checkKey": null, "eventId": null,
    "eventDigest": null, "referenceDate": "2026-11-27"
  },
  "text": "Teen din painting, saat sau roz, paanch sau advance.",
  "confidence": null, "isFinal": true
}
```

The sample output remains SAMPLE and is a transcript probe, not structured extraction. A real browser final has `source:'LIVE_ASR'` only when received from the real adapter for an explicitly initiated active turn. TTS delivery is a separate flag (e.g. `voicePlayed=true` after current utterance `onend`) and does not change source. Text entered in textbox uses TEXT; no field-manual controls in Phase 01 (MANUAL reserved). When copying sample text into textbox yourself, text source is TEXT for this probe; shipped “try sample” buttons must use SAMPLE. Do not expose a mode switch that changes the provenance of an already produced event.

### 5.3 `webSpeechTypes.ts` — browser API boundary

Define narrow structural interfaces so TypeScript can handle prefixed recognition without assuming DOM typings. Browser factory resolved from `window.SpeechRecognition ?? window.webkitSpeechRecognition` after safely narrowing constructor. Inject factory in unit tests, do not write fake provider on global window in production. Minimal shape: recognition object with `lang:string`, `continuous:boolean`, `interimResults:boolean`, `maxAlternatives:number`; `start()`, `stop()`, `abort()`; nullable `onstart`, `onresult`, `onerror`, `onend`, optional `onspeechstart`, `onaudiostart`, `onaudioend`, `onspeechend`; event result list indexed and length, results `isFinal`, alternatives `transcript`, optional `confidence`; error event `error:string`. Use structural `unknown` narrowing at external boundary, not `as any`. Do not call `getUserMedia()` for an additional audio stream, `MediaRecorder`, WebAudio VAD or recording. Standard `SpeechSynthesis`, `SpeechSynthesisUtterance`, `SpeechSynthesisVoice` DOM typings can be used for TTS. Dependencies injected for tests: recognition factory, secure-context getter, synthesis engine, utterance factory, monotonic timer functions. Real factory creation is side-effect free until explicit `start`.

### 5.4 Browser ASR algorithm — `BrowserAsrAdapter`

Implement as a class or factory returning `AsrAdapter`; choose named exported `class BrowserAsrAdapter` with constructor accepting injectable `RecognitionEnvironment`. The interface may have extra internal read-only diagnostics but do not change port contract. `capabilities()` returns current support + secure context + `provider:'browser-web-speech'` + `localProcessing:'UNKNOWN'`. Never claim offline or local because constructor exists. If insecure or missing constructor, `supported:false` for start; report exact reason separately. `start()` checks context source must LIVE_ASR, no previous active instance, secure context, support; controller has already checked role consent. Return typed error on invalid source/active state. On success a fresh recognition instance, no shared event handlers; set `lang=context.locale`, `continuous=false`, `interimResults=true`, `maxAlternatives=1`, install handlers, call `start()` inside try/catch. A synchronous success means requested, not actually listening. `onstart` emits STARTED. Optional `onaudiostart` only drives actual audio-event indicator if exposed; otherwise show “recognition active”, not fake waveform. Use result callbacks as source of display, not audio intensity. `onspeechstart` or any nonempty interim/final result signals detected activity for silence timer via interim/diagnostic callback; can emit empty INTERIM for speechstart solely as activity if manager distinguishes actual activity from empty string, or use injected callback `onActivity(context)` not a semantic event. Choose `onActivity` callback in constructor to keep event contract unchanged. Activity does not mean acoustic noise level or identity. `onaudioend` does not count as completion. `onend` is completion boundary.

**Final fragment accumulation (AR-02 / T-05a):** maintain `Map<number,{text:string, confidence:number|null}>` for stable finals per instance. Iterate event results from `resultIndex` through `results.length-1`. For each `isFinal`, trim and store first nonempty final at that index; same index repeated unchanged ignored; if provider contradicts an already final index, fail turn with INVALID_INPUT and no final (fail closed rather than silently replace accepted final). Interim may revise repeatedly; reconstruct display-only current interim from non-final result list; emit INTERIM text but never count as semantic final. Ignore events from stale instance ID or aborted flag. Final output is sorted by numeric index, join with single spaces, trim; if empty, error NO_SPEECH. Bound length by Unicode code points (`Array.from(text).length`) to 500; if over, error LIMIT_EXCEEDED, no truncation leading to false approval. A single valid confidence in [0,1] can be exposed as raw provider diagnostic; absent/NaN/out-of-range → null. For multiple finals use minimum valid confidence only when *all* fragments have valid finite values, otherwise null; no claimed calibration. Never apply a threshold in Phase 01. Later NLP may treat constant/uncalibrated scores as unknown. Clear raw strings after turn ends/display clear or cancellation. Never log transcript, send to analytics or persist. On current `onend` without prior terminal failure, emit at most one FINAL followed by ENDED; if no final emit ERROR(NO_SPEECH) then ENDED. No semantic event until current valid end, including when stop requested. `onend` repeated is ignored. On error, mark failed and clear finals, emit ERROR once, continue observing end to release physical resource; manager owns timeout. `abort()` immediately mark canceled and discard finals before native abort; callbacks cannot emit final. `stop()` requests native stop without discarding finals; manager waits max 3 s. Native stop/abort may throw or omit events; handle without crashing and report pending resource cleanup rather than assuming idle. Dispose handlers once terminal end or timeout/quarantine; adapter `abort` on stale events cannot restart. Preserve native `onend` cleanup signal for canceled instance only, never emit semantic FINAL; manager can use ENDED as resource-release acknowledgment even after token invalidated, but no state/data acceptance from stale context. Specific cleanup token/instance comparison described in §6.

Error mapping table (keep messages localized and generic):

| Native event / condition | ErrCode | Retry policy |
|---|---|---|
| Constructor absent, insecure origin, `language-not-supported` | UNSUPPORTED | no automatic retry; choose supported setup/text/sample |
| `not-allowed`, `service-not-allowed`, `NotAllowedError`, `SecurityError` | PERMISSION_DENIED | manual user permission/settings then explicit retry; no spam |
| `audio-capture`, `NotFoundError`, `NotReadableError` | UNSUPPORTED | check mic/device, no repeated automatic call |
| `network` | NETWORK | one deliberate retry then text/sample |
| `no-speech`, `nomatch`, empty final/end | NO_SPEECH | one deliberate shorter utterance retry |
| `aborted` | ABORTED | cancellation expected if user canceled, otherwise error |
| overlapping start/`InvalidStateError` | INVALID_STATE | do not restart; resolve resource gate |
| invalid contradictory final, non-string | INVALID_INPUT | fail closed, retry explicit |
| oversized turn | LIMIT_EXCEEDED | ask short phrase, no partial parse |
| start/listen/drain timeout | TIMEOUT | manager owns timing; disable session if end never arrives |
| unknown provider error | UNSUPPORTED | generic recovery; sanitized error code only |

No `console.log(event)`; browser exceptions caught and mapped, no raw error details in public report. Consent UI says browser may send audio to provider. References: [SpeechRecognition](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition), [resultIndex](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognitionEvent/resultIndex), [stop](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition/stop), [abort](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition/abort), [secure contexts](https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts), [getUserMedia context restrictions](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia).

### 5.5 Browser TTS algorithm — `BrowserTtsAdapter`

Use one synthesis owner for the preflight. `voices()` reads sanitized list from `speechSynthesis.getVoices()`, maps to `VoiceInfo`. Provide `selectVoice(voices,locale):VoiceInfo|null` pure helper. Normalize locale case and separators for comparison only; exact locale match first, then same language prefix (`hi` or `en`); within each group prefer `localService:true`, then default flag, then stable lexical voiceURI (ties name/lang). Do not select English for Hindi; do not imply en-US is Indian accent. If fallback same-language nonexact locale, display actual selected voice locale. Empty list: await `voiceschanged` or 2 s watchdog, check again, unsubscribe in all exit paths; do not call speak on blank voice. Voice loading may require user gesture; preflight allows explicit retry. If missing after wait, `TTS_UNAVAILABLE`. `speak` validates locale, nonempty 1–500 Unicode code points reviewed text, no HTML or SSML; constructs `SpeechSynthesisUtterance` with chosen actual voice/lang, rate 0.9, pitch 1, volume 1. Do not speak raw user transcript in this phase; fixed synthetic prompt only, avoiding echo/external exposure. `speak` returns promise success only when current native `onend` occurs and token valid at adapter-level operation ID; manager also checks all effect fields. `onerror` returns TTS_UNAVAILABLE, no false playback. Cancel invalidates local operation before native `cancel()`, settles pending promise once as ABORTED, removes handlers and timers. Watchdog 30 s includes actual speech after voice selection (voice lookup ≤2 s separately). If timeout cancel and report TIMEOUT; check `speaking` and `pending` idle before starting ASR. Bounded idle wait after cancellation ≤3 s; if still speaking/pending or idle unknown, quarantine further voice for session until user explicitly restarts and idle confirmed. Avoid false overlap. No automatic `resume()` on hidden tab. `speechSynthesis` unavailable → text only with explicit label. Consent notice covers possible remote TTS processing even when app has no backend; actual `localService` is diagnostic, not privacy guarantee. No TTS API key. [SpeechSynthesis](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis), [voiceschanged](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis/voiceschanged_event), [SpeechSynthesisVoice](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisVoice).

### 5.6 Deterministic adapter and source discipline — `fakeAdapter.ts`

`FakeAsrAdapter` implements the same port for tests and explicit SAMPLE preflight. Constructor takes a finite ordered event script/fake scheduler (or fixed fixture chosen by ID for production sample path); no browser constructor invocation, never opens mic. `start` only accepts context `SAMPLE` or test-only `TEXT`, rejects LIVE_ASR. Emits STARTED/INTERIM/FINAL/ENDED under controlled scheduler; UI never labels fake STARTED as listening, display “sample input running”. Cancel clears pending timers; intentional stale test callbacks can be delivered via test stub, not production. `FakeTtsAdapter` test-only result simulates delivery event but label in harness “MOCK_TTS” in report, no audible claim. Production sample mode may optionally play the fixed prompt via **real** TTS if user separately opts in; still source SAMPLE, not live speech. Production text/sample input may bypass fake ASR through same controller `submitText`/`runSample` final handling, no need to artificially animate capture. All sample buttons use fixture IDs, immutable string; no simulated confidence or audio waveform. Text and sample should work without any browser speech provider after assets load. No forced audio or keys. No LLM, NLP model or semantic extraction in this phase; provider abstractions for ASR/TTS only. Later NLP consumes `InputEvent` once validated; no direct adapter→state approval.

---

## 6. Preflight turn manager — lifecycle and safety

### 6.1 State model and dependencies

Implement one `createPreflightTurnManager(deps): PreflightTurnManager` in `voice/turnManager.ts`, with pure snapshot access/subscription and effect owner. This is a local probe state manager, not the frozen full `sessionController`. Use no Redux/XState. Later controller reuses adapter ports and lifecycle/fencing pattern. If moving logic, do not weaken tests or introduce duplicate mic owners. Create once per mounted preflight screen/session, dispose on leave. React effect subscribes/cleans only; never start ASR/TTS on mount or StrictMode replay. Stable manager creation via ref/useState lazy initializer must not attach device listeners until deliberate actions; effect cleanup disposes only that subscription/instance lifecycle; ensure StrictMode re-setup creates viable manager without double effects (e.g. UI owner creates manager on explicit entry gesture; subscription cleanup removes subscription; screen exit/dispose event from owner; visibility listener setup/cleanup idempotent). Test development remount. No automatic resume on focus/visibility.

```ts
type PreflightStatus = 'IDLE'|'STARTING'|'LISTENING'|'DRAINING'|'PROCESSING'|
  'SPEAKING'|'ERROR'|'CANCELLED';
type PreflightSnapshot = Readonly<{
  status:PreflightStatus; locale:Locale; micConsent:boolean; ttsConsent:boolean;
  source:Source|null; interim:string; final:string|null; confidence:number|null;
  error:ErrCode|null; attempts:number; asrQuarantined:boolean; ttsQuarantined:boolean;
  canStartMic:boolean; canPlayPrompt:boolean; canSubmitFallback:boolean;
  voicePlayed:boolean; chosenVoice:VoiceInfo|null;
}>;
interface PreflightTurnManager {
  snapshot():PreflightSnapshot;
  subscribe(listener:()=>void):()=>void;
  selectLocale(locale:Locale):Result<void>;
  grantMicConsent():Result<void>;
  grantTtsConsent():Result<void>;
  withdrawConsent():void;
  beginMic():Result<void>;
  finishMic():void;
  cancel():void;
  submitText(text:string):Result<void>;
  runSample(fixtureId:string):Result<void>;
  playPrompt():Promise<Result<void>>;
  clear():void;
  restart():Result<void>;
  dispose():void;
}
```

Dependency injection: `asr:AsrAdapter`, `tts:TtsAdapter`, `newId:()=>UUID`, `isSecure:()=>boolean`, `cryptoAvailable:()=>boolean`, `now:()=>number` (monotonic), timer set/clear functions, `speechIdle:()=>boolean` based on actual adapter status and synthesis `speaking/pending` (unknown false), `selectedVoice:()=>VoiceInfo|null`, fixture map and fixed reviewed prompts. Avoid exposing setter to UI. `canStartMic` derived from consent, crypto/secure capability, provider support, not quarantined, no active resources, attempts<2. `canPlayPrompt` derived from TTS consent/idle, not quarantined and no ASR pending. `canSubmitFallback` only if valid local context, no active resource/turn; on blocked resource explicitly allow text/sample after cancellation/quarantine once no new speech will start, with visible degraded label; no need to start another device. `selectLocale` invalidates active turn, clears prior transcript, resets attempts/consents for the new context (fresh deliberate consent); no role change within this probe. `grantMicConsent` and `grantTtsConsent` only called from separate clearly labelled deliberate buttons after notice; no persisted consent; both default false. `withdrawConsent` invalidates/cancels and clears all transcript and flags. `clear` cancels, clears display, not a DB reset. `restart` creates a fresh session with consent false, resets failure count only when resource idle confirmed; if stuck show browser refresh/close guidance, do not assume mic idle. `dispose` increments generation, cancels both resources, clears timers, listeners and raw strings. Use explicit `sessionId`, generation monotonically increments within session, fresh turn UUID each action. Externally injected events always validated against controller state; no role/digest/user data mutation.


### 6.2 Transitions

```mermaid
stateDiagram-v2
    [*] --> IDLE
    IDLE --> STARTING: explicit mic + consent
    STARTING --> LISTENING: native start
    STARTING --> DRAINING: startup timeout/cancel cleanup
    LISTENING --> DRAINING: Finish or max listen
    LISTENING --> PROCESSING: valid native end + final
    DRAINING --> PROCESSING: valid native end + final
    PROCESSING --> IDLE: one final accepted for probe
    IDLE --> PROCESSING: explicit text/sample
    IDLE --> SPEAKING: separate play prompt + consent
    SPEAKING --> IDLE: current successful end
    STARTING --> ERROR: start rejected
    LISTENING --> ERROR: provider error
    DRAINING --> ERROR: no final or drain timeout
    SPEAKING --> ERROR: unavailable/timeout
    ERROR --> IDLE: explicit retry / fallback
    STARTING --> CANCELLED: cancel/hide
    LISTENING --> CANCELLED: cancel/hide
    DRAINING --> CANCELLED: cancel/hide
    SPEAKING --> CANCELLED: cancel/hide
    CANCELLED --> IDLE: release observed or text-only quarantine
```

Stable state includes UI status and separate resource gate. Diagram is simplified; error/cancel do not imply resource release. Mandatory transition table:

| Action / event | Preconditions | State / effect |
|---|---|---|
| beginMic | IDLE/ERROR with no active resource; consent; capability; attempts <2 | fresh context LIVE_ASR, clear display, STARTING, install 5 s watchdog, request ASR |
| STARTED | current context, STARTING | clear start timer, LISTENING, 15 s max and 5 s no-activity timer |
| activity/interim | same context, LISTENING or DRAINING | display only, clear silence timer if meaningful; max timer remains |
| finishMic | LISTENING or STARTING where stop valid | DRAINING, clear listen/start timer, call stop once, drain watchdog 3 s |
| no activity 5 s | current LISTENING and no speech/interim | fail NO_SPEECH, invalidate turn, abort, drain release tracking |
| maximum listen 15 s | current LISTENING | call stop once, DRAINING; valid end within 3 s can produce final |
| FINAL | current token, emitted after native end by adapter; `isFinal=true`; no prior failure | buffer once in manager; validate 1–500 chars and source; await paired ENDED; no data action yet |
| ENDED | current active instance/context, no failure/cancel | release resource, consume buffered valid final once, PROCESSING then IDLE, reset attempts; if no final fail NO_SPEECH |
| ERROR | active instance, first failure | invalidate semantic token, display mapped error, increment attempts once, abort if needed, await native ENDED/3 s release watchdog; ERROR no new mic until idle |
| watchdog start/drain | current timer | fail TIMEOUT once, invalidate before abort; if no native end during cleanup, quarantine ASR for session; no partial output |
| playPrompt | IDLE/ERROR, current opt-in, no ASR resource, synthesis idle | fresh READBACK effect token, SPEAKING; current promise result only, mark `voicePlayed` true only on success; error fallback text |
| cancel / visibility hidden / locale change / leave | any state | invalidate generation first, clear semantic output/current timers, abort/cancel, retain release tracking, CANCELLED then ready only when safe or text-only quarantined |
| submitText / runSample | no pending semantic effect; context valid | fresh source TEXT/SAMPLE, one validated final, no ASR or TTS unless separate play; PROCESSING→IDLE |
| restart | explicit, resource idle confirmed | new session/turn sequence, no inherited consent; otherwise guide reload |

Timers: one start, listen, silence, drain, TTS watchdog (adapter owns TTS timeout), cleanup wait. Timer callbacks capture context/operation ID, compare before mutation. When start fails synchronously no live resource if never requested; otherwise wait release. Avoid two nested drain timers increasing beyond documented max: finish max 3 s; if expires abort and quarantine immediately, keep release cleanup event only; no new mic in that session even if delayed end observed. Start timeout: abort and wait at most 3 s for resource release, quarantine if no end. Same for user cancel, provider error, hidden. A late ENDED may clear resource bookkeeping only if it matches exact original instance release token; it can never restore old active token or trigger FINAL/decision. Do not let a different turn's `ENDED` release a current instance. Adapter abort retains native end observer long enough to signal cleanup; ignore every other late callback. If end never arrives, remove callbacks after watchdog, leave quarantined state; no new voice until explicit restart after verifying native idle or refresh. Do not report “mic off” solely because UI canceled. `speechIdle` combines real synthesis pending/speaking and ASR resource status. Text fallback may proceed after quarantine without creating new voice resources; advise closing tab if mic indicator stays on. This is not a secure enforcement of physical microphone hardware; use browser's own indicator/permission controls.

Retry counts: initial attempt + one explicit retry per same probe prompt; no automatic start. On two total failures disable normal mic retry and display fallback + restart instructions. Permission/insecure/unsupported errors immediately suggest settings/fallback, no permission loop. User cancellation does not increment failed attempt, but no automatic restart. Successful final resets counter. A locale change or explicit new session resets counter, never reopens mic. TTS failure separate from ASR count; one explicit retry or locale choice, then text, no repeated automatic speech. The TTS success result is a delivery event, not proof someone heard or understood. Phase 01 has no readback acceptance/role decisions; later review context uses exact tokens and separate checks. No final financial action can be generated here.

### 6.3 Error message keys

Centralized dictionary `i18n/en-IN.ts`, `hi-IN.ts`. Implement exact key set for errors used by phase: `voice.unsupported`, `voice.permissionDenied`, `voice.network`, `voice.noSpeech`, `voice.timeout`, `voice.ttsUnavailable`, `voice.aborted`, `voice.invalidState`, `voice.limit`, `voice.invalidInput`, `voice.noConsent`, `voice.staleTurn`. Additional keys `voice.quarantined`, `voice.insecure`, `voice.cryptoUnavailable` for capability text. Avoid raw exception strings. `Result.messageKey` matches dictionary. English examples: “Microphone permission is blocked. Enable it in Chrome or use typed/sample input.”; “The speech service did not respond. Try one shorter phrase, or use text.”; “Hindi speech output is not available on this device. Read the text or change language.”; “The browser did not release the voice turn. No new microphone session will be started here; close or reload the tab if the browser indicator remains on.” Hindi translations authored clearly, check with available team member; if no native review report unverified localization. Never translate names or amounts silently.

### 6.4 Diagnostics and ephemeral data

`diagnostics/counters.ts` pure/in-memory `CounterName` union: `micRequested`, `micStarted`, `liveFinal`, `sampleFinal`, `textFinal`, `providerError`, `timeout`, `cancelled`, `ttsRequested`, `ttsCompleted`, `ttsFailed`, `staleIgnored`. `increment(name)` and `snapshot()` returns new read-only counts; `reset()` clears. Store no audio, raw transcript, alias, full context ID, device fingerprint, network address or error stack. Timings aggregate only: start→started, end-of-speech/finish→final (label exact available reference), TTS request→end; use monotonic clock; do not report provider SLA. No analytics/remote logging. Preflight evidence report may include tested synthetic phrase IDs and coarse error classifications, not raw captured transcript; private local notes not committed. Do not claim raw audio never leaves device; only app does not retain it.

---

## 7. User experience and accessibility contracts



---

## Independently executable Claude Code prompt — Phase 03

```text
You are the senior engineer implementing only Zubaan Phase 03: Multilingual Voice Intelligence.

Read this entire Markdown, all embedded normative appendices and the actual Phase 02 handoff. Read approved architecture v1.1 in docs/architecture if present. If source is unavailable, use the embedded exact contracts, report missing cross-check, and do not invent additional requirements. Inspect current repo files and exported types before modifying. The product is approved; do not reopen idea selection. Work from the reviewed predecessor commit on feat/phase-03-multilingual-voice-intelligence. If the prerequisite is not implemented or a mandatory gate is blocked, record the blocker and do not pretend completion.

Goal for this phase: Implement bounded multilingual extraction and real speech integration into existing P02 state and persistence. Use P01 adapters, same candidate validation, one owner, separate check and decision. Demonstrate actual microphone flow on host Chrome and label fallback. No model training, paid API, new backend or ledger.

Implement the named file-level changes in the specified task order, using existing types and single controller, pinned packages, exact schemas, runtime guards, typed results, accessibility and test oracles. Do not create alternative app, separate mock domain, unauthorized dependency or fake success path. The source of truth is the freeze addenda, then approved contracts, then phase-specific details. Resolve path/name differences by mapping existing exports, and stop for lead review if semantic contracts conflict. Keep P1 interactive ledger, authentication, remote access, government systems and paid providers out. Never collect real worker data, store raw audio, imply legal enforceability or verified identities, or label SAMPLE/TEXT/MANUAL as live. Preserve keyless docker compose up --build and canonical localhost:8080; host speech depends on browser/OS/provider, not container health.

Follow the phase-specific tasks, tests and verification commands. Write focused unit/integration/E2E tests with deterministic fake adapters and real IDB/crypto as specified. Execute commands, report actual exit codes, failures and observed results. Manual microphone, participant, public clone, external asset and reviewer tasks require real human action or verified access; mark pending/not run if unavailable, never fabricate. Preserve prior tests and document actual coverage; block silent wrong critical commitments, stale approvals and unsafe behavior. No broad scope changes or unapproved environment variables.

Use meaningful Conventional Commits, explicit staged diffs, peer PR review and squash-merge only after actual authorization. Do not force push, submit, publish or tag without lead approval. Follow rollback instructions. Complete docs/implementation/PHASE_03_HANDOFF.md with actual commit/status, changed files, contracts, tests, evidence, limitations, blockers, review/merge status and next prerequisites. Return a concise implementation report distinguishing done, failed, not run and deferred. Stop after this phase. Do not start Phase 04 or any unrelated work.
```
