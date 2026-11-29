import type {
  RecordAggregate,
  RecordCandidate,
  Result,
  UUID,
} from "../domain/types";
import { MAX_RECORDS } from "../app/config";
import { validateAggregate, validateCandidate } from "../domain/validate";
import { openDatabase } from "./db";
export type RecordRepository = {
  open: () => Promise<Result<void>>;
  readControl: () => Promise<
    Result<{ key: "control"; epoch: UUID; schemaVersion: 1 }>
  >;
  save: (
    candidate: RecordCandidate,
    expected: number | null,
    epoch: UUID,
    commandId: UUID,
  ) => Promise<Result<RecordAggregate>>;
  get: (id: UUID) => Promise<Result<RecordAggregate | null>>;
  list: () => Promise<Result<RecordAggregate[]>>;
  delete: (id: UUID, expected: number, epoch: UUID) => Promise<Result<void>>;
  reset: (epoch: UUID) => Promise<Result<void>>;
  close: () => void;
};
export function createRecordRepository(deps: {
  newId: () => UUID;
}): RecordRepository {
  let db: IDBDatabase | null = null;
  const fail = <T>(
    code:
      | "STORAGE_UNAVAILABLE"
      | "CONFLICT"
      | "RESET_OCCURRED"
      | "INTEGRITY_FAILED"
      | "LIMIT_EXCEEDED",
  ): Result<T> => ({
    ok: false,
    code,
    messageKey: `storage.${code.toLowerCase()}`,
    retryable: code === "STORAGE_UNAVAILABLE",
  });
  const request = <T>(req: IDBRequest<T>) =>
    new Promise<T>((resolve, reject) => {
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  return {
    async open() {
      const result = await openDatabase(deps.newId);
      if (!result.ok) return result;
      db = result.value;
      return { ok: true, value: undefined };
    },
    async readControl() {
      if (!db) return fail("STORAGE_UNAVAILABLE");
      try {
        return {
          ok: true,
          value: await request(
            db.transaction("meta").objectStore("meta").get("control"),
          ),
        };
      } catch {
        return fail("STORAGE_UNAVAILABLE");
      }
    },
    async save(candidate, expected, epoch, commandId) {
      const valid = validateCandidate(candidate);
      if (!valid.ok) return valid;
      const control = await this.readControl();
      if (!control.ok) return control;
      if (control.value.epoch !== epoch) return fail("RESET_OCCURRED");
      try {
        const tx = db!.transaction(["meta", "records"], "readwrite");
        const store = tx.objectStore("records");
        const current = await request(store.get(candidate.recordId));
        if (current && expected === null) return fail("CONFLICT");
        if (current && current.storageVersion !== expected)
          return fail("CONFLICT");
        if (!current && (await request(store.count())) >= MAX_RECORDS)
          return fail("LIMIT_EXCEEDED");
        const now = new Date().toISOString();
        const aggregate = {
          ...candidate,
          storageVersion: (current?.storageVersion ?? 0) + 1,
          updatedAt: now,
          lastCommandId: commandId,
          lastCommandDigest: commandId,
        } as RecordAggregate;
        store.put(aggregate);
        await new Promise<void>((resolve, reject) => {
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
          tx.onabort = () => reject(tx.error);
        });
        return { ok: true, value: aggregate };
      } catch {
        return fail("STORAGE_UNAVAILABLE");
      }
    },
    async get(id) {
      if (!db) return fail("STORAGE_UNAVAILABLE");
      try {
        const value = await request(
          db.transaction("records").objectStore("records").get(id),
        );
        if (value === undefined) return { ok: true, value: null };
        const valid = validateAggregate(value);
        return valid;
      } catch {
        return fail("STORAGE_UNAVAILABLE");
      }
    },
    async list() {
      if (!db) return fail("STORAGE_UNAVAILABLE");
      try {
        const values = await request(
          db.transaction("records").objectStore("records").getAll(),
        );
        const checked = values.map(validateAggregate);
        if (checked.some((v) => !v.ok)) return fail("INTEGRITY_FAILED");
        return {
          ok: true,
          value: checked
            .map((v) => (v as { ok: true; value: RecordAggregate }).value)
            .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)),
        };
      } catch {
        return fail("STORAGE_UNAVAILABLE");
      }
    },
    async delete(id, expected, epoch) {
      if (!db) return fail("STORAGE_UNAVAILABLE");
      try {
        const tx = db.transaction(["meta", "records"], "readwrite");
        const metaStore = tx.objectStore("meta");
        const recordsStore = tx.objectStore("records");
        const [control, current] = await Promise.all([
          request(metaStore.get("control")),
          request(recordsStore.get(id)),
        ]);
        if (control?.epoch !== epoch) return fail("RESET_OCCURRED");
        if (!current || current.storageVersion !== expected)
          return fail("CONFLICT");
        recordsStore.delete(id);
        await new Promise<void>((resolve, reject) => {
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
          tx.onabort = () => reject(tx.error);
        });
        return { ok: true, value: undefined };
      } catch {
        return fail("STORAGE_UNAVAILABLE");
      }
    },
    async reset(epoch) {
      if (!db) return fail("STORAGE_UNAVAILABLE");
      try {
        const tx = db.transaction(["meta", "records", "settings"], "readwrite");
        tx.objectStore("records").clear();
        tx.objectStore("settings").clear();
        tx.objectStore("meta").put({ key: "control", epoch, schemaVersion: 1 });
        await new Promise<void>((resolve, reject) => {
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
        return { ok: true, value: undefined };
      } catch {
        return fail("STORAGE_UNAVAILABLE");
      }
    },
    close() {
      db?.close();
      db = null;
    },
  };
}
