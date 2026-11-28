# PR: Expand voice providers and add multilingual speech studio

## Summary

- Extend the private gateway to Sarvam Saaras v4 transcription in 22 documented Indian languages plus Indian English, while retaining Deepgram Nova-3 for agreement English recognition.
- Add Sarvam Bulbul v3 read-aloud for its 11 documented languages, with an explicit provider-supported speaker per language.
- Add a separate speech studio for short, consented transcription, transcript copy/clear, and exact-text playback when supported. It does not translate, parse, approve, or save non-Hindi/English transcripts as agreement terms.
- Fix the pending microphone-permission cancellation lifecycle and the mobile navbar clipping discovered during Playwright visual review.
- Keep API keys in the server-only gateway. Trust the proxy client IP only when the gateway runs behind Nginx, which overwrites `X-Real-IP`.

## Scope and safety

The agreement prompts, parser, and review flow remain supported in Hindi and English only. Expanded locales are available in a clearly separate transcription/playback tool. Capture requires explicit disclosure, is limited to 15 seconds and 5 MB, and transcript state is temporary to the open page. A pending permission request can be cancelled; a stream granted after cancellation is stopped without upload. When the transcription request has already been sent, stopping the wait makes that fact explicit. Zubaan does not persist captured audio or studio transcripts.

## Verification

- `npm run format:check`
- `npm run lint`
- `npm run typecheck`
- `npm test` — 43 Vitest tests and 6 mocked gateway tests; mocks exercise all 22 Sarvam Indic STT locales and all 11 Bulbul TTS locales without paid upstream calls.
- `npm run build`
- `E2E_BASE_URL=http://127.0.0.1:8082 npm run test:e2e` — 17/17 Playwright tests against the rebuilt Docker app. New cases cover Bengali capture/replay, consent, copy/clear, theme behavior, the landing CTA, mobile nav containment, and late microphone permission cancellation.
- Docker `GET /healthz` returned 200. The capability endpoint reported 23 configured transcription locales and 11 configured playback locales; this confirms environment-variable presence only.
- Desktop light and mobile light/dark screenshots were visually inspected. No live provider request was made.

## Limits and review

Real provider authentication/credits, linguistic accuracy, pronunciation, microphone quality, and physical speaker playback remain unverified. Do not describe this as multilingual agreement understanding; only Hindi and English are currently parsed and guided through agreement review. Use fictional phrases only.

The two pre-merge GitHub checks failed before producing code-level results because of the repository account billing/spending limit. Rerun required CI after that external issue is resolved. Keep this PR at the owner review checkpoint; do not merge until required checks and review are satisfied.

## Provider references

- [Sarvam Saaras v4 language codes](https://docs.sarvam.ai/api/api-guides-tutorials/speech-to-text/how-to/specify-language-codes)
- [Sarvam Bulbul language support](https://docs.sarvam.ai/api/api-guides-tutorials/text-to-speech/how-to/set-the-language)
- [Sarvam Bulbul v3 speaker recommendations](https://docs.sarvam.ai/api/api-guides-tutorials/text-to-speech/how-to/change-the-speaker-voice)

## Rollback

Revert this PR. It adds no server database or client record schema changes; existing records and their persistence format are untouched.
