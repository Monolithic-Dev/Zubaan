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
  // Open the header glossary utility.
  await page
    .getByRole("button", { name: "Open Hindi and English glossary" })
    .first()
    .click();

  await expect(
    page.getByRole("heading", { name: /Vernacular Labor Terms/ }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "दिहाड़ी / रोज़" }),
  ).toBeVisible();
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
  await page.goto("/app");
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
    new URL("/app/verify", page.url()).toString(),
    payload.value,
  );
  await page.goto(url);

  // Check verified badge
  await expect(
    page.getByText("Integrity check passed · source not authenticated"),
  ).toBeVisible();
  await expect(page.getByText("Handoff payload digest matches")).toBeVisible();
  await expect(page.getByText("painting for Raju")).toBeVisible();

  // No recipient is implicit in a shared proposal; no payment QR is generated.
  await expect(page.getByText("Optional UPI payment intent")).toBeVisible();
  await expect(page.locator(".qr-svg-wrapper svg")).toHaveCount(0);
  await expect(page.getByLabel("Worker UPI ID (VPA):")).toHaveValue("");
  await page.getByLabel("Worker UPI ID (VPA):").fill("raju@okaxis");
  await expect(page.locator(".qr-svg-wrapper svg")).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Open in UPI App/ }),
  ).toHaveAttribute("href", /^upi:\/\/pay\?/);
  // Check teach-back check
  const saveBtn = page.getByRole("button", {
    name: "Save proposal to this device",
  });
  await expect(saveBtn).toBeDisabled();

  // Select wrong answer first
  await page.getByText("Total for all days").click();
  await expect(page.getByText(/Incorrect/)).toBeVisible();
  await expect(saveBtn).toBeDisabled();

  // Select correct answer
  await page.getByRole("radio", { name: /Rate for one single day/ }).check();
  await expect(page.getByText(/Correct:/)).toBeVisible();
  await expect(saveBtn).toBeEnabled();

  // Save to device
  await saveBtn.click();
  await expect(
    page.getByText(
      "Proposal copy saved to this device. No acceptance was recorded.",
    ),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "View My Agreements" }),
  ).toBeVisible();
  const savedRecord = await page.evaluate(async () => {
    const db = await new Promise<IDBDatabase>((resolve, reject) => {
      const request = indexedDB.open("zubaan-demo", 1);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    const records = await new Promise<unknown[]>((resolve, reject) => {
      const request = db
        .transaction("records", "readonly")
        .objectStore("records")
        .getAll();
      request.onsuccess = () => resolve(request.result as unknown[]);
      request.onerror = () => reject(request.error);
    });
    db.close();
    return records[0] as {
      decisions: unknown[];
      sharedReviewedRevisionId: string | null;
    };
  });
  expect(savedRecord.decisions).toEqual([]);
  expect(savedRecord.sharedReviewedRevisionId).toBeNull();
});
