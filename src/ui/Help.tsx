import { useEffect, useState } from "react";
import { BUILD_VERSION } from "../app/config";
import { Icon, type IconName } from "./Icon";

type Check = {
  label: string;
  detail: string;
  status: "available" | "unavailable" | "pending";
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
        className={`capability-state ${check.status === "available" ? "is-available" : check.status === "pending" ? "" : "is-unavailable"}`}
      >
        <Icon
          name={check.status === "available" ? "check" : "browser"}
          size={14}
        />
        {check.status === "available"
          ? "Configured"
          : check.status === "pending"
            ? "Checking"
            : "Unavailable"}
      </span>
    </article>
  );
}

export function Help({ onBack }: { onBack: () => void }) {
  const [providers, setProviders] = useState<{
    hindi: boolean;
    english: boolean;
    tts: boolean;
  } | null>(null);
  useEffect(() => {
    const abort = new AbortController();
    void fetch("/api/voice/capabilities", { signal: abort.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (data)
          setProviders({
            hindi: data.stt["hi-IN"],
            english: data.stt["en-IN"],
            tts: data.tts,
          });
      })
      .catch(() => undefined);
    return () => abort.abort();
  }, []);
  const secure = window.isSecureContext;
  const capabilities: Check[] = [
    {
      label: "Secure browser context",
      detail:
        "Required by browsers before speech or microphone features can work.",
      status: secure ? "available" : "unavailable",
      icon: "shield",
    },
    {
      label: "Hindi speech recognition · Sarvam Saaras",
      detail: providers?.hindi
        ? "Configured on this server; live provider access is not verified."
        : providers
          ? "Not configured. You can still type or use a sample."
          : "Checking the local speech gateway configuration.",
      status: providers
        ? providers.hindi
          ? "available"
          : "unavailable"
        : "pending",
      icon: "mic",
    },
    {
      label: "English speech recognition · Deepgram Nova-3",
      detail: providers?.english
        ? "Configured on this server; live provider access is not verified."
        : providers
          ? "Not configured. You can still type or use a sample."
          : "Checking the local speech gateway configuration.",
      status: providers
        ? providers.english
          ? "available"
          : "unavailable"
        : "pending",
      icon: "mic",
    },
    {
      label: "Spoken read-back · Sarvam Bulbul",
      detail: providers?.tts
        ? "Configured on this server; live provider access is not verified."
        : providers
          ? "Not configured. Terms remain available as visible text."
          : "Checking the local speech gateway configuration.",
      status: providers
        ? providers.tts
          ? "available"
          : "unavailable"
        : "pending",
      icon: "volume",
    },
    {
      label: "Local browser storage",
      detail:
        "Detected for capability only; this screen does not open or write to it.",
      status: "available",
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
          Choose a language, try a phrase, and review the result. Microphone
          access is optional; typing and sample phrases work without it.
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
          <h2 id="privacy-title">
            Voice features use configured speech providers.
          </h2>
          <p>
            Hindi speech is sent to Sarvam and English speech to Deepgram. If
            you request a spoken read-back, its visible text is sent to Sarvam.
            Zubaan does not persist the audio. Provider terms govern their own
            processing and retention. Use fictional phrases only.
          </p>
        </div>
      </aside>

      <section className="guide-section" aria-labelledby="capabilities-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">This device, right now</p>
            <h2 id="capabilities-title">Speech service configuration</h2>
          </div>
          <span className="guide-meta">Detection only</span>
        </div>
        <p className="section-intro">
          Configuration only; these checks do not verify provider credentials,
          account credits, microphone permission, or speech quality.
        </p>
        <div className="capability-grid">
          {capabilities.map((check) => (
            <CapabilityCard key={check.label} check={check} />
          ))}
        </div>
      </section>

      <section
        className="boundary-panel"
        aria-labelledby="language-studio-title"
      >
        <div className="boundary-title">
          <span className="boundary-icon">
            <Icon name="globe" size={20} />
          </span>
          <div>
            <p className="eyebrow">More ways to use your voice</p>
            <h2 id="language-studio-title">
              Try the multilingual voice studio
            </h2>
          </div>
        </div>
        <p>
          Transcribe short phrases in 23 listed Indian languages and hear text
          in the 11 documented Bulbul languages. The agreement conversation and
          term understanding remain Hindi and English only. Other transcripts
          are temporary and never become agreement terms.
        </p>
        <a className="button-link secondary" href="/app/voice">
          Open voice studio
        </a>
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
          This fictional workflow helps participants review structured work
          terms, but does not verify identity, prove real consent, establish
          legal enforceability, record work, or verify payment.
        </p>
      </section>
    </div>
  );
}
