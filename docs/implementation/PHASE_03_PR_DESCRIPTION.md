# Summary

Adds the first bounded multilingual intelligence layer on top of the merged Phase 02 contracts. Hindi, English, and reviewed Romanized vocabulary are normalized into deterministic tokens and safe parser candidates without changing persistence schema, voice ports, or domain guards.

# Changes

- `src/nlp/normalize.ts`: NFC normalization, Devanagari digit conversion, token offsets, control/length rejection.
- `src/nlp/lexicon.ts`: reviewed Hindi/English/Romanized number, unit, and month vocabulary.
- `src/nlp/numbers.ts`: bounded rupee and whole-day parsing with integer paise.
- `src/nlp/dates.ts`: explicit month/day/year candidate extraction using the fixed reference date.
- `src/nlp/extract.ts`: source-preserving candidate extraction using existing voice context contracts.
- `src/dialogue/comprehension.ts`: mandatory daily-rate/unit check evaluation.
- Added 6 parser/comprehension cases; all predecessor tests remain green.

# Verification

- `npm run lint` — PASS
- `npm run typecheck` — PASS
- `npm run test` — PASS, 14 files / 30 tests

# Known limitations

This is an incremental Phase 03 foundation checkpoint. Live ASR/TTS binding, ordered dialogue policy, localized prompts, conversation/review UI, integration/E2E tests, and physical speech smoke remain pending. The Phase 02 browser persistence E2E prerequisite is also still pending. No live speech accuracy or multilingual benchmark claim is made.

# Security and privacy

No raw audio or transcript persistence; no provider keys, network service, model, LLM, PII, ledger, or identity/legal claims. Parser input is bounded, rejects controls, preserves source labels, and returns candidates for existing domain validation rather than mutating state.

# Reviewer checklist

- [ ] Verify number/date vocabulary against approved fixtures and native reviewer.
- [ ] Add controller binding only through existing P01/P02 lifecycle and context fences.
- [ ] Complete deterministic dialogue and browser persistence E2E gates.
- [ ] Run actual Chrome Hindi/English/Hinglish smoke and record denominators.
- [ ] Keep Phase 04 blocked until Phase 03 is approved.
