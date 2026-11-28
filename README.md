# Zubaan

**A browser-based prototype for making spoken daily-rate work terms easier to review.**

[![CI](https://github.com/Monolithic-Dev/Zubaan/actions/workflows/ci.yml/badge.svg)](https://github.com/Monolithic-Dev/Zubaan/actions/workflows/ci.yml)
[![Apache 2.0 license](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)

[Quick start](#quick-start) · [Product scope](#product-scope) · [Architecture](#architecture) · [Development](#development) · [Release status](#release-status)

## Overview

A daily rate, planned total, proposed advance, and payment deadline can sound straightforward in conversation and still be understood differently by each person. Zubaan explores how guided prompts and readback can make those distinctions explicit. The demo uses fictional work arrangements only.

The home screen illustrates three days of painting at ₹700 per day, for a planned total of ₹2,100. It identifies ₹500 as a proposed advance and shows the payment deadline separately.

## Quick start

With Git, Docker running Linux containers, and Docker Compose v2:

```sh
git clone https://github.com/Monolithic-Dev/Zubaan.git
cd Zubaan
docker compose up --build -d --wait
```

Open <http://localhost:8080>. The first build needs internet access for the pinned base images and npm packages. Startup requires no API key, account, or `.env` file. Compose binds to loopback on port 8080.

In Windows PowerShell:

```powershell
docker compose ps
curl.exe -fsS http://localhost:8080/healthz
```

In Bash or zsh:

```sh
docker compose ps
curl -fsS http://localhost:8080/healthz
```

The health endpoint should return `ok`. If `docker compose ps` shows no running service, check the startup output and run `docker compose ps -a` to look for an exited container. When finished, stop the demo with `docker compose down`.

## Product scope

| Area | Current state |
| --- | --- |
| Browser UI | Home, help, and voice setup with Hindi (`hi-IN`) and English (`en-IN`) selections. |
| Voice setup | Explicit microphone initiation, browser speech recognition, and spoken sample readback when a suitable voice is available. |
| Fallback | Labelled typed text and fixed synthetic samples exercise voice setup without a microphone. |
| Domain modules | Deterministic parsing, term validation, revision and decision logic, and guided dialogue components. |
| Storage and export modules | IndexedDB repository, canonical JSON snapshots, digest verification, and a print data model. The shipped UI does not expose a complete agreement-to-save-to-export journey. |

To try the interface, select **Check voice setup**, choose a language and an input path, and follow the on-screen controls. Desktop Chrome on localhost is the reference environment for manual speech testing. Browser support, permissions, installed voices, and provider connectivity affect availability. Use the typed or sample path when speech is unavailable.

## Architecture

```mermaid
flowchart LR
    Build["Node.js + Vite build"] --> Host["Unprivileged Nginx"]
    Host --> UI["React browser UI"]
    UI --> Preflight["Voice setup and turn manager"]
    Preflight --> Speech["Browser recognition and synthesis"]
    Preflight --> Fallback["Typed and sample input"]

    Parser["Parser and validation"] --> Domain["Revision and decision logic"]
    Domain --> Store["IndexedDB repository"]
    Store --> Export["Canonical snapshot and print model"]
```

The first row of flows shows the browser runtime. The parser, domain, storage, and export paths describe implementation modules and their responsibilities. The static server delivers assets and `GET /healthz`. It does not provide an application API.

| Path | Responsibility |
| --- | --- |
| [`src/app/`](src/app) and [`src/ui/`](src/ui) | App entry, routes, controller code, screens, and components |
| [`src/voice/`](src/voice) | Speech adapters, turn lifecycle, and explicit input provenance |
| [`src/nlp/`](src/nlp), [`src/dialogue/`](src/dialogue), and [`src/domain/`](src/domain) | Parsing, prompts, validation, and versioned state |
| [`src/persistence/`](src/persistence) and [`src/export/`](src/export) | Browser storage, canonical serialization, digest verification, and print projection |
| [`tests/`](tests) and [`scripts/`](scripts) | Unit and browser tests, fixtures, manual protocol, and evaluation helpers |
| [`docs/`](docs) and [`phases/`](phases) | Architecture, phase handoffs, release evidence, and implementation specifications |

### Tech stack

<a href="https://techicons.dev/icons/react"><img src="https://icon.icepanel.io/Technology/svg/React.svg" width="36" height="36" alt="React"></a>
<a href="https://techicons.dev/icons/typescript"><img src="https://icon.icepanel.io/Technology/svg/TypeScript.svg" width="36" height="36" alt="TypeScript"></a>
<a href="https://techicons.dev/icons/docker"><img src="https://icon.icepanel.io/Technology/svg/Docker.svg" width="36" height="36" alt="Docker"></a>

| Layer | Technology |
| --- | --- |
| UI and styling | React 19.3.1, TypeScript 6.0.3, Tailwind CSS 4.3.5 |
| Build and tooling | Vite 8.4.0, Node.js 24.13.0, npm 11.6.2, ESLint, Prettier |
| Browser APIs | Web Speech, IndexedDB, Web Crypto |
| Quality | Vitest 5.1.2, Playwright 1.65.1, GitHub Actions |
| Runtime | Docker Compose and a digest-pinned unprivileged Nginx image |

Icons are served by [TechIcons](https://techicons.dev/).

## Development

Use the versions pinned in [`.nvmrc`](.nvmrc) and [`package.json`](package.json).

```sh
npm ci
npm run dev
```

Open <http://127.0.0.1:5173>. Use `npm run build` to produce `dist/`. After building, `npm run preview` serves the production bundle on port 4173.

| Command | Verification |
| --- | --- |
| `npm run format:check` | Prettier check without rewriting files |
| `npm run lint` | ESLint with zero warnings allowed |
| `npm run typecheck` | TypeScript check without emitting files |
| `npm run test` | Vitest suite |
| `npm run test:coverage` | Vitest suite with coverage |
| `npm run eval:synthetic` | Scoring-helper tests. The full fixture benchmark is pending. |
| `npm run build` | Typecheck and production bundle |
| `npm run test:e2e` | Playwright browser tests against the built app |

```sh
npm run build
npm exec -- playwright install chromium
npm run test:e2e
```

The browser test harness starts the preview server by default. To target a running Compose instance use `E2E_BASE_URL=http://127.0.0.1:8080 npm run test:e2e` in Bash, or `$env:E2E_BASE_URL = 'http://127.0.0.1:8080'` before running the test command in PowerShell. Automated browser tests and [manual speech checks](tests/live-protocol.md) provide separate evidence.

## Privacy and security

Use fictional aliases and terms. Voice recognition may send audio to a browser-selected provider, and speech synthesis may process readback text externally depending on the selected voice. The application does not intentionally retain raw audio. IndexedDB data belongs to the browser profile and origin. Clearing site data can remove it, and exported copies are managed separately.

Canonical SHA-256 digests support snapshot consistency checks. Identity, trusted time, signatures, and proof of payment are outside that contract. Nginx applies a Content Security Policy and Permissions Policy through [its response-header configuration](nginx/headers.conf). See the [threat review](docs/security/THREAT_REVIEW.md) for known risks and gaps.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Compose cannot bind port 8080 | Stop the process already using that port before retrying. |
| Home loads but microphone fails | Use localhost, check Chrome and OS microphone permissions, and confirm an input device is available. |
| Readback is silent or no matching voice is available | Check the output device and installed language voices. Continue with visible text. |
| Playwright cannot find Chromium or load the preview | Install Chromium with the command above, build first, and check whether `E2E_BASE_URL` is set. |

## Release status

Zubaan is a **synthetic prototype**. Release evidence still pending includes a second-setup clean clone, the full synthetic fixture benchmark, 40 live speech attempts, a two-participant session, manual accessibility checks, and verified submission assets. See the [release checklist](docs/release/RELEASE_CHECKLIST.md) and [Phase 07 handoff](docs/implementation/PHASE_07_HANDOFF.md).

## Contributing

Use a focused branch and pull request. Include the behavior changed, reproducible checks, and any remaining limitations. Run the format, lint, type, test, and build checks before requesting review. Use fictional data in fixtures, screenshots, and bug reports. The [phase index](phases/00_IMPLEMENTATION_INDEX.md) and [architecture documents](docs/architecture) describe the intended scope.

## License and credits

Zubaan is maintained by Code Blooded and distributed under the [Apache License 2.0](LICENSE). README structure draws on the feature and operations breakdown in [Diagram-Ops](https://github.com/Mahakisore7/Diagram-Ops), the implementation detail in [NeuroVault](https://github.com/Mahakisore7/Neuro_Vault), and the product-first organization of [MessFit](https://github.com/IDEA-Amrita/Mess-Fit).
