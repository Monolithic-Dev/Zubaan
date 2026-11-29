import { expect, test } from "@playwright/test";

test("home feature cards stay readable and contained across responsive breakpoints", async ({
  page,
}) => {
  await page.goto("/");
  const heroHeading = page.getByRole("heading", {
    name: /A clear agreement starts with a conversation\./,
  });
  const heroAction = page.locator(".hero-copy").getByRole("button", {
    name: "Start a work agreement",
  });
  await expect(heroHeading).toBeVisible();
  await expect(heroAction).toBeVisible();
  await page.waitForTimeout(800);
  const grid = page.locator(".feature-grid");
  const cards = grid.locator(":scope > .workflow-card");
  await expect(cards).toHaveCount(4);

  for (const width of [320, 360, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const theme of ["dark", "light"]) {
      await page.evaluate((value) => {
        document.documentElement.dataset.theme = value;
      }, theme);
      const metrics = await grid.evaluate((element) => {
        const style = getComputedStyle(element);
        const gridColumns = style.gridTemplateColumns
          .split(" ")
          .filter(Boolean).length;
        const gridRect = element.getBoundingClientRect();
        const cardRects = Array.from(element.children, (card) => {
          const rect = card.getBoundingClientRect();
          return { left: rect.left, right: rect.right, width: rect.width };
        });
        const action = element.querySelector(".workflow-card h3");
        const actionRect = action?.getBoundingClientRect();
        const actionCardRect = action
          ?.closest(".card")
          ?.getBoundingClientRect();
        return {
          gridColumns,
          gridLeft: gridRect.left,
          gridRight: gridRect.right,
          cardRects,
          contentWithinCard:
            !!actionRect &&
            !!actionCardRect &&
            actionRect.left >= actionCardRect.left &&
            actionRect.right <= actionCardRect.right,
        };
      });
      const expectedColumns = width <= 540 ? 1 : width <= 900 ? 2 : 4;
      expect(metrics.gridColumns).toBe(expectedColumns);
      expect(metrics.gridLeft).toBeGreaterThanOrEqual(0);
      expect(metrics.gridRight).toBeLessThanOrEqual(width);
      expect(
        metrics.cardRects.every(
          (rect) => rect.width > 0 && rect.left >= 0 && rect.right <= width,
        ),
      ).toBe(true);
      expect(metrics.contentWithinCard).toBe(true);
      expect(await page.locator("html").getAttribute("data-theme")).toBe(theme);
      const heroMetrics = await page.evaluate(() => {
        const heading = document.querySelector(".hero h1")!;
        const action = [...document.querySelectorAll(".hero button")].find(
          (button) => button.textContent?.includes("Start a work agreement"),
        )!;
        const hero = document.querySelector(".hero")!;
        const rect = (node: Element) => {
          const box = node.getBoundingClientRect();
          return { left: box.left, right: box.right, width: box.width };
        };
        return {
          heading: rect(heading),
          action: rect(action),
          hero: rect(hero),
          opacity: getComputedStyle(heading).opacity,
        };
      });
      expect(Number(heroMetrics.opacity)).toBeGreaterThan(0.99);
      expect(heroMetrics.heading.width).toBeGreaterThan(0);
      expect(heroMetrics.action.left).toBeGreaterThanOrEqual(
        heroMetrics.hero.left,
      );
      expect(heroMetrics.action.right).toBeLessThanOrEqual(
        heroMetrics.hero.right,
      );
    }
  }
});

