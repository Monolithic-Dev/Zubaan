import { expect, test } from "@playwright/test";
import {
  createHandoffPayload,
  encodeHandoffUrl,
} from "../../src/domain/handoff";
import type { Terms } from "../../src/domain/types";

test("vernacular glossary modal opens and displays bilingual labor terms", async ({
  page,
}) => {
  await page.goto("/app");
  // Click glossary button in header
  await page
    .getByRole("button", { name: /शब्दावली/ })
    .first()
    .click();

  await expect(
    page.getByRole("heading", { name: /Vernacular Labor Terms/ }),
  ).toBeVisible();
  await expect(page.getByText("दिहाड़ी / रोज़")).toBeVisible();
  await expect(page.getByText("Peshgi / Bayana")).toBeVisible();

  // Close glossary
  await page.getByRole("button", { name: "वापस जाएं (Got it)" }).click();
  await expect(
    page.getByRole("heading", { name: /Vernacular Labor Terms/ }),
  ).not.toBeVisible();
});

test("cross-device verification route verifies SHA-256 digest, displays UPI advance card, and saves record", async ({
  page,
}) => {
  const sampleTerms: Terms = {
    workerAlias: "Raju",
    hirerAlias: "Suresh",
    workLabel: "painting",
    startDate: "2026-12-07",
    plannedDays: 3,
    dailyRatePaise: 70000,
    rateUnit: "DAY",
    proposedAdvancePaise: 50000,
    paymentDueDate: "2026-12-13",
    currency: "INR",
  };

  const payload = await createHandoffPayload(sampleTerms, 1, "HIRER");
  expect(payload.ok).toBe(true);
  if (!payload.ok) return;

  const url = encodeHandoffUrl(
    "http://localhost:5173/app/verify",
    payload.value,
  );
  await page.goto(url);

  // Check verified badge
  await expect(
    page.getByText("Cryptographically Verified Revision"),
  ).toBeVisible();
  await expect(page.getByText("SHA-256 Verified")).toBeVisible();
  await expect(page.getByText("painting for Raju")).toBeVisible();

  // Check UPI Advance card rendered
  await expect(page.getByText("UPI Advance Intent")).toBeVisible();
  await expect(page.getByText("Pay ₹500 Advance")).toBeVisible();
  await expect(page.locator(".qr-svg-wrapper svg")).toBeVisible();

  // Check teach-back check
  const saveBtn = page.getByRole("button", {
    name: "Accept & Save to My Phone",
  });
  await expect(saveBtn).toBeDisabled();

  // Select wrong answer first
  await page.getByText("Total for all days").click();
  await expect(page.getByText(/Incorrect/)).toBeVisible();
  await expect(saveBtn).toBeDisabled();

  // Select correct answer
  await page.getByText("Rate for one single day").click();
  await expect(page.getByText(/Correct!/)).toBeVisible();
  await expect(saveBtn).toBeEnabled();

  // Save to device
  await saveBtn.click();
  await expect(
    page.getByText("Agreement saved to your phone's local storage!"),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "View My Agreements" }),
  ).toBeVisible();
});
