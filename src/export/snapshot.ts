import type { Digest, RecordAggregate, Result, UUID } from "../domain/types";
import { canonical, hashCanonical, sha256Hex } from "./canonical";
import { validateAggregate } from "../domain/validate";
export type SnapshotBody = {
  format: "zubaan-record";
  formatVersion: 1;
  synthetic: true;
  exportedAt: string;
  record: RecordAggregate;
};
export type ExportSnapshot = SnapshotBody & { snapshotDigest: Digest };
export type Verification = {
  selfConsistent: boolean;
  matchesExpectedDigest: boolean | null;
  issues: readonly string[];
  recordId: UUID | null;
  revisionId: UUID | null;
};
export async function makeExport(
  savedRecord: RecordAggregate,
  clock: () => string,
  hash: (text: string) => Promise<Result<Digest>> = sha256Hex,
): Promise<Result<ExportSnapshot>> {
  const valid = validateAggregate(savedRecord);
  if (!valid.ok) return valid;
  const body: SnapshotBody = {
    format: "zubaan-record",
    formatVersion: 1,
    synthetic: true,
    exportedAt: clock(),
    record: structuredClone(savedRecord),
  };
  const digest = await hashCanonical(body, hash);
  return digest.ok
    ? { ok: true, value: { ...body, snapshotDigest: digest.value } }
    : digest;
}
export async function verifyExport(
  json: string,
  expectedDigest?: Digest,
): Promise<Result<Verification>> {
  if (new TextEncoder().encode(json).byteLength > 512 * 1024)
    return {
      ok: false,
      code: "LIMIT_EXCEEDED",
      messageKey: "export.limit",
      retryable: false,
    };
  let parsed: unknown;
  try {
    parsed = JSON.parse(json);
  } catch {
    return {
      ok: false,
      code: "INVALID_INPUT",
      messageKey: "export.invalidJson",
      retryable: false,
    };
  }
  if (!parsed || typeof parsed !== "object")
    return {
      ok: false,
      code: "INVALID_INPUT",
      messageKey: "export.invalid",
      retryable: false,
    };
  const value = parsed as Partial<ExportSnapshot>;
  const recordResult = validateAggregate(value.record);
  const issues: string[] = [];
  if (
    value.format !== "zubaan-record" ||
    value.formatVersion !== 1 ||
    value.synthetic !== true ||
    typeof value.exportedAt !== "string" ||
    typeof value.snapshotDigest !== "string" ||
    !recordResult.ok
  )
    issues.push("SCHEMA_INVALID");
  const body = {
    format: "zubaan-record" as const,
    formatVersion: 1 as const,
    synthetic: true as const,
    exportedAt: value.exportedAt ?? "",
    record: value.record as RecordAggregate,
  };
  const canon = canonical(body);
  if (!canon.ok) issues.push("CANONICAL_INVALID");
  const recomputed = canon.ok ? await sha256Hex(canon.value) : null;
  if (
    !recomputed ||
    !recomputed.ok ||
    recomputed.value !== value.snapshotDigest
  )
    issues.push("DIGEST_MISMATCH");
  const expected = expectedDigest
    ? Boolean(recomputed?.ok && expectedDigest === recomputed.value)
    : null;
  return {
    ok: true,
    value: {
      selfConsistent: issues.length === 0,
      matchesExpectedDigest: expected,
      issues,
      recordId: recordResult.ok ? recordResult.value.recordId : null,
      revisionId: recordResult.ok ? recordResult.value.currentRevisionId : null,
    },
  };
}
export function toDownloadText(snapshot: ExportSnapshot) {
  const encoded = canonical(snapshot);
  return `${encoded.ok ? encoded.value : JSON.stringify(snapshot)}\n`;
}