test("agreement read-back cards and sticky navigation render cleanly in both themes", async ({
  page,
}) => {
  await page.route("**/api/voice/synthesize", (route) =>
    route.fulfill({
      status: 503,
      contentType: "application/json",
      body: JSON.stringify({ message: "Read-back service unavailable." }),
    }),
  );
  await page.goto("/app/new?demo=1");
  await page.getByRole("button", { name: "Review these terms" }).click();
  await expect(
    page.getByRole("heading", { name: /complete term read-back/ }),
  ).toBeVisible();
  const header = page.getByRole("banner");
  await page.waitForTimeout(500);
  const headerBottom =
    (await header.boundingBox())!.y + (await header.boundingBox())!.height;
  const agreementEyebrow = await page
    .locator(".agreement-page > .eyebrow")
    .boundingBox();
  expect(agreementEyebrow && agreementEyebrow.y).toBeGreaterThanOrEqual(
    headerBottom,
  );
  const backLink = await page
    .locator(".agreement-page > .button-link")
    .boundingBox();
  expect(backLink && backLink.y).toBeGreaterThanOrEqual(headerBottom);
  const boxes = page.locator(".term-summary > div");
  await expect(boxes).toHaveCount(4);
  await page.getByRole("button", { name: "Play spoken read-back" }).click();
  const alert = page.getByRole("alert");
  const status = page.getByRole("status");
  await expect(alert).toContainText("Read-back service unavailable.");
  await expect(status).toHaveCount(0);
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 860 });
    for (const theme of ["dark", "light"]) {
      const toggle = page.getByRole("button", {
        name:
          theme === "dark" ? "Switch to dark theme" : "Switch to light theme",
      });
      if (await toggle.count()) await toggle.click();
      await page.mouse.move(0, 0);
      await page.waitForTimeout(250);
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await expect(header).toBeInViewport();
      const themeButtonBackground = await page
        .getByRole("button", {
          name:
            theme === "dark" ? "Switch to light theme" : "Switch to dark theme",
        })
        .evaluate((button) => getComputedStyle(button).backgroundColor);
      expect(themeButtonBackground).toBe(
        theme === "dark" ? "rgb(26, 41, 46)" : "rgb(255, 255, 255)",
      );
      const boxMetrics = await boxes.evaluateAll((elements) =>
        elements.map((element) => {
          const rect = element.getBoundingClientRect();
          return {
            left: rect.left,
            right: rect.right,
            top: rect.top,
            bottom: rect.bottom,
          };
        }),
      );
      expect(
        boxMetrics.every(
          (box) => box.left >= 0 && box.right <= width && box.bottom > box.top,
        ),
      ).toBe(true);
      expect(await page.locator("html").getAttribute("data-theme")).toBe(theme);
    }
  }
});

test("fictional sample follows the personal review, save, reload, and verified export path", async ({
  page,
}) => {
  await page.goto("/app/new?demo=1");
  await expect(page.getByLabel("Worker name")).toHaveValue("Raju");
  await page.getByRole("button", { name: "Review these terms" }).click();
  await expect(
    page.getByRole("heading", { name: /complete term read-back/ }),
  ).toBeVisible();
  await expect(
    page.locator(".readback-card").getByText("₹2,100"),
  ).toBeVisible();
  await expect(page.getByText(/अग्रिम प्रस्ताव है/)).toBeVisible();
  await page.getByRole("button", { name: "I reviewed these terms" }).click();
  await expect(
    page.getByRole("heading", { name: "Choose what happens next." }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Save personal record" }).click();
  await expect(page).toHaveURL(/\/app\/records\/.+/);
  await expect(
    page.getByRole("heading", { name: /painting for Raju/ }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Revision history" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Export and verify record" }).click();
  await expect(page.getByRole("status")).toContainText(
    "snapshot digest verified",
  );
  await page.reload();
  await expect(
    page.getByRole("heading", { name: /painting for Raju/ }),
  ).toBeVisible();
  await page.getByRole("link", { name: "My agreements" }).first().click();
  await expect(
    page.getByRole("heading", { name: "My agreements" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: /painting · Raju/ }),
  ).toBeVisible();
});

test("help identifies configured provider routing without claiming a successful provider call", async ({
  page,
}) => {
  await page.route("**/api/voice/capabilities", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        stt: { "hi-IN": true, "en-IN": true },
        tts: true,
      }),
    }),
  );
  await page.goto("/help");
  await expect(
    page.getByRole("heading", { name: "Speech service configuration" }),
  ).toBeVisible();
  await expect(
    page.getByText(
      /Configuration only; these checks do not verify provider credentials/,
    ),
  ).toBeVisible();
  await expect(
    page.getByText(
      /Hindi speech is sent to Sarvam and English speech to Deepgram/,
    ),
  ).toBeVisible();
  await expect(page.getByText("Configured").first()).toBeVisible();
});

test("typed proposal extracts supported values and asks for unresolved fields", async ({
  page,
}) => {
  await page.goto("/app/new");
  await page.getByRole("button", { name: "Continue as guest" }).click();
  await page
    .getByLabel("Or type what was proposed")
    .fill("Teen din painting, saat sau rupaye roz, paanch sau advance.");
  await page.getByRole("button", { name: "Use this phrase" }).click();
  await expect(page.getByLabel("Whole days")).toHaveValue("3");
  await expect(page.getByLabel("Daily rate (₹)")).toHaveValue("700");
  await expect(page.getByLabel("Proposed advance (₹)")).toHaveValue("500");
  await expect(page.getByLabel("Worker name")).toHaveValue("");
  await expect(page.getByLabel("Payment due date")).toHaveValue("");
  await expect(page.getByText(/Confirm the unresolved details/)).toBeVisible();
});

