import { expect, test } from "@playwright/test";

test("mobile landing, persistent theme, and guest workspace", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: /A clear agreement starts with a conversation/,
    }),
  ).toBeVisible();
  await expect(page.getByText("A fictional example")).toBeVisible();
  await expect(page.getByText("SAMPLE", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await page
    .getByRole("button", { name: "Start a work agreement" })
    .first()
    .click();
  await expect(page).toHaveURL(/\/app$/);
  await expect(
    page.getByRole("heading", { name: "Make the important terms clear." }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Start a work agreement" }),
  ).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
});

test("help and voice diagnostics remain reachable under settings", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 850 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open site menu" }).click();
  await page.getByRole("link", { name: "Product guide" }).click();
  await expect(
    page.getByRole("heading", { name: "Make your first test feel simple." }),
  ).toBeVisible();
  await page.goto("/app/settings");
  await expect(page.getByRole("heading", { name: "Settings" })).toBeVisible();
  await page.getByRole("button", { name: "Open voice diagnostics" }).click();
  await expect(
    page.getByRole("heading", { name: "Test your voice setup." }),
  ).toBeVisible();
  await expect(
    page.getByLabel("Fictional phrase, up to 500 characters"),
  ).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    375,
  );
});

test("landing has a named brand mark and guest entry without fake account actions", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("banner").getByRole("img", { name: "Zubaan" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Start a work agreement" }).first(),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Log in" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Sign up" })).toHaveCount(0);
});

test("text size and reduced motion preferences apply immediately and persist", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/app/settings");
  const root = page.locator("html");
  const before = await root.evaluate((element) =>
    Number.parseFloat(getComputedStyle(element).fontSize),
  );

  await page.getByLabel("Text size").selectOption("large");
  await expect(root).toHaveAttribute("data-font-scale", "large");
  const enlarged = await root.evaluate((element) =>
    Number.parseFloat(getComputedStyle(element).fontSize),
  );
  expect(enlarged).toBeGreaterThan(before);
  await page.getByLabel("Prefer reduced motion").check();
  await page.getByRole("button", { name: "Save preferences" }).click();
  await page.reload();

  await expect(page.getByLabel("Text size")).toHaveValue("large");
  await expect(root).toHaveAttribute("data-font-scale", "large");
  await expect(root).toHaveAttribute("data-motion", "reduce");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );
});
