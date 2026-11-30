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
  const defaultVpa = `${workerAlias.toLowerCase().replace(/[^a-z0-9]/g, "") || "worker"}@upi`;
  const [vpa, setVpa] = useState(defaultVpa);
  const [showQr, setShowQr] = useState(true);
  const [copied, setCopied] = useState(false);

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

  const copyUri = () => {
    if (!intentResult) return;
    void navigator.clipboard?.writeText(intentResult.uri).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  if (proposedAdvancePaise <= 0) return null;

  return (
    <div className="product-card upi-intent-card">
      <div className="card-header-row">
        <div>
          <span className="source-chip">UPI Advance Intent</span>
          <h3>Pay {formattedAmount} Advance</h3>
        </div>
        <span className="guest-pill">
          <Icon name="shield" size={14} /> Non-custodial
        </span>
      </div>

      <p className="description-text">
        An advance of {formattedAmount} was agreed for {workLabel}. Pay directly
        to
        <strong> {workerAlias}</strong> via India&apos;s UPI rail without
        intermediary custody or platform fees.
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
            <button className="secondary" onClick={copyUri}>
              {copied ? "Link Copied!" : "Copy Payment Link"}
            </button>
          </div>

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
        <p className="field-error">
          Provide a valid UPI ID to generate the payment intent.
        </p>
      )}

      <p className="legal-disclaimer">
        Disclaimer: Zubaan is non-custodial. Payment is settled directly through
        NPCI-authorized banking apps. Zubaan does not hold funds, store bank
        credentials, or guarantee payment execution.
      </p>
    </div>
  );
}
