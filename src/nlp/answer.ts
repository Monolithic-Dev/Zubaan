import type { AnswerCandidate, Source } from "../domain/types";
import { normalize } from "./normalize";
import { numberGroups } from "./numbers";

export function extractAnswer(text: string, source: Source): AnswerCandidate {
  const normalized = normalize(text);
  if (!normalized.ok) return { amountPaise: null, unit: null, source };
  const groups = numberGroups(normalized.value.tokens);
  const amount = groups.length === 1 ? groups[0]!.value * 100 : null;
  const value = normalized.value.normalized;
  const day =
    /\b(?:per\s+day|daily|\/\s*day|roz|roz़|pratidin)\b|प्रति\s*दिन|रोज़|रोज|दैनिक|प्रतिदिन|दिन/.test(
      value,
    );
  const total =
    /\b(?:total|all\s+days|for\s+all\s+days|kul)\b|कुल|सभी\s+दिन/.test(value);
  return {
    amountPaise:
      amount !== null && Number.isSafeInteger(amount) ? amount : null,
    unit: day === total ? null : day ? "DAY" : "TOTAL",
    source,
  };
}
