import { expect, test } from "@playwright/test";
test("mobile landing, persistent theme, and account preview controls", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Sign up" }).click();
  await expect(page.getByRole("dialog", { name: "Sign up" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Sign up" })).toBeFocused();
  await page.getByRole("button", { name: "Log in" }).click();
  await expect(page.getByRole("dialog", { name: "Log in" })).toBeVisible();
  await page.getByRole("button", { name: "Continue as guest" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.locator("#experience")).toHaveCSS("animation-name", "none");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
});
test("brand mark has an accessible name and theme control has an icon", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("img", { name: "Zubaan mark" })).toBeVisible();
  const themeButton = page.getByRole("button", {
    name: "Switch to dark theme",
  });
  await expect(themeButton.locator("svg")).toBeVisible();
  await themeButton.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("help and voice setup present clear steps and work at mobile width", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 850 });
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "How it works" }).click();
  await expect(
    page.getByRole("heading", { name: "Make your first test feel simple." }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Three steps, at your pace" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Browser capability check" }),
  ).toBeVisible();
  await expect(page.getByText("Detection only")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    375,
  );

  await page.getByRole("button", { name: "Home" }).click();
  await page.getByRole("button", { name: "Check voice setup" }).click();
  await expect(
    page.getByRole("heading", { name: "Test your voice setup." }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "हिन्दी" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(
    page.getByLabel("Fictional phrase, up to 500 characters"),
  ).toBeVisible();
  await page.getByRole("button", { name: /Try sample/ }).click();
  await expect(page.getByText("Source: SAMPLE")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    375,
  );
});
test("home loads without microphone request and marks sample as fictional", async ({
  page,
}) => {
  const permissions: string[] = [];
  page.on("dialog", (dialog) => permissions.push(dialog.type()));
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: /Work begins.*with a word/ }),
  ).toBeVisible();
  await expect(
    page.getByText("Fictional example · Source: SAMPLE"),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Check voice setup" }),
  ).toBeVisible();
  expect(permissions).toEqual([]);
});
test("sample and typed probes keep distinct source labels and escape text", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Check voice setup" }).click();
  await page.getByRole("button", { name: /Try sample/ }).click();
  await expect(page.getByText("Source: SAMPLE")).toBeVisible();
  await page
    .getByLabel("Fictional phrase, up to 500 characters")
    .fill("<img src=x onerror=alert(1)>");
  await page.getByRole("button", { name: "Submit typed text" }).click();
  await expect(page.getByText("Source: TEXT")).toBeVisible();
  await expect(page.locator("img")).toHaveCount(0);
});
