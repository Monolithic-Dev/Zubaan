import { useMemo, useState } from "react";
import { buildUpiIntent, isValidVpa } from "../domain/upi";
import { Icon } from "./Icon";

export interface UpiIntentCardProps {
  workerAlias: string;
  proposedAdvancePaise: number;
  workLabel: string;
}

export function UpiIntentCard({
  workerAlias,
  proposedAdvancePaise,
  workLabel,
}: UpiIntentCardProps) {
  const [vpa, setVpa] = useState("");
  const [showQr, setShowQr] = useState(true);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const formattedAmount = `₹${(proposedAdvancePaise / 100).toLocaleString("en-IN")}`;

  const intentResult = useMemo(() => {
    if (!isValidVpa(vpa)) return null;
    const res = buildUpiIntent({
      payeeVpa: vpa,
      payeeName: workerAlias,
      amountPaise: proposedAdvancePaise,
      workLabel,
    });
    return res.ok ? res.value : null;
  }, [vpa, workerAlias, proposedAdvancePaise, workLabel]);

  const copyUri = async () => {
    if (!intentResult) return;
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(intentResult.uri);
      setCopyError(false);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopyError(true);
    }
  };

  if (proposedAdvancePaise <= 0) return null;

  return (
    <div className="product-card upi-intent-card">
      <div className="card-header-row">
        <div>
          <span className="source-chip">Optional UPI payment intent</span>
          <h3>Proposed advance: {formattedAmount}</h3>
        </div>
        <span className="guest-pill">
          <Icon name="shield" size={14} /> Non-custodial
        </span>
      </div>

      <p className="description-text">
        The proposal lists {formattedAmount} as an advance for {workLabel}; it
        has not been verified as accepted or paid. Enter and verify the
        recipient&apos;s UPI ID yourself before opening a payment app. Zubaan
        does not verify the recipient or payment.
      </p>

      <div className="vpa-input-group">
        <label htmlFor="worker-vpa">Worker UPI ID (VPA):</label>
        <div className="input-with-action">
          <input
            id="worker-vpa"
            type="text"
            value={vpa}
            placeholder="e.g. 9876543210@paytm or raju@okaxis"
            onChange={(e) => setVpa(e.target.value.trim())}
          />
          {!isValidVpa(vpa) && (
            <span className="input-hint error">
              Enter a valid UPI ID (e.g. name@bank)
            </span>
          )}
        </div>
      </div>

      {intentResult ? (
        <div className="upi-actions-container">
          <div className="upi-buttons-row">
            <a
              className="button-link primary upi-launch-btn"
              href={intentResult.uri}
              rel="noopener noreferrer"
            >
              <Icon name="check" size={16} /> Open in UPI App (GPay / PhonePe /
              BHIM)
            </a>
            <button className="secondary" onClick={() => setShowQr(!showQr)}>
              {showQr ? "Hide QR Code" : "Show Scan-to-Pay QR"}
            </button>
            <button className="secondary" onClick={() => void copyUri()}>
              {copied ? "Link Copied!" : "Copy Payment Link"}
            </button>
          </div>
          {copyError && (
            <p className="input-hint error" role="status">
              Clipboard access is unavailable in this browser. The payment link
              was not copied.
            </p>
          )}

          {showQr && (
            <div className="upi-qr-box">
              <p className="qr-helper-text">
                Scan with any UPI app on another phone to transfer{" "}
                {formattedAmount} directly:
              </p>
              <div
                className="qr-svg-wrapper"
                dangerouslySetInnerHTML={{ __html: intentResult.qrSvg }}
              />
              <span className="qr-vpa-label">
                Payee: {intentResult.payeeVpa}
              </span>
            </div>
          )}
        </div>
      ) : (
        <p className="input-hint">
          Enter the recipient&apos;s UPI ID only after confirming it with them.
        </p>
      )}

      <p className="legal-disclaimer">
        A payment app may show an intent, but this app cannot confirm transfer,
        settlement, or eligibility. Review the payee and amount in your bank
        app.
      </p>
    </div>
  );
}
