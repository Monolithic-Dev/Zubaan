# Zubaan

Zubaan is a synthetic, fictional worker–hirer conversation prototype for making short daily-rate work terms easier to review. It uses a deterministic, versioned domain model with explicit role decisions, local persistence, canonical export, and labelled voice/text/sample provenance.

## Start

Use Docker Desktop with Linux containers and an available `localhost:8080` port:

```sh
docker compose up --build
```

Open `http://localhost:8080`. The first image pull and dependency install require internet. No `.env`, account, database, or API key is required. Stop with `docker compose down`.

Desktop Chrome on localhost is the intended voice test environment. Browser speech recognition can depend on provider/network availability and may send audio to a provider. Speech synthesis voices depend on the device. The app does not keep audio, transcripts, or consent after reload. Typed input and fixed sample input remain distinctly marked; neither is evidence of real microphone recognition. The home screen is usable without permission.

## Development and verification

Use Node 24.13.0 and npm 11.6.2. Run `npm ci`, then `npm run dev`. Checks: `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm run test`, `npm run test:coverage`, `npm run build`, and `npm run test:e2e` after `npm exec -- playwright install chromium`. End-to-end tests use deterministic sample and text input. For a built container on a different local port, set `E2E_BASE_URL` explicitly.

The manual physical microphone and audible prompt protocol is in [tests/live-protocol.md](tests/live-protocol.md). Automated speech mocks never count as live results. All data is fictional; the app does not provide identity verification, legal signatures, payment transfer, secure-vault guarantees, remote sharing, or an interactive payment ledger. Export digests prove self-consistency only. See [release checklist](docs/release/RELEASE_CHECKLIST.md) and [Phase 07 handoff](docs/implementation/PHASE_07_HANDOFF.md) for current gates and limitations.
