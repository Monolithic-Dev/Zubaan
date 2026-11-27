import type {
  DateISO,
  RecordAggregate,
  RecordCandidate,
  Result,
  Terms,
} from "./types";
const invalid = <T>(messageKey: string, field?: keyof Terms): Result<T> => ({
  ok: false,
  code: "INVALID_INPUT",
  messageKey,
  retryable: false,
  ...(field ? { field } : {}),
});
const plain = (v: unknown): v is Record<string, unknown> =>
  !!v &&
  typeof v === "object" &&
  !Array.isArray(v) &&
  Object.getPrototypeOf(v) === Object.prototype;
export function parseDateISO(value: unknown): Result<DateISO> {
  if (typeof value !== "string" || !/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(value))
    return invalid("date.invalid");
  const parts = value.split("-");
  const y = Number(parts[0]),
    m = Number(parts[1]),
    d = Number(parts[2]);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y &&
    date.getUTCMonth() === m - 1 &&
    date.getUTCDate() === d
    ? { ok: true, value }
    : {
        ok: false,
        code: "INVALID_INPUT",
        messageKey: "date.invalid",
        retryable: false,
      };
}
export function addCalendarDays(date: DateISO, days: number): Result<DateISO> {
  const parsed = parseDateISO(date);
  if (!parsed.ok || !Number.isInteger(days)) return invalid("date.invalid");
  const parts = date.split("-");
  const out = new Date(
    Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]) + days),
  );
  return { ok: true, value: out.toISOString().slice(0, 10) };
}
export function plannedTotal(terms: Terms) {
  return terms.plannedDays * terms.dailyRatePaise;
}
export function lastWorkDate(terms: Terms): DateISO {
  const result = addCalendarDays(terms.startDate, terms.plannedDays - 1);
  return result.ok ? result.value : terms.startDate;
}
export function validateTerms(
  partial: unknown,
  referenceDate: DateISO,
): Result<Terms> {
  if (!plain(partial)) return invalid("terms.invalid");
  const keys = [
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
  if (Object.keys(partial).some((k) => !keys.includes(k)))
    return invalid("terms.unknown");
  const p = partial;
  for (const key of ["workerAlias", "hirerAlias", "workLabel"] as const) {
    const value = p[key];
    if (
      typeof value !== "string" ||
      value.trim().length < 1 ||
      value.trim().length > 120 ||
      Array.from(value).some(
        (c) => (c.codePointAt(0) ?? 0) < 32 || (c.codePointAt(0) ?? 0) === 127,
      )
    )
      return invalid("terms.text", key);
  }
  if (
    !Number.isSafeInteger(p.plannedDays) ||
    Number(p.plannedDays) < 1 ||
    Number(p.plannedDays) > 30
  )
    return invalid("terms.days", "plannedDays");
  if (
    !Number.isSafeInteger(p.dailyRatePaise) ||
    Number(p.dailyRatePaise) < 1 ||
    Number(p.dailyRatePaise) > 1000000
  )
    return invalid("terms.rate", "dailyRatePaise");
  if (p.rateUnit !== "DAY" || p.currency !== "INR")
    return invalid("terms.unit");
  if (
    !Number.isSafeInteger(p.proposedAdvancePaise) ||
    Number(p.proposedAdvancePaise) < 0
  )
    return invalid("terms.advance", "proposedAdvancePaise");
  const start = parseDateISO(p.startDate),
    due = parseDateISO(p.paymentDueDate),
    ref = parseDateISO(referenceDate);
  if (!start.ok || !due.ok || !ref.ok) return invalid("date.invalid");
  const horizon = addCalendarDays(referenceDate, 365);
  if (!horizon.ok || start.value < referenceDate || start.value > horizon.value)
    return invalid("date.range");
  const end = addCalendarDays(start.value, (p.plannedDays as number) - 1);
  if (
    !end.ok ||
    due.value < end.value ||
    Number(p.proposedAdvancePaise) >
      Number(p.plannedDays) * Number(p.dailyRatePaise)
  )
    return invalid("terms.range");
  return {
    ok: true,
    value: {
      workerAlias: (p.workerAlias as string).trim().normalize("NFC"),
      hirerAlias: (p.hirerAlias as string).trim().normalize("NFC"),
      workLabel: (p.workLabel as string).trim().normalize("NFC"),
      startDate: start.value,
      plannedDays: p.plannedDays as number,
      dailyRatePaise: p.dailyRatePaise as number,
      rateUnit: "DAY",
      proposedAdvancePaise: p.proposedAdvancePaise as number,
      paymentDueDate: due.value,
      currency: "INR",
    },
  };
}
export function validateCandidate(value: unknown): Result<RecordCandidate> {
  return plain(value)
    ? { ok: true, value: value as RecordCandidate }
    : invalid("record.invalid");
}
export function validateAggregate(value: unknown): Result<RecordAggregate> {
  return plain(value) && value.schemaVersion === 1
    ? { ok: true, value: value as RecordAggregate }
    : {
        ok: false,
        code: "INTEGRITY_FAILED",
        messageKey: "record.invalid",
        retryable: false,
      };
}
