/**
 * WhatsApp Dispatch Generator for Informal Labor Agreements.
 * Generates bilingual formatted WhatsApp messages and intent URIs
 * for instant one-click sharing between contractors and workers.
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
  const balanceRupees = Math.max(0, totalRupees - advanceRupees);

  const displayWorker = workerName || terms.workerAlias;
  const displayContractor = contractorName || terms.hirerAlias;

  const lines: string[] = [
    `🤝 *ज़ुबान काम समझौता (Zubaan Work Agreement)*`,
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
    lines.push(`💳 *पेशगी / Advance Paid:* ₹${advanceRupees}`);
    lines.push(`⏳ *बाकी / Balance Due:* ₹${balanceRupees}`);
  }

  if (revisionDigest) {
    lines.push(`🔒 *सुरक्षा कोड / Hash:* ${revisionDigest.slice(0, 12)}…`);
  }

  lines.push(`━━━━━━━━━━━━━━━━━━━━`);
  lines.push(
    `✨ *यह समझौता ज़ुबान ऐप पर आवाज़ से तय किया गया है।* (Recorded by voice)`,
  );

  if (verificationUrl) {
    lines.push(
      `📱 *मोबाइल पर तुरंत पुष्टि करें (Verify on Mobile):*\n${verificationUrl}`,
    );
  }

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
