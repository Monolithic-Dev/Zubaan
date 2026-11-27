# Summary

Completes the remaining Phase 03 dialogue foundation after the parser checkpoint merge. This follow-up adds deterministic bilingual slot policy, localized readback wording, context-fenced candidate integration into the existing session controller, and a structured Conversation component.

# Changes

- `src/dialogue/policy.ts`: one-slot-at-a-time prompts for draft/readback/check/decision stages in English and Hindi.
- `src/dialogue/prompts.ts`: deterministic bilingual readback with rate unit, planned total, proposed advance, and due date.
- `src/dialogue/integration.ts` and `sessionController.submitVoice`: matching-turn/generation gate before candidate dispatch.
- `src/ui/Conversation.tsx`: explicit structured answer and readback controls, no automatic acceptance.
- Added policy tests and updated handoff.

# Verification

- `npm run typecheck` — PASS
- `npm run lint` — PASS
- `npm run test` — PASS, 15 files / 31 tests

# Remaining review gates

The Conversation component is not yet routed into the existing app shell. Full live microphone orchestration, Review/Record screens, browser IndexedDB save/reload E2E, and physical Hindi/English/Hinglish smoke remain pending and are explicitly documented. This PR does not claim live voice accuracy or final Phase 03 approval.

# Security and privacy

Candidate dispatch checks turn and generation identity; interim input is not dispatched by the integration boundary. No raw audio or transcript is persisted, and all source labels remain from the existing voice contracts. No new dependencies or network services were added.

# Reviewer checklist

- [ ] Review policy prompts and native-language copy.
- [ ] Route Conversation through the existing controller without creating a second state owner.
- [ ] Add Review/Record and persistence E2E before Phase 03 approval.
- [ ] Run actual browser microphone/TTS protocol and record evidence.
