function FeatureIcon({ kind }: { kind: "language" | "microphone" | "sound" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {kind === "language" && (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
        </>
      )}
      {kind === "microphone" && (
        <>
          <rect x="9" y="3" width="6" height="12" rx="3" />
          <path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6" />
        </>
      )}
      {kind === "sound" && (
        <>
          <path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4" />
        </>
      )}
    </svg>
  );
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
            <span className="sparkle">✳</span> A clearer way to talk about work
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
      <section className="closing-section reveal">
        <p className="eyebrow">The details make the difference</p>
        <h2>
          More clarity.
          <br />
          <em>More confidence.</em>
        </h2>
        <p>
          From the daily rate to the day payment is due, bring the important
          details into the conversation.
        </p>
        <button onClick={onPreflight}>Explore the voice demo</button>
      </section>
    </div>
  );
}
