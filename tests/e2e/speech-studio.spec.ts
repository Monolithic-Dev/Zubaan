import { expect, test } from "@playwright/test";

declare global {
  interface Window {
    __copied?: string;
    __resolveMic?: (stream: MediaStream) => void;
    __tracksStopped?: boolean;
  }
}

test("multilingual speech studio transcribes, plays, copies, and clears without saving", async ({
  page,
}) => {
  await page.addInitScript(() => {
    class FakeMediaRecorder {
      static isTypeSupported() {
        return true;
      }
      state = "inactive";
      mimeType = "audio/webm;codecs=opus";
      ondataavailable: ((event: { data: Blob }) => void) | null = null;
      onstop: (() => void) | null = null;
      onerror: (() => void) | null = null;
      constructor() {}
      start() {
        this.state = "recording";
      }
      stop() {
        if (this.state === "inactive") return;
        this.state = "inactive";
        this.ondataavailable?.({ data: new Blob(["fake audio"]) });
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
          getTracks: () => [{ stop() {} }],
        }),
      },
    });
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: async (text: string) => {
          window.__copied = text;
        },
      },
    });
  });

  let transcribedLocale = "";
  let spokenLocale = "";
  await page.route("**/api/voice/capabilities", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        stt: { "hi-IN": true, "en-IN": true },
        tts: true,
        languages: [
          { code: "bn-IN", name: "Bengali", stt: true, tts: true },
          { code: "hi-IN", name: "Hindi", stt: true, tts: true },
          { code: "en-IN", name: "English (India)", stt: true, tts: true },
        ],
      }),
    }),
  );
  await page.route("**/api/voice/transcribe", async (route) => {
    transcribedLocale = route.request().headers()["x-voice-locale"];
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        transcript: "কাল্পনিক নমুনা বাক্য",
        provider: "Sarvam Saaras",
      }),
    });
  });
  await page.route("**/api/voice/synthesize", async (route) => {
    spokenLocale = route.request().postDataJSON().locale;
    await route.fulfill({
      status: 200,
      contentType: "audio/mpeg",
      body: Buffer.from([0x49, 0x44, 0x33, 0x03]),
    });
  });

  await page.goto("/app/voice");
  await expect(
    page.getByRole("heading", { name: "Speak in your language." }),
  ).toBeVisible();
  const language = page.getByLabel("Speech language");
  await expect(language.locator("option")).toHaveCount(23);
  await language.selectOption("bn-IN");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: /Start recording/ }).click();
  await page.getByRole("button", { name: "Stop and transcribe" }).click();
  await expect(page.getByLabel("Temporary transcript")).toHaveValue(
    "কাল্পনিক নমুনা বাক্য",
  );
  expect(transcribedLocale).toBe("bn-IN");
  await page.getByRole("checkbox").uncheck();
  await expect(
    page.getByRole("button", { name: "Listen to transcript" }),
  ).toBeDisabled();
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Listen to transcript" }).click();
  await expect(page.locator("audio")).toBeVisible();
  expect(spokenLocale).toBe("bn-IN");
  await page.getByRole("button", { name: "Copy text" }).click();
  await expect(page.getByRole("status")).toContainText("copied");
  expect(await page.evaluate(() => window.__copied)).toBe("কাল্পনিক নমুনা বাক্য");
  await page.getByRole("button", { name: "Clear" }).click();
  await expect(page.getByLabel("Temporary transcript")).toHaveValue("");
});

test("studio remains within the viewport and readable in both themes", async ({
  page,
}) => {
  await page.goto("/app/voice");
  await page.setViewportSize({ width: 390, height: 844 });
  const navBounds = await page
    .locator(".site-header .actions > *")
    .evaluateAll((elements) =>
      elements.map((element) => {
        const { left, right } = element.getBoundingClientRect();
        return { left, right };
      }),
    );
  expect(navBounds.every((box) => box.left >= 0 && box.right <= 390)).toBe(
    true,
  );
  for (const theme of ["dark", "light"]) {
    await page.setViewportSize({ width: 390, height: 844 });
    const activeTheme = await page.locator("html").getAttribute("data-theme");
    if (activeTheme !== theme) {
      await page
        .getByRole("button", {
          name:
            activeTheme === "dark"
              ? "Switch to light theme"
              : "Switch to dark theme",
        })
        .click();
    }
    await expect(
      page.getByRole("heading", { name: /Speak in your language/ }),
    ).toBeVisible();
    const pageWidth = await page
      .locator("body")
      .evaluate((body) => body.scrollWidth);
    expect(pageWidth).toBeLessThanOrEqual(390);
    expect(await page.locator("html").getAttribute("data-theme")).toBe(theme);
  }
});

test("studio explains an unreachable voice gateway instead of checking forever", async ({
  page,
}) => {
  await page.route("**/api/voice/capabilities", (route) => route.abort());
  await page.goto("/app/voice");
  await expect(
    page.getByText(/Could not reach the private voice service/),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: /Start recording/ }),
  ).toBeDisabled();
});

test("landing page opens the separate multilingual voice studio", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Explore the voice studio/ }).click();
  await expect(page).toHaveURL(/\/app\/voice$/);
  await expect(
    page.getByRole("heading", { name: "Speak in your language." }),
  ).toBeVisible();
  await expect(
    page.getByText(
      /Agreement prompts and term understanding remain supported in Hindi and English only/,
    ),
  ).toBeVisible();
});

test("cancelling a pending permission prompt stops a late microphone stream", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "MediaRecorder", {
      configurable: true,
      value: class PendingPermissionRecorder {},
    });
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      value: {
        getUserMedia: () =>
          new Promise<MediaStream>((resolve) => {
            window.__resolveMic = resolve;
          }),
      },
    });
  });
  await page.route("**/api/voice/capabilities", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        stt: { "hi-IN": true, "en-IN": true },
        tts: true,
        languages: [{ code: "hi-IN", name: "Hindi", stt: true, tts: true }],
      }),
    }),
  );
  let uploadCount = 0;
  await page.route("**/api/voice/transcribe", async (route) => {
    uploadCount += 1;
    await route.fulfill({ status: 500, body: "unexpected upload" });
  });
  await page.goto("/app/voice");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: /Start recording/ }).click();
  await expect(page.getByRole("button", { name: "Cancel" })).toBeVisible();
  await page.getByRole("button", { name: "Cancel" }).click();
  await expect(page.getByRole("status")).toContainText("No audio was sent");
  await page.evaluate(() => {
    window.__resolveMic?.({
      getTracks: () => [
        {
          stop: () => {
            window.__tracksStopped = true;
          },
        },
      ],
    } as unknown as MediaStream);
  });
  await expect
    .poll(() => page.evaluate(() => window.__tracksStopped))
    .toBe(true);
  await page.waitForTimeout(100);
  expect(uploadCount).toBe(0);
});
