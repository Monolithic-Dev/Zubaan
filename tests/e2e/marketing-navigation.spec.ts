import { expect, test } from "@playwright/test";

test("desktop marketing navigation stays balanced and uses the icon system", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await page.goto("/");

  const header = page.getByRole("banner");
  const navigation = header.getByRole("navigation", {
    name: "Main navigation",
  });
  await expect(
    navigation.getByRole("link", { name: "How it works" }),
  ).toBeVisible();
  await expect(navigation.getByRole("link", { name: "Trust" })).toBeVisible();
  await expect(navigation.getByRole("link", { name: "FAQ" })).toBeVisible();
  await expect(
    navigation.getByRole("link", { name: /Pitch deck/ }),
  ).toBeVisible();
  await expect(
    header.getByRole("button", { name: "Open Hindi and English glossary" }),
  ).toBeVisible();
  await expect(
    header.getByRole("button", { name: "Switch to light theme" }),
  ).toBeVisible();
  await expect(
    header.getByRole("link", { name: /Start a conversation/ }),
  ).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    1440,
  );

  const firstLink = navigation.getByRole("link", { name: "How it works" });
  const underlineTransition = await firstLink.evaluate(
    (element) => getComputedStyle(element, "::after").transitionProperty,
  );
  expect(underlineTransition).toContain("transform");
});

test("mobile navigation moves resources into the accessible menu without overflow", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  await expect(
    page.getByRole("button", { name: "Open Hindi and English glossary" }),
  ).toBeHidden();
  await page.getByRole("button", { name: "Open site menu" }).click();
  const menu = page.getByRole("dialog", { name: "Site menu" });
  await expect(menu.getByRole("link", { name: "Pitch deck" })).toBeVisible();
  await expect(
    menu.getByRole("link", { name: "Try the fictional demo" }),
  ).toBeVisible();
  await expect(
    menu.getByRole("link", { name: "Start a conversation" }),
  ).toBeVisible();
  await expect(
    menu.getByRole("button", { name: "Vernacular terms" }),
  ).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    375,
  );
});
