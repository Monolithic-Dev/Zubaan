import { defineConfig } from "@playwright/test";
const target = process.env.E2E_BASE_URL ?? "http://127.0.0.1:4173";
export default defineConfig({
  testDir: "tests/e2e",
  use: {
    baseURL: target,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  ...(process.env.E2E_BASE_URL
    ? {}
    : {
        webServer: {
          command: "npm run preview",
          url: target,
          reuseExistingServer: !process.env.CI,
          timeout: 30000,
        },
      }),
});
