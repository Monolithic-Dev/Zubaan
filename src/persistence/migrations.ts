export const DB_NAME = "zubaan-demo";
export const DB_VERSION = 1;
export function migrate(database: IDBDatabase, makeId: () => string) {
  if (!database.objectStoreNames.contains("meta")) {
    const meta = database.createObjectStore("meta", { keyPath: "key" });
    const records = database.createObjectStore("records", {
      keyPath: "recordId",
    });
    records.createIndex("updatedAt", "updatedAt", { unique: false });
    records.createIndex("path", "path", { unique: false });
    database.createObjectStore("settings", { keyPath: "key" });
    meta.add({ key: "control", epoch: makeId(), schemaVersion: 1 });
  }
}
