import { useEffect, useState } from "react";
import type { Locale } from "../domain/types";
import { enIN } from "../i18n/en-IN";
import { hiIN } from "../i18n/hi-IN";
import { ErrorNotice } from "./ErrorNotice";
import { Icon } from "./Icon";
import type { createPreflightTurnManager } from "../voice/turnManager";

type Manager = ReturnType<typeof createPreflightTurnManager>;

export function VoicePreflight({
  manager,
  onBack,
  prompts,
}: {
  manager: Manager;
  onBack: () => void;
  prompts: Record<Locale, string>;
}) {
  const [view, setView] = useState(manager.snapshot());
  const [typed, setTyped] = useState("");

  useEffect(
    () => manager.subscribe(() => setView(manager.snapshot())),
    [manager],
  );
  useEffect(() => {
    const hidden = () => {
      if (document.hidden) manager.cancel();
    };
    document.addEventListener("visibilitychange", hidden);
    return () => document.removeEventListener("visibilitychange", hidden);
  }, [manager]);

  const locale = view.locale;
  const messages = locale === "hi-IN" ? hiIN : enIN;
  const leave = () => {
    manager.cancel();
    onBack();
  };

  return (
    <div className="preflight-page" lang={locale === "hi-IN" ? "hi" : "en"}>
      <button className="secondary back-button" onClick={leave}>
        <Icon name="arrow-left" size={18} />
        Home
      </button>

      <header className="preflight-heading">
        <p className="eyebrow">
          Worker role · fictional test · identity unverified
        </p>
        <h1>Test your voice setup.</h1>
        <p>
          Choose a language, try a phrase, and review the result. This checks
          voice capture and playback only; it does not understand or approve an
          agreement.
        </p>
      </header>

      <ol className="progress-rail" aria-label="Voice test steps">
        <li>
          <span>01</span> Language
        </li>
        <li>
          <span>02</span> Input method
        </li>
        <li>
          <span>03</span> Review result
        </li>
      </ol>

      <section className="workflow-card" aria-labelledby="language-title">
        <div className="workflow-title">
          <span className="workflow-step">01</span>
          <div>
            <p className="eyebrow">Start here</p>
            <h2 id="language-title">Choose a language</h2>
            <p>
              Use the same language for your sample phrase and spoken prompt.
            </p>
          </div>
        </div>
        <div
          className="language-choice"
          role="group"
          aria-label="Select language"
        >
          <button
            className={
              locale === "hi-IN"
                ? "choice-button is-selected"
                : "choice-button secondary"
            }
            aria-pressed={locale === "hi-IN"}
            onClick={() => manager.selectLocale("hi-IN")}
          >
            <Icon name="globe" size={19} /> हिन्दी
          </button>
          <button
            className={
              locale === "en-IN"
                ? "choice-button is-selected"
                : "choice-button secondary"
            }
            aria-pressed={locale === "en-IN"}
            onClick={() => manager.selectLocale("en-IN")}
          >
            <Icon name="globe" size={19} /> English
          </button>
        </div>
      </section>

      <section className="workflow-card" aria-labelledby="input-title">
        <div className="workflow-title">
          <span className="workflow-step">02</span>
          <div>
            <p className="eyebrow">Microphone is optional</p>
            <h2 id="input-title">Choose how to try a phrase</h2>
            <p>
              Every option uses fictional content. Pick whichever feels easiest.
            </p>
          </div>
        </div>

        <div className="test-method-grid">
          <article className="method-card">
            <span className="method-icon">
              <Icon name="mic" size={22} />
            </span>
            <h3>Use your microphone</h3>
            <p>
              Your browser asks for microphone access only after you start.
              Audio may be sent to its speech provider.
            </p>
            <button
              className={
                view.micConsent ? "secondary consent-enabled" : "secondary"
              }
              onClick={() => manager.grantMicConsent()}
              disabled={view.micConsent}
            >
              {view.micConsent ? (
                <>
                  <Icon name="check" size={17} /> Microphone test enabled
                </>
              ) : (
                "Enable microphone test"
              )}
            </button>
          </article>

          <article className="method-card method-card-wide">
            <span className="method-icon">
              <Icon name="keyboard" size={22} />
            </span>
            <h3>Type or use a sample</h3>
            <p>A quick way to explore without turning on your microphone.</p>
            <label htmlFor="typed">
              Fictional phrase, up to 500 characters
            </label>
            <textarea
              id="typed"
              value={typed}
              onChange={(event) => setTyped(event.target.value)}
              autoComplete="off"
              maxLength={500}
              rows={3}
              placeholder="Type a short fictional work phrase"
            />
            <div className="method-actions">
              <button
                className="secondary"
                disabled={!view.canSubmitFallback || typed.trim().length === 0}
                onClick={() => manager.submitText(typed)}
              >
                Submit typed text
              </button>
              <button
                className="secondary"
                disabled={!view.canSubmitFallback}
                onClick={() =>
                  manager.runSample(locale === "hi-IN" ? "P01-L01" : "P01-L05")
                }
              >
                <Icon name="sparkles" size={17} />
                Try sample ({locale === "hi-IN" ? "P01-L01" : "P01-L05"})
              </button>
            </div>
          </article>
        </div>

        <div className="consent-row">
          <div>
            <strong>Spoken playback</strong>
            <p>
              Your selected browser voice may process the fixed prompt remotely.
            </p>
          </div>
          <button
            className={
              view.ttsConsent ? "secondary consent-enabled" : "secondary"
            }
            onClick={() => manager.grantTtsConsent()}
            disabled={view.ttsConsent}
          >
            {view.ttsConsent ? "Playback enabled" : "Enable spoken playback"}
          </button>
        </div>
      </section>

      <section
        className="workflow-card result-section"
        aria-labelledby="result-title"
      >
        <div className="workflow-title">
          <span className="workflow-step">03</span>
          <div>
            <p className="eyebrow">Your test result</p>
            <h2 id="result-title">Review what your browser reported</h2>
            <p>
              Only live browser recognition is labelled as microphone input.
            </p>
          </div>
        </div>

        <div className="status-banner" role="status" aria-live="polite">
          <span className="status-dot" aria-hidden="true" />
          <span>
            <strong>Test status</strong> {view.status}
          </span>
          {view.asrQuarantined || view.ttsQuarantined ? (
            <span className="status-note">{messages["voice.quarantined"]}</span>
          ) : null}
        </div>
        <ErrorNotice code={view.error} locale={locale} />

        <div className="capture-actions">
          <button
            onClick={() => manager.beginMic()}
            disabled={!view.canStartMic}
          >
            <Icon name="mic" size={18} /> Start speaking
          </button>
          <button
            className="secondary"
            onClick={() => manager.finishMic()}
            disabled={view.status !== "LISTENING" && view.status !== "STARTING"}
          >
            Finish speaking
          </button>
          <button className="text-button" onClick={() => manager.cancel()}>
            Cancel test
          </button>
          <button
            className="text-button danger-button"
            onClick={() => manager.withdrawConsent()}
          >
            Withdraw consent and clear
          </button>
        </div>

        <article className="result-card">
          <div className="result-card-heading">
            <div>
              <p className="eyebrow">Capture result</p>
              <h3>What we received</h3>
            </div>
            <button className="text-button" onClick={() => manager.clear()}>
              Clear result
            </button>
          </div>
          <dl className="result-grid">
            <div>
              <dt>Input source</dt>
              <dd>
                {view.source ? `Source: ${view.source}` : "Source: None"}
                {view.source === "LIVE_ASR"
                  ? " · live browser recognition"
                  : ""}
              </dd>
            </div>
            <div>
              <dt>Interim text</dt>
              <dd>{view.interim || "Nothing yet"}</dd>
            </div>
            <div>
              <dt>Final text</dt>
              <dd>{view.final ?? "Nothing yet"}</dd>
            </div>
            <div>
              <dt>Provider confidence</dt>
              <dd>{view.confidence ?? "Not reported"}</dd>
            </div>
          </dl>
        </article>

        <article className="playback-card">
          <div className="playback-heading">
            <span className="method-icon">
              <Icon name="volume" size={21} />
            </span>
            <div>
              <p className="eyebrow">Optional · spoken playback</p>
              <h3>Hear the fixed example</h3>
            </div>
          </div>
          <blockquote>{prompts[locale]}</blockquote>
          <p className="playback-detail">
            This reviewed synthetic prompt is not an interpretation of anything
            you said. Selected voice:{" "}
            {view.chosenVoice
              ? `${view.chosenVoice.name} (${view.chosenVoice.lang})`
              : "unavailable or not loaded"}
            .
          </p>
          <div className="method-actions">
            <button
              disabled={!view.canPlayPrompt}
              onClick={() => void manager.playPrompt()}
            >
              <Icon name="volume" size={18} /> Play prompt
            </button>
            <button className="secondary" onClick={() => manager.cancel()}>
              Stop playback
            </button>
            <span className="playback-state">
              {view.voicePlayed
                ? "Browser reported playback complete · confirm audibility yourself"
                : "No completed playback reported"}
            </span>
          </div>
        </article>
      </section>
    </div>
  );
}
