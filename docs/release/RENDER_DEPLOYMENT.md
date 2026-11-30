# Render deployment

Zubaan uses two Render services. The public web service serves the static client and proxies `/api/voice/*` to the private voice gateway over Render's private network. The gateway has no public URL and holds the Deepgram and Sarvam credentials.

## Create the Blueprint

1. Merge this configuration to `main` and open Render's **New → Blueprint** flow for `Monolithic-Dev/Zubaan`.
2. Select branch `main` and Blueprint path `render.yaml`.
3. Review the two `starter` service plans and their current prices in Render before confirming creation. Both services are configured in Singapore so they share a region and private network.
4. Enter `DEEPGRAM_API_KEY` and `SARVAM_API_KEY` as secret values for `zubaan-voice` only. Never commit either key or put it on `zubaan-web`.
5. Create the Blueprint and wait for both services to finish deploying.

## Verify the deployment

- Open the public `zubaan-web` URL and confirm `/healthz` returns `200` with `ok`.
- Open the Voice Studio and confirm configured language capabilities appear. This confirms configuration presence only; it does not validate provider credentials.
- With fictional content and informed consent, test Hindi STT, Indian English STT, supported TTS, cancellation, and provider failure handling. Do not use real employment or payment details.
- Confirm the private `zubaan-voice` service has no public URL. Do not create a public endpoint for it.
- Check Render deploy logs for startup errors, but do not copy secrets into logs, tickets, or screenshots.

Render Blueprints sync future configuration changes and may affect service costs. Review the Blueprint diff and cost impact before accepting later syncs. Browser records remain local to each device; this deployment does not add accounts, cloud storage, or cross-device synchronization.
