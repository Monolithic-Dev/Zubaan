import { useEffect, useState } from "react";
import {
  VERNACULAR_GLOSSARY,
  VernacularTerm,
} from "../domain/vernacularGlossary";

export interface VernacularExplainerModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTermId?: string;
}

export function VernacularExplainerModal({
  isOpen,
  onClose,
  initialTermId,
}: VernacularExplainerModalProps) {
  const [userSelectedTermId, setUserSelectedTermId] = useState<string | null>(
    null,
  );
  const selectedTermId =
    userSelectedTermId ?? (initialTermId || VERNACULAR_GLOSSARY[0]!.id);
  const [search, setSearch] = useState("");
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const filtered = VERNACULAR_GLOSSARY.filter((t) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      t.termEn.toLowerCase().includes(q) ||
      t.termHi.includes(q) ||
      t.shortLabel.toLowerCase().includes(q) ||
      t.meaningEn.toLowerCase().includes(q)
    );
  });

  const activeTerm =
    VERNACULAR_GLOSSARY.find((t) => t.id === selectedTermId) ||
    filtered[0] ||
    VERNACULAR_GLOSSARY[0]!;

  const playTermAudio = (term: VernacularTerm) => {
    if (!("speechSynthesis" in window)) {
      alert("Audio synthesis is not supported on this browser.");
      return;
    }

    window.speechSynthesis.cancel();
    if (playingAudioId === term.id) {
      setPlayingAudioId(null);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(term.spokenAudioText);
    utterance.lang = "hi-IN";
    utterance.rate = 0.9;

    // Pick a Hindi voice if present
    const voices = window.speechSynthesis.getVoices();
    const hiVoice = voices.find((v) => v.lang.startsWith("hi"));
    if (hiVoice) {
      utterance.voice = hiVoice;
    }

    utterance.onstart = () => setPlayingAudioId(term.id);
    utterance.onend = () => setPlayingAudioId(null);
    utterance.onerror = () => setPlayingAudioId(null);

    window.speechSynthesis.speak(utterance);
  };

  if (!isOpen) return null;

  return (
    <div
      className="glossary-modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="glossary-title"
    >
      <div className="glossary-modal-content">
        <header className="glossary-modal-header">
          <div>
            <span className="source-chip">
              शब्दावली · Vernacular Cognitive Scaffolding
            </span>
            <h2 id="glossary-title">Vernacular Labor Terms (कामकाजी शब्दकोश)</h2>
          </div>
          <button
            className="secondary close-btn"
            onClick={onClose}
            aria-label="Close glossary"
          >
            ✕
          </button>
        </header>

        <p className="glossary-intro">
          Informal wage agreements often fail because of colloquial
          misunderstandings between daily rates, total project contracts, and
          advances. Understand each term clearly in Hindi and English:
        </p>

        <div className="glossary-search-bar">
          <input
            type="search"
            placeholder="Search term (e.g. दिहाड़ी, पेशगी, खर्चा, theka)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="glossary-body-grid">
          <nav className="glossary-tabs" aria-label="Glossary terms">
            {filtered.map((term) => (
              <button
                key={term.id}
                className={`glossary-tab-btn ${activeTerm.id === term.id ? "active" : ""}`}
                onClick={() => setUserSelectedTermId(term.id)}
              >
                <span className="tab-term-hi">{term.termHi}</span>
                <span className="tab-term-en">{term.termEn}</span>
              </button>
            ))}
            {filtered.length === 0 && (
              <p className="no-terms-match">No terms match your search.</p>
            )}
          </nav>

          <main className="glossary-detail-card">
            <div className="term-title-row">
              <div>
                <h3>{activeTerm.termHi}</h3>
                <span className="term-subtitle">
                  {activeTerm.termEn} · {activeTerm.shortLabel}
                </span>
              </div>
              <button
                className={`secondary audio-btn ${playingAudioId === activeTerm.id ? "is-playing" : ""}`}
                onClick={() => playTermAudio(activeTerm)}
                title="Listen in Hindi"
              >
                {playingAudioId === activeTerm.id
                  ? "⏸️ रोकें (Stop)"
                  : "🔊 सुनें (Listen)"}
              </button>
            </div>

            <section className="term-section">
              <h4>सरल अर्थ (Explanation):</h4>
              <p className="meaning-hi">{activeTerm.meaningHi}</p>
              <p className="meaning-en">{activeTerm.meaningEn}</p>
            </section>

            <section className="term-section example-box">
              <h4>उदाहरण (Real-world Example):</h4>
              <p className="ex-hi">📌 {activeTerm.example.hi}</p>
              <p className="ex-en">📌 {activeTerm.example.en}</p>
            </section>

            <section className="term-section caution-box">
              <h4>⚠️ आम गलतफहमी (Common Pitfall to Avoid):</h4>
              <p className="caution-hi">{activeTerm.commonConfusion.hi}</p>
              <p className="caution-en">{activeTerm.commonConfusion.en}</p>
            </section>
          </main>
        </div>

        <footer className="glossary-modal-footer">
          <button className="primary" onClick={onClose}>
            वापस जाएं (Got it)
          </button>
        </footer>
      </div>
    </div>
  );
}
