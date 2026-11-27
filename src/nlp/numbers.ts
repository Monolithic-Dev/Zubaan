import type { ParseValue } from "./types";
import type { Token } from "./normalize";
import { numberWords, unitWords } from "./lexicon";
export function parseMoney(
  tokens: readonly Token[],
  expectedUnit: "RUPEES",
): ParseValue<number> {
  void expectedUnit;
  const values = tokens
    .map((t) =>
      /^\d+(?:\.\d{1,2})?$/.test(t.normalized)
        ? Number(t.normalized)
        : numberWords[t.normalized],
    )
    .filter((v): v is number => Number.isFinite(v));
  if (
    values.length !== 1 ||
    !tokens.some(
      (t) => unitWords.includes(t.normalized) || /^\d/.test(t.normalized),
    )
  )
    return { status: "MISSING", reason: "money.missing" };
  const amount = values[0]!;
  return amount >= 0 && Number.isSafeInteger(amount * 100)
    ? {
        status: "MATCH",
        value: Math.round(amount * 100),
        span: {
          value: Math.round(amount * 100),
          start: tokens[0]?.start ?? 0,
          end: tokens.at(-1)?.end ?? 0,
        },
      }
    : { status: "UNSUPPORTED", reason: "money.range" };
}
export function parseWholeDays(tokens: readonly Token[]): ParseValue<number> {
  const values = tokens
    .map((t) =>
      /^\d+$/.test(t.normalized)
        ? Number(t.normalized)
        : numberWords[t.normalized],
    )
    .filter((v): v is number => Number.isInteger(v));
  return values.length === 1 && values[0]! >= 1 && values[0]! <= 30
    ? {
        status: "MATCH",
        value: values[0]!,
        span: {
          value: values[0]!,
          start: tokens[0]?.start ?? 0,
          end: tokens.at(-1)?.end ?? 0,
        },
      }
    : { status: "MISSING", reason: "days.missing" };
}
