import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "@playwright/test";

const baseUrl = process.env.E2E_BASE_URL ?? "http://127.0.0.1:18080";
const outDir = process.argv[2] ?? "artifacts/revamp/baseline";
const routes = [
  ["home", "/"],
  ["workspace", "/app"],
  ["agreement", "/app/new"],
  ["agreement-sample", "/app/new?demo=1"],
  ["voice-studio", "/app/voice"],
  ["records", "/app/records"],
  ["record-not-found", "/app/records/not-found"],
  ["settings", "/app/settings"],
  ["voice-settings", "/app/settings/voice"],
  ["help", "/help"],
];
const sizes = [
  ["desktop", { width: 1440, height: 1000 }],
  ["mobile", { width: 390, height: 844 }],
];

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch({ headless: true });
const manifest = [];

try {
  for (const [routeName, route] of routes) {
    for (const [sizeName, viewport] of sizes) {
      for (const theme of ["light", "dark"]) {
        const context = await browser.newContext({
          viewport,
          colorScheme: theme,
          reducedMotion: "reduce",
        });
        await context.addInitScript((savedTheme) => {
          localStorage.setItem("zubaan-theme", savedTheme);
        }, theme);
        const page = await context.newPage();
        const errors = [];
        page.on("pageerror", (error) => errors.push(error.message));
        const response = await page.goto(new URL(route, baseUrl).toString(), {
          waitUntil: "networkidle",
        });
        await page.screenshot({
          path: `${outDir}/${routeName}-${sizeName}-${theme}.png`,
          fullPage: true,
          animations: "disabled",
        });
        manifest.push({
          route,
          routeName,
          size: sizeName,
          viewport,
          theme,
          status: response?.status() ?? null,
          title: await page.title(),
          heading: await page
            .locator("main h1")
            .first()
            .textContent()
            .catch(() => null),
          scrollWidth: await page
            .locator("body")
            .evaluate((body) => body.scrollWidth),
          clientWidth: await page
            .locator("html")
            .evaluate((html) => html.clientWidth),
          visibleButtons: await page.getByRole("button").allTextContents(),
          visibleLinks: await page.getByRole("link").allTextContents(),
          errors,
        });
        await context.close();
      }
    }
  }
} finally {
  await browser.close();
}

await writeFile(
  `${outDir}/manifest.json`,
  `${JSON.stringify(manifest, null, 2)}\n`,
);
console.log(`Captured ${manifest.length} screenshots to ${outDir}`);
console.log(
  `Routes with non-200 responses: ${manifest.filter((item) => item.status !== 200).length}`,
);
console.log(
  `Route/theme/viewport combinations with page errors: ${manifest.filter((item) => item.errors.length).length}`,
);
