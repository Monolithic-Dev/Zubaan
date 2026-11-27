import { useEffect, useState } from "react";
import type { Locale } from "../domain/types";
import { enIN } from "../i18n/en-IN";
import { hiIN } from "../i18n/hi-IN";
import { ErrorNotice } from "./ErrorNotice";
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
    <section className="stack" lang={locale === "hi-IN" ? "hi" : "en"}>
      <button className="secondary" onClick={leave}>
        ← Home
      </button>
      <p className="eyebrow">
        Worker role — fictional test, identity unverified
      </p>
      <h1>Voice preflight</h1>
      <p>
        This checks capture and playback only. It does not understand or approve
        an agreement.
      </p>
      <div className="actions" role="group" aria-label="Select language">
        <button
          className={locale === "hi-IN" ? "" : "secondary"}
          onClick={() => manager.selectLocale("hi-IN")}
        >
          हिन्दी
        </button>
        <button
          className={locale === "en-IN" ? "" : "secondary"}
          onClick={() => manager.selectLocale("en-IN")}
        >
          English
        </button>
      </div>
      <div className="card">
        <h2>Consent</h2>
        <p>
          Start only with fictional phrases. Your browser may send microphone
          audio to a speech provider and may process spoken playback text
          remotely. Zubaan does not keep audio or transcripts after reload.
        </p>
        <div className="actions">
          <button
            className="secondary"
            onClick={() => manager.grantMicConsent()}
            disabled={view.micConsent}
          >
            Allow microphone for this check
          </button>
          <button
            className="secondary"
            onClick={() => manager.grantTtsConsent()}
            disabled={view.ttsConsent}
          >
            Allow spoken playback
          </button>
          <button
            className="secondary"
            onClick={() => manager.withdrawConsent()}
          >
            Withdraw and clear
          </button>
        </div>
      </div>
      <p role="status" aria-live="polite">
        Status: {view.status}
        {view.asrQuarantined || view.ttsQuarantined
          ? ` — ${messages["voice.quarantined"]}`
          : ""}
      </p>
      <ErrorNotice code={view.error} locale={locale} />
      <div className="actions">
        <button onClick={() => manager.beginMic()} disabled={!view.canStartMic}>
          Start speaking
        </button>
        <button
          className="secondary"
          onClick={() => manager.finishMic()}
          disabled={view.status !== "LISTENING" && view.status !== "STARTING"}
        >
          Finish speaking
        </button>
        <button className="secondary" onClick={() => manager.cancel()}>
          Cancel
        </button>
      </div>
      <article className="card">
        <h2>Probe output</h2>
        <p>
          Source: {view.source ?? "None"}{" "}
          {view.source === "LIVE_ASR" ? "— actual browser recognition" : ""}
        </p>
        <p>Interim: {view.interim || "—"}</p>
        <p>Final: {view.final ?? "—"}</p>
        <p>Provider confidence: {view.confidence ?? "unknown"}</p>
        <button className="secondary" onClick={() => manager.clear()}>
          Clear
        </button>
      </article>
      <div className="card">
        <h2>Typed or sample check</h2>
        <label htmlFor="typed">Fictional phrase, up to 500 characters</label>
        <textarea
          id="typed"
          value={typed}
          onChange={(e) => setTyped(e.target.value)}
          autoComplete="off"
          rows={3}
        />
        <div className="actions">
          <button
            className="secondary"
            disabled={!view.canSubmitFallback}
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
            Try sample ({locale === "hi-IN" ? "P01-L01" : "P01-L05"})
          </button>
        </div>
      </div>
      <div className="card">
        <h2>Fixed synthetic playback prompt</h2>
        <p>{prompts[locale]}</p>
        <p>
          Reviewed synthetic playback prompt, not a transcript interpretation.
        </p>
        <p>
          Selected voice:{" "}
          {view.chosenVoice
            ? `${view.chosenVoice.name} (${view.chosenVoice.lang}; localService ${view.chosenVoice.localService})`
            : "Unavailable or not loaded"}
        </p>
        <div className="actions">
          <button
            disabled={!view.canPlayPrompt}
            onClick={() => void manager.playPrompt()}
          >
            Play prompt
          </button>
          <button className="secondary" onClick={() => manager.cancel()}>
            Cancel playback
          </button>
        </div>
        <p>
          {view.voicePlayed
            ? "Browser reported playback completion; audibility needs human confirmation."
            : "No completed playback reported."}
        </p>
      </div>
    </section>
  );
}
