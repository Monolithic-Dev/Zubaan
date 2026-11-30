import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";
import { SPEECH_LANGUAGES, type SpeechLocale } from "../voice/languages";

type LanguageCapability = {
  code: SpeechLocale;
  name: string;
  stt: boolean;
  tts: boolean;
};
type CapturePhase = "IDLE" | "REQUESTING" | "RECORDING" | "TRANSCRIBING";

export function SpeechStudio() {
  const [locale, setLocale] = useState<SpeechLocale>("hi-IN");
  const [consented, setConsented] = useState(false);
  const [phase, setPhase] = useState<CapturePhase>("IDLE");
  const [transcript, setTranscript] = useState("");
  const [playbackUrl, setPlaybackUrl] = useState<string | null>(null);
  const [capabilities, setCapabilities] = useState<
    Map<string, LanguageCapability>
  >(() => new Map());
  const [capabilityStatus, setCapabilityStatus] = useState<
    "loading" | "ready" | "unavailable"
  >("loading");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const requestRef = useRef(0);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioUrlRef = useRef<string | null>(null);
  const transcribeAbortRef = useRef<AbortController | null>(null);
  const busy = phase !== "IDLE";
  const selectedCapability = capabilities.get(locale);
  const canTranscribe = selectedCapability?.stt ?? false;
  const canSpeak = selectedCapability?.tts ?? false;

  useEffect(() => {
    const controller = new AbortController();
    void fetch("/api/voice/capabilities", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Capability request failed");
        return response.json();
      })
      .then((payload) => {
        if (!Array.isArray(payload?.languages))
          throw new Error("Capability response was invalid");
        setCapabilities(
          new Map(
            payload.languages.map((language: LanguageCapability) => [
              language.code,
              language,
            ]),
          ),
        );
        setCapabilityStatus("ready");
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        setCapabilities(new Map());
        setCapabilityStatus("unavailable");
      });
    return () => controller.abort();
  }, []);

  useEffect(
    () => () => {
      requestRef.current += 1;
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      recorderRef.current?.stop();
      streamRef.current?.getTracks().forEach((track) => track.stop());
      audioRef.current?.pause();
      if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
    },
    [],
  );

  const stopStream = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  };
  const clearAudio = () => {
    audioRef.current?.pause();
    if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
    audioUrlRef.current = null;
    setPlaybackUrl(null);
  };
  const transcribe = async (
    blob: Blob,
    captureId: number,
    captureLocale: SpeechLocale,
  ) => {
    setPhase("TRANSCRIBING");
    const controller = new AbortController();
    transcribeAbortRef.current = controller;
    try {
      const response = await fetch("/api/voice/transcribe", {
        method: "POST",
        headers: {
          "Content-Type": blob.type || "audio/webm",
          "X-Voice-Locale": captureLocale,
        },
        body: blob,
        signal: controller.signal,
      });
      const payload = (await response.json()) as {
        transcript?: string;
        message?: string;
        provider?: string;
      };
      if (!response.ok || !payload.transcript?.trim())
        throw new Error(payload.message || "No speech was recognized.");
      if (requestRef.current !== captureId) return;
      clearAudio();
      setTranscript(payload.transcript.slice(0, 500));
      setMessage(
        `Transcript ready · ${payload.provider ?? "speech provider"} · temporary in this tab only.`,
      );
    } catch (cause) {
      if (requestRef.current === captureId)
        setError(
          cause instanceof Error
            ? cause.message
            : "Transcription failed. Please try again.",
        );
    } finally {
      if (transcribeAbortRef.current === controller)
        transcribeAbortRef.current = null;
      if (requestRef.current === captureId) setPhase("IDLE");
    }
  };
  const startCapture = async () => {
    if (!consented) {
      setError("Confirm the provider disclosure before recording.");
      return;
    }
    if (!canTranscribe) {
      setError("Transcription is not configured for this language.");
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      setError("Microphone capture is unavailable. Try a supported browser.");
      return;
    }
    const captureId = ++requestRef.current;
    const captureLocale = locale;
    setError("");
    setMessage("Allow microphone access or cancel this request.");
    setPhase("REQUESTING");
    let stream: MediaStream | null = null;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (captureId !== requestRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      streamRef.current = stream;
      const mimeType = [
        "audio/webm;codecs=opus",
        "audio/webm",
        "audio/mp4",
      ].find((type) => MediaRecorder.isTypeSupported(type));
      const recorder = new MediaRecorder(
        stream,
        mimeType ? { mimeType } : undefined,
      );
      recorderRef.current = recorder;
      const chunks: BlobPart[] = [];
      recorder.ondataavailable = (event) => {
        if (event.data.size) chunks.push(event.data);
      };
      recorder.onstop = () => {
        stopStream();
        recorderRef.current = null;
        if (timerRef.current !== null) window.clearTimeout(timerRef.current);
        timerRef.current = null;
        if (requestRef.current !== captureId) return;
        const audio = new Blob(chunks, {
          type: recorder.mimeType || "audio/webm",
        });
        if (audio.size > 5 * 1024 * 1024) {
          setPhase("IDLE");
          setError(
            "This capture exceeded 5 MB. Please record a shorter phrase.",
          );
          return;
        }
        void transcribe(audio, captureId, captureLocale);
      };
      recorder.onerror = () => {
        stopStream();
        if (timerRef.current !== null) window.clearTimeout(timerRef.current);
        timerRef.current = null;
        if (requestRef.current === captureId) {
          recorderRef.current = null;
          setPhase("IDLE");
          setError("Microphone capture failed. Please try again.");
        }
      };
      recorder.start();
      setPhase("RECORDING");
      setMessage("Recording · up to 15 seconds. Stop when you are done.");
      timerRef.current = window.setTimeout(() => {
        if (recorder.state !== "inactive") recorder.stop();
      }, 15_000);
    } catch {
      stream?.getTracks().forEach((track) => track.stop());
      if (requestRef.current === captureId) {
        setPhase("IDLE");
        setError("Microphone access was not granted. You can try again.");
      }
    }
  };
  const cancelCapture = () => {
    const previousPhase = phase;
    requestRef.current += 1;
    transcribeAbortRef.current?.abort();
    transcribeAbortRef.current = null;
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = null;
    const recorder = recorderRef.current;
    recorderRef.current = null;
    if (recorder && recorder.state !== "inactive") recorder.stop();
    stopStream();
    setPhase("IDLE");
    setMessage(
      previousPhase === "TRANSCRIBING"
        ? "Stopped waiting for the transcript. The audio had already been sent to the selected provider."
        : "Capture cancelled. No audio was sent.",
    );
  };
  const playTranscript = async () => {
    if (!consented || !canSpeak || !transcript.trim()) return;
    setError("");
    clearAudio();
    try {
      const response = await fetch("/api/voice/synthesize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: transcript, locale }),
      });
      if (!response.ok) {
        const payload = (await response.json()) as { message?: string };
        throw new Error(payload.message || "Speech playback is unavailable.");
      }
      const url = URL.createObjectURL(await response.blob());
      audioUrlRef.current = url;
      setPlaybackUrl(url);
      if (audioRef.current) {
        audioRef.current.src = url;
        await audioRef.current.play();
      }
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Speech playback failed. Review the text instead.",
      );
    }
  };
  const copyTranscript = async () => {
    try {
      await navigator.clipboard.writeText(transcript);
      setMessage("Transcript copied to the clipboard.");
    } catch {
      setError("Clipboard access is unavailable. Select and copy the text.");
    }
  };
  const clearTranscript = () => {
    clearAudio();
    setTranscript("");
    setMessage("Transcript cleared from this page.");
    setError("");
  };

  return (
    <section className="guide-page speech-studio">
      <a className="button-link secondary back-button" href="/app">
        <Icon name="arrow-left" size={18} /> Workspace
      </a>
      <header className="guide-hero">
        <p className="eyebrow">
          <Icon name="globe" size={16} /> Multilingual speech tools
        </p>
        <h1>Speak in your language.</h1>
        <p className="guide-lede">
          Transcribe a short phrase, review the text, and hear it read back in
          supported languages. This studio never turns a transcript into an
          agreement or saves it.
        </p>
      </header>

      <div className="speech-language-grid">
        <section className="product-card" aria-labelledby="capture-title">
          <p className="eyebrow">01 · Choose and speak</p>
          <h2 id="capture-title">Transcribe a phrase</h2>
          <label htmlFor="speech-locale">Speech language</label>
          <select
            id="speech-locale"
            value={locale}
            disabled={busy}
            onChange={(event) => {
              setLocale(event.target.value as SpeechLocale);
              clearAudio();
              setTranscript("");
              setMessage("");
              setError("");
            }}
          >
            {SPEECH_LANGUAGES.map((language) => {
              const available = capabilities.get(language.code)?.stt;
              return (
                <option key={language.code} value={language.code}>
                  {language.name} · {language.code}
                  {available === false ? " (not configured)" : ""}
                </option>
              );
            })}
          </select>
          <p className="muted">
            {selectedCapability?.stt
              ? locale === "en-IN"
                ? "Indian English recognition uses Deepgram Nova-3."
                : "Recognition uses Sarvam Saaras v4. Choose the language you will speak; this app does not guess it."
              : capabilityStatus === "loading"
                ? "Checking which speech services are configured."
                : capabilityStatus === "unavailable"
                  ? "Could not reach the private voice service. Check the voice gateway, or use typed or sample input in the agreement flow."
                  : capabilities.size
                    ? "This language is currently unavailable on this server."
                    : "No speech languages are currently enabled on this server."}
          </p>
          <label className="check-label studio-consent">
            <input
              type="checkbox"
              checked={consented}
              onChange={(event) => setConsented(event.target.checked)}
            />
            I agree to send a fictional voice sample to the selected speech
            provider. Audio is limited to 15 seconds and is not stored by
            Zubaan. Playback sends the transcript text to Sarvam.
          </label>
          <div className="product-actions">
            {phase === "IDLE" ? (
              <button
                disabled={!consented || !canTranscribe}
                onClick={() => void startCapture()}
              >
                <Icon name="mic" size={17} /> Start recording
              </button>
            ) : phase === "RECORDING" ? (
              <button onClick={() => recorderRef.current?.stop()}>
                Stop and transcribe
              </button>
            ) : (
              <button className="secondary" onClick={cancelCapture}>
                Cancel
              </button>
            )}
            {phase === "TRANSCRIBING" && (
              <button className="secondary" onClick={cancelCapture}>
                Cancel request
              </button>
            )}
          </div>
          {message && (
            <p className="notice" role="status">
              {message}
            </p>
          )}
          {error && (
            <p className="notice error" role="alert">
              {error}
            </p>
          )}
        </section>

        <section className="product-card" aria-labelledby="transcript-title">
          <p className="eyebrow">02 · Review and replay</p>
          <h2 id="transcript-title">Your transcript</h2>
          <label className="sr-only" htmlFor="speech-transcript">
            Temporary transcript
          </label>
          <textarea
            id="speech-transcript"
            value={transcript}
            readOnly
            rows={8}
            maxLength={500}
            placeholder="Your recognized words will appear here."
          />
          <div className="product-actions">
            <button
              className="secondary"
              disabled={!consented || !transcript || !canSpeak}
              onClick={() => void playTranscript()}
            >
              <Icon name="volume" size={17} /> Listen to transcript
            </button>
            <button
              className="secondary"
              disabled={!transcript}
              onClick={() => void copyTranscript()}
            >
              Copy text
            </button>
            <button
              className="secondary"
              disabled={!transcript}
              onClick={clearTranscript}
            >
              Clear
            </button>
          </div>
          <audio ref={audioRef} controls hidden={!playbackUrl} />
        </section>
      </div>

      <aside className="privacy-panel studio-boundary">
        <span className="privacy-icon">
          <Icon name="shield" size={22} />
        </span>
        <div>
          <p className="eyebrow">Know what this does</p>
          <h2>Voice access is broader than agreement understanding.</h2>
          <p>
            Speech recognition is available in 23 listed languages when its
            provider is configured. Read-aloud is available in 11. Agreement
            prompts and term understanding remain supported in Hindi and English
            only. Other transcripts stay here temporarily for review; they are
            not parsed, approved, or added to a record.
          </p>
          <p className="muted">
            Never use real names, job details, or payment information in this
            synthetic demo. Provider processing and retention follow that
            provider’s terms.
          </p>
        </div>
      </aside>
    </section>
  );
}
