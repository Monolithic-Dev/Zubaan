import type { Result } from "../domain/types";
export type Token = {
  raw: string;
  normalized: string;
  start: number;
  end: number;
};
const digits: Record<string, string> = {
  "०": "0",
  "१": "1",
  "२": "2",
  "३": "3",
  "४": "4",
  "५": "5",
  "६": "6",
  "७": "7",
  "८": "8",
  "९": "9",
};
export function normalize(
  text: string,
): Result<{ normalized: string; tokens: Token[] }> {
  if (typeof text !== "string" || Array.from(text).length > 500)
    return {
      ok: false,
      code: "LIMIT_EXCEEDED",
      messageKey: "nlp.limit",
      retryable: false,
    };
  const normalized = text
    .normalize("NFC")
    .replace(/[०१२३४५६७८९]/g, (c) => digits[c] ?? c)
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, "-")
    .toLowerCase();
  if (
    Array.from(normalized).some(
      (c) => (c.codePointAt(0) ?? 0) < 32 && c !== "\n" && c !== "\t",
    )
  )
    return {
      ok: false,
      code: "INVALID_INPUT",
      messageKey: "nlp.control",
      retryable: false,
    };
  const tokens = [
    ...normalized.matchAll(/[\p{L}\p{M}\p{N}₹]+(?:[.,][\p{N}]+)?/gu),
  ].map((match) => ({
    raw: match[0],
    normalized: match[0],
    start: match.index ?? 0,
    end: (match.index ?? 0) + match[0].length,
  }));
  return { ok: true, value: { normalized, tokens } };
}
