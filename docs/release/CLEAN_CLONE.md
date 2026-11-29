# Clean-clone verification record

Status: **LOCAL PRIVATE SIMULATION PASSED; REQUIRED INDEPENDENT/PUBLIC GATE PENDING**

## Run record

| Field | Observed value |
|---|---|
| Date | 2026-11-28 (IST) |
| Source | Temporary local Git clone of `main` at `8e6a71d5aa7209ce7acb3bfa1d3d130b0f8df2e9` |
| `.env` at clone start | Absent |
| `node_modules` at clone start | Absent |
| Host Node | `v26.5.0`, outside the repository's supported `>=24.13.0 <25` range |
| Supported build path | Docker Compose, clean `--no-cache` image build using the repository's pinned Node 24 build image |
| App URL | `http://127.0.0.1:8083` (isolated local port because other local services occupied canonical ports) |
| Secrets | No provider secrets supplied to the isolated project |
| Cleanup | Temporary Compose project stopped; temporary clone removed; existing app on port 8082 returned `ok` afterward |

## Observed results

- `docker compose build --no-cache` completed. Its build stage ran `npm ci`, audited 205 packages with zero reported vulnerabilities, and completed the production build.
- The isolated web and voice containers reached healthy status. `GET /healthz` returned `200` with `ok`.
- The keyless capability response reported `stt.hi-IN=false`, `stt.en-IN=false`, and `tts=false`; this is expected without provider credentials and proves no voice capability by itself.
- `npm run test:e2e` against the isolated origin passed all 18 Playwright tests.
- The existing configured app on port 8082 remained healthy after the isolated stack was stopped.

## Limits and outstanding gate

This was a local clone on the developer workstation. It was not an anonymous public clone, a second machine, or a teammate's clean profile. The repository was private during this run. It therefore does not satisfy the independent/public clone release gate. No physical microphone, audible TTS, two-person conversation, or offline-after-load manual browser check was performed in this run. Host `npm ci` was not a valid alternative: host Node was outside the supported range and access to the host npm cache was denied. The pinned container build path was the tested path.

The private clone and Compose project were temporary and have been removed. The test command and result are recorded here; no raw user audio or transcript was collected.