test("shared review requires two current-version rate-unit checks and separate decisions", async ({
  page,
}) => {
  await page.goto("/app/new?demo=1");
  await page.getByRole("button", { name: "Review these terms" }).click();
  await page.getByRole("button", { name: "I reviewed these terms" }).click();
  await page
    .getByRole("button", { name: "Invite the other role to review" })
    .click();
  await expect(
    page.getByRole("heading", { name: /Worker review/ }),
  ).toBeVisible();
  await page
    .getByLabel("What is the amount for one full day? Include “per day”.")
    .fill("700 per day");
  await page.getByRole("button", { name: "Check my understanding" }).click();
  await page
    .getByRole("button", { name: "I accept this exact version" })
    .click();
  await expect(
    page.getByRole("heading", { name: "One role has reviewed this version." }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Hand over to hirer" }).click();
  await expect(
    page.getByRole("heading", { name: /Hirer review/ }),
  ).toBeVisible();
  await expect(
    page.getByLabel(/What is the amount for one full day/),
  ).toHaveCount(0);
  await expect(page.getByText(/3 दिन painting/)).toHaveCount(0);
  await page
    .getByRole("button", { name: "I agree to review this version" })
    .click();
  await page.getByRole("button", { name: "I reviewed this version" }).click();
  await page
    .getByLabel("What is the amount for one full day? Include “per day”.")
    .fill("2100 total");
  await page.getByRole("button", { name: "Check my understanding" }).click();
  await expect(
    page.getByRole("button", { name: "I accept this exact version" }),
  ).toHaveCount(0);
  await page
    .getByLabel("What is the amount for one full day? Include “per day”.")
    .fill("700 per day");
  await page.getByRole("button", { name: "Check my understanding" }).click();
  await page
    .getByRole("button", { name: "I accept this exact version" })
    .click();
  await expect(
    page.getByRole("heading", { name: /Both roles reviewed this version/ }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Return to worker for final save choice" })
    .click();
  await page
    .getByRole("button", { name: "Worker: save shared record" })
    .click();
  await expect(page).toHaveURL(/\/app\/records\/.+/);
  await expect(page.getByText("Shared fictional record")).toBeVisible();
  await expect(page.getByText("WORKER + HIRER")).toBeVisible();
});

test("shared-review controls stay separated and inside the card at responsive widths", async ({
  page,
}) => {
  await page.goto("/app/new?demo=1");
  await page.getByRole("button", { name: "Review these terms" }).click();
  await page.getByRole("button", { name: "I reviewed these terms" }).click();
  await page
    .getByRole("button", { name: "Invite the other role to review" })
    .click();
  await expect(
    page.getByRole("heading", { name: /Worker review/ }),
  ).toBeVisible();
  await page
    .getByLabel(/What is the amount for one full day/)
    .fill("700 per day");

  const reviewCard = page.locator(".product-card").filter({
    has: page.getByLabel(/What is the amount for one full day/),
  });
  for (const width of [960, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    for (const theme of ["light", "dark"]) {
      const currentTheme = await page
        .locator("html")
        .getAttribute("data-theme");
      if (currentTheme !== theme) {
        await page
          .getByRole("button", {
            name:
              currentTheme === "dark"
                ? "Switch to light theme"
                : "Switch to dark theme",
          })
          .click();
        await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      }
      const cardBounds = await reviewCard.boundingBox();
      const controls = await reviewCard
        .locator(
          ".review-check input, .review-actions button, .review-stop-actions button",
        )
        .evaluateAll((elements) =>
          elements.map((element) => {
            const rect = element.getBoundingClientRect();
            return {
              left: rect.left,
              right: rect.right,
              top: rect.top,
              bottom: rect.bottom,
            };
          }),
        );
      expect(cardBounds).not.toBeNull();
      expect(
        controls.every(
          (rect) =>
            rect.left >= cardBounds!.x - 1 &&
            rect.right <= cardBounds!.x + cardBounds!.width + 1 &&
            rect.top >= cardBounds!.y - 1 &&
            rect.bottom <= cardBounds!.y + cardBounds!.height + 1 &&
            rect.bottom > rect.top,
        ),
        `controls must stay inside the review card at ${width}px in ${theme}: ${JSON.stringify({ cardBounds, controls })}`,
      ).toBe(true);
      for (let i = 0; i < controls.length; i += 1) {
        for (let j = i + 1; j < controls.length; j += 1) {
          const a = controls[i]!;
          const b = controls[j]!;
          const overlaps =
            a.left < b.right &&
            a.right > b.left &&
            a.top < b.bottom &&
            a.bottom > b.top;
          expect(overlaps, `controls ${i} and ${j} overlap at ${width}px`).toBe(
            false,
          );
        }
      }
      expect(
        await page.locator("body").evaluate((body) => body.scrollWidth),
      ).toBeLessThanOrEqual(width);
    }
  }
});

test("a changed payment date creates revision 2 and requires fresh role decisions", async ({
  page,
}) => {
  await page.goto("/app/new?demo=1");
  await page.getByRole("button", { name: "Review these terms" }).click();
  await page.getByRole("button", { name: "I reviewed these terms" }).click();
  await page
    .getByRole("button", { name: "Invite the other role to review" })
    .click();
  await page
    .getByLabel("What is the amount for one full day? Include “per day”.")
    .fill("700 per day");
  await page.getByRole("button", { name: "Check my understanding" }).click();
  await page
    .getByRole("button", { name: "I accept this exact version" })
    .click();
  await page.getByLabel("Payment due date").fill("2026-12-12");
  await page.getByRole("button", { name: "Review revised date" }).click();
  await expect(page.getByRole("heading", { name: /Version 2/ })).toBeVisible();
  await expect(
    page.locator(".readback-card").getByText("2026-12-12", { exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "I reviewed these terms" }).click();
  await page
    .getByLabel("What is the amount for one full day? Include “per day”.")
    .fill("700 per day");
  await page.getByRole("button", { name: "Check my understanding" }).click();
  await page
    .getByRole("button", { name: "I accept this exact version" })
    .click();
  await page.getByRole("button", { name: "Hand over to hirer" }).click();
  await page
    .getByRole("button", { name: "I agree to review this version" })
    .click();
  await page.getByRole("button", { name: "I reviewed this version" }).click();
  await page
    .getByLabel("What is the amount for one full day? Include “per day”.")
    .fill("700 per day");
  await page.getByRole("button", { name: "Check my understanding" }).click();
  await page
    .getByRole("button", { name: "I accept this exact version" })
    .click();
  await page
    .getByRole("button", { name: "Return to worker for final save choice" })
    .click();
  await page
    .getByRole("button", { name: "Worker: save shared record" })
    .click();
  await expect(page).toHaveURL(/\/app\/records\/.+/);
  await expect(page.getByText("Version 1 · proposed by WORKER")).toBeVisible();
  await expect(page.getByText("Version 2 · proposed by WORKER")).toBeVisible();
  await expect(page.getByText("WORKER + HIRER")).toBeVisible();
  await expect(page.getByText("paymentDueDate").first()).toBeVisible();
});

test("deep links load and unknown record routes show a useful not-found state", async ({
  page,
}) => {
  await page.goto("/app/settings");
  await expect(page.getByRole("heading", { name: "Settings" })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { name: "Settings" })).toBeVisible();
  await page.goto("/app/records/not-a-record");
  await expect(
    page.getByRole("heading", { name: "Record not found in this browser." }),
  ).toBeVisible();
});

test("local reset removes saved records and local preferences after confirmation", async ({
  page,
}) => {
  await page.goto("/app/new?demo=1");
  await page.getByRole("button", { name: "Review these terms" }).click();
  await page.getByRole("button", { name: "I reviewed these terms" }).click();
  await page.getByRole("button", { name: "Save personal record" }).click();
  await expect(page).toHaveURL(/\/app\/records\/.+/);
  await page.goto("/app/settings");
  page.on("dialog", (dialog) => dialog.accept());
  await page
    .getByRole("button", { name: "Delete local records and reset preferences" })
    .click();
  await expect(page).toHaveURL(/\/app\/settings\?reset=done/);
  await expect(page.getByRole("status")).toContainText("were cleared");
  await page.goto("/app/records");
  await expect(page.getByText("No saved agreements yet")).toBeVisible();
});

test("declining shared review creates a fresh personal path without shared history", async ({
  page,
}) => {
  await page.goto("/app/new?demo=1");
  await page.getByRole("button", { name: "Review these terms" }).click();
  await page.getByRole("button", { name: "I reviewed these terms" }).click();
  await page
    .getByRole("button", { name: "Invite the other role to review" })
    .click();
  await page
    .getByLabel("What is the amount for one full day? Include “per day”.")
    .fill("700 per day");
  await page.getByRole("button", { name: "Check my understanding" }).click();
  await page
    .getByRole("button", { name: "I accept this exact version" })
    .click();
  await page.getByRole("button", { name: "Hand over to hirer" }).click();
  await expect(
    page.getByLabel(/What is the amount for one full day/),
  ).toHaveCount(0);
  await expect(page.getByText(/3 दिन painting/)).toHaveCount(0);
  await page
    .getByRole("button", { name: "Decline shared review and stop" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Shared review stopped." }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Return to worker and start a personal copy" })
    .click();
  await page.getByRole("button", { name: "Review these terms" }).click();
  await page.getByRole("button", { name: "I reviewed these terms" }).click();
  await page.getByRole("button", { name: "Save personal record" }).click();
  await expect(page).toHaveURL(/\/app\/records\/.+/);
  await expect(page.getByText("Personal fictional record")).toBeVisible();
  await expect(page.getByText("No current role confirmations")).toBeVisible();
  await expect(page.getByText("WORKER + HIRER")).toHaveCount(0);
  await expect(page.getByText("Version 1 · proposed by WORKER")).toBeVisible();
});
