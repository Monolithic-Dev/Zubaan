import { useState } from "react";
import { Icon } from "./Icon";
import { playEarcon } from "../utils/audioCues";

interface DisputeSimulatorModalProps {
  onClose: () => void;
  onApplyPreset?: (text: string) => void;
}

export function DisputeSimulatorModal({
  onClose,
  onApplyPreset,
}: DisputeSimulatorModalProps) {
  const [activeTab, setActiveTab] = useState<"comparison" | "calculator">(
    "comparison",
  );
  const [dailyRate, setDailyRate] = useState<number>(700);
  const [days, setDays] = useState<number>(4);
  const [advance, setAdvance] = useState<number>(500);

  const clamp = (value: number, min: number, max: number) =>
    Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : min;
  const safeDailyRate = clamp(dailyRate, 200, 5000);
  const safeDays = clamp(days, 1, 30);
  const totalCalculated = safeDailyRate * safeDays;
  const safeAdvance = clamp(advance, 0, totalCalculated);
  const balanceDue = totalCalculated - safeAdvance;
  const disputeExposure = Math.abs(totalCalculated - safeDailyRate);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dispute-sim-title"
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card dispute-sim-card">
        <header className="modal-header">
          <div className="modal-badge-row">
            <span className="badge badge-accent">
              <Icon name="shield" size={14} /> विवाद निवारण मॉडल
            </span>
            <span className="badge badge-neutral">Illustrative scenario</span>
          </div>
          <h2 id="dispute-sim-title">
            विवाद निवारण सिमुलेटर (Dispute Prevention Demo)
          </h2>
          <p className="modal-subheading">
            Explore a fictional example of how making a daily rate and planned
            total explicit can help people discuss different interpretations.
          </p>
        </header>

        <div className="sim-tab-row">
          <button
            type="button"
            className={`tab-btn ${activeTab === "comparison" ? "active" : ""}`}
            onClick={() => setActiveTab("comparison")}
          >
            ⚖️ Before vs After Zubaan
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === "calculator" ? "active" : ""}`}
            onClick={() => setActiveTab("calculator")}
          >
            🧮 Wage Risk Calculator
          </button>
        </div>

        {activeTab === "comparison" ? (
          <div className="comparison-grid">
            <div className="comparison-col traditional-col">
              <div className="col-header danger">
                <Icon name="help" size={18} />
                <h3>बिना ज़ुबान (Verbal Chaos)</h3>
              </div>
              <div className="quote-box">
                <em>"भैया, 700 रुपये में 4 दिन पुताई का काम कर देना।"</em>
              </div>
              <ul className="story-steps">
                <li>
                  <span className="step-num">1</span>
                  <span>
                    <strong>मिसकम्युनिकेशन:</strong> ठेकेदार ने ₹700 कुल समझा, कारीगर ने
                    ₹700/दिन समझा।
                  </span>
                </li>
                <li>
                  <span className="step-num">2</span>
                  <span>
                    <strong>काम खत्म:</strong> कारीगर ने ₹2,800 मांगे, ठेकेदार ने ₹700
                    थमाए।
                  </span>
                </li>
                <li>
                  <span className="step-num">3</span>
                  <span className="loss-tag">
                    <strong>₹2,100 का विवाद:</strong> झगड़ा, गाली-गलौज, और काम
                    अधूरा।
                  </span>
                </li>
              </ul>
              <div className="result-banner danger">
                Fictional example — no outcome or dispute rate is predicted.
              </div>
            </div>

            <div className="comparison-col zubaan-col">
              <div className="col-header success">
                <Icon name="check" size={18} />
                <h3>ज़ुबान के साथ (Cognitive Voice)</h3>
              </div>
              <div className="quote-box zubaan-quote">
                <em>"रमेश जी के साथ 4 दिन पुताई, ₹700 दिहाड़ी, ₹500 पेशगी।"</em>
              </div>
              <ul className="story-steps">
                <li>
                  <span className="step-num">1</span>
                  <span>
                    <strong>ध्वनि विश्लेषण:</strong> ज़ुबान ने दिहाड़ी (₹700) और दिन
                    (4) को अलग-अलग समझा।
                  </span>
                </li>
                <li>
                  <span className="step-num">2</span>
                  <span>
                    <strong>टीच-बैक पुष्टि:</strong> दोनों को आवाज़ में सुनाया: "4 दिन
                    का कुल ₹2,800 हुआ।"
                  </span>
                </li>
                <li>
                  <span className="step-num">3</span>
                  <span className="win-tag">
                    <strong>Optional payment intent:</strong> a proposed amount
                    can be sent to a payment app only after the user enters a
                    VPA. Zubaan does not verify a transfer.
                  </span>
                </li>
              </ul>
              <div className="result-banner success">
                Clearer terms to review — no acceptance or payment is verified.
              </div>
            </div>
          </div>
        ) : (
          <div className="calculator-view">
            <p className="calculator-intro">
              Adjust fictional values to see the arithmetic. This is not a
              forecast of dispute likelihood or financial loss.
            </p>
            <div className="calc-inputs">
              <label>
                <span>दिहाड़ी (Daily Rate ₹):</span>
                <input
                  type="number"
                  min="200"
                  max="5000"
                  step="50"
                  value={dailyRate}
                  onChange={(e) => setDailyRate(Number(e.target.value) || 0)}
                />
              </label>
              <label>
                <span>दिन (Duration in Days):</span>
                <input
                  type="number"
                  min="1"
                  max="30"
                  value={days}
                  onChange={(e) => setDays(Number(e.target.value) || 1)}
                />
              </label>
              <label>
                <span>पेशगी (Proposed advance ₹):</span>
                <input
                  type="number"
                  min="0"
                  max={totalCalculated}
                  step="100"
                  value={advance}
                  onChange={(e) => setAdvance(Number(e.target.value) || 0)}
                />
              </label>
            </div>

            <div className="calc-metrics">
              <div className="metric-box">
                <span className="metric-label">कुल पारिश्रमिक (Total Wage)</span>
                <span className="metric-val">
                  ₹{totalCalculated.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="metric-box">
                <span className="metric-label">
                  Illustrative remainder if advance is paid
                </span>
                <span className="metric-val highlight">
                  ₹{balanceDue.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="metric-box danger">
                <span className="metric-label">
                  Difference between planned total and one day's rate
                </span>
                <span className="metric-val danger">
                  ₹{disputeExposure.toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          </div>
        )}

        <footer className="modal-footer">
          {onApplyPreset && (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                playEarcon("success");
                onApplyPreset(
                  `रमेश कुमार के साथ पुताई का काम, ${safeDays} दिन, ${safeDailyRate} रुपये प्रतिदिन, ${safeAdvance} रुपये पेशगी`,
                );
                onClose();
              }}
            >
              <Icon name="mic" size={16} /> Try This Example in Zubaan
            </button>
          )}
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
        </footer>
      </div>
    </div>
  );
}
