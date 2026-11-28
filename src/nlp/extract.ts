import type { Candidate, Source, Terms } from "../domain/types";
import type { InputEvent, TurnContext } from "../voice/types";
import { normalize } from "./normalize";
import { numberGroups } from "./numbers";
import { parseDateCandidate } from "./dates";

const dayWords = new Set(["day", "days", "din", "दिन"]);
const rateWords = new Set([
  "per",
  "day",
  "days",
  "daily",
  "roz",
  "रोज़",
  "रोज",
  "दिन",
  "rupee",
  "rupees",
  "rs",
  "rupaye",
  "rupya",
  "रुपया",
  "रुपये",
  "रुपए",
  "प्रति",
]);
const advanceWords = new Set(["advance", "अग्रिम", "पेशगी"]);
const moneyWords = new Set([
  "rupee",
  "rupees",
  "rs",
  "rupaye",
  "rupya",
  "रुपया",
  "रुपये",
  "रुपए",
  "₹",
]);

export function extract(
  input: InputEvent,
  draft: Readonly<Partial<Terms>>,
  context: TurnContext,
): Candidate {
  const base = {
    patch: {} as Partial<Terms>,
    fieldSources: {} as Partial<Record<keyof Terms, Source>>,
    missing: [] as (keyof Terms)[],
    ambiguous: [] as string[],
    source: input.context.source,
  };
  if (!input.isFinal)
    return { ...base, intent: "UNKNOWN", status: "CLARIFY", reason: "interim" };
  const tokenized = normalize(input.text);
  if (!tokenized.ok)
    return {
      ...base,
      intent: "UNKNOWN",
      status: "UNSUPPORTED",
      reason: tokenized.messageKey,
    };

  const tokens = tokenized.value.tokens;
  const patch: Partial<Terms> = {};
  const sources: Partial<Record<keyof Terms, Source>> = {};
  const ambiguous: string[] = [];
  const groups = numberGroups(tokens);
  const add = <K extends keyof Terms>(field: K, value: Terms[K]) => {
    patch[field] = value;
    sources[field] = input.context.source;
  };

  const dayCounts = groups.filter((group) =>
    dayWords.has(tokens[group.end]?.normalized ?? ""),
  );
  if (
    dayCounts.length === 1 &&
    Number.isInteger(dayCounts[0]!.value) &&
    dayCounts[0]!.value >= 1 &&
    dayCounts[0]!.value <= 30
  )
    add("plannedDays", dayCounts[0]!.value);
  else if (dayCounts.length > 1) ambiguous.push("plannedDays");

  const rateGroups = groups.filter((group, groupIndex) => {
    const nextGroupStart = groups[groupIndex + 1]?.start ?? tokens.length;
    const next = tokens
      .slice(group.end, nextGroupStart)
      .map((token) => token.normalized);
    const previous =
      groupIndex === 0
        ? tokens
            .slice(Math.max(0, group.start - 3), group.start)
            .map((token) => token.normalized)
        : [];
    const hasRateUnit =
      next.some((word) => rateWords.has(word)) ||
      previous.some((word) => rateWords.has(word));
    const hasMoneyMarker =
      next.some((word) => moneyWords.has(word)) ||
      previous.some((word) => moneyWords.has(word));
    return hasRateUnit && hasMoneyMarker;
  });
  const uniqueRateGroups = [
    ...new Map(
      rateGroups.map((group) => [`${group.start}:${group.end}`, group]),
    ).values(),
  ];
  if (
    uniqueRateGroups.length === 1 &&
    Number.isSafeInteger(uniqueRateGroups[0]!.value * 100) &&
    uniqueRateGroups[0]!.value > 0
  ) {
    add("dailyRatePaise", uniqueRateGroups[0]!.value * 100);
    add("rateUnit", "DAY");
    add("currency", "INR");
  } else if (uniqueRateGroups.length > 1) ambiguous.push("dailyRatePaise");

  const advances = groups.filter((group, groupIndex) => {
    const window = tokens
      .slice(group.start, Math.min(tokens.length, group.end + 3))
      .map((token) => token.normalized);
    const before =
      groupIndex === 0
        ? tokens
            .slice(Math.max(0, group.start - 2), group.start)
            .map((token) => token.normalized)
        : [];
    return (
      window.some((word) => advanceWords.has(word)) ||
      before.some((word) => advanceWords.has(word))
    );
  });
  if (
    advances.length === 1 &&
    Number.isSafeInteger(advances[0]!.value * 100) &&
    advances[0]!.value >= 0
  )
    add("proposedAdvancePaise", advances[0]!.value * 100);
  else if (advances.length > 1) ambiguous.push("proposedAdvancePaise");

  const monthCount = tokens.filter((token) =>
    /^(december|dec|दिसंबर|november|nov|नवंबर)$/.test(token.normalized),
  ).length;
  if (monthCount === 1) {
    const date = parseDateCandidate(tokens, context.referenceDate, null);
    const monthIndex = tokens.findIndex((token) =>
      /^(december|dec|दिसंबर|november|nov|नवंबर)$/.test(token.normalized),
    );
    const nearby = tokens
      .slice(Math.max(0, monthIndex - 3), monthIndex)
      .map((token) => token.normalized);
    const isStart = nearby.some((word) =>
      ["start", "starts", "starting", "begin", "begins", "शुरू", "शुरुआत"].includes(
        word,
      ),
    );
    const isPayment = nearby.some((word) =>
      ["payment", "due", "pay", "भुगतान"].includes(word),
    );
    if (date.status === "MATCH" && isStart) add("startDate", date.value);
    else if (date.status === "MATCH" && isPayment)
      add("paymentDueDate", date.value);
    else ambiguous.push("datePurpose");
  } else if (monthCount > 1) ambiguous.push("dates");

  const required: (keyof Terms)[] = [
    "workerAlias",
    "hirerAlias",
    "workLabel",
    "startDate",
    "plannedDays",
    "dailyRatePaise",
    "rateUnit",
    "proposedAdvancePaise",
    "paymentDueDate",
    "currency",
  ];
  const missing = required.filter(
    (key) => draft[key] === undefined && patch[key] === undefined,
  );
  return {
    intent: "PROPOSE",
    patch,
    fieldSources: sources,
    missing,
    ambiguous,
    status: missing.length || ambiguous.length ? "CLARIFY" : "READY",
    source: input.context.source,
    reason: null,
  };
}
