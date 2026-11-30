# Cloudflare Workers deployment

Zubaan can be deployed as a single Cloudflare Worker: the Worker serves the Vite-built React application and handles `/api/voice/*` requests. Provider credentials remain server-side as Worker secrets. This avoids a separate paid web service and voice gateway.

## Free plan fit and limits

Cloudflare Workers Free currently includes 100,000 requests per day and a 10 ms CPU-time limit per request. Each document, script, stylesheet, image, and API request can count toward the request quota because the Worker adds response security headers to static assets as well. Keep this deployment for a low-traffic demo and review the [current request and CPU limits](https://developers.cloudflare.com/workers/platform/limits/) before inviting a larger audience. Cloudflare may change plan limits; see [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/).

Cloudflare advertises Workers with a free starting tier and no credit card requirement on its [Workers product page](https://www.cloudflare.com/products/workers/). Account eligibility or regional onboarding requirements can change; confirm the signup flow before relying on that.

Speech requests are sent from the Worker to Deepgram or Sarvam. Cloudflare hosting does not include provider usage: check each provider's current plan, quota, and billing independently. The Worker limits uploaded audio to 5 MB and applies best-effort per-isolate request throttling. This throttle is not a globally consistent abuse-control system.

## Deploy using the Cloudflare dashboard

1. Create a Cloudflare account and open **Workers & Pages → Create → Connect to Git**. Choose the public `Monolithic-Dev/Zubaan` repository and the `main` branch.
2. Configure the build command as `npm ci && npm run build` and the deploy command as `npx wrangler deploy`. The repository root is the project root; `wrangler.jsonc` configures the Worker and `dist` static assets.
3. In the Worker’s **Settings → Variables and Secrets**, add `SARVAM_API_KEY` and `DEEPGRAM_API_KEY` as encrypted secrets. Never put provider keys in Vite variables, source files, Git, or browser-visible configuration.
4. Deploy and open the generated `workers.dev` URL. Check `/healthz` returns `200`, open the app, and confirm `/api/voice/capabilities` reports provider configuration. A configured flag does not prove the key, quota, or live provider operation is valid.
5. With fictional sample content and explicit consent, verify one Hindi and one supported English speech path, playback, cancellation, and provider error handling. Check Worker logs for errors without exposing request content or secrets.

For a command-line deployment, install the pinned dependencies, authenticate with `npx wrangler login`, add secrets using `npx wrangler secret put SARVAM_API_KEY` and `npx wrangler secret put DEEPGRAM_API_KEY`, then run `npm run build` and `npx wrangler deploy`. The secret commands prompt for values; do not paste secrets into command history or screenshots. Cloudflare documents [Worker secrets](https://developers.cloudflare.com/workers/configuration/secrets/) and [React/Vite Worker deployments](https://developers.cloudflare.com/workers/framework-guides/web-apps/react/).

## Verify before release

Run `npm ci`, `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, and `npx wrangler deploy --dry-run`. The Worker unit tests mock providers and do not use real speech credentials. A final real-browser microphone and provider check is manual and should be done only after deployment, with fictional content and informed consent.

## Product and privacy boundaries

The hosted app remains a fictional demonstration. It does not verify identity, establish consent, create legally binding agreements, or prove payment. Browser records remain local to the user’s device. The Worker proxies voice requests and does not add an account system or application database. Do not enter real employment or payment data.
