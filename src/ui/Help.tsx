import { BUILD_VERSION } from "../app/config";
import { Icon, type IconName } from "./Icon";

type Check = {
  label: string;
  detail: string;
  available: boolean;
  icon: IconName;
};

function CapabilityCard({ check }: { check: Check }) {
  return (
    <article className="capability-card">
      <span className="capability-icon">
        <Icon name={check.icon} size={19} />
      </span>
      <div>
        <h3>{check.label}</h3>
        <p>{check.detail}</p>
      </div>
      <span
        className={`capability-state ${check.available ? "is-available" : "is-unavailable"}`}
      >
        <Icon name={check.available ? "check" : "browser"} size={14} />
        {check.available ? "Detected" : "Not detected"}
      </span>
    </article>
  );
}

export function Help({ onBack }: { onBack: () => void }) {
  const secure = window.isSecureContext;
  const speech =
    "SpeechRecognition" in window || "webkitSpeechRecognition" in window;
  const capabilities: Check[] = [
    {
      label: "Secure browser context",
      detail:
        "Required by browsers before speech or microphone features can work.",
      available: secure,
      icon: "shield",
    },
    {
      label: "Speech recognition API",
      detail:
        "API detected does not guarantee microphone access or provider availability.",
      available: speech,
      icon: "mic",
    },
    {
      label: "Speech playback API",
      detail:
        "Available voices depend on your browser, operating system, and language packs.",
      available: "speechSynthesis" in window,
      icon: "volume",
    },
    {
      label: "Local browser storage",
      detail:
        "Detected for capability only; this screen does not open or write to it.",
      available: "indexedDB" in window,
      icon: "browser",
    },
  ];

  return (
    <div className="guide-page">
      <button className="secondary back-button" onClick={onBack}>
        <Icon name="arrow-left" size={18} />
        Home
      </button>

      <header className="guide-hero">
        <p className="eyebrow">
          <Icon name="sparkles" size={16} /> Voice experience · quick guide
        </p>
        <h1>Make your first test feel simple.</h1>
        <p className="guide-lede">
          Choose a language, try a phrase, and see what your browser can do.
          Microphone access is optional; typing and sample phrases work without
          it.
        </p>
      </header>

      <section className="guide-section" aria-labelledby="guide-steps-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A short, guided check</p>
            <h2 id="guide-steps-title">Three steps, at your pace</h2>
          </div>
          <span className="guide-meta">Build {BUILD_VERSION}</span>
        </div>
        <div className="guide-steps">
          <article className="guide-step">
            <span className="step-number">01</span>
            <span className="guide-step-icon">
              <Icon name="globe" size={22} />
            </span>
            <h3>Pick a language</h3>
            <p>Use Hindi or English for the example and voice test.</p>
          </article>
          <article className="guide-step">
            <span className="step-number">02</span>
            <span className="guide-step-icon">
              <Icon name="mic" size={22} />
            </span>
            <h3>Choose an input</h3>
            <p>Use your microphone, type a phrase, or try a fixed sample.</p>
          </article>
          <article className="guide-step">
            <span className="step-number">03</span>
            <span className="guide-step-icon">
              <Icon name="volume" size={22} />
            </span>
            <h3>Review what happened</h3>
            <p>Check the visible result, then optionally play the example.</p>
          </article>
        </div>
      </section>

      <aside className="privacy-panel" aria-labelledby="privacy-title">
        <span className="privacy-icon">
          <Icon name="shield" size={23} />
        </span>
        <div>
          <p className="eyebrow">Privacy, in plain language</p>
          <h2 id="privacy-title">Your browser handles the voice features.</h2>
          <p>
            Speech recognition may send microphone audio to a browser-selected
            provider. Spoken playback may process text remotely. Zubaan does not
            keep audio or transcripts after reload. Use fictional phrases only.
          </p>
        </div>
      </aside>

      <section className="guide-section" aria-labelledby="capabilities-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">This device, right now</p>
            <h2 id="capabilities-title">Browser capability check</h2>
          </div>
          <span className="guide-meta">Detection only</span>
        </div>
        <p className="section-intro">
          These indicators detect browser APIs. They do not verify microphone
          permission, audio hardware, installed voices, or service availability.
        </p>
        <div className="capability-grid">
          {capabilities.map((check) => (
            <CapabilityCard key={check.label} check={check} />
          ))}
        </div>
      </section>

      <section className="boundary-panel" aria-labelledby="limits-title">
        <div className="boundary-title">
          <span className="boundary-icon">
            <Icon name="shield" size={20} />
          </span>
          <div>
            <p className="eyebrow">Demo boundaries</p>
            <h2 id="limits-title">What this experience does not do</h2>
          </div>
        </div>
        <p>
          This phase checks capture and playback only. It does not interpret,
          confirm, save, or export work agreements. Shared-device role labels do
          not verify a person’s identity, consent, or legal enforceability.
        </p>
      </section>
    </div>
  );
}
