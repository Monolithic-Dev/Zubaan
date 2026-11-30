import { expect, test } from "@playwright/test";

async function installFakeMicrophone(page: import("@playwright/test").Page) {
  await page.route("**/api/voice/capabilities", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ stt: { "en-IN": true, "hi-IN": true } }),
    }),
  );
  await page.addInitScript(() => {
    class FakeMediaRecorder {
      static isTypeSupported() {
        return true;
      }
      state = "inactive";
      mimeType = "audio/webm";
      ondataavailable: ((event: { data: Blob }) => void) | null = null;
      onstop: (() => void) | null = null;
      onerror: (() => void) | null = null;
      start() {
        this.state = "recording";
      }
      stop() {
        if (this.state === "inactive") return;
        this.state = "inactive";
        this.ondataavailable?.({ data: new Blob(["synthetic test audio"]) });
        this.onstop?.();
      }
    }
    Object.defineProperty(window, "MediaRecorder", {
      configurable: true,
      value: FakeMediaRecorder,
    });
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      value: {
        getUserMedia: async () => ({
          getTracks: () => [
            {
              stop: () => {
                window.__voiceTrackStopped = true;
              },
            },
          ],
        }),
      },
    });
  });
  await page.goto("/app/new");
  await page.getByRole("button", { name: "Continue as guest" }).click();
  await page
    .getByText(/I understand this short voice turn will be sent/)
    .click();
}

declare global {
  interface Window {
    __voiceTrackStopped?: boolean;
  }
}

test("cancelling during microphone capture stops tracks without uploading", async ({
  page,
}) => {
  await installFakeMicrophone(page);
  let uploads = 0;
  await page.route("**/api/voice/transcribe", async (route) => {
    uploads += 1;
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ transcript: "unexpected" }),
    });
  });

  await page.getByRole("button", { name: "Speak a proposal" }).click();
  await expect(
    page.getByRole("button", { name: "Finish and transcribe" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Cancel voice turn" }).click();
  await expect(page.getByRole("status")).toContainText(
    "Voice turn cancelled. No transcript was applied.",
  );
  expect(await page.evaluate(() => window.__voiceTrackStopped)).toBe(true);
  expect(uploads).toBe(0);
  await expect(page.getByLabel("Or type what was proposed")).toHaveValue("");
});

test("cancelling an in-flight provider request prevents a late transcript from changing the draft", async ({
  page,
}) => {
  await installFakeMicrophone(page);
  await page.route("**/api/voice/transcribe", async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    await route
      .fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          transcript: "Three days of painting at seven hundred rupees per day.",
          provider: "test fixture",
        }),
      })
      .catch(() => undefined);
  });

  await page.getByRole("button", { name: "Speak a proposal" }).click();
  await page.getByRole("button", { name: "Finish and transcribe" }).click();
  await expect(page.getByText("Transcribing this turn…")).toBeVisible();
  await page.getByRole("button", { name: "Cancel voice turn" }).click();
  await expect(page.getByRole("status")).toContainText(
    "Voice turn cancelled. No transcript was applied.",
  );
  await page.waitForTimeout(900);
  await expect(page.getByLabel("Or type what was proposed")).toHaveValue("");
  await expect(page.getByLabel("Whole days")).toHaveValue("");
  await expect(page.getByLabel(/Daily rate/)).toHaveValue("");
});
