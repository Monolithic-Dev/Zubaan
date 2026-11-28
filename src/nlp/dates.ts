import type { DateISO } from "../domain/types";
import { parseDateISO } from "../domain/validate";
import type { ParseValue } from "./types";
import type { Token } from "./normalize";
import { months } from "./lexicon";

export function parseDateCandidate(
  tokens: readonly Token[],
  referenceDate: DateISO,
  anchor: DateISO | null,
): ParseValue<DateISO> {
  void anchor;
  const monthIndex = tokens.findIndex(
    (token) => months[token.normalized] !== undefined,
  );
  if (monthIndex < 0) return { status: "MISSING", reason: "date.missing" };
  const before = tokens[monthIndex - 1]?.normalized;
  const after = tokens[monthIndex + 1]?.normalized;
  const dayToken =
    before && /^\d{1,2}$/.test(before)
      ? tokens[monthIndex - 1]!
      : after && /^\d{1,2}$/.test(after)
        ? tokens[monthIndex + 1]!
        : null;
  if (!dayToken) return { status: "MISSING", reason: "date.dayMissing" };
  const yearToken = tokens.find((token) => /^20\d{2}$/.test(token.normalized));
  const year = Number(yearToken?.normalized ?? referenceDate.slice(0, 4));
  const day = Number(dayToken.normalized);
  const month = months[tokens[monthIndex]!.normalized]!;
  const value = `${year.toString().padStart(4, "0")}-${month.toString().padStart(2, "0")}-${day.toString().padStart(2, "0")}`;
  const valid = parseDateISO(value);
  if (!valid.ok) return { status: "UNSUPPORTED", reason: "date.invalid" };
  return {
    status: "MATCH",
    value: valid.value,
    span: { value: valid.value, start: dayToken.start, end: dayToken.end },
  };
}
