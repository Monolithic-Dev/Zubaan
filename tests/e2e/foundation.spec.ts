import { expect, test } from "@playwright/test";
test("home loads without microphone request and marks sample as fictional", async ({
  page,
}) => {
  const permissions: string[] = [];
  page.on("dialog", (dialog) => permissions.push(dialog.type()));
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Speak. Understand. Agree. Track." }),
  ).toBeVisible();
  await expect(
    page.getByText("Synthetic example — not an agreement"),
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
