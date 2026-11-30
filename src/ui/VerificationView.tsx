import { useEffect, useState } from "react";
import { DEMO_REFERENCE_DATE } from "../app/config";
import { decodeHandoffUrl, HandoffPayload } from "../domain/handoff";
import type { RecordCandidate } from "../domain/types";
import type { makeRepository } from "./Product";
import { Icon } from "./Icon";
import { UpiIntentCard } from "./UpiIntentCard";
import { VernacularExplainerModal } from "./VernacularExplainerModal";

export interface VerificationViewProps {
  repo: ReturnType<typeof makeRepository>;
  onHome: () => void;
}

const money = (paise: number) => `₹${(paise / 100).toLocaleString("en-IN")}`;

export function VerificationView({ repo, onHome }: VerificationViewProps) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [payload, setPayload] = useState<HandoffPayload | null>(null);
  const [teachBackAnswer, setTeachBackAnswer] = useState<string>("");
  const [teachBackVerified, setTeachBackVerified] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [saving, setSaving] = useState(false);
  const [glossaryOpen, setGlossaryOpen] = useState(false);

  useEffect(() => {
    void (async () => {
      setLoading(true);
      setError(null);

      const rawUrl = window.location.href;
      const res = await decodeHandoffUrl(rawUrl, DEMO_REFERENCE_DATE);

      setLoading(false);
      if (!res.ok) {
        if (res.code === "INTEGRITY_FAILED") {
          setError(
            "Integrity check failed: The agreement parameters do not match the cryptographic SHA-256 digest. This revision has been tampered with or corrupted.",
          );
        } else {
          setError(
            "Invalid or missing agreement parameters. Please scan the QR code again from the sender device.",
          );
        }
      } else {
        setPayload(res.value);
        // Default role to opposite of who proposed it
      }
    })();
  }, []);

  const handleTeachBackCheck = (choice: string) => {
    setTeachBackAnswer(choice);
    if (choice === "DAILY_RATE") {
      setTeachBackVerified(true);
    } else {
      setTeachBackVerified(false);
    }
  };

  const handleSaveToDevice = async () => {
    if (!payload || saving) return;
    setSaving(true);

    try {
      await repo.open();
      const control = await repo.readControl();
      if (!control.ok) {
        setError("Local storage is unavailable in this browser session.");
        return;
      }

      const recId = globalThis.crypto?.randomUUID?.() ?? `rec-${Date.now()}`;
      const revId = globalThis.crypto?.randomUUID?.() ?? `rev-${Date.now()}`;
      const cmdId = globalThis.crypto?.randomUUID?.() ?? `cmd-${Date.now()}`;

      const recordCandidate: RecordCandidate = {
        schemaVersion: 1,
        recordId: recId,
        path: "SHARED",
        synthetic: true,
        referenceDate: DEMO_REFERENCE_DATE,
        clockMode: "FIXED_DEMO",
        createdAt: new Date().toISOString(),
        currentRevisionId: revId,
        revisions: [
          {
            schemaVersion: 1,
            recordId: recId,
            revisionId: revId,
            revisionNo: payload.revisionNo,
            parentRevisionId: null,
            parentDigest: null,
            terms: payload.terms,
            changedFields: [],
            fieldSources: {
              workerAlias: "MANUAL",
              hirerAlias: "MANUAL",
              workLabel: "MANUAL",
              startDate: "MANUAL",
              plannedDays: "MANUAL",
              dailyRatePaise: "MANUAL",
              rateUnit: "MANUAL",
              proposedAdvancePaise: "MANUAL",
              paymentDueDate: "MANUAL",
              currency: "MANUAL",
            },
            proposedBy: payload.proposedBy,
            source: "MANUAL",
            createdAt: new Date().toISOString(),
            digest: payload.payloadDigest,
          },
        ],
        decisions: [],
        consents: [],
        personalConfirmedRevisionId: null,
        personalReviews: [],
        sharedReviewedRevisionId: null,
        ledgerEvents: [],
        eventReviews: [],
      };

      const saveRes = await repo.save(
        recordCandidate,
        null,
        control.value.epoch,
        cmdId,
      );
      if (saveRes.ok) {
        setSavedSuccess(true);
      } else {
        setError("Could not save to local storage on this device.");
      }
    } catch {
      setError("Storage error occurred while saving the record.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <section className="product-page verification-page">
        <p className="eyebrow">Cross-Device Verification</p>
        <h1>Verifying agreement revision...</h1>
        <p className="lead">
          Calculating cryptographic SHA-256 digest from URL fragment...
        </p>
      </section>
    );
  }

  if (error || !payload) {
    return (
      <section className="product-page verification-page">
        <button className="secondary" onClick={onHome}>
          ← Back to workspace
        </button>
        <div className="alert-card error">
          <p className="eyebrow">Integrity Failure</p>
          <h1>Verification Failed</h1>
          <p className="lead">{error || "Unable to parse agreement terms."}</p>
          <a className="button-link primary" href="/app">
            Open Zubaan Workspace
          </a>
        </div>
      </section>
    );
  }

  const { terms } = payload;
  const plannedTotalPaise = terms.dailyRatePaise * terms.plannedDays;

  return (
    <section className="product-page verification-page">
      <div className="verification-header-row">
        <div>
          <button className="secondary" onClick={onHome}>
            ← Back to workspace
          </button>
          <p className="eyebrow">
            <span className="guest-pill success">
              <Icon name="check" size={14} /> Integrity check passed · source
              not authenticated
            </span>
          </p>
          <h1>Inspect the shared proposal</h1>
        </div>
        <button
          className="secondary glossary-shortcut-btn"
          onClick={() => setGlossaryOpen(true)}
        >
          📚 शब्दावली (Glossary)
        </button>
      </div>

      <div className="product-card verified-digest-card">
        <div className="card-header-row">
          <div>
            <span className="source-chip">
              Revision {payload.revisionNo} · Proposed by {payload.proposedBy}
            </span>
            <h2>
              {terms.workLabel} for {terms.workerAlias}
            </h2>
          </div>
          <div className="crypto-badge">
            <Icon name="shield" size={16} />
            <span>
              Handoff payload digest matches:{" "}
              <code>{payload.payloadDigest.slice(0, 16)}...</code>
            </span>
          </div>
        </div>

        <dl className="term-summary">
          <div>
            <dt>Worker (कामगार)</dt>
            <dd>
              <strong>{terms.workerAlias}</strong>
            </dd>
          </div>
          <div>
            <dt>Hirer / Contractor (मालिक/ठेकेदार)</dt>
            <dd>
              <strong>{terms.hirerAlias}</strong>
            </dd>
          </div>
          <div>
            <dt>Work (काम का प्रकार)</dt>
            <dd>{terms.workLabel}</dd>
          </div>
          <div>
            <dt>Schedule (अवधि)</dt>
            <dd>
              {terms.plannedDays} days from {terms.startDate}
            </dd>
          </div>
          <div>
            <dt>Daily Rate (प्रति दिन दिहाड़ी)</dt>
            <dd>
              <strong>{money(terms.dailyRatePaise)}</strong> / day
            </dd>
          </div>
          <div>
            <dt>Planned Total (कुल संभावित मजदूरी)</dt>
            <dd>
              <strong>{money(plannedTotalPaise)}</strong>
            </dd>
          </div>
          <div>
            <dt>Proposed Advance (पेशगी)</dt>
            <dd>
              {terms.proposedAdvancePaise > 0
                ? `${money(terms.proposedAdvancePaise)} (प्रस्तावित · अभी प्राप्त नहीं)`
                : "None"}
            </dd>
          </div>
          <div>
            <dt>Payment Due Date (अंतिम भुगतान की तारीख़)</dt>
            <dd>{terms.paymentDueDate}</dd>
          </div>
        </dl>
      </div>

      {terms.proposedAdvancePaise > 0 && (
        <UpiIntentCard
          workerAlias={terms.workerAlias}
          proposedAdvancePaise={terms.proposedAdvancePaise}
          workLabel={terms.workLabel}
        />
      )}

      {/* Comprehension Teach-back Scaffolding */}
      <div className="product-card teachback-card">
        <span className="source-chip">
          Understanding check — not an acceptance
        </span>
        <h3>Check what the daily rate means</h3>
        <p className="lead">
          Does <strong>{money(terms.dailyRatePaise)}</strong> represent the rate
          for <em>one single day</em> or the{" "}
          <em>total for all {terms.plannedDays} days</em>?
        </p>

        <div className="teachback-options">
          <label
            className={`option-pill ${teachBackAnswer === "DAILY_RATE" ? "selected" : ""}`}
          >
            <input
              type="radio"
              name="teachback"
              value="DAILY_RATE"
              checked={teachBackAnswer === "DAILY_RATE"}
              onChange={() => handleTeachBackCheck("DAILY_RATE")}
            />
            <span>
              Rate for one single day (दिहाड़ी — ₹{terms.dailyRatePaise / 100}{" "}
              रोज़)
            </span>
          </label>
          <label
            className={`option-pill ${teachBackAnswer === "TOTAL" ? "selected" : ""}`}
          >
            <input
              type="radio"
              name="teachback"
              value="TOTAL"
              checked={teachBackAnswer === "TOTAL"}
              onChange={() => handleTeachBackCheck("TOTAL")}
            />
            <span>Total for all days (पूरे काम का कुल पैसा)</span>
          </label>
        </div>

        {teachBackAnswer === "TOTAL" && (
          <p className="input-hint error">
            Incorrect: {money(terms.dailyRatePaise)} is the rate per day. The
            planned total for {terms.plannedDays} days is{" "}
            {money(plannedTotalPaise)}.
          </p>
        )}
        {teachBackVerified && (
          <p className="input-hint success">
            Correct: {money(terms.dailyRatePaise)} is for 1 day. Total planned:{" "}
            {money(plannedTotalPaise)}.
          </p>
        )}
      </div>

      {/* A received copy records no decision or consent. */}
      <div className="product-card role-save-card">
        <h3>Save a local copy for your review</h3>
        <p>
          This device can save the verified proposal. Saving does not accept
          terms, confirm identity, or record that an advance was paid.
        </p>

        <div className="save-actions">
          {savedSuccess ? (
            <div className="success-banner">
              <Icon name="check" size={18} />
              <span>
                Proposal copy saved to this device. No acceptance was recorded.
              </span>
              <a className="button-link primary" href="/app/records">
                View My Agreements
              </a>
            </div>
          ) : (
            <button
              className="primary"
              disabled={!teachBackVerified || saving}
              onClick={() => void handleSaveToDevice()}
            >
              {saving ? "Saving..." : "Save proposal to this device"}
            </button>
          )}
        </div>
      </div>

      <VernacularExplainerModal
        isOpen={glossaryOpen}
        onClose={() => setGlossaryOpen(false)}
      />
    </section>
  );
}
