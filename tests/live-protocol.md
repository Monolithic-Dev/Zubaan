# Phase 01 human voice preflight

Run only on the built Docker origin in desktop Chrome with a physical microphone, speaker, and two consenting team members. Use fictional phrases from `fixtures/phase01-preflight.json`; alternate A/B speakers across odd/even IDs. Record each first attempt, including failures, in `docs/evaluation/phase-01-preflight.md`. The app does not record audio or persist transcripts. Do not commit captured speech text.

1. Confirm no permission prompt on home load. Enter preflight, choose the listed locale, read the remote-provider notice, and explicitly allow microphone.
2. Speak each phrase naturally. If needed, select **Finish speaking**. Mark provider start, final, elapsed time, and whether all listed facts survived. Record failed attempts before any guided retry.
3. Explicitly allow spoken playback and play the fixed Hindi and English prompts separately. Record actual voice language, whether each was audible and understood. Verify cancellation and no overlapping microphone use.
4. Deny microphone permission in a separate clean profile. Verify the text and sample paths remain usable and labeled TEXT/SAMPLE. Confirm hidden-tab cancellation and no automatic restart.
5. Report numerator and denominator for all 12 first attempts, each 4-case category, and both TTS prompts. The target is at least 9/12 intact and 3/4 in each category, with a genuine final in both selected locales and audible/intelligible prompts. This is a preliminary gate, not the final 40-attempt evaluation.
