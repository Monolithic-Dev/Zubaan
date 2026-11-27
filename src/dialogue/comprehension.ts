import type { AnswerCandidate, Terms } from "../domain/types";
export function evaluateCheck(
  key: "RATE_UNIT" | "ADVANCE_STATUS" | "DUE_DATE",
  answer: AnswerCandidate | undefined,
  terms: Terms,
): "MATCH" | "MISMATCH" | "UNKNOWN" {
  if (
    key !== "RATE_UNIT" ||
    !answer ||
    answer.amountPaise === null ||
    answer.unit === null
  )
    return "UNKNOWN";
  return answer.unit === "DAY" && answer.amountPaise === terms.dailyRatePaise
    ? "MATCH"
    : "MISMATCH";
}
