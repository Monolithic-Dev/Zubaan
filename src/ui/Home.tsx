import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

function FeatureIcon({
  kind,
}: {
  kind: "language" | "mic" | "check" | "revision";
}) {
  const name =
    kind === "language"
      ? "globe"
      : kind === "mic"
        ? "mic"
        : kind === "revision"
          ? "clock"
          : "verify";
  return <Icon name={name} size={22} />;
}

function TermsPreview({ onDemo }: { onDemo: () => void }) {
  return (
    <div className="hero-artwork">
      <div aria-hidden="true" className="hero-glow hero-glow-one" />
      <div aria-hidden="true" className="hero-glow hero-glow-two" />
      <div className="preview-caption">
        <span className="preview-live-dot" /> A clearer conversation, in view
      </div>
      <article
        aria-label="Fictional sample work terms"
        className="terms-preview"
      >
        <div className="preview-header">
          <span className="preview-icon">
            <Icon name="sparkles" size={18} />
          </span>
          <div>
            <p className="preview-overline">A fictional example</p>
            <h2>Painting · 3 planned days</h2>
          </div>
          <span className="preview-source">SAMPLE</span>
        </div>
        <div className="preview-rate">
          <div>
            <span>Rate per day</span>
            <strong>₹700</strong>
          </div>
          <div className="rate-unit">
            <span>Planned total</span>
            <strong>₹2,100</strong>
          </div>
        </div>
        <div className="preview-footer-row">
          <span>
            <Icon name="clock" size={16} /> Due 13 Dec 2026
          </span>
          <span>Advance: ₹500 proposed</span>
        </div>
        <p className="preview-disclosure">
          Fictional names and terms · Not an agreement
        </p>
        <button className="preview-open" onClick={onDemo} type="button">
          Explore this sample <Icon name="arrow-right" size={16} />
        </button>
      </article>
      <div aria-hidden="true" className="hero-orbit-note">
        <Icon name="shield" size={16} /> Review before you decide
      </div>
    </div>
  );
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
      <section aria-labelledby="hero-title" className="hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <Icon name="sparkles" size={16} /> Make the promise clear
          </p>
          <h1 id="hero-title">
            A clear agreement starts with <em>a conversation.</em>
          </h1>
          <p className="hero-subtitle">
            Speak the work terms in your own words. Review the rate, days and
            payment date together.
          </p>
          <div className="hero-actions">
            <button onClick={onStart} type="button">
              Start a work agreement <Icon name="arrow-right" size={18} />
            </button>
            <button className="secondary" onClick={onDemo} type="button">
              <Icon name="book" size={17} /> Explore the sample
            </button>
          </div>
          <div className="hero-trust-points">
            <span>
              <Icon name="globe" size={16} /> Hindi and English
            </span>
            <span>
              <Icon name="lock" size={16} /> No account needed
            </span>
            <span>
              <Icon name="folder" size={16} /> Save only if you choose
            </span>
          </div>
        </div>
        <TermsPreview onDemo={onDemo} />
      </section>

      <div aria-label="Product principles" className="principle-bar">
        <span>
          <b>01</b> Say what was agreed
        </span>
        <span>
          <b>02</b> Check what each number means
        </span>
        <span>
          <b>03</b> Keep a record by choice
        </span>
      </div>

      <Reveal className="story-section" id="experience">
        <div className="section-heading story-heading">
          <p className="eyebrow">The details make the difference</p>
          <h2>₹700 per day is not ₹700 for the whole job.</h2>
          <p>
            Small misunderstandings can change what two people think they
            discussed. Zubaan makes the important terms visible before anyone
            chooses what to do next.
          </p>
        </div>
        <div className="rate-contrast">
          <article className="contrast-card contrast-daily">
            <span className="contrast-label">
              <span className="contrast-dot" /> Rate per day
            </span>
            <strong>₹700</strong>
            <span className="contrast-unit">for each planned work day</span>
          </article>
          <div
            aria-label="multiplied by three planned days"
            className="contrast-multiply"
          >
            × <span>3 days</span>
          </div>
          <article className="contrast-card contrast-total">
            <span className="contrast-label">
              <Icon name="check" size={15} /> Planned total
            </span>
            <strong>₹2,100</strong>
            <span className="contrast-unit">if all 3 days are worked</span>
          </article>
          <p className="contrast-note">
            A proposed advance is shown separately. It does not mean money has
            been received.
          </p>
        </div>
      </Reveal>

      <Reveal className="workflow-section" id="workflow">
        <div className="section-heading">
          <p className="eyebrow">One conversation at a time</p>
          <h2>A simple path to a clearer review.</h2>
        </div>
        <div className="feature-grid workflow-grid">
          <article className="card workflow-card">
            <span className="workflow-number">01</span>
            <span className="feature-icon">
              <FeatureIcon kind="mic" />
            </span>
            <h3>Speak or type</h3>
            <p>
              Start in Hindi or English with live speech, typed words or a
              clearly labelled fictional example.
            </p>
          </article>
          <article className="card workflow-card">
            <span className="workflow-number">02</span>
            <span className="feature-icon">
              <FeatureIcon kind="language" />
            </span>
            <h3>Make terms visible</h3>
            <p>
              Review supported values and confirm missing details. Unclear
              information is not silently guessed.
            </p>
          </article>
          <article className="card workflow-card">
            <span className="workflow-number">03</span>
            <span className="feature-icon">
              <FeatureIcon kind="check" />
            </span>
            <h3>Read back and check</h3>
            <p>
              See the exact terms, hear an optional read-back and check the
              daily amount together with its unit.
            </p>
          </article>
          <article className="card workflow-card">
            <span className="workflow-number">04</span>
            <span className="feature-icon">
              <FeatureIcon kind="revision" />
            </span>
            <h3>Review the same version</h3>
            <p>
              Material changes create a new revision. Each role reviews the
              current version separately.
            </p>
          </article>
        </div>
        <button className="text-link-button" onClick={onHelp} type="button">
          See the full product guide <Icon name="arrow-right" size={17} />
        </button>
      </Reveal>

      <Reveal className="voice-story-section">
        <div className="voice-story-copy">
          <p className="eyebrow">Voice, with a clear fallback</p>
          <h2>Speech when it helps. Text when it doesn’t.</h2>
          <p>
            The agreement flow is designed for Hindi and Indian English. If your
            browser or a speech provider cannot help, typed input and the
            visible terms remain available.
          </p>
          <button className="secondary" onClick={onVoice} type="button">
            <Icon name="audio" size={17} /> Explore the voice studio
          </button>
        </div>
        <div aria-label="Voice flow states" className="voice-state-stack">
          <div className="voice-state-item">
            <span className="state-icon state-idle">
              <Icon name="mic" size={18} />
            </span>
            <span>
              <strong>Your turn</strong>
              <small>Start only after you choose and consent</small>
            </span>
            <span className="state-status">Ready</span>
          </div>
          <div className="voice-state-item">
            <span className="state-icon state-review">
              <Icon name="book" size={18} />
            </span>
            <span>
              <strong>Visible terms</strong>
              <small>Check each number and date</small>
            </span>
            <span className="state-status">Review</span>
          </div>
          <div className="voice-state-item">
            <span className="state-icon state-save">
              <Icon name="folder" size={18} />
            </span>
            <span>
              <strong>Your choice</strong>
              <small>Save locally only when you ask</small>
            </span>
            <span className="state-status">Optional</span>
          </div>
          <p>
            Live recognition and playback depend on your browser, device,
            provider configuration and network.
          </p>
        </div>
      </Reveal>

      <Reveal className="trust-section" id="trust">
        <div className="trust-intro">
          <p className="eyebrow">Designed to be explicit</p>
          <h2>Clarity needs honest boundaries.</h2>
          <p>
            This is a synthetic prototype. It supports a structured
            conversation; it does not verify people, work or payments.
          </p>
        </div>
        <div className="trust-grid">
          <article>
            <Icon name="shield" size={21} />
            <h3>Your words stay yours</h3>
            <p>
              Zubaan does not keep captured audio or transcripts after the
              current page or turn. Speech providers may process audio remotely.
            </p>
          </article>
          <article>
            <Icon name="folder" size={21} />
            <h3>Records stay in this browser</h3>
            <p>
              Saved examples use local browser storage. They do not sync to an
              account or have a server backup.
            </p>
          </article>
          <article>
            <Icon name="lock" size={21} />
            <h3>A review is not a signature</h3>
            <p>
              Role selection is self-declared. A review is not identity
              verification, legal acceptance or proof of payment.
            </p>
          </article>
        </div>
      </Reveal>

      <Reveal className="faq-section" id="faq">
        <div className="section-heading">
          <p className="eyebrow">Good to know</p>
          <h2>Questions, answered plainly.</h2>
        </div>
        <div className="faq-list">
          <details>
            <summary>
              Does Zubaan support every language for agreements?
            </summary>
            <p>
              No. Agreement term understanding is limited to Hindi and Indian
              English. The separate voice studio can transcribe more languages,
              but it does not interpret those transcripts as agreement terms.
            </p>
          </details>
          <details>
            <summary>Does selecting a role verify who I am?</summary>
            <p>
              No. A role is a self-selected label on a shared device. The
              prototype does not verify identity, consent quality or legal
              enforceability.
            </p>
          </details>
          <details>
            <summary>Where are saved records stored?</summary>
            <p>
              In this browser profile on this device. You can export a record
              and delete it locally. There is no account sync or server backup.
            </p>
          </details>
        </div>
      </Reveal>

      <section aria-labelledby="closing-title" className="closing-section">
        <div className="closing-inner">
          <div className="closing-copy">
            <p className="eyebrow">
              <Icon name="sparkles" size={16} /> Start with a clearer
              conversation
            </p>
            <h2 id="closing-title">
              Say it clearly.
              <br />
              <em>Review it together.</em>
            </h2>
            <p>
              Try the fictional flow as a guest. No account is needed, and
              nothing is saved unless you choose.
            </p>
            <div className="closing-actions">
              <button onClick={onStart} type="button">
                Start a work agreement <Icon name="arrow-right" size={17} />
              </button>
              <span className="closing-note">
                Fictional examples · Local-first prototype
              </span>
            </div>
          </div>
          <aside aria-label="Fictional terms summary" className="clarity-card">
            <div className="clarity-card-topline">
              <span className="clarity-mark">
                <Icon name="check" size={18} />
              </span>
              <div>
                <span>FICTIONAL SAMPLE</span>
                <strong>Terms, ready to review</strong>
              </div>
              <span className="clarity-demo-badge">DEMO</span>
            </div>
            <dl className="clarity-details">
              <div>
                <dt>Rate per day</dt>
                <dd>₹700</dd>
              </div>
              <div>
                <dt>3-day planned total</dt>
                <dd>₹2,100</dd>
              </div>
              <div>
                <dt>Payment due</dt>
                <dd>13 Dec 2026</dd>
              </div>
            </dl>
            <p className="clarity-footnote">
              ₹500 proposed advance · not received
            </p>
          </aside>
        </div>
      </section>
    </div>
  );
}
