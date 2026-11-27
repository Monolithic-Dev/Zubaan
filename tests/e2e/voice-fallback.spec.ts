import { expect, test } from "@playwright/test";
test("voice check does not start without explicit consent", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Check voice setup" }).click();
  await expect(
    page.getByRole("button", { name: "Start speaking" }),
  ).toBeDisabled();
  await expect(
    page.getByRole("button", { name: "Play prompt" }),
  ).toBeDisabled();
  await page
    .getByRole("button", { name: "Allow microphone for this check" })
    .click();
  await page.getByRole("button", { name: "Withdraw and clear" }).click();
  await expect(
    page.getByRole("button", { name: "Start speaking" }),
  ).toBeDisabled();
});
