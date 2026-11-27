import { expect, it } from "vitest";
import type { RecordAggregate } from "../../src/domain/types";
import {
  makeExport,
  toDownloadText,
  verifyExport,
} from "../../src/export/snapshot";

const record = {
  schemaVersion: 1,
  recordId: "r1",
  storageVersion: 1,
  path: "PERSONAL",
  synthetic: true,
  referenceDate: "2026-11-27",
  clockMode: "FIXED_DEMO",
  createdAt: "2026-11-27T00:00:00.000Z",
  updatedAt: "2026-11-27T00:00:00.000Z",
  currentRevisionId: "rev1",
  revisions: [],
  decisions: [],
  consents: [],
  personalConfirmedRevisionId: null,
  personalReviews: [],
  sharedReviewedRevisionId: null,
  ledgerEvents: [],
  eventReviews: [],
  lastCommandId: "cmd1",
  lastCommandDigest: "digest",
} as unknown as RecordAggregate;

it("creates and verifies a bounded canonical snapshot", async () => {
  const exported = await makeExport(record, () => "2026-11-28T00:00:00.000Z");
  expect(exported.ok).toBe(true);
  if (!exported.ok) return;
  const verified = await verifyExport(
    toDownloadText(exported.value),
    exported.value.snapshotDigest,
  );
  expect(verified.ok).toBe(true);
  if (verified.ok)
    expect(verified.value).toMatchObject({
      selfConsistent: true,
      matchesExpectedDigest: true,
    });
});

it("rejects malformed and oversized exports", async () => {
  expect((await verifyExport("not json")).ok).toBe(false);
  expect((await verifyExport("x".repeat(512 * 1024 + 1))).ok).toBe(false);
});
