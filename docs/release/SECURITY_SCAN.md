# Security and dependency review

Automated review scope: tracked source, Docker/Nginx configuration, lockfile and CI workflow. No runtime secrets or external service credentials are required. `.env`, audio formats, logs, build output and local test artifacts are ignored. Nginx is unprivileged, static-only, loopback-bound, denies non-GET/HEAD methods, disables API fall-through, and emits CSP, frame, referrer, content-type and microphone policy headers.

`npm audit --omit=dev`, full audit, clean-clone review, image scan and manual credential review remain release tasks; no clean-release claim is made until those commands are run and recorded.
