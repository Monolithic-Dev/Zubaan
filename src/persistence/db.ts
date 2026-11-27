import { DB_NAME, DB_VERSION, migrate } from "./migrations";
import type { Result } from "../domain/types";
export function openDatabase(
  makeId: () => string,
): Promise<Result<IDBDatabase>> {
  return new Promise((resolve) => {
    if (typeof indexedDB === "undefined") {
      resolve({
        ok: false,
        code: "STORAGE_UNAVAILABLE",
        messageKey: "storage.unavailable",
        retryable: false,
      });
      return;
    }
    let request: IDBOpenDBRequest;
    try {
      request = indexedDB.open(DB_NAME, DB_VERSION);
    } catch {
      resolve({
        ok: false,
        code: "STORAGE_UNAVAILABLE",
        messageKey: "storage.unavailable",
        retryable: false,
      });
      return;
    }
    request.onupgradeneeded = () => {
      try {
        migrate(request.result, makeId);
      } catch {
        request.transaction?.abort();
      }
    };
    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => db.close();
      resolve({ ok: true, value: db });
    };
    request.onerror = () =>
      resolve({
        ok: false,
        code: "STORAGE_UNAVAILABLE",
        messageKey: "storage.unavailable",
        retryable: false,
      });
    request.onblocked = () =>
      resolve({
        ok: false,
        code: "STORAGE_UNAVAILABLE",
        messageKey: "storage.blocked",
        retryable: true,
      });
  });
}
