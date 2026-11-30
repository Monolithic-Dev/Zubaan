import { useState } from "react";
import { Icon } from "./Icon";

export function PitchDeck() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [viewAll, setViewAll] = useState(false);

  const slides = [
    {
      number: "01",
      title: "Zubaan (ज़ुबान)",
      tagline: "Voice-first work-terms review prototype",
      subtitle: "Speak, review, and keep a local copy of the proposal.",
      category: "Vision & Title",
      content: (
        <div className="slide-body">
          <div className="slide-hero-badge">
            <Icon name="sparkles" size={20} />
            <span>Scaler × Wispr Flow Hackathon · Round 2 Submission</span>
          </div>
          <h2 className="slide-headline">Review work terms together.</h2>
          <p className="slide-lead">
            Many informal workers discuss wages verbally. Misunderstandings
            between daily rates, planned totals, and proposed advances can be
            difficult to resolve. Zubaan is a local-first prototype that makes
            fictional work terms visible for review. It does not verify
            identity, consent, legal enforceability, or payment.
          </p>
          <div className="slide-grid-3">
            <div className="slide-stat-card">
              <span className="stat-value">Voice-first</span>
              <span className="stat-label">
                Fictional demo terms for local review
              </span>
            </div>
            <div className="slide-stat-card">
              <span className="stat-value">Local-first</span>
              <span className="stat-label">
                Guest records stay in browser storage
              </span>
            </div>
            <div className="slide-stat-card">
              <span className="stat-value">₹0 Custody</span>
              <span className="stat-label">
                Optional payment intent; transfer unverified
              </span>
            </div>
          </div>
          <div className="slide-team-footer">
            <strong>Team: Code Blooded</strong> (Ramkumar K R ·
            krramkumar2006g@gmail.com)
          </div>
        </div>
      ),
    },
    {
      number: "02",
      title: "An Illustrative Scenario",
      tagline: "A daily rate and a job total can be understood differently",
      subtitle: "This example is not a claim about how often disputes occur",
      category: "Problem Hypothesis",
      content: (
        <div className="slide-body">
          <div className="slide-comparison-grid">
            <div className="slide-problem-box">
              <h3>Example interpretation gap</h3>
              <ul>
                <li>
                  <strong>Rate vs. total:</strong> In this fictional example, a
                  painter says <em>“₹700 रोज़”</em>, while another person may
                  understand it as a total for the whole job. This is an
                  illustrative example; user research is pending.
                </li>
                <li>
                  <strong>Advance status:</strong> A proposed advance (
                  <em>पेशगी / बयाना</em>) is not evidence that money was
                  transferred or received.
                </li>
                <li>
                  <strong>Readable terms:</strong> This prototype explores
                  whether a visible bilingual summary helps users review terms.
                </li>
              </ul>
            </div>
            <div className="slide-solution-box">
              <h3>Prototype response</h3>
              <ul>
                <li>
                  <strong>Voice and typed intake:</strong> Available language
                  paths depend on browser support and configured providers.
                </li>
                <li>
                  <strong>Understanding prompt:</strong> Asks:{" "}
                  <em>“Does ₹700 mean per day or total?”</em> to help users
                  inspect the rate unit. This is not a tested dispute-prevention
                  intervention.
                </li>
                <li>
                  <strong>QR proposal transfer:</strong> a payload digest
                  detects changes, but does not verify sender identity or
                  consent.
                </li>
              </ul>
            </div>
          </div>
        </div>
      ),
    },
    {
      number: "03",
      title: "Intended Users & Discovery",
      tagline: "A starting point for product research",
      subtitle: "Personas are hypotheses, not validated research",
      category: "Research Pending",
      content: (
        <div className="slide-body">
          <div className="slide-grid-2">
            <div className="slide-persona-card">
              <h3>👷 The Informal Worker (कामगार)</h3>
              <p>
                Painters, carpenters, plumbers, loaders, masons, and domestic
                helpers.
              </p>
              <ul>
                <li>
                  Device access, language preferences, and comfort with voice or
                  forms need to be learned through research.
                </li>
                <li>
                  May benefit from a readable local copy of proposed work terms.
                </li>
              </ul>
            </div>
            <div className="slide-persona-card">
              <h3>🏪 The Contractor / Shopkeeper (ठेकेदार / दुकानदार)</h3>
              <p>
                Trade contractors, local service providers, and small project
                hirers are potential users to interview.
              </p>
              <ul>
                <li>May hire workers for short trade or service tasks.</li>
                <li>
                  May benefit from a readable local copy of proposed work terms.
                </li>
                <li>May choose to use a payment app separately.</li>
              </ul>
            </div>
          </div>
          <div className="slide-callout-banner">
            <strong>Discovery hypothesis:</strong> interview workers and small
            contractors in a selected locality. Market size, UPI adoption, and
            dispute prevalence have not been independently validated.
          </div>
        </div>
      ),
    },
    {
      number: "04",
      title: "How It Works: Product Flow",
      tagline: "From Spoken Words to a Digest-Checked Proposal",
      subtitle: "Voice-enabled workflow with typed alternatives",
      category: "Workflow",
      content: (
        <div className="slide-body">
          <div className="slide-steps-timeline">
            <div className="step-card">
              <span className="step-num">1</span>
              <h4>Speak Terms</h4>
              <p>“तीन दिन पेंटिंग, सात सौ रुपये रोज़, पाँच सौ पेशगी।”</p>
            </div>
            <div className="step-card">
              <span className="step-num">2</span>
              <h4>Extract & Clarify</h4>
              <p>
                Bounded AST isolates days, daily rate, unit (`DAY`), advance,
                and due date.
              </p>
            </div>
            <div className="step-card">
              <span className="step-num">3</span>
              <h4>Spoken Teach-Back</h4>
              <p>
                Optional audio read-back and a prompt invite the user to review
                the rate unit; comprehension is not verified.
              </p>
            </div>
            <div className="step-card">
              <span className="step-num">4</span>
              <h4>QR Handoff</h4>
              <p>
                QR link transfers proposal terms. A digest can detect changes,
                but does not authenticate the sender or record consent.
              </p>
            </div>
            <div className="step-card">
              <span className="step-num">5</span>
              <h4>UPI Advance</h4>
              <p>
                Optional `upi://pay` intent after the user enters a recipient
                VPA. The app cannot verify recipient or transfer completion.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      number: "05",
      title: "Prototype Capabilities",
      tagline: "Current interactions and their limits",
      subtitle:
        "Features are implemented prototypes; outcomes are not validated",
      category: "Product",
      content: (
        <div className="slide-body">
          <div className="slide-grid-3">
            <div className="feature-highlight-card">
              <div className="feature-icon-bubble">📱</div>
              <h4>QR Handoff & WhatsApp Share</h4>
              <p>
                QR links carry proposal terms; the digest detects changes but
                does not authenticate the sender or record consent. WhatsApp
                sharing opens the user's messaging app with a link; Zubaan does
                not send or track messages.
              </p>
              <span className="feature-tag">
                Pure TypeScript · SHA-256 · wa.me
              </span>
            </div>
            <div className="feature-highlight-card">
              <div className="feature-icon-bubble">⚡</div>
              <h4>Optional UPI Intent & Local Audio Cues</h4>
              <p>
                A user-entered VPA creates an optional `upi://pay` intent; the
                app cannot verify recipient or payment. Local Web Audio cues are
                interface sounds, not payment confirmation.
              </p>
              <span className="feature-tag">
                User initiated · payment unverified
              </span>
            </div>
            <div className="feature-highlight-card">
              <div className="feature-icon-bubble">⚖️</div>
              <h4>Teach-Back & Term Clarity</h4>
              <p>
                Shows the difference between a daily rate and a planned total,
                then asks the user to check their understanding. It cannot
                prevent or measure disputes. Includes a bilingual glossary.
              </p>
              <span className="feature-tag">
                Prototype interaction · outcomes not measured
              </span>
            </div>
          </div>
        </div>
      ),
    },
    {
      number: "06",
      title: "Architecture & Dependencies",
      tagline: "Guest startup with explicit service fallbacks",
      subtitle: "Configured speech services remain optional for the guest path",
      category: "Engineering Architecture",
      content: (
        <div className="slide-body">
          <div className="arch-flow-diagram">
            <div className="arch-box">React 19 & Vite 8 (Client)</div>
            <div className="arch-arrow">➔</div>
            <div className="arch-box">
              Private Node Voice Gateway (Same-origin)
            </div>
            <div className="arch-arrow">➔</div>
            <div className="arch-box">
              Sarvam STT / Deepgram STT / Bulbul TTS
            </div>
          </div>
          <div className="slide-grid-2">
            <div className="arch-detail-card">
              <h4>🛡️ Guest Startup</h4>
              <p>
                The guest workflow can start without speech-provider keys.
                Configured credentials enable the private voice gateway; browser
                speech support may be available as a fallback. Actual service
                availability must be checked on the target device.
              </p>
            </div>
            <div className="arch-detail-card">
              <h4>🔒 Local-First Storage</h4>
              <p>
                Records are stored inside the browser&apos;s local IndexedDB
                with a 100-record cap. Terms review, QR generation, QR scanning,
                and digest checks can run locally; opening a shared web link may
                still require network access.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      number: "07",
      title: "Trust Boundaries & Ethical Privacy",
      tagline: "Product behavior and data boundaries",
      subtitle: "Privacy properties and service limits are stated explicitly",
      category: "Privacy & Ethics",
      content: (
        <div className="slide-body">
          <div className="trust-grid">
            <div className="trust-item">
              <span className="trust-icon">✓</span>
              <div>
                <strong>Local guest records:</strong> This prototype stores
                guest records in the browser, not in a Zubaan account database.
              </div>
            </div>
            <div className="trust-item">
              <span className="trust-icon">✓</span>
              <div>
                <strong>Bounded extraction:</strong> Term parsing uses
                deterministic rules for supported numbers, dates, and currency;
                unsupported or ambiguous input still needs review.
              </div>
            </div>
            <div className="trust-item">
              <span className="trust-icon">✓</span>
              <div>
                <strong>Payment boundary:</strong> Zubaan does not hold money or
                verify transfers; payment intents open a separate payment app.
              </div>
            </div>
            <div className="trust-item">
              <span className="trust-icon">✓</span>
              <div>
                <strong>Voice privacy:</strong> Microphone access requires
                browser permission. Audio sent to a configured speech provider
                may be processed there; Zubaan does not store recordings.
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      number: "08",
      title: "Technical Quality & Verification",
      tagline: "Automated checks run locally on this prototype",
      subtitle: "These checks do not substitute for CI or human validation",
      category: "Quality Evidence",
      content: (
        <div className="slide-body">
          <div className="slide-metrics-row">
            <div className="metric-pill">
              <strong>Automated tests</strong>
              <span>86 unit · 6 gateway · 26 Playwright passed locally</span>
            </div>
            <div className="metric-pill">
              <strong>Human checks</strong>
              <span>Live voice and field validation are pending</span>
            </div>
            <div className="metric-pill">
              <strong>TypeScript</strong>
              <span>Typecheck passed locally</span>
            </div>
            <div className="metric-pill">
              <strong>ESLint</strong>
              <span>Lint passed locally with zero warnings</span>
            </div>
          </div>
          <div className="verification-callout">
            <p>
              <strong>Verification boundary:</strong> Local typecheck, lint,
              unit, gateway, build, and Playwright checks passed on 30 Nov 2026.
              GitHub Actions failed before executing job steps, so CI and
              deployment are not verified. Live voice and field validation
              remain pending.
            </p>
          </div>
        </div>
      ),
    },
    {
      number: "09",
      title: "Research Before Distribution",
      tagline: "Validate safety and usefulness with intended users",
      subtitle: "No partnerships, market fit, or rollout are established",
      category: "Next Validation Work",
      content: (
        <div className="slide-body">
          <div className="gtm-timeline">
            <div className="gtm-phase">
              <span className="phase-tag">Research phase 1</span>
              <h4>Interview Intended Users</h4>
              <p>
                With appropriate safeguards, speak with workers and hirers in
                one selected locality. Learn how they discuss work terms and
                what privacy risks a shared proposal could create.
              </p>
            </div>
            <div className="gtm-phase">
              <span className="phase-tag">Research phase 2</span>
              <h4>Run Usability Sessions</h4>
              <p>
                Test fictional terms, supported languages, accessibility, and
                error recovery. Do not use real wages, identities, or work
                agreements in prototype sessions.
              </p>
            </div>
            <div className="gtm-phase">
              <span className="phase-tag">After research</span>
              <h4>Review Next Steps</h4>
              <p>
                Assess whether further product work is justified. Any partner,
                payment, distribution, or feature-phone integration needs
                separate feasibility, privacy, security, and legal review.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      number: "10",
      title: "The Prototype Today",
      tagline: "A starting point for clearer work-term conversations",
      subtitle: "Making fictional work terms easier to review",
      category: "Conclusion",
      content: (
        <div className="slide-body final-slide">
          <blockquote className="vision-quote">
            “Zubaan helps people inspect fictional work terms together. It is an
            early prototype, not identity verification, a legal record, or
            payment infrastructure.”
          </blockquote>
          <div className="vision-highlights">
            <div className="vision-badge">
              <Icon name="check" size={18} /> Voice-Native
            </div>
            <div className="vision-badge">
              <Icon name="shield" size={18} /> Local-first prototype
            </div>
            <div className="vision-badge">
              <Icon name="sparkles" size={18} /> Optional UPI intent
            </div>
          </div>
          <div className="slide-cta-row">
            <a className="button-link primary" href="/app">
              Open the Prototype
            </a>
            <button className="secondary" onClick={() => window.print()}>
              🖨️ Print / Save as PDF Deck
            </button>
          </div>
        </div>
      ),
    },
  ];

  const current = slides[currentSlide]!;

  return (
    <section className="pitch-deck-container">
      <header className="pitch-deck-controls no-print">
        <div className="controls-left">
          <a className="button-link secondary" href="/app">
            ← Back to App
          </a>
          <span className="slide-indicator">
            Slide {currentSlide + 1} of {slides.length}
          </span>
        </div>

        <div className="controls-center">
          <button
            className="secondary"
            disabled={currentSlide === 0}
            onClick={() => setCurrentSlide((c) => Math.max(0, c - 1))}
          >
            ← Prev
          </button>
          <button
            className="secondary"
            disabled={currentSlide === slides.length - 1}
            onClick={() =>
              setCurrentSlide((c) => Math.min(slides.length - 1, c + 1))
            }
          >
            Next →
          </button>
          <button
            className={`secondary ${viewAll ? "active" : ""}`}
            onClick={() => setViewAll(!viewAll)}
          >
            {viewAll ? "Single Slide View" : "View All Slides"}
          </button>
        </div>

        <div className="controls-right">
          <button className="primary print-btn" onClick={() => window.print()}>
            <Icon name="file-plus" size={16} /> Print / Save as PDF
          </button>
        </div>
      </header>

      {viewAll ? (
        <div className="all-slides-print-grid">
          {slides.map((slide) => (
            <article className="pitch-slide" key={slide.number}>
              <div className="slide-top-bar">
                <span className="slide-cat">{slide.category}</span>
                <span className="slide-num">
                  {slide.number} / {slides.length}
                </span>
              </div>
              <h1 className="slide-title">{slide.title}</h1>
              <p className="slide-tagline">{slide.tagline}</p>
              {slide.content}
            </article>
          ))}
        </div>
      ) : (
        <article className="pitch-slide single-slide">
          <div className="slide-top-bar">
            <span className="slide-cat">{current.category}</span>
            <span className="slide-num">
              {current.number} / {slides.length}
            </span>
          </div>
          <h1 className="slide-title">{current.title}</h1>
          <p className="slide-tagline">{current.tagline}</p>
          {current.content}
        </article>
      )}
    </section>
  );
}
