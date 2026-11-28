import { Icon } from "./Icon";

function FeatureIcon({ kind }: { kind: "language" | "microphone" | "sound" }) {
  const icon =
    kind === "language" ? "globe" : kind === "microphone" ? "mic" : "volume";
  return <Icon name={icon} size={25} />;
}

export function Home({
  onPreflight,
  onHelp,
}: {
  onPreflight: () => void;
  onHelp: () => void;
}) {
  return (
    <div className="landing">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <Icon name="sparkles" size={17} /> A clearer way to talk about work
          </p>
          <h1>
            Work begins
            <br />
            <em>with a word.</em>
          </h1>
          <p>
            Good work starts with understanding. Explore a more human way to
            talk through the details that matter, in your own words.
          </p>
          <div className="actions">
            <button onClick={onPreflight}>Check voice setup</button>
            <button className="secondary" onClick={onHelp}>
              How it works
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
        <p className="eyebrow">Try the voice demo</p>
        <h2 id="experience-title">Start with a phrase.</h2>
        <div className="feature-grid">
          <article className="card">
            <span className="feature-icon" aria-hidden="true">
              <FeatureIcon kind="language" />
            </span>
            <h3>Choose your language</h3>
            <p>Switch between Hindi and English before testing speech.</p>
          </article>
          <article className="card">
            <span className="feature-icon" aria-hidden="true">
              <FeatureIcon kind="microphone" />
            </span>
            <h3>Choose your input</h3>
            <p>
              Give microphone permission, type a phrase, or use a fictional
              sample.
            </p>
          </article>
          <article className="card">
            <span className="feature-icon" aria-hidden="true">
              <FeatureIcon kind="sound" />
            </span>
            <h3>Check the readback</h3>
            <p>
              Hear the example with a supported voice or follow the visible
              text.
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
              Better work.
              <br />
              <em>Clearer terms.</em>
            </h2>
            <p>
              Give the important details room in the conversation—from the daily
              rate to the date payment is due.
            </p>
            <div className="closing-actions">
              <button onClick={onPreflight}>
                Explore the voice demo <span aria-hidden="true">→</span>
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
