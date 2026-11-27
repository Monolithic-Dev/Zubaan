import type { Result, Revision, RevisionBody, Terms } from "./types";
import { hashCanonical } from "../export/canonical";
export const termKeys = (
  Object.keys({
    workerAlias: "",
    hirerAlias: "",
    workLabel: "",
    startDate: "",
    plannedDays: 0,
    dailyRatePaise: 0,
    rateUnit: "DAY",
    proposedAdvancePaise: 0,
    paymentDueDate: "",
    currency: "INR",
  }) as (keyof Terms)[]
).sort();
export function diffTerms(before: Terms | null, after: Terms): (keyof Terms)[] {
  return termKeys.filter((k) => !before || before[k] !== after[k]);
}
export function buildRevisionBody(
  input: Omit<RevisionBody, "changedFields"> & { previousTerms?: Terms | null },
): Result<RevisionBody> {
  const { previousTerms, ...body } = input;
  return {
    ok: true,
    value: {
      ...body,
      changedFields: diffTerms(previousTerms ?? null, body.terms),
    },
  };
}
export async function prepareRevision(
  body: RevisionBody,
): Promise<Result<Revision>> {
  const hashed = await hashCanonical(body);
  return hashed.ok
    ? { ok: true, value: { ...body, digest: hashed.value } }
    : hashed;
}
