import { BUILD_VERSION } from "../app/config";
export function Help({ onBack }: { onBack: () => void }) {
  const secure = window.isSecureContext;
  const speech =
    "SpeechRecognition" in window || "webkitSpeechRecognition" in window;
  return (
    <section className="stack">
      <button className="secondary" onClick={onBack}>
        ← Home
      </button>
      <h1>Voice setup and limits</h1>
      <p>
        Use desktop Chrome at localhost:8080. Browser speech recognition may
        need network access and may send audio to its provider. Speech output
        voices vary by device and may process text remotely.
      </p>
      <p>
        All phrases here are fictional. No recording, transcript, or consent is
        stored by this app. Typed and sample probes remain available when speech
        is unavailable.
      </p>
      <p>
        This phase does not parse, confirm, save, or export agreements.
        Shared-device role selection does not verify identity, consent, or legal
        enforceability.
      </p>
      <dl>
        <dt>Secure context</dt>
        <dd>{secure ? "Detected" : "Unavailable"}</dd>
        <dt>SpeechRecognition constructor</dt>
        <dd>
          {speech ? "Detected; service availability unverified" : "Unavailable"}
        </dd>
        <dt>Speech synthesis</dt>
        <dd>
          {"speechSynthesis" in window
            ? "Detected; voices unverified"
            : "Unavailable"}
        </dd>
        <dt>IndexedDB feature</dt>
        <dd>
          {"indexedDB" in window ? "Detected; not opened" : "Unavailable"}
        </dd>
        <dt>Build</dt>
        <dd>{BUILD_VERSION}</dd>
      </dl>
    </section>
  );
}
