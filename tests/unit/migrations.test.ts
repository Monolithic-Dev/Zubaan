import { expect, it } from "vitest";
import { migrate } from "../../src/persistence/migrations";
it("creates the exact v1 stores and indexes", () => {
  const stores = new Map<string, unknown>();
  const db = {
    objectStoreNames: { contains: (name: string) => stores.has(name) },
    createObjectStore: (name: string) => {
      const store = {
        createIndex: (index: string) => stores.set(`${name}.${index}`, true),
        add: () => undefined,
      };
      stores.set(name, store);
      return store;
    },
  } as unknown as IDBDatabase;
  migrate(db, () => "epoch");
  expect(stores.has("meta")).toBe(true);
  expect(stores.has("records.updatedAt")).toBe(true);
  expect(stores.has("records.path")).toBe(true);
  expect(stores.has("settings")).toBe(true);
});
