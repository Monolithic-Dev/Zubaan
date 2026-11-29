import { expect, test } from "@playwright/test";

test("the 100-record limit rejects a new save without changing stored records", async ({
  page,
}) => {
  await page.goto("/app/new?demo=1");
  await expect(page.getByLabel("Worker name")).toHaveValue("Raju");

  const initialCount = await page.evaluate(async () => {
    const database = await new Promise<IDBDatabase>((resolve, reject) => {
      const request = indexedDB.open("zubaan-demo", 1);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });

    await new Promise<void>((resolve, reject) => {
      const transaction = database.transaction("records", "readwrite");
      const records = transaction.objectStore("records");
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error);
      for (let index = 0; index < 100; index += 1) {
        records.put({ recordId: `existing-${index}` });
      }
    });

    const count = await new Promise<number>((resolve, reject) => {
      const request = database
        .transaction("records")
        .objectStore("records")
        .count();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    database.close();
    return count;
  });
  expect(initialCount).toBe(100);

  await page.getByRole("button", { name: "Review these terms" }).click();
  await page.getByRole("button", { name: "I reviewed these terms" }).click();
  await page.getByRole("button", { name: "Save personal record" }).click();

  await expect(page.getByRole("alert")).toContainText("100-record limit");
  await expect(page).toHaveURL(/\/app\/new\?demo=1$/);

  const storedCount = await page.evaluate(
    () =>
      new Promise<number>((resolve, reject) => {
        const request = indexedDB.open("zubaan-demo", 1);
        request.onsuccess = () => {
          const database = request.result;
          const count = database
            .transaction("records")
            .objectStore("records")
            .count();
          count.onsuccess = () => {
            database.close();
            resolve(count.result);
          };
          count.onerror = () => reject(count.error);
        };
        request.onerror = () => reject(request.error);
      }),
  );
  expect(storedCount).toBe(100);
});

test("a saved record can be deleted only after confirmation", async ({
  page,
}) => {
  await page.goto("/app/new?demo=1");
  await expect(page.getByLabel("Worker name")).toHaveValue("Raju");
  await page.getByRole("button", { name: "Review these terms" }).click();
  await page.getByRole("button", { name: "I reviewed these terms" }).click();
  await page.getByRole("button", { name: "Save personal record" }).click();
  await expect(page).toHaveURL(/\/app\/records\/.+/);
  await expect(
    page.getByRole("heading", { name: "painting for Raju" }),
  ).toBeVisible();

  page.once("dialog", (dialog) => dialog.dismiss());
  await page.getByRole("button", { name: "Delete this local record" }).click();
  await expect(page).toHaveURL(/\/app\/records\/.+/);

  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Delete this local record" }).click();
  await expect(page).toHaveURL(/\/app\/records\?deleted=1$/);
  await expect(
    page.getByRole("heading", { name: "No saved agreements yet" }),
  ).toBeVisible();

  const remainingRecords = await page.evaluate(
    () =>
      new Promise<number>((resolve, reject) => {
        const request = indexedDB.open("zubaan-demo", 1);
        request.onsuccess = () => {
          const database = request.result;
          const count = database
            .transaction("records")
            .objectStore("records")
            .count();
          count.onsuccess = () => {
            database.close();
            resolve(count.result);
          };
          count.onerror = () => reject(count.error);
        };
        request.onerror = () => reject(request.error);
      }),
  );
  expect(remainingRecords).toBe(0);
});
