# Phase 01 smoke evidence

Date: 27 November 2026. Windows host, Docker Engine 29.7.2, Compose 5.3.1, linux/amd64. `docker compose config --quiet` passed. `docker compose up --build -d` built the image successfully, but container startup failed because an unrelated existing `spark` container binds host port 8080. It was not stopped. The canonical Compose startup gate is therefore **blocked**, not passed.

Temporary isolated check: `docker run --rm -d --name zubaan-phase01-smoke -p 127.0.0.1:18080:8080 zubaan-web`. HTTP observed: `/healthz` 200 with exact `ok\n`; `/` 200 HTML; `/assets/missing.js` 404; `/api/anything` 404; `POST /` 405. HEAD `/` returned 200 with no body. CSP, Permissions-Policy, nosniff, no-referrer, frame deny appeared on home, health and 404 responses. Nginx configuration test passed; container `id` reported UID/GID 101. `E2E_BASE_URL=http://127.0.0.1:18080 npm run test:e2e` passed 3/3 deterministic browser tests. No physical voice evidence was produced. The temporary `docker run` container has no Compose health status; the Compose healthcheck itself remains untested until port 8080 is free.

The built image predates the final minor source formatting/cancellation notification change; rebuild and repeat built-origin smoke after the final commit. Independent clean clone and public clone remain pending. No personal recordings or transcripts were used.
