import type { Candidate, Terms } from "../domain/types";
import type { InputEvent, TurnContext } from "../voice/types";
import { normalize } from "./normalize";
import { parseMoney, parseWholeDays } from "./numbers";
import { parseDateCandidate } from "./dates";
export function extract(
  input: InputEvent,
  draft: Readonly<Partial<Terms>>,
  context: TurnContext,
): Candidate {
  if (!input.isFinal)
    return {
      intent: "UNKNOWN",
      patch: {},
      fieldSources: {},
      missing: [],
      ambiguous: [],
      status: "CLARIFY",
      source: input.context.source,
      reason: "interim",
    };
  const tokenized = normalize(input.text);
  if (!tokenized.ok)
    return {
      intent: "UNKNOWN",
      patch: {},
      fieldSources: {},
      missing: [],
      ambiguous: [],
      status: "UNSUPPORTED",
      source: input.context.source,
      reason: tokenized.messageKey,
    };
  const tokens = tokenized.value.tokens;
  const patch: Partial<Terms> = {};
  const sources: Partial<Record<keyof Terms, typeof input.context.source>> = {};
  const days = parseWholeDays(
    tokens.filter((t) =>
      /^\d+$|^(one|ek|do|दो|teen|तीन|three|saat|सात)$/.test(t.normalized),
    ),
  );
  if (days.status === "MATCH") {
    patch.plannedDays = days.value;
    sources.plannedDays = input.context.source;
  }
  const money = parseMoney(tokens, "RUPEES");
  if (money.status === "MATCH") {
    patch.dailyRatePaise = money.value;
    sources.dailyRatePaise = input.context.source;
    patch.rateUnit = "DAY";
    sources.rateUnit = input.context.source;
    patch.currency = "INR";
    sources.currency = input.context.source;
  }
  const date = parseDateCandidate(tokens, context.referenceDate, null);
  if (date.status === "MATCH") {
    patch.startDate = date.value;
    sources.startDate = input.context.source;
  }
  const required = [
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
  ] as (keyof Terms)[];
  const missing = required.filter(
    (key) => draft[key] === undefined && patch[key] === undefined,
  );
  return {
    intent: "PROPOSE",
    patch,
    fieldSources: sources,
    missing,
    ambiguous: [],
    status: missing.length ? "CLARIFY" : "READY",
    source: input.context.source,
    reason: null,
  };
}
