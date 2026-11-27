import type { DateISO } from "../domain/types";
import type { ParseValue } from "./types";
import type { Token } from "./normalize";
import { months } from "./lexicon";
export function parseDateCandidate(
  tokens: readonly Token[],
  referenceDate: DateISO,
  anchor: DateISO | null,
): ParseValue<DateISO> {
  void anchor;
  const day = tokens
    .map((t) => (/^\d{1,2}$/.test(t.normalized) ? Number(t.normalized) : null))
    .find((v) => v !== null);
  const month = tokens
    .map((t) => months[t.normalized])
    .find((v) => v !== undefined);
  if (!day || !month) return { status: "MISSING", reason: "date.missing" };
  const year = Number(
    tokens.find((t) => /^20\d{2}$/.test(t.normalized))?.normalized ??
      referenceDate.slice(0, 4),
  );
  const value = `${year.toString().padStart(4, "0")}-${month.toString().padStart(2, "0")}-${day.toString().padStart(2, "0")}`;
  return {
    status: "MATCH",
    value,
    span: { value, start: tokens[0]?.start ?? 0, end: tokens.at(-1)?.end ?? 0 },
  };
}
