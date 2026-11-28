import type { RecordCandidate, Source, Terms } from "./types";
import { plannedTotal as total, lastWorkDate as end } from "./validate";
export const plannedTotal = (terms: Terms) => total(terms);
export const lastWorkDate = (terms: Terms) => end(terms);
export function sourceSummary(record: RecordCandidate): Source | "MIXED" {
  const values = new Set(
    Object.values(record.revisions.at(-1)?.fieldSources ?? {}),
  );
  if (values.size === 0) return "MANUAL";
  return values.size === 1 ? ([...values][0] ?? "MANUAL") : "MIXED";
}
export const currentDecisions = (record: RecordCandidate) =>
  record.decisions.filter((d) => d.revisionId === record.currentRevisionId);
