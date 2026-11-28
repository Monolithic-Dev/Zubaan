# ADR: Server-side speech providers

Status: Accepted for the product recovery implementation

## Decision

Speech requests go through a same-origin Node gateway. Hindi speech recognition uses Sarvam Saaras v4 in code-mixed mode; Indian English recognition uses Deepgram Nova-3 with smart formatting. Read-back uses Sarvam Bulbul v3, returning MP3 to the browser. Provider keys are supplied only to the gateway process from `.env` through Docker Compose interpolation. They are never build arguments or frontend variables.

The browser captures audio only after role-scoped microphone consent, with a 15 second maximum and 5 MB request limit. Audio is held in memory for the request and is not persisted or logged by Zubaan. User-visible text explains the external provider processing before capture. Failed or unavailable voice remains recoverable through typed and fictional sample input.

## Boundaries

- Gateway accepts only `hi-IN` and `en-IN`, known browser audio MIME types, up to 5 MB audio, and up to 500 characters for synthesis.
- Hindi maps to Sarvam Saaras v4 `codemix`; English maps to Deepgram Nova-3 `en-IN`. Speech remains a candidate transcript; the app's existing review and confirmation steps remain mandatory.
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
