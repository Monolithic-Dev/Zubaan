import { useEffect, useState } from "react";
import type { Role, Terms } from "../domain/types";
import { createHandoffPayload, encodeHandoffUrl } from "../domain/handoff";
import { generateQrSvg } from "../utils/qrEncoder";
import { buildWhatsAppShareUrl } from "../domain/whatsapp";
import { Icon } from "./Icon";

export interface HandoffModalProps {
  isOpen: boolean;
  onClose: () => void;
  terms: Terms;
  revisionNo: number;
  proposedBy: Role;
  revisionDigest?: string | undefined;
}

export function HandoffModal({
  isOpen,
  onClose,
  terms,
  revisionNo,
  proposedBy,
  revisionDigest,
}: HandoffModalProps) {
  const [handoffUrl, setHandoffUrl] = useState("");
  const [qrSvg, setQrSvg] = useState("");
  const [copied, setCopied] = useState(false);
  const [digest, setDigest] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    void (async () => {
      const payloadRes = await createHandoffPayload(
        terms,
        revisionNo,
        proposedBy,
        revisionDigest,
      );
      if (!payloadRes.ok) return;

      const origin = window.location.origin;
      const verifyBase = `${origin}/app/verify`;
      const url = encodeHandoffUrl(verifyBase, payloadRes.value);
      setHandoffUrl(url);
      setDigest(payloadRes.value.termsDigest);

      const svg = generateQrSvg(url, {
        size: 240,
        margin: 3,
        title: "Scan to verify agreement terms",
      });
      setQrSvg(svg);
    })();
  }, [isOpen, terms, revisionNo, proposedBy, revisionDigest]);

  const copyUrl = () => {
    if (!handoffUrl) return;
    void navigator.clipboard?.writeText(handoffUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  if (!isOpen) return null;

  return (
    <div
      className="glossary-modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="handoff-title"
    >
      <div className="glossary-modal-content handoff-modal-content">
        <header className="glossary-modal-header">
          <div>
            <span className="source-chip">Air-Gapped Optical Handoff</span>
            <h2 id="handoff-title">Scan on Another Phone (दूसरे फ़ोन पर दिखाएं)</h2>
          </div>
          <button
            className="secondary close-btn"
            onClick={onClose}
            aria-label="Close handoff"
          >
            ✕
          </button>
        </header>

        <p className="glossary-intro">
          Share this exact immutable agreement with the worker or contractor.
          Point the other phone&apos;s camera to inspect and confirm the exact
          terms without a cloud server or account:
        </p>

        <div className="handoff-qr-center">
          {qrSvg ? (
            <div
              className="qr-svg-wrapper large-qr"
              dangerouslySetInnerHTML={{ __html: qrSvg }}
            />
          ) : (
            <p>Generating verified QR code...</p>
          )}

          {digest && (
            <div className="crypto-badge">
              <Icon name="shield" size={14} />
              <span>
                SHA-256 Digest: <code>{digest.slice(0, 16)}...</code>
              </span>
            </div>
          )}
        </div>

        <div className="handoff-actions-row">
          {handoffUrl && (
            <a
              className="button-link whatsapp-button"
              href={buildWhatsAppShareUrl({
                terms,
                workerName: terms.workerAlias,
                contractorName: terms.hirerAlias,
                revisionDigest,
                verificationUrl: handoffUrl,
              })}
              target="_blank"
              rel="noopener noreferrer"
            >
              💬 WhatsApp पर भेजें
            </a>
          )}
          <button className="primary" onClick={copyUrl}>
            {copied ? "Link Copied!" : "Copy Verification Link"}
          </button>
          <button className="secondary" onClick={onClose}>
            Close
          </button>
        </div>

        <p className="legal-disclaimer">
          Local-first privacy: The terms and cryptographic digest are
          transferred directly through the QR optical channel into the
          browser&apos;s local memory. No database record or tracking is
          created.
        </p>
      </div>
    </div>
  );
}
