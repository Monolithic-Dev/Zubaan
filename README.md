# Zubaan

**Agree on work and wages, in your own words.** Zubaan is a browser prototype for reviewing fictional daily-rate work terms in Hindi or English. It makes the daily rate, planned total, proposed advance and payment date easier to say back and inspect together.

[![CI](https://github.com/Monolithic-Dev/Zubaan/actions/workflows/ci.yml/badge.svg)](https://github.com/Monolithic-Dev/Zubaan/actions/workflows/ci.yml)
[![Apache 2.0 license](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)

[Quick start](#quick-start) · [Try the product](#product-flow) · [Technology](#technology) · [Development](#development-and-verification) · [Limitations](#limitations)

## Product flow

Start from the landing page, choose **Start a work agreement** or **Try a fictional demo**, then continue as a guest. The agreement screen accepts a browser-recognized phrase, typed proposal, or labelled sample. The same bounded parser and session controller handle those inputs; the user confirms unresolved terms in an explicit form before a revision is created.

The prototype supports these routes:

| Route                 | Purpose                                                   |
| --------------------- | --------------------------------------------------------- |
| `/`                   | Product landing page and fictional example                |
| `/app`                | Guest workspace                                           |
| `/app/new`            | New fictional agreement and guided review                 |
| `/app/records`        | Records explicitly saved in this browser                  |
| `/app/records/:id`    | Record terms, revision history and export verification    |
| `/app/settings`       | Local profile, language, motion preference and data reset |
| `/app/settings/voice` | Browser voice diagnostics                                 |
| `/help`               | Product explanation and limits                            |

For shared review, each role must review the exact current revision, pass a daily-rate/unit comprehension check, and explicitly accept it. Changing the payment date creates a new revision and requires new decisions. A worker can also save a personal record without inviting another role. Saving is a separate, explicit action. Export uses the saved snapshot and verifies its digest before download.

## Quick start

Requirements: Docker Desktop with Linux containers and Docker Compose v2. The typed and fictional sample flows need no API key. Live STT and TTS use optional server-side Deepgram and Sarvam credentials.

```sh
git clone https://github.com/Monolithic-Dev/Zubaan.git
cd Zubaan
docker compose up --build
```

Copy `.env.example` to `.env` and set `DEEPGRAM_API_KEY` and `SARVAM_API_KEY` to enable live voice. Compose reads these values for the private voice service; they are never passed to the browser or baked into the frontend image. Open <http://localhost:8080>. The first build downloads pinned base images and npm dependencies. Compose binds to loopback on port 8080. Set `WEB_PORT=8081` in `.env` if port 8080 is occupied. Stop the foreground service with `Ctrl+C`; use `docker compose down` to remove its containers and network.

PowerShell health check:

```powershell
docker compose ps
curl.exe -fsS http://localhost:8080/healthz
```

Bash or zsh:

```sh
docker compose ps
curl -fsS http://localhost:8080/healthz
```

The static health endpoint returns `ok`; it does not certify speech-provider or microphone availability. If the port is occupied, identify the process using it before restarting Compose.

## Voice and input modes

- **Hindi speech recognition (STT):** Sarvam Saaras v4 via the private same-origin gateway, in code-mixed mode.
- **Indian English speech recognition (STT):** Deepgram Nova-3 via the private same-origin gateway.
- **Spoken read-back (TTS):** Sarvam Bulbul v3 via the gateway, streamed as MP3 to the browser.
- **Typed and sample paths:** keyless fallbacks that still pass through the bounded parser, term validation, revision creation, review and persistence workflow.

Microphone capture requires explicit per-role consent and a secure context such as localhost or HTTPS. Capture is user initiated, limited to 15 seconds and 5 MB, held in memory for one provider request, and not persisted by Zubaan. The selected provider processes speech remotely; use fictional phrases only. Provider terms and account settings govern provider-side retention and processing. Recognition and synthesis can fail; use the visible terms and typed path when they do. Deepgram/Sarvam credentials remain server-side. See [the provider ADR](docs/architecture/ADR-VOICE-PROVIDERS.md).

## Technology

<a href="https://techicons.dev/icons/react"><img src="https://icon.icepanel.io/Technology/svg/React.svg" width="36" height="36" alt="React"></a>
<a href="https://techicons.dev/icons/typescript"><img src="https://icon.icepanel.io/Technology/svg/TypeScript.svg" width="36" height="36" alt="TypeScript"></a>
<a href="https://techicons.dev/icons/docker"><img src="https://icon.icepanel.io/Technology/svg/Docker.svg" width="36" height="36" alt="Docker"></a>

| Layer                  | Technology                                                                                       |
| ---------------------- | ------------------------------------------------------------------------------------------------ |
| UI                     | React 19.3.1, TypeScript 6.0.3, Tailwind CSS 4.3.5                                               |
| Build and tooling      | Vite 8.4.0, Node.js 24.13.0, npm 11.6.2, ESLint, Prettier                                        |
| Voice                  | Sarvam Saaras v4 (Hindi STT), Deepgram Nova-3 (English STT), Sarvam Bulbul v3 (TTS)              |
| Domain                 | Bounded Hindi/English number and date parsing, term validation, revision and decision controller |
| Persistence and export | IndexedDB, Web Crypto SHA-256 snapshots, JSON export                                             |
| Tests                  | Vitest 5.1.2, Playwright 1.65.1                                                                  |
| Runtime                | Digest-pinned Node voice gateway and unprivileged Nginx web container                            |

Icons in this section link to TechIcons. The application has no runtime dependency on the icon host or external fonts.

## Architecture

```mermaid
flowchart LR
  Home[Landing page] --> Guest[Guest workspace]
  Guest --> Input[Provider speech, typed phrase, or sample]
  Input --> Gateway[Same-origin private speech gateway]
  Gateway --> STT[Deepgram or Sarvam STT]
  Gateway --> TTS[Sarvam Bulbul TTS]
  Input --> Parser[Bounded parser and explicit term clarification]
  Parser --> Session[Session controller and validated terms]
  Session --> Revision[Hashed immutable revision]
  Revision --> Readback[Visible and optional spoken read-back]
  Readback --> Check[Daily-rate and unit teach-back]
  Check --> Review[Personal path or separate role decisions]
  Review --> Store[Explicit local IndexedDB save]
  Store --> History[Records and revision history]
  History --> Export[Digest-verified snapshot export]
```

`src/nlp/` extracts only supported values and leaves ambiguity for the user. `src/app/sessionController.ts` fences input to the current session, role and revision, and coordinates domain transitions. `src/domain/` owns term validation and revisions. `src/persistence/` stores only on explicit save. `src/export/` builds and verifies canonical snapshots. Nginx serves the app, proxies bounded voice requests to the private Node gateway, and exposes health checks. The gateway processes requests in memory and does not provide a server database.

## Development and verification

Use the Node and npm versions pinned by `.nvmrc` and `package.json`.

```sh
npm ci
npm run dev
```

Open <http://127.0.0.1:5173> for development. The production preview runs on port 4173 after `npm run build`.

To use configured speech providers during Vite development, run `npm run dev:voice` in a second terminal. Copy `.env.example` to `.env` and set the provider keys; the Vite proxy sends `/api/voice` to the local gateway.

| Command                  | Check                                                       |
| ------------------------ | ----------------------------------------------------------- |
| `npm run format:check`   | Prettier formatting                                         |
| `npm run lint`           | ESLint with zero warnings                                   |
| `npm run typecheck`      | TypeScript without emit                                     |
| `npm test`               | Unit and mocked gateway suites                              |
| `npm run test:coverage`  | Unit suite with coverage report                             |
| `npm run eval:synthetic` | Synthetic scoring-helper tests; not a live speech benchmark |
| `npm run build`          | Typecheck and production bundle                             |
| `npm run test:e2e`       | Playwright against the built preview                        |

To run the browser tests against a running Compose image:

```powershell
$env:E2E_BASE_URL = 'http://127.0.0.1:8080'
npm run test:e2e
Remove-Item Env:E2E_BASE_URL
```

The current Playwright coverage exercises guest routes, typed/sample entry, personal save, reload, export verification, two-role teach-back, date revision, stale approval replacement and mobile layout. Automated tests do not establish real microphone accuracy or that a person heard TTS.

## Local data and privacy

Saved records remain in IndexedDB for this browser profile and origin. They do not sync or have a server backup. The Settings reset action deletes local records and preferences from this browser after confirmation. Exported files are separate copies and are not erased by that reset.

All names and work terms in the demo should be fictional. Role selection and acceptance are self-declared actions on a shared device; they do not verify identity, free consent or legal enforceability. A proposed advance is not money received. The planned total assumes every planned day is worked. The app does not verify work, payment or wage recovery.

## Limitations and pending evidence

- The bounded parser recognizes selected number, rate and date patterns. Names, work descriptions and unresolved or ambiguous fields require user confirmation. It does not understand unrestricted conversation.
- The current teach-back checks the amount and daily unit. It is not a complete assessment of comprehension.
- The on-screen amendment path currently covers the payment due date.
- Declining shared review now offers a fresh worker-only draft. It reuses the displayed terms only; the new record ID, session, decisions, consents and shared revision history are separate. The worker must review and save it again.
- After two shared role decisions, control returns to the worker for the final shared-save choice. A hirer cannot save the shared record on the worker’s behalf.
- Hindi STT uses Sarvam Saaras v4, English STT uses Deepgram Nova-3, and TTS uses Sarvam Bulbul v3 through the private gateway. `.env` keys are optional for local startup; live provider flows require valid keys and account access.
- Physical microphone and speaker tests on branded desktop Chrome, provider degradation benchmarks, the 40-utterance protocol, and field validation remain pending. CI transcripts are not live-speech evidence.
- Login/signup, cross-device sync and the payment ledger are intentionally absent. No worker's real personal data should be entered.

This repository is a synthetic hackathon prototype, not a production workforce records service. See [the recovery audit](docs/implementation/PRODUCT_RECOVERY_AUDIT.md), [phase specifications](phases/00_IMPLEMENTATION_INDEX.md), [threat review](docs/security/THREAT_REVIEW.md) and [manual speech protocol](tests/live-protocol.md) for additional evidence and release gates.
