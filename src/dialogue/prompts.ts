import type { Locale, Terms } from "../domain/types";
export function readbackText(terms: Terms, locale: Locale) {
  const amount = (terms.dailyRatePaise / 100).toLocaleString("en-IN");
  const total = (
    (terms.dailyRatePaise * terms.plannedDays) /
    100
  ).toLocaleString("en-IN");
  return locale === "hi-IN"
    ? `${terms.plannedDays} दिन ${terms.workLabel}, ${amount} रुपये प्रति दिन। कुल ${total} रुपये। ${terms.proposedAdvancePaise / 100} रुपये अग्रिम प्रस्ताव है, मिला हुआ भुगतान नहीं। भुगतान ${terms.paymentDueDate} तक।`
    : `${terms.plannedDays} days of ${terms.workLabel} at ${amount} rupees per day. Planned total ${total} rupees. ${terms.proposedAdvancePaise / 100} rupees is a proposed advance, not a payment received. Payment is due by ${terms.paymentDueDate}.`;
}
