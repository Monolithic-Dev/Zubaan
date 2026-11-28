# PR: Recover the core agreement workflow

## Summary

- Connect the landing page to a keyless guest workspace and a usable agreement lifecycle: bounded phrase input, explicit term confirmation, read-back, comprehension check, revision, personal/shared review, local save, reload, and verified JSON export.
- Route final speech transcripts into the same bounded parser and session controller as typed input. Retain visible text and typed/sample fallbacks.
- Add local preferences, saved-record navigation, deep-link handling, reset confirmation, and truthful privacy/product limitations. Remove fake account affordances.
- Enforce distinct current-revision role review. Hide hirer terms until that role opts in, require worker choice for final shared save, and provide a new worker-only session after shared decline without carrying shared decisions or history.
- Fix Unicode tokenization and bounded Hindi/Hinglish compound amount extraction. Add unit and Playwright coverage and the product recovery audit.
- Expand configured speech coverage to all 23 Saaras v4 locales (22 Indian languages plus English) and Bulbul v3's 11 playback languages. Add an explicitly separate multilingual studio with short-lived transcription, transcript copy/clear, and exact-text speech playback; additional-language transcripts never enter agreement parsing or persistence.

## Root cause

The landing page and preflight were the only reachable product screens. Existing domain, session, NLP, persistence, revision and export modules were disconnected from the browser workflow; production Nginx also did not support application deep links.

## Architecture and scope

- A same-origin, server-side speech gateway uses Sarvam Saaras v4 for Hindi and the expanded Indic transcription locales, Deepgram Nova-3 for Indian English agreement STT, and Sarvam Bulbul v3 for its 11 documented playback languages. Provider keys are loaded from ignored `.env` values into only the gateway service, never the browser bundle.
- Agreement understanding remains bounded to Hindi and English. The additional locales are available only in a separate transcript/replay tool and are not interpreted as agreement terms.
- Capture requires per-role consent, is limited to 15 seconds and 5 MB, and is not persisted by Zubaan. Speech text/audio is sent to the selected provider only after a user action. Typed/sample workflows continue when a key or provider is unavailable.
- Data stays in browser IndexedDB. Role labels and decisions are self-declared and do not prove identity, legal consent, work, or payment.
- The supported parser is deliberately bounded. Unrecognized names, work descriptions, dates, or ambiguous fields require user confirmation. The amendment UI currently covers payment due date.

## Verification

- `npm run format:check`
- `npm run lint`
- `npm run typecheck`
- `npm test`
- `npm run build`
- `npm run test:e2e` against the rebuilt Docker image at `http://127.0.0.1:8082` (17/17 Playwright tests), covering multilingual capture/playback, both themes, mobile navigation, landing entry, and permission cancellation.
- `npm test` passes 43 unit tests and six mocked gateway tests. The provider mock test exercises all 22 Sarvam Indic STT locales plus all 11 Bulbul TTS locales with no real credentials or paid provider calls.
- Docker health returned 200. `/api/voice/capabilities` reports all 23 transcription locales and 11 read-aloud locales configured; this confirms environment wiring only, not credential validity, account entitlement, accuracy, or provider account access.

The physical microphone and audible TTS protocol, 50-case P0 accuracy benchmark, 40-live-attempt protocol, and submission assets remain pending. They are not represented by automated/browser-mocked tests.

## Review and release limitations

- The latest verification and remaining manual/provider checks are recorded in [PRODUCT_RECOVERY_AUDIT.md](PRODUCT_RECOVERY_AUDIT.md).
- PR #15 is open with no approval and is marked unstable. Both `CI` and `Phase 01 checks` failed before runner startup because GitHub reports recent account payment failures or an insufficient spending limit. No code-level CI result was produced; rerun checks once the repository billing issue is resolved.
- GitHub returned HTTP 403 when branch protection and rulesets were queried, stating that GitHub Pro or public repository visibility is required. Required review settings could not be inspected for this private repository.
- The canonical Docker port 8080 is occupied by an unrelated `spark` container. Port 8081 is occupied by an earlier Zubaan preview, so this Compose build runs at `http://localhost:8082`; neither existing service was stopped.
- Do not merge without owner review and required CI checks. This PR is presented at the approval checkpoint.

## Rollback

Revert the recovery merge commit. There is no server schema or migration change; locally saved browser records remain under the prior origin and are not server-managed.
