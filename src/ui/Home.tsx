import { Icon } from "./Icon";

function FeatureIcon({ kind }: { kind: "language" | "microphone" | "sound" }) {
  const icon =
    kind === "language" ? "globe" : kind === "microphone" ? "mic" : "volume";
  return <Icon name={icon} size={25} />;
}

export function Home({
  onStart,
  onDemo,
  onHelp,
  onVoice,
}: {
  onStart: () => void;
  onDemo: () => void;
  onHelp: () => void;
  onVoice: () => void;
}) {
  return (
    <div className="landing">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <Icon name="sparkles" size={17} /> Work terms, understood together
          </p>
          <h1>
            Agree on work
            <br />
            <em>in your own words.</em>
          </h1>
          <p>
            Talk through the daily rate, planned total, advance and payment
            date. Review what each number means, then keep a local record if you
            choose.
          </p>
          <div className="actions">
            <button onClick={onStart}>Start a work agreement</button>
            <button className="secondary" onClick={onHelp}>
              How it works
            </button>
            <button className="text-button" onClick={onDemo}>
              Try a fictional demo
            </button>
          </div>
        </div>
        <div className="hero-stage">
          <div className="orbit orbit-one" aria-hidden="true" />
          <div className="orbit orbit-two" aria-hidden="true" />
          <div className="floating-label label-top">
            <span>✳</span> Made for real conversations
          </div>
          <article className="terms-preview">
            <p className="eyebrow">Sample work brief</p>
            <h2>Three days of painting</h2>
            <p>Raju and Suresh ji · Starts 7 Dec 2026</p>
            <dl>
              <div>
                <dt>Daily rate</dt>
                <dd>
                  ₹700 <small>/ day</small>
                </dd>
              </div>
              <div>
                <dt>Planned total</dt>
                <dd>₹2,100</dd>
              </div>
              <div>
                <dt>Proposed advance</dt>
                <dd>₹500</dd>
              </div>
              <div>
                <dt>Payment due</dt>
                <dd>13 Dec 2026</dd>
              </div>
            </dl>
            <small>Fictional example · Source: SAMPLE</small>
          </article>
          <div className="floating-label label-bottom">
            <span>◉</span> Every detail, in focus
          </div>
        </div>
      </section>
      <section
        className="experience reveal"
        id="experience"
        aria-labelledby="experience-title"
      >
        <p className="eyebrow">A guided conversation</p>
        <h2 id="experience-title">From spoken offer to clear terms.</h2>
        <div className="feature-grid">
          <article className="card">
            <span className="feature-icon" aria-hidden="true">
              <FeatureIcon kind="language" />
            </span>
            <h3>Choose your language</h3>
            <p>Choose Hindi or English for the fictional work conversation.</p>
          </article>
          <article className="card">
            <span className="feature-icon" aria-hidden="true">
              <FeatureIcon kind="language" />
            </span>
            <h3>Explore more speech languages</h3>
            <p>
              Try temporary transcription in 23 languages and spoken playback in
              11. These tools do not interpret agreement terms.
            </p>
            <button className="secondary" onClick={onVoice}>
              Open voice studio
            </button>
          </article>
          <article className="card">
            <span className="feature-icon" aria-hidden="true">
              <FeatureIcon kind="microphone" />
            </span>
            <h3>Choose your input</h3>
            <p>
              Start with live speech, a typed proposal or the fully labelled
              fictional sample.
            </p>
          </article>
          <article className="card">
            <span className="feature-icon" aria-hidden="true">
              <FeatureIcon kind="sound" />
            </span>
            <h3>Check the readback</h3>
            <p>
              Hear a spoken term read-back, or review the same details on
              screen.
            </p>
          </article>
        </div>
      </section>
      <section
        className="closing-section reveal"
        aria-labelledby="closing-title"
      >
        <div className="closing-inner">
          <div className="closing-copy">
            <p className="eyebrow">
              <Icon name="sparkles" size={16} /> The details make the difference
            </p>
            <h2 id="closing-title">
              More clarity.
              <br />
              <em>More confidence.</em>
            </h2>
            <p>
              Check the meaning of a daily rate, distinguish a proposed advance
              from money received, and review the date payment is due.
            </p>
            <div className="closing-actions">
              <button onClick={onStart}>
                Start a work agreement <span aria-hidden="true">→</span>
              </button>
              <span className="closing-note">
                Fictional examples · No account needed
              </span>
            </div>
          </div>
          <aside
            className="clarity-card"
            aria-label="Example details made clear"
          >
            <div className="clarity-card-topline">
              <span className="clarity-mark">
                <Icon name="check" size={18} />
              </span>
              <div>
                <span>EXAMPLE WORK BRIEF</span>
                <strong>Key details, made clear</strong>
              </div>
              <span className="clarity-demo-badge">DEMO</span>
            </div>
            <dl className="clarity-details">
              <div>
                <dt>Daily rate</dt>
                <dd>
                  ₹700 <small>/ day</small>
                </dd>
              </div>
              <div>
                <dt>Planned total</dt>
                <dd>₹2,100</dd>
              </div>
              <div>
                <dt>Payment due</dt>
                <dd>13 Dec 2026</dd>
              </div>
            </dl>
            <p className="clarity-footnote">
              A sample for conversation practice · Not an agreement
            </p>
          </aside>
        </div>
      </section>
    </div>
  );
}
