import type { ParseValue } from "./types";
import type { Token } from "./normalize";
import { numberWords, unitWords } from "./lexicon";
export type NumberGroup = Readonly<{
  value: number;
  start: number;
  end: number;
}>;

const numericToken = (value: string) =>
  Object.hasOwn(numberWords, value) || /^\d+(?:\.\d{1,2})?$/.test(value);

function cardinal(tokens: readonly Token[], start: number, end: number) {
  if (
    end - start === 1 &&
    /^\d+(?:\.\d{1,2})?$/.test(tokens[start]!.normalized)
  )
    return Number(tokens[start]!.normalized);
  let total = 0;
  let current = 0;
  for (let index = start; index < end; index++) {
    const raw = tokens[index]!.normalized;
    const value = /^\d+$/.test(raw) ? Number(raw) : numberWords[raw];
    if (value === undefined) return null;
    if (!Number.isFinite(value)) return null;
    if (value === 100) current = (current || 1) * 100;
    else if (value === 1000 || value === 100000) {
      total += (current || 1) * value;
      current = 0;
    } else current += value;
  }
  return total + current;
}

export function numberGroups(tokens: readonly Token[]): NumberGroup[] {
  const groups: NumberGroup[] = [];
  for (let index = 0; index < tokens.length;) {
    if (!numericToken(tokens[index]!.normalized)) {
      index++;
      continue;
    }
    let end = index + 1;
    while (
      end < tokens.length &&
      numericToken(tokens[end]!.normalized) &&
      end - index < 5
    )
      end++;
    const value = cardinal(tokens, index, end);
    if (value !== null && Number.isFinite(value))
      groups.push({ value, start: index, end });
    index = end;
  }
  return groups;
}
export function parseMoney(
  tokens: readonly Token[],
  expectedUnit: "RUPEES",
): ParseValue<number> {
  void expectedUnit;
  const groups = numberGroups(tokens);
  if (
    groups.length !== 1 ||
    !tokens.some(
      (t) => unitWords.includes(t.normalized) || /^\d/.test(t.normalized),
    )
  )
    return { status: "MISSING", reason: "money.missing" };
  const amount = groups[0]!.value;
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
  const groups = numberGroups(tokens);
  return groups.length === 1 &&
    Number.isInteger(groups[0]!.value) &&
    groups[0]!.value >= 1 &&
    groups[0]!.value <= 30
    ? {
        status: "MATCH",
        value: groups[0]!.value,
        span: {
          value: groups[0]!.value,
          start: tokens[0]?.start ?? 0,
          end: tokens.at(-1)?.end ?? 0,
        },
      }
    : { status: "MISSING", reason: "days.missing" };
}
