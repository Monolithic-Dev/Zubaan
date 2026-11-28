# ADR: Server-side speech providers

Status: Accepted for the product recovery implementation

## Decision

Speech requests go through a same-origin Node gateway. Agreement conversation recognition remains Hindi (Sarvam Saaras v4, code-mixed mode) and Indian English (Deepgram Nova-3, smart formatting). The separate transcription studio uses Sarvam Saaras v4 for its documented 22 Indian languages plus English; Indian English continues to use Deepgram. Sarvam Bulbul v3 reads text in its documented 11 languages, returning MP3 to the browser. The studio is transcription/playback only: it does not translate transcripts, interpret additional languages into agreement fields, or save transcript text. Provider keys are supplied only to the gateway process from `.env` through Docker Compose interpolation. They are never build arguments or frontend variables.

The browser captures audio only after role-scoped microphone consent, with a 15 second maximum and 5 MB request limit. Audio is held in memory for the request and is not persisted or logged by Zubaan. User-visible text explains the external provider processing before capture. Failed or unavailable voice remains recoverable through typed and fictional sample input.

## Boundaries

- Gateway accepts the explicit Saaras v4 REST language code list (22 Indian languages plus `en-IN`) and the supported Bulbul v3 TTS language subset. Hindi maps to Saaras v4 `codemix`; other Sarvam STT locales use `transcribe`; Indian English agreement recognition maps to Deepgram Nova-3 `en-IN`.
- Agreement parsing, prompts, review and confirmation are still supported only in Hindi and English. Other-language studio transcripts remain visible only in the current page, can be copied/cleared, and can be spoken back only when Bulbul supports that language. They are not submitted to the term parser.
- Gateway accepts known browser audio MIME types, up to 5 MB audio, and up to 500 characters for synthesis. Its public capability response lists provider configuration per supported speech locale without exposing credentials.
- All upstream calls have a 30 second timeout. Audio is not written to disk. Errors are normalized and do not include provider response bodies or credentials.
- Deepgram `mip_opt_out=true` is requested. Provider processing, retention, pricing, and regional treatment remain governed by provider terms and account settings.
- With a missing key, the gateway reports a clear unavailable response and typed/sample flow continues.
- Do not enable live agreements or use real personal/employment audio without separate privacy, provider-terms, and security review.

## Consequences

The compose deployment includes a small Node service behind same-origin Nginx. Local voice availability depends on configured keys and provider account access. Browser clients never receive credentials. Provider routes are covered by validation tests; live network and acoustic quality still require a real microphone/user experience check.

## Official provider references

- [Deepgram pre-recorded speech-to-text](https://developers.deepgram.com/reference/speech-to-text/listen-pre-recorded)
- [Sarvam speech-to-text REST](https://docs.sarvam.ai/api-reference-docs/speech-to-text/transcribe)
- [Sarvam text-to-speech REST and streaming](https://docs.sarvam.ai/api/api-guides-tutorials/text-to-speech/rest-api)
- [Sarvam Saaras v4 language codes](https://docs.sarvam.ai/api/api-guides-tutorials/speech-to-text/how-to/specify-language-codes)
- [Sarvam Bulbul language support](https://docs.sarvam.ai/api/api-guides-tutorials/text-to-speech/how-to/set-the-language)
- [Sarvam Bulbul v3 speaker selection](https://docs.sarvam.ai/api/api-guides-tutorials/text-to-speech/how-to/change-the-speaker-voice)
