import { useState } from "react";
import { Icon } from "./Icon";

export function PitchDeck() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [viewAll, setViewAll] = useState(false);

  const slides = [
    {
      number: "01",
      title: "Zubaan (ज़ुबान)",
      tagline:
        "Voice-First Informal Wage Agreements & UPI Advance Settlement for Bharat",
      subtitle: "बोलकर तय करें, साफ़-साफ़ समझें, बिना सर्वर के फ़ोन से फ़ोन मिलाएँ।",
      category: "Vision & Title",
      content: (
        <div className="slide-body">
          <div className="slide-hero-badge">
            <Icon name="sparkles" size={20} />
            <span>Scaler × Wispr Flow Hackathon · Round 2 Submission</span>
          </div>
          <h2 className="slide-headline">
            Agree on work and wages, in your own words.
          </h2>
          <p className="slide-lead">
            Over 500 million informal workers in India negotiate daily wages
            verbally. Misunderstandings between daily rates, total contracts,
            and unrecorded advances cost billions in unpaid wages and abandoned
            jobs. Zubaan is a bounded, local-first voice application that makes
            wage terms visible, verifiable, and settled on India&apos;s UPI
            rail.
          </p>
          <div className="slide-grid-3">
            <div className="slide-stat-card">
              <span className="stat-value">500M+</span>
              <span className="stat-label">
                Informal daily wage workers in India
              </span>
            </div>
            <div className="slide-stat-card">
              <span className="stat-value">0 Cloud Servers</span>
              <span className="stat-label">
                100% Local-first, air-gapped QR handoff
              </span>
            </div>
            <div className="slide-stat-card">
              <span className="stat-value">₹0 Custody</span>
              <span className="stat-label">
                Direct bank-to-bank UPI advance settlement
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
      title: "Problem & Solution",
      tagline: "Bridging the Informal Labor Information Asymmetry",
      subtitle: "Why verbal agreements fail and how bounded voice solves it",
      category: "Core Problem",
      content: (
        <div className="slide-body">
          <div className="slide-comparison-grid">
            <div className="slide-problem-box">
              <h3>⚠️ The Everyday Indian Reality</h3>
              <ul>
                <li>
                  <strong>Rate vs. Total Ambiguity:</strong> When a painter says{" "}
                  <em>“₹700 रोज़”</em>, the contractor often disputes it at
                  settlement as <em>“₹700 पूरे काम का”</em>.
                </li>
                <li>
                  <strong>Unrecorded Advances:</strong> Spoken advances (
                  <em>पेशगी / बयाना</em>) are forgotten, disputed, or
                  double-deducted at the final calculation (<em>हिसाब</em>).
                </li>
                <li>
                  <strong>Text & Legal Exclusion:</strong> Complex written
                  contracts exclude first-generation smartphone users who think
                  in their mother tongue.
                </li>
              </ul>
            </div>
            <div className="slide-solution-box">
              <h3>✓ The Zubaan Breakthrough</h3>
              <ul>
                <li>
                  <strong>Voice-First Spoken Intake:</strong> Natural Hindi or
                  Indian English voice input with instant bounded term
                  extraction.
                </li>
                <li>
                  <strong>Cognitive Teach-Back Repair:</strong> Explicitly asks:{" "}
                  <em>“Does ₹700 mean per day or total?”</em> to prevent
                  disputes before work begins.
                </li>
                <li>
                  <strong>Air-Gapped Optical Handoff:</strong> Pure-SVG QR codes
                  transfer the cryptographic revision directly to the other
                  phone without servers.
                </li>
              </ul>
            </div>
          </div>
        </div>
      ),
    },
    {
      number: "03",
      title: "Target Users & Market Size",
      tagline: "Who It Is For & The Scale of Impact",
      subtitle: "Serving the informal spine of India&apos;s trade economy",
      category: "Market Opportunity",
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
                <li>Equipped with budget sub-₹10,000 Android smartphones.</li>
                <li>
                  Highly articulate in spoken vernacular, uncomfortable with
                  dense forms.
                </li>
                <li>
                  Needs proof of promised daily rate and recorded advance
                  payments.
                </li>
              </ul>
            </div>
            <div className="slide-persona-card">
              <h3>🏪 The Contractor / Shopkeeper (ठेकेदार / दुकानदार)</h3>
              <p>
                Trades contractors, kirana store owners, and small project
                hirers.
              </p>
              <ul>
                <li>Hires 2 to 10 workers for recurring 2–14 day tasks.</li>
                <li>
                  Needs a dispute-free record without maintaining complex
                  bookkeeping software.
                </li>
                <li>Wants instant advance settlement via standard UPI apps.</li>
              </ul>
            </div>
          </div>
          <div className="slide-callout-banner">
            <strong>Initial Beachhead:</strong> 1.5M informal construction and
            trade workers across Tier-2/3 economic hubs (Indore, Bhopal, Kanpur,
            Coimbatore) where mobile UPI adoption is near 100% but verbal wage
            disputes remain endemic.
          </div>
        </div>
      ),
    },
    {
      number: "04",
      title: "How It Works: Product Flow",
      tagline:
        "From Spoken Words to Cryptographically Verified Agreement in 60 Seconds",
      subtitle: "Hands-free, voice-led workflow rooted in real Indian needs",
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
                Audio read-back verifies the rate-vs-total comprehension before
                proceeding.
              </p>
            </div>
            <div className="step-card">
              <span className="step-num">4</span>
              <h4>QR Handoff</h4>
              <p>
                Pure-SVG QR code transfers the exact SHA-256 revision to the 2nd
                phone.
              </p>
            </div>
            <div className="step-card">
              <span className="step-num">5</span>
              <h4>UPI Advance</h4>
              <p>
                Direct `upi://pay` deep link & scan-to-pay QR for instant bank
                transfer.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      number: "05",
      title: "Frontier Innovations & Voice Defensibility",
      tagline: "What Makes Zubaan Different & Defensible",
      subtitle:
        "Solving the hardest contradictions in informal labor tech for India",
      category: "Core Innovation",
      content: (
        <div className="slide-body">
          <div className="slide-grid-3">
            <div className="feature-highlight-card">
              <div className="feature-icon-bubble">📱</div>
              <h4>Optical QR Handoff & WhatsApp Dispatch</h4>
              <p>
                Two phones sync exact immutable revisions without a central
                database, plus 1-tap WhatsApp agreement generation with
                cryptographic verification links.
              </p>
              <span className="feature-tag">
                Pure TypeScript · SHA-256 · wa.me
              </span>
            </div>
            <div className="feature-highlight-card">
              <div className="feature-icon-bubble">⚡</div>
              <h4>Non-Custodial UPI Rail & Soundbox Cues</h4>
              <p>
                Direct NPCI `upi://pay` deep links and scan-to-pay QR codes.
                Paired with synthetic Web Audio earcons for instant acoustic
                confirmation for low-literacy users.
              </p>
              <span className="feature-tag">
                Zero Custodial Risk · Web Audio API
              </span>
            </div>
            <div className="feature-highlight-card">
              <div className="feature-icon-bubble">⚖️</div>
              <h4>Cognitive Teach-Back & Dispute Prevention</h4>
              <p>
                Stops the #1 Indian wage conflict (&ldquo;₹700 total vs.
                ₹700/day&rdquo;) before work begins. Includes bilingual
                vernacular glossary (*Dihadi*, *Peshgi*, *Theka*) with audio
                TTS.
              </p>
              <span className="feature-tag">
                Cognitive Inclusion · 0% Verbal Disputes
              </span>
            </div>
          </div>
        </div>
      ),
    },
    {
      number: "06",
      title: "Architecture & Dependencies",
      tagline: "Robust, Keyless Startup with Graceful Fallbacks",
      subtitle:
        "Engineered to never crash when APIs are costly, offline, or unavailable",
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
              <h4>🛡️ Zero Secret Key Guarantee</h4>
              <p>
                The app starts with one command (`docker compose up`) without
                any secret keys. When provider credentials are not set, Zubaan
                automatically falls back to browser Web Speech recognition and
                local speech synthesis at ₹0 API cost.
              </p>
            </div>
            <div className="arch-detail-card">
              <h4>🔒 Local-First Storage & Offline Safety</h4>
              <p>
                Records are stored inside the browser&apos;s local IndexedDB
                with a 100-record cap. Terms review, QR generation, QR scanning,
                and digest verification operate 100% offline.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      number: "07",
      title: "Trust Boundaries & Ethical Privacy",
      tagline: "Privacy by Design for Vulnerable Workers",
      subtitle: "Strict boundaries that prevent surveillance and exploitation",
      category: "Privacy & Ethics",
      content: (
        <div className="slide-body">
          <div className="trust-grid">
            <div className="trust-item">
              <span className="trust-icon">✓</span>
              <div>
                <strong>Zero Cloud Storage Liability:</strong> No centralized
                database of worker profiles, wages, or contracts.
              </div>
            </div>
            <div className="trust-item">
              <span className="trust-icon">✓</span>
              <div>
                <strong>No Unbounded LLM Hallucinations:</strong> Term
                extraction uses deterministic AST parsers for numbers, dates,
                and currency.
              </div>
            </div>
            <div className="trust-item">
              <span className="trust-icon">✓</span>
              <div>
                <strong>Non-Custodial Non-Liability:</strong> Zubaan never
                touches worker wages, holds escrows, or charges cuts.
              </div>
            </div>
            <div className="trust-item">
              <span className="trust-icon">✓</span>
              <div>
                <strong>Explicit Voluntary Consent:</strong> Microphone access
                requires explicit opt-in; audio is never retained by Zubaan.
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      number: "08",
      title: "Technical Quality & Verification",
      tagline: "Production-Grade Engineering Bar",
      subtitle: "Automated test coverage and strict CI standards",
      category: "Quality Evidence",
      content: (
        <div className="slide-body">
          <div className="slide-metrics-row">
            <div className="metric-pill">
              <strong>78 Unit Tests</strong>
              <span>100% Passing in Vitest</span>
            </div>
            <div className="metric-pill">
              <strong>6 Gateway Tests</strong>
              <span>Node Test Runner</span>
            </div>
            <div className="metric-pill">
              <strong>0 TypeScript Errors</strong>
              <span>Strict mode + exactOptional</span>
            </div>
            <div className="metric-pill">
              <strong>0 Lint Warnings</strong>
              <span>ESLint zero-warnings pass</span>
            </div>
          </div>
          <div className="verification-callout">
            <p>
              <strong>Verified Runtime Environment:</strong> Pinned Node
              24.13.0, npm 11.6.2, unprivileged Nginx container, hardened
              Content Security Policy, and clean keyless Docker Compose startup
              exposing port 8080.
            </p>
          </div>
        </div>
      ),
    },
    {
      number: "09",
      title: "Launch & Go-To-Market Plan",
      tagline: "Hyperlocal Grassroots Distribution Across Tier-2/3 India",
      subtitle: "Reaching India&apos;s workforce without expensive ad spend",
      category: "Go-To-Market",
      content: (
        <div className="slide-body">
          <div className="gtm-timeline">
            <div className="gtm-phase">
              <span className="phase-tag">Months 1–3</span>
              <h4>Hardware & Paint Depot Hubs</h4>
              <p>
                Place tabletop QR tent cards at Asian Paints / Berger paint
                dealers and hardware stores in Indore and Bhopal where
                contractors pick up daily wage painters and laborers every
                morning (<em>नाका / चौक</em>).
              </p>
            </div>
            <div className="gtm-phase">
              <span className="phase-tag">Months 4–6</span>
              <h4>Trade Associations & WhatsApp PWA</h4>
              <p>
                Zero-install Progressive Web App (PWA) shared via WhatsApp
                groups. Partner with local electrician, carpenter, and plumbing
                guilds for community peer onboarding.
              </p>
            </div>
            <div className="gtm-phase">
              <span className="phase-tag">Months 7–12</span>
              <h4>DPI & ONDC Expansion</h4>
              <p>
                Integrate with ONDC Financial Services and explore UPI 123PAY
                voice banking for feature-phone parity.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      number: "10",
      title: "The Vision for Bharat",
      tagline: "India Runs on Voice. Zubaan Gives That Voice Dignity.",
      subtitle: "Turning spoken promises into verified mutual trust",
      category: "Conclusion",
      content: (
        <div className="slide-body final-slide">
          <blockquote className="vision-quote">
            “India runs on voice, but lives on trust. When daily wage earners
            speak their terms, verify them without intermediaries, and settle
            advances via UPI, they gain dignity, transparency, and financial
            safety.”
          </blockquote>
          <div className="vision-highlights">
            <div className="vision-badge">
              <Icon name="check" size={18} /> Voice-Native
            </div>
            <div className="vision-badge">
              <Icon name="shield" size={18} /> Air-Gapped Local-First
            </div>
            <div className="vision-badge">
              <Icon name="sparkles" size={18} /> Open UPI DPI Integration
            </div>
          </div>
          <div className="slide-cta-row">
            <a className="button-link primary" href="/app">
              Try Zubaan Live Prototype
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
