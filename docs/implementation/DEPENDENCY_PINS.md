# Phase 01 dependency pins

Resolved 27 November 2026 from the public npm registry. `package.json` and `package-lock.json` contain exact versions; `npm ci` is required. Local host was Node 26.5.0/npm 12.0.1 and is outside the chosen supported range. The verified Docker builder is Node 24.13.0 with bundled npm 11.6.2. Direct package pins are listed in `package.json`: React/react-dom 19.3.1, Vite 8.4.0, Tailwind/@tailwindcss/vite 4.3.5, TypeScript 6.0.3 (typescript-eslint 8.74.0 accepts `<6.1`), Vitest/coverage 5.1.2, Playwright 1.65.1, ESLint 10.15.0, Prettier 3.10.1 and exact supporting plugins/types. Runtime packages are React and React DOM only. No paid service SDK is installed.

Verified Docker index digests:

- `node:24.13.0-bookworm-slim@sha256:4660b1ca8b28d6d1906fd644abe34b2ed81d15434d26d845ef0aced307cf4b6f`
- `nginxinc/nginx-unprivileged:1.29.4-alpine@sha256:a6c4f61f456b85b8fdf7ec7ab28cc3e299440e6fb4a9dea520e5fd8fd440025e`

The Nginx image was run and reported UID/GID 101 and `/usr/bin/wget`; Node image reported 24.13.0/npm 11.6.2. Both image indexes list linux/amd64 and linux/arm64, but only linux/amd64 was run locally. The npm registry was `https://registry.npmjs.org/`. `npm audit --omit=dev` and full `npm audit` each reported zero vulnerabilities on this date; this is advisory evidence, not a guarantee. Dependency licence inventory and independent clean clone remain pending. The lockfile SHA-256 should be refreshed in the final handoff after all dependency changes.
