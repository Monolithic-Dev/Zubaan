/**
 * Builds a user-mediated WhatsApp share link for a work-terms proposal.
 * Zubaan does not send the message or record acceptance or payment.
 */

import type { Terms } from "./types";

export interface WhatsAppAgreementPayload {
  terms: Terms;
  workerName?: string | undefined;
  contractorName?: string | undefined;
  revisionDigest?: string | undefined;
  verificationUrl?: string | undefined;
}

export function formatWhatsAppAgreementMessage(
  payload: WhatsAppAgreementPayload,
): string {
  const { terms, workerName, contractorName, revisionDigest, verificationUrl } =
    payload;

  const dailyRateRupees = Math.round(terms.dailyRatePaise / 100);
  const totalRupees = Math.round(
    (terms.dailyRatePaise * terms.plannedDays) / 100,
  );
  const advanceRupees = Math.round((terms.proposedAdvancePaise ?? 0) / 100);

  const displayWorker = workerName || terms.workerAlias;
  const displayContractor = contractorName || terms.hirerAlias;

  const lines: string[] = [
    `*Zubaan work-terms proposal*`,
    `━━━━━━━━━━━━━━━━━━━━`,
  ];

  if (displayContractor) {
    lines.push(`🏗️ *ठेकेदार / Contractor:* ${displayContractor}`);
  }
  if (displayWorker) {
    lines.push(`👷 *कारीगर / Worker:* ${displayWorker}`);
  }

  lines.push(`💼 *काम / Trade:* ${terms.workLabel}`);
  lines.push(
    `📅 *दिन / Duration:* ${terms.plannedDays} दिन (${terms.plannedDays} days)`,
  );
  lines.push(
    `💰 *दिहाड़ी / Daily Rate:* ₹${dailyRateRupees}/दिन (₹${dailyRateRupees}/day)`,
  );
  lines.push(`💵 *कुल रकम / Total:* ₹${totalRupees}`);

  if (advanceRupees > 0) {
    lines.push(`*Proposed advance (not confirmed as paid):* ₹${advanceRupees}`);
  }

  if (revisionDigest) {
    lines.push(`🔒 *सुरक्षा कोड / Hash:* ${revisionDigest.slice(0, 12)}…`);
  }

  lines.push(`━━━━━━━━━━━━━━━━━━━━`);
  lines.push(
    `Proposal only. This message records no acceptance, identity, or payment.`,
  );

  if (verificationUrl) {
    lines.push(
      `Open the proposal details (digest checks payload changes only):\n${verificationUrl}`,
    );
  }

  lines.push(
    "A matching SHA-256 digest detects changes only; it does not authenticate the sender.",
  );

  return lines.join("\n");
}

export function buildWhatsAppShareUrl(
  payload: WhatsAppAgreementPayload,
  recipientPhone?: string,
): string {
  const text = formatWhatsAppAgreementMessage(payload);
  const encodedText = encodeURIComponent(text);

  if (recipientPhone) {
    const cleanPhone = recipientPhone.replace(/[^\d+]/g, "");
    return `https://api.whatsapp.com/send?phone=${encodeURIComponent(cleanPhone)}&text=${encodedText}`;
  }

  return `https://api.whatsapp.com/send?text=${encodedText}`;
}
