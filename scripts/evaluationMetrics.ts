export type SlotScore = { correct: number; required: number; value: number | null };

export function slotEM(correct: number, required: number): SlotScore {
  if (!Number.isSafeInteger(correct) || !Number.isSafeInteger(required) || correct < 0 || required < 0 || correct > required) throw new Error("invalid slot counts");
  return { correct, required, value: required === 0 ? null : correct / required };
}

export function levenshtein(a: string, b: string): number {
  const left = Array.from(a.normalize("NFC"));
  const right = Array.from(b.normalize("NFC"));
  if (left.length < right.length) return levenshtein(b, a);
  let previous = Array.from({ length: right.length + 1 }, (_, i) => i);
  for (let i = 1; i <= left.length; i++) {
    const current = [i];
    for (let j = 1; j <= right.length; j++) current[j] = Math.min(current[j - 1]!, previous[j]! + 1, previous[j - 1]! + (left[i - 1] === right[j - 1] ? 0 : 1));
    previous = current;
  }
  return previous[right.length]!;
}

export function nearestRank(values: readonly number[], percentile: number): number | null {
  if (values.length === 0) return null;
  if (!(percentile > 0 && percentile <= 1)) throw new Error("invalid percentile");
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.ceil(percentile * sorted.length) - 1]!;
}
