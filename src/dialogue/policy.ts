import type { Locale, Terms } from "../domain/types";
import type { StableStage } from "../domain/reducer";
export type Prompt = {
  key: string;
  locale: Locale;
  text: string;
  expected: "PROPOSAL" | "SLOT" | "CHECK" | "DECISION";
  expectedField: keyof Terms | null;
  checkKey: "RATE_UNIT" | "ADVANCE_STATUS" | "DUE_DATE" | null;
};
const text: Record<Locale, Record<string, string>> = {
  "en-IN": {
    workerAlias: "What is the worker name for this fictional example?",
    hirerAlias: "What is the hirer name?",
    workLabel: "What work is being discussed?",
    startDate: "What date will the work start?",
    plannedDays: "How many whole days are planned?",
    dailyRatePaise: "How much per day, in rupees?",
    proposedAdvancePaise: "What advance is proposed, or zero?",
    paymentDueDate: "What date is payment due?",
    readback: "Please review these exact fictional terms.",
    check: "Tell me the amount for one full day, not all days.",
    decision: "Do you accept these exact terms, decline, or want a change?",
  },
  "hi-IN": {
    workerAlias: "इस काल्पनिक उदाहरण में कामगार का नाम क्या है?",
    hirerAlias: "काम देने वाले का नाम क्या है?",
    workLabel: "किस काम की बात हो रही है?",
    startDate: "काम किस तारीख से शुरू होगा?",
    plannedDays: "कितने पूरे दिन काम होगा?",
    dailyRatePaise: "एक दिन के कितने रुपये तय हैं?",
    proposedAdvancePaise: "कितनी अग्रिम राशि तय है, या शून्य?",
    paymentDueDate: "भुगतान किस तारीख को होगा?",
    readback: "इन काल्पनिक शर्तों को ध्यान से पढ़ें।",
    check: "पूरे एक दिन की रकम बताइए, सभी दिनों की नहीं।",
    decision: "क्या आप इन्हीं शर्तों को मानते हैं, मना करते हैं, या बदलाव चाहते हैं?",
  },
};
export function nextPrompt(
  stage: StableStage,
  locale: Locale,
  draft: Partial<Terms>,
): Prompt | null {
  if (stage === "DRAFT") {
    for (const field of [
      "workerAlias",
      "hirerAlias",
      "workLabel",
      "startDate",
      "plannedDays",
      "dailyRatePaise",
      "proposedAdvancePaise",
      "paymentDueDate",
    ] as (keyof Terms)[])
      if (draft[field] === undefined)
        return {
          key: "slot." + field,
          locale,
          text: text[locale][field]!,
          expected: "SLOT",
          expectedField: field,
          checkKey: null,
        };
  }
  if (stage === "READBACK")
    return {
      key: "readback",
      locale,
      text: text[locale].readback!,
      expected: "PROPOSAL",
      expectedField: null,
      checkKey: null,
    };
  if (stage === "REVIEWING")
    return {
      key: "check",
      locale,
      text: text[locale].check!,
      expected: "CHECK",
      expectedField: null,
      checkKey: "RATE_UNIT",
    };
  if (stage === "ONE_ACCEPTED")
    return {
      key: "decision",
      locale,
      text: text[locale].decision!,
      expected: "DECISION",
      expectedField: null,
      checkKey: null,
    };
  return null;
}
