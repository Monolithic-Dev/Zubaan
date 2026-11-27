import type { ExportSnapshot } from "./snapshot";
import { plannedTotal } from "../domain/validate";
export type PrintModel = {
  title: string;
  recordId: string;
  path: string;
  workerAlias: string;
  hirerAlias: string;
  workLabel: string;
  rate: string;
  plannedTotal: string;
  advance: string;
  startDate: string;
  paymentDueDate: string;
  revisionCount: number;
  source: string;
  digest: string;
  disclaimer: string;
};
export function toPrintModel(snapshot: ExportSnapshot): PrintModel {
  const revision = snapshot.record.revisions.at(-1)!;
  const terms = revision.terms;
  return {
    title: "Zubaan synthetic record",
    recordId: snapshot.record.recordId,
    path: snapshot.record.path,
    workerAlias: terms.workerAlias,
    hirerAlias: terms.hirerAlias,
    workLabel: terms.workLabel,
    rate: `₹${terms.dailyRatePaise / 100} per day`,
    plannedTotal: `₹${plannedTotal(terms) / 100}`,
    advance: `₹${terms.proposedAdvancePaise / 100} proposed advance`,
    startDate: terms.startDate,
    paymentDueDate: terms.paymentDueDate,
    revisionCount: snapshot.record.revisions.length,
    source: revision.source,
    digest: snapshot.snapshotDigest,
    disclaimer:
      "Synthetic self-consistency evidence only; not identity proof, payment proof, legal signature, or secure vault.",
  };
}
