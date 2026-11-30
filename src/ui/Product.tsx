import { useEffect, useMemo, useRef, useState } from "react";
import type { Locale, RecordAggregate, Terms } from "../domain/types";
import { createSessionController } from "../app/sessionController";
import { DEMO_REFERENCE_DATE } from "../app/config";
import { createRecordRepository } from "../persistence/recordRepository";
import type { TurnContext } from "../voice/types";
import { readbackText } from "../dialogue/prompts";
import { makeExport, toDownloadText, verifyExport } from "../export/snapshot";
import { extractAnswer } from "../nlp/answer";
import { Icon } from "./Icon";
import { HandoffModal } from "./HandoffModal";
import { UpiIntentCard } from "./UpiIntentCard";
import { VernacularExplainerModal } from "./VernacularExplainerModal";
import { DisputeSimulatorModal } from "./DisputeSimulatorModal";
import { playEarcon } from "../utils/audioCues";
import { BrowserAsrAdapter } from "../voice/browserAsr";
import { browserRecognitionEnvironment } from "../voice/webSpeechTypes";

const newId = () => {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  if (!globalThis.crypto?.getRandomValues) return "";
  const bytes = globalThis.crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6]! & 0x0f) | 0x40;
  bytes[8] = (bytes[8]! & 0x3f) | 0x80;
  const hex = [...bytes]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
};
function currentRevisionKey(value: ReturnType<Controller["snapshot"]>) {
  return `${value?.sessionId ?? ""}:${value?.currentDigest ?? ""}`;
}
const now = () => new Date().toISOString();
const money = (paise: number) => `₹${(paise / 100).toLocaleString("en-IN")}`;
const exampleTerms: Terms = {
  workerAlias: "Raju",
  hirerAlias: "Suresh",
  workLabel: "painting",
  startDate: "2026-12-07",
  plannedDays: 3,
  dailyRatePaise: 70000,
  rateUnit: "DAY",
  proposedAdvancePaise: 50000,
  paymentDueDate: "2026-12-13",
  currency: "INR",
};

export function makeRepository() {
  return createRecordRepository({ newId });
}

export function Workspace({
  onNew,
  repo,
}: {
  onNew: () => void;
  repo: ReturnType<typeof makeRepository>;
}) {
  const [records, setRecords] = useState<RecordAggregate[]>([]);
  const [loadError, setLoadError] = useState("");
  const alias = localStorage.getItem("zubaan-profile-v1")?.trim();

  useEffect(() => {
    let active = true;
    void (async () => {
      const opened = await repo.open();
      if (!opened.ok) {
        if (active)
          setLoadError(
            "Local records are unavailable in this browser session.",
          );
        return;
      }
      const result = await repo.list();
      if (!active) return;
      if (!result.ok)
        setLoadError(
          "Saved records could not be loaded. Your existing data was not changed.",
        );
      else setRecords(result.value);
    })();
    return () => {
      active = false;
    };
  }, [repo]);

  const sharedCount = records.filter(
    (record) => record.path === "SHARED",
  ).length;
  const recent = records.slice(0, 3);
  return (
    <section className="product-page workspace-page">
      <div className="workspace-welcome">
        <div>
          <p className="eyebrow">
            Your private workspace{" "}
            <span className="guest-pill">
              <Icon name="shield" size={14} /> Guest mode
            </span>
          </p>
          <h1>
            {alias ? `Welcome, ${alias}.` : "Make the important terms clear."}
          </h1>
          <p className="lead">
            Start a fictional work conversation, review the terms together, and
            keep a local record only when you choose.
          </p>
        </div>
        <div className="workspace-primary-actions">
          <button onClick={onNew} type="button">
            <Icon name="mic" size={18} /> Start a work agreement{" "}
            <Icon name="arrow-right" size={17} />
          </button>
          <a className="button-link secondary" href="/app/new?demo=1">
            <Icon name="book" size={17} /> Walk through a sample
          </a>
        </div>
      </div>
      {records.length > 0 && (
        <div aria-label="Local records summary" className="workspace-stats">
          <article>
            <span>Saved records</span>
            <strong>{records.length}</strong>
            <small>In this browser</small>
          </article>
          <article>
            <span>Shared reviews</span>
            <strong>{sharedCount}</strong>
            <small>Self-declared roles</small>
          </article>
          <article>
            <span>Latest save</span>
            <strong>
              {new Date(records[0]!.updatedAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
              })}
            </strong>
            <small>Local device time</small>
          </article>
        </div>
      )}
      <div className="workspace-content-grid">
        <section aria-labelledby="recent-heading" className="workspace-recent">
          <div className="section-heading compact-heading">
            <div>
              <p className="eyebrow">Your activity</p>
              <h2 id="recent-heading">Recent agreements</h2>
            </div>
            <a href="/app/records">
              View all <Icon name="arrow-right" size={16} />
            </a>
          </div>
          {loadError ? (
            <p className="alert" role="alert">
              {loadError}
            </p>
          ) : recent.length ? (
            <div className="recent-record-list">
              {recent.map((record) => {
                const currentRevision = record.revisions.find(
                  (revision) =>
                    revision.revisionId === record.currentRevisionId,
                );
                const title =
                  currentRevision?.terms.workLabel ||
                  "Fictional work agreement";
                return (
                  <a
                    className="recent-record"
                    href={`/app/records/${encodeURIComponent(record.recordId)}`}
                    key={record.recordId}
                  >
                    <span className="record-icon">
                      <Icon name="folder" size={18} />
                    </span>
                    <span className="record-main">
                      <strong>{title}</strong>
                      <small>
                        {record.path === "SHARED"
                          ? "Shared role review"
                          : "Personal record"}{" "}
                        · {currentRevision?.terms.plannedDays ?? "—"} planned
                        days
                      </small>
                    </span>
                    <span className="record-date">
                      {new Date(record.updatedAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                      })}
                    </span>
                    <Icon className="record-arrow" name="chevron" size={17} />
                  </a>
                );
              })}
            </div>
          ) : (
            <div className="workspace-empty">
              <span className="empty-orbit">
                <Icon name="folder" size={25} />
              </span>
              <h3>Your first saved record will appear here</h3>
              <p>
                Nothing is stored until you explicitly choose to save a reviewed
                conversation.
              </p>
              <button className="secondary" onClick={onNew} type="button">
                Start your first conversation{" "}
                <Icon name="arrow-right" size={16} />
              </button>
            </div>
          )}
        </section>
        <aside className="workspace-help-card">
          <div className="help-card-icon">
            <Icon name="shield" size={20} />
          </div>
          <p className="eyebrow">Before you begin</p>
          <h2>Made for a clear review.</h2>
          <ul>
            <li>Choose Hindi or English</li>
            <li>Confirm every important detail</li>
            <li>Keep records on this device</li>
          </ul>
          <a href="/help">
            Read about limits <Icon name="arrow-right" size={16} />
          </a>
        </aside>
      </div>
      <p className="privacy-note">
        Fictional demonstration only. Role labels are self-declared and do not
        verify identity or legal consent. No payment is recorded or verified.
      </p>
    </section>
  );
}
type Controller = ReturnType<typeof createSessionController>;
export function AgreementFlow({
  repo,
  onSaved,
}: {
  repo: ReturnType<typeof makeRepository>;
  onSaved: (id: string) => void;
}) {
  const controller = useMemo(
    () =>
      createSessionController({
        repo,
        newId,
        now,
        referenceDate: DEMO_REFERENCE_DATE,
      }),
    [repo],
  );
  const [state, setState] = useState(controller.snapshot());
  const [locale, setLocale] = useState<Locale>(
    localStorage.getItem("zubaan-locale-v1") === "en-IN" ? "en-IN" : "hi-IN",
  );
  const [phrase, setPhrase] = useState("");
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const captureRequestRef = useRef(0);
  const transcribeAbortRef = useRef<AbortController | null>(null);
  const autoStopRef = useRef<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const speakAbortRef = useRef<AbortController | null>(null);
  const speakOperationRef = useRef(0);
  const speakUrlRef = useRef<string | null>(null);
  const [phraseSource, setPhraseSource] = useState<
    "SAMPLE" | "TEXT" | "LIVE_ASR" | "MANUAL"
  >("MANUAL");
  const [listening, setListening] = useState(false);
  const [recording, setRecording] = useState(false);
  const [transcribing, setTranscribing] = useState(false);
  const [micConsent, setMicConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const demoLoaded = useRef(false);
  const [message, setMessage] = useState("");
  const [handoffOpen, setHandoffOpen] = useState(false);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [disputeModalOpen, setDisputeModalOpen] = useState(false);
  const [serverSttAvailable, setServerSttAvailable] = useState<boolean | null>(
    null,
  );
  const [interimPhrase, setInterimPhrase] = useState("");
  const browserAsrRef = useRef<BrowserAsrAdapter | null>(null);
  const [error, setError] = useState("");
  const [form, setForm] = useState<Partial<Terms>>({});
  const [answer, setAnswer] = useState("");
  const [ttsPlayedKey, setTtsPlayedKey] = useState<string | null>(null);
  const revisionKey = currentRevisionKey(state);
  const ttsPlayed = ttsPlayedKey === revisionKey;

  useEffect(() => {
    let active = true;
    fetch("/api/voice/capabilities")
      .then((r) => r.json())
      .then((caps) => {
        if (active && caps && typeof caps.stt === "object") {
          setServerSttAvailable(Boolean(caps.stt[locale]));
        }
      })
      .catch(() => {
        if (active) setServerSttAvailable(false);
      });
    return () => {
      active = false;
    };
  }, [locale]);

  const cancelReadback = () => {
    speakOperationRef.current += 1;
    speakAbortRef.current?.abort();
    speakAbortRef.current = null;
    audioRef.current?.pause();
    audioRef.current = null;
    if (speakUrlRef.current) URL.revokeObjectURL(speakUrlRef.current);
    speakUrlRef.current = null;
  };

  const cancelCapture = (announce = true) => {
    captureRequestRef.current += 1;
    if (autoStopRef.current !== null) {
      window.clearTimeout(autoStopRef.current);
      autoStopRef.current = null;
    }
    transcribeAbortRef.current?.abort();
    transcribeAbortRef.current = null;
    browserAsrRef.current?.abort();
    browserAsrRef.current = null;
    setInterimPhrase("");
    const recorder = recorderRef.current;
    recorderRef.current = null;
    if (recorder && recorder.state !== "inactive") recorder.stop();
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (announce) {
      setRecording(false);
      setListening(false);
      setTranscribing(false);
      setError("");
      setMessage("Voice turn cancelled. No transcript was applied.");
    }
  };
  useEffect(() => {
    if (state?.stage === "READBACK") {
      document.querySelector(".agreement-page")?.scrollIntoView({
        block: "start",
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    }
  }, [state?.stage]);
  useEffect(() => {
    speakOperationRef.current += 1;
    speakAbortRef.current?.abort();
    speakAbortRef.current = null;
    audioRef.current?.pause();
    audioRef.current = null;
    if (speakUrlRef.current) URL.revokeObjectURL(speakUrlRef.current);
    speakUrlRef.current = null;
  }, [revisionKey, state?.role]);
  useEffect(() => {
    const unsubscribe = controller.subscribe(() =>
      setState(controller.snapshot()),
    );
    return () => {
      unsubscribe();
    };
  }, [controller]);
  useEffect(
    () => () => {
      captureRequestRef.current += 1;
      if (autoStopRef.current !== null)
        window.clearTimeout(autoStopRef.current);
      transcribeAbortRef.current?.abort();
      recorderRef.current?.stop();
      streamRef.current?.getTracks().forEach((track) => track.stop());
      speakOperationRef.current += 1;
      speakAbortRef.current?.abort();
      audioRef.current?.pause();
      if (speakUrlRef.current) URL.revokeObjectURL(speakUrlRef.current);
      controller.dispose();
    },
    [controller],
  );

  const start = async () => {
    setError("");
    if (!newId()) {
      setError(
        "Secure browser identifiers are unavailable. Open the app on localhost or HTTPS before creating a record.",
      );
      return;
    }
    const result = await controller.start(locale);
    if (!result.ok)
      setError(
        "Browser storage could not be opened. Your work has not been saved.",
      );
  };
  useEffect(() => {
    if (window.location.search !== "?demo=1" || demoLoaded.current || state)
      return;
    demoLoaded.current = true;
    void (async () => {
      if (!newId()) {
        setError(
          "Secure browser identifiers are unavailable. Open the app on localhost or HTTPS before creating a record.",
        );
        return;
      }
      const result = await controller.start(locale);
      if (!result.ok) {
        setError(
          "Browser storage could not be opened. The demo was not started.",
        );
        return;
      }
      controller.submitText(
        "Teen din painting, saat sau rupaye roz, paanch sau advance.",
        "SAMPLE",
      );
      setPhrase("Teen din painting, saat sau rupaye roz, paanch sau advance.");
      setPhraseSource("SAMPLE");
      setForm(exampleTerms);
      setMessage(
        "Fictional sample loaded. Confirm every field; the sample is not an agreement.",
      );
    })();
  }, [controller, locale, state]);
  const setField = <K extends keyof Terms>(key: K, value: Terms[K]) =>
    setForm((current) => ({ ...current, [key]: value }));
  const submitPhrase = (text: string, source: "SAMPLE" | "TEXT") => {
    if (listening || transcribing) cancelCapture(false);
    setError("");
    if (controller.snapshot()?.stage === "CONSENT")
      controller.beginTextSession();
    const result = controller.submitText(text, source);
    if (!result.ok) {
      setError(
        "We could not use that phrase. Try a shorter fictional description or enter the details below.",
      );
      return;
    }
    setPhrase(text);
    setPhraseSource(source);
    if (source === "SAMPLE") setForm(exampleTerms);
    else
      setForm((current) => ({
        ...current,
        ...(controller.snapshot()?.draft ?? {}),
        rateUnit: "DAY",
        currency: "INR",
      }));
    setMessage(
      source === "SAMPLE"
        ? "Fictional example loaded. Review every field before continuing."
        : "Phrase received. Confirm the unresolved details in the form; no term is inferred silently.",
    );
  };
  const listen = (expected: "PROPOSAL" | "CHECK" = "PROPOSAL") => {
    const current = controller.snapshot();
    if (!current) return;
    const hasMicConsent = current.consents.some(
      (c) => c.scope === "MIC" && c.role === current.role,
    );
    if (!hasMicConsent && !micConsent) {
      setError("Give microphone consent for this role before capture.");
      return;
    }
    if (!hasMicConsent) controller.grantConsent("MIC");
    const updated = controller.snapshot()!;
    const context: TurnContext = {
      sessionId: updated.sessionId,
      generation: updated.generation,
      turnId: newId(),
      role: updated.role,
      locale: updated.locale,
      revisionId: updated.revisions.at(-1)?.revisionId ?? null,
      revisionDigest: updated.currentDigest,
      expected,
      source: "LIVE_ASR",
      expectedField: null,
      checkKey: expected === "CHECK" ? "RATE_UNIT" : null,
      eventId: null,
      eventDigest: null,
      referenceDate: updated.referenceDate,
    };
    setError("");
    setMessage(
      "Listening. The selected speech provider processes this short audio turn; Zubaan does not retain the audio.",
    );
    const captureRequest = ++captureRequestRef.current;
    setListening(true);
    void listenWithProvider(context, expected, captureRequest);
  };

  const listenWithBrowserSpeech = (
    context: TurnContext,
    expected: "PROPOSAL" | "CHECK",
    captureRequest: number,
  ) => {
    const env = browserRecognitionEnvironment();
    if (!env.create) {
      setListening(false);
      setRecording(false);
      setError(
        "Microphone speech recognition is unavailable in this browser. Please type or use quick scenario presets.",
      );
      return;
    }
    playEarcon("mic_start");
    setListening(true);
    setRecording(true);
    setInterimPhrase("");
    setMessage(
      "Listening directly in your browser (Zero-Key Mode)… Speak your terms clearly.",
    );

    const adapter = new BrowserAsrAdapter(env);
    browserAsrRef.current = adapter;

    adapter.start(context, (event) => {
      if (captureRequest !== captureRequestRef.current) return;
      if (event.type === "STARTED") {
        setRecording(true);
      } else if (event.type === "INTERIM") {
        setInterimPhrase(event.text);
      } else if (event.type === "FINAL") {
        playEarcon("success");
        setRecording(false);
        setListening(false);
        setInterimPhrase("");
        const transcript = event.input.text.trim();
        if (!transcript) return;
        if (expected === "CHECK") {
          const checked = controller.check(
            extractAnswer(transcript, "LIVE_ASR"),
            context,
          );
          setMessage(
            checked.ok
              ? "Daily rate and unit match this version. That check is separate from accepting it."
              : "I could not confirm the daily amount and unit. Review the terms or type your answer.",
          );
          return;
        }
        const input = {
          context,
          text: transcript,
          confidence: event.input.confidence,
          isFinal: true,
        };
        const accepted = controller.submitVoice(input, context);
        if (!accepted.ok) {
          setError(
            "This voice turn could not be applied. Try phrasing again or type the details.",
          );
          return;
        }
        setPhrase(input.text);
        setPhraseSource("LIVE_ASR");
        setForm((current) => ({
          ...current,
          ...(controller.snapshot()?.draft ?? {}),
          rateUnit: "DAY",
          currency: "INR",
        }));
        setMessage(
          "Voice terms recognized live via browser speech recognition.",
        );
      } else if (event.type === "ERROR") {
        if (event.code !== "ABORTED") {
          playEarcon("warning");
          setError(
            `Browser speech recognition ended (${event.code}). You can type or use trade presets.`,
          );
        }
        setRecording(false);
        setListening(false);
        setInterimPhrase("");
      }
    });
  };

  const handleAudioUpload = async (file: File) => {
    if (file.size > 10 * 1024 * 1024) {
      setError("Audio file exceeds the 10 MB limit.");
      return;
    }
    setTranscribing(true);
    setMessage("Transcribing uploaded voice note…");
    try {
      const response = await fetch("/api/voice/transcribe", {
        method: "POST",
        headers: {
          "Content-Type": file.type || "audio/webm",
          "X-Voice-Locale": locale,
        },
        body: file,
      });
      const data = (await response.json()) as {
        transcript?: string;
        message?: string;
      };
      if (!response.ok || !data.transcript?.trim()) {
        throw new Error(data.message || "Could not transcribe audio file.");
      }
      playEarcon("success");
      submitPhrase(data.transcript.trim(), "SAMPLE");
      setMessage("Voice note transcribed successfully!");
    } catch (err) {
      playEarcon("warning");
      setError(
        err instanceof Error
          ? err.message
          : "Failed to transcribe voice note. Please type or click a preset.",
      );
    } finally {
      setTranscribing(false);
    }
  };

  const listenWithProvider = async (
    context: TurnContext,
    expected: "PROPOSAL" | "CHECK",
    captureRequest: number,
  ) => {
    // Zero-Key Docker mode: if server STT is unconfigured, run native browser speech directly
    if (
      serverSttAvailable === false &&
      browserRecognitionEnvironment().create
    ) {
      listenWithBrowserSpeech(context, expected, captureRequest);
      return;
    }

    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      if (browserRecognitionEnvironment().create) {
        listenWithBrowserSpeech(context, expected, captureRequest);
        return;
      }
      setListening(false);
      setError(
        "Microphone capture is unavailable here. Type your response or use the fictional sample.",
      );
      return;
    }
    let stream: MediaStream | null = null;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (captureRequest !== captureRequestRef.current) {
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
      const chunks: BlobPart[] = [];
      playEarcon("mic_start");
      setRecording(true);
      setMessage("Recording this turn (maximum 15 seconds)…");
      recorder.ondataavailable = (event) => {
        if (event.data.size) chunks.push(event.data);
      };
      recorder.onerror = () => {
        playEarcon("warning");
        setError(
          "Microphone capture failed. You can type your response instead.",
        );
      };
      recorder.onstop = async () => {
        playEarcon("mic_stop");
        if (autoStopRef.current !== null) {
          window.clearTimeout(autoStopRef.current);
          autoStopRef.current = null;
        }
        stream?.getTracks().forEach((track) => track.stop());
        if (streamRef.current === stream) streamRef.current = null;
        if (recorderRef.current === recorder) recorderRef.current = null;
        setRecording(false);
        if (captureRequest !== captureRequestRef.current) return;
        setListening(false);
        const audio = new Blob(chunks, {
          type: recorder.mimeType || "audio/webm",
        });
        if (audio.size > 5 * 1024 * 1024) {
          setError(
            "This voice turn exceeded the 5 MB upload limit. Please try a shorter phrase.",
          );
          return;
        }
        const abortController = new AbortController();
        transcribeAbortRef.current = abortController;
        setTranscribing(true);
        setMessage("Sending this short turn for transcription…");
        try {
          const response = await fetch("/api/voice/transcribe", {
            method: "POST",
            headers: {
              "Content-Type": audio.type,
              "X-Voice-Locale": context.locale,
            },
            body: audio,
            signal: abortController.signal,
          });

          // Zero-Key Fallback: if server STT has no API keys, fall back to browser speech recognition
          if (
            response.status === 503 &&
            browserRecognitionEnvironment().create
          ) {
            setMessage(
              "No cloud STT key found — switching to browser speech recognition…",
            );
            listenWithBrowserSpeech(context, expected, captureRequest);
            return;
          }

          const payload = (await response.json()) as {
            transcript?: string;
            message?: string;
            provider?: string;
          };
          if (!response.ok || !payload.transcript?.trim())
            throw new Error(payload.message || "No speech was recognized.");
          if (captureRequest !== captureRequestRef.current) return;
          if (expected === "CHECK") {
            const checked = controller.check(
              extractAnswer(payload.transcript, "LIVE_ASR"),
              context,
            );
            setMessage(
              checked.ok
                ? "Daily rate and unit match this version. That check is separate from accepting it."
                : "I could not confirm the daily amount and unit. Review the terms or type your answer.",
            );
            return;
          }
          const input = {
            context,
            text: payload.transcript.trim(),
            confidence: null,
            isFinal: true,
          };
          const accepted = controller.submitVoice(input, context);
          if (!accepted.ok)
            throw new Error(
              "This voice turn could not be applied. Type the phrase instead.",
            );
          playEarcon("success");
          setPhrase(input.text);
          setPhraseSource("LIVE_ASR");
          setForm((current) => ({
            ...current,
            ...(controller.snapshot()?.draft ?? {}),
            rateUnit: "DAY",
            currency: "INR",
          }));
          setMessage(
            `Transcript received from ${payload.provider ?? "speech service"}. Check every term; recognition does not confirm agreement.`,
          );
        } catch (cause) {
          if (
            captureRequest !== captureRequestRef.current ||
            (cause instanceof DOMException && cause.name === "AbortError")
          )
            return;
          setMessage("");
          playEarcon("warning");
          setError(
            cause instanceof Error
              ? cause.message
              : "Voice transcription failed. You can type your response instead.",
          );
        } finally {
          if (transcribeAbortRef.current === abortController)
            transcribeAbortRef.current = null;
          if (captureRequest === captureRequestRef.current)
            setTranscribing(false);
        }
      };
      recorder.start();
      recorderRef.current = recorder;
      autoStopRef.current = window.setTimeout(() => {
        if (recorderRef.current === recorder && recorder.state !== "inactive") {
          setMessage(
            "The 15-second recording limit was reached. Transcribing this turn…",
          );
          recorder.stop();
        }
      }, 15000);
    } catch {
      stream?.getTracks().forEach((track) => track.stop());
      if (captureRequest === captureRequestRef.current) {
        if (browserRecognitionEnvironment().create) {
          listenWithBrowserSpeech(context, expected, captureRequest);
          return;
        }
        setListening(false);
        setError(
          "Microphone access was not granted. Type your response or use the fictional sample.",
        );
      }
    }
  };
  const submitTerms = () => {
    setError("");
    const data: Partial<Terms> = { ...form, rateUnit: "DAY", currency: "INR" };
    for (const key of Object.keys(data) as (keyof Terms)[]) {
      const source =
        phraseSource === "SAMPLE" ||
        (phraseSource !== "MANUAL" &&
          controller.snapshot()?.draft[key] !== undefined)
          ? phraseSource
          : "MANUAL";
      const result = controller.submitManual(key, data[key], source);
      if (!result.ok) {
        setError("Some terms are not ready. Check each field and try again.");
        return;
      }
    }
    setBusy(true);
    void controller.prepare().then((result) => {
      setBusy(false);
      if (!result.ok) setError("These terms need correction before read-back.");
    });
  };
  const submitCheck = () => {
    const result = controller.check(extractAnswer(answer.trim(), "TEXT"));
    if (!result.ok) {
      setMessage(
        "That answer does not yet show the amount for one full day. Review the daily rate and try again.",
      );
      setAnswer("");
    } else {
      setMessage(
        "Daily rate and unit match this version. That check is separate from accepting it.",
      );
      setAnswer("");
    }
  };
  const accept = () => {
    const result = controller.decide("ACCEPT");
    if (!result.ok)
      setError(
        "Review, consent, and the rate-unit check are required before this decision.",
      );
  };
  const speakReadback = async () => {
    if (!terms || !state) return;
    cancelReadback();
    const operation = speakOperationRef.current;
    const abortController = new AbortController();
    speakAbortRef.current = abortController;
    setError("");
    setMessage("Preparing spoken read-back…");
    try {
      let played = false;
      try {
        const response = await fetch("/api/voice/synthesize", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: readbackText(terms, state.locale),
            locale: state.locale,
          }),
          signal: abortController.signal,
        });
        if (response.ok) {
          const blob = await response.blob();
          if (
            operation !== speakOperationRef.current ||
            currentRevisionKey(controller.snapshot()) !== revisionKey
          )
            return;
          const url = URL.createObjectURL(blob);
          speakUrlRef.current = url;
          const audio = new Audio(url);
          audioRef.current = audio;
          await new Promise<void>((resolve, reject) => {
            const cleanup = () => {
              audio.removeEventListener("ended", onEnded);
              audio.removeEventListener("error", onError);
              audio.removeEventListener("pause", onPause);
            };
            const onEnded = () => {
              cleanup();
              resolve();
            };
            const onError = () => {
              cleanup();
              reject(new Error("The generated audio could not be played."));
            };
            const onPause = () => {
              if (operation !== speakOperationRef.current) {
                cleanup();
                reject(new DOMException("Read-back cancelled.", "AbortError"));
              }
            };
            audio.addEventListener("ended", onEnded, { once: true });
            audio.addEventListener("error", onError, { once: true });
            audio.addEventListener("pause", onPause);
            void audio.play().catch((cause: unknown) => {
              cleanup();
              reject(cause);
            });
          });
          played = true;
        }
      } catch (gatewayErr) {
        if (
          gatewayErr instanceof DOMException &&
          gatewayErr.name === "AbortError"
        )
          throw gatewayErr;
      }

      // If server speech gateway is unconfigured or failed, fallback to browser Web Speech API
      if (!played && "speechSynthesis" in window) {
        setMessage("Playing spoken read-back with browser voice engine…");
        await new Promise<void>((resolve, reject) => {
          const utterance = new SpeechSynthesisUtterance(
            readbackText(terms, state.locale),
          );
          utterance.lang = state.locale;
          utterance.rate = 0.95;
          const voices = window.speechSynthesis.getVoices();
          const target = voices.find((v) =>
            v.lang.startsWith(state.locale.slice(0, 2)),
          );
          if (target) utterance.voice = target;
          utterance.onend = () => resolve();
          utterance.onerror = () =>
            reject(
              new Error(
                "Read-back service unavailable. Review the visible terms instead.",
              ),
            );
          window.speechSynthesis.speak(utterance);
        });
        played = true;
      }

      if (
        operation !== speakOperationRef.current ||
        currentRevisionKey(controller.snapshot()) !== revisionKey
      )
        return;
      if (speakUrlRef.current) URL.revokeObjectURL(speakUrlRef.current);
      speakUrlRef.current = null;
      audioRef.current = null;
      speakAbortRef.current = null;
      setTtsPlayedKey(revisionKey);
      setMessage(
        "Read-back playback completed. Confirm that you heard and reviewed the current version.",
      );
    } catch (cause) {
      if (
        operation !== speakOperationRef.current ||
        (cause instanceof DOMException && cause.name === "AbortError")
      )
        return;
      if (speakUrlRef.current) URL.revokeObjectURL(speakUrlRef.current);
      speakUrlRef.current = null;
      audioRef.current = null;
      speakAbortRef.current = null;
      setMessage("");
      setError(
        cause instanceof Error
          ? cause.message
          : "Read-back audio failed. Review the visible terms instead.",
      );
    }
  };
  const save = async () => {
    controller.grantConsent("SAVE");
    setBusy(true);
    setError("");
    const result = await controller.save();
    setBusy(false);
    if (!result.ok)
      setError(
        result.code === "LIMIT_EXCEEDED"
          ? "This browser has reached its 100-record limit. Export records you want to keep, then delete selected records from My agreements or clear all local records in Settings before saving another. You can also discard this unsaved conversation."
          : "The record was not saved. Your browser may be out of storage or the record is not ready.",
      );
    else {
      playEarcon("success");
      onSaved(controller.snapshot()?.recordId ?? "");
    }
  };
  const current = state;
  const currentHasMicConsent =
    !!current &&
    current.consents.some(
      (consent) => consent.scope === "MIC" && consent.role === current.role,
    );
  const currentHasSharedConsent =
    !!current &&
    current.consents.some(
      (consent) =>
        consent.scope === "SHARED_REVIEW" &&
        consent.role === current.role &&
        consent.sessionId === current.sessionId,
    );
  if (!current)
    return (
      <section className="product-page">
        <a className="button-link secondary" href="/app">
          ← Workspace
        </a>
        <p className="eyebrow">New fictional agreement</p>
        <h1>Start with a work proposal.</h1>
        <p className="lead">
          Choose a language. No account is needed, and nothing is saved unless
          you explicitly ask.
        </p>
        <div className="product-card">
          <label htmlFor="locale">Conversation language</label>
          <select
            id="locale"
            value={locale}
            onChange={(event) => setLocale(event.target.value as Locale)}
          >
            <option value="hi-IN">हिन्दी</option>
            <option value="en-IN">English</option>
          </select>
          <button onClick={() => void start()}>Continue as guest</button>
          {error && <p role="alert">{error}</p>}
        </div>
      </section>
    );

  const terms = current.revisions.at(-1)?.terms;
  const total = terms ? money(terms.dailyRatePaise * terms.plannedDays) : null;
  const previewTerms = { ...current.draft, ...form };
  const previewHasValues = Object.values(previewTerms).some(
    (value) => value !== undefined && value !== "",
  );
  const progressStep = current.stage.includes("SAVED")
    ? 4
    : ["BOTH_ACCEPTED", "ONE_ACCEPTED", "PERSONAL_READY"].includes(
          current.stage,
        )
      ? 4
      : ["READBACK", "REVIEWING", "REPAIRING", "DECLINED"].includes(
            current.stage,
          )
        ? 3
        : 1;
  const previewTotal =
    previewTerms.dailyRatePaise !== undefined &&
    previewTerms.plannedDays !== undefined
      ? money(previewTerms.dailyRatePaise * previewTerms.plannedDays)
      : null;
  return (
    <section className="product-page agreement-page">
      <a className="button-link secondary" href="/app">
        ← Workspace
      </a>
      <p className="eyebrow">
        Fictional agreement · {current.role === "WORKER" ? "Worker" : "Hirer"}{" "}
        role · {current.locale}
      </p>
      <h1>
        {current.stage === "CONSENT" || current.stage === "DRAFT"
          ? "Tell us what was proposed."
          : current.stage === "READBACK"
            ? "Review the exact terms."
            : current.stage === "PERSONAL_READY"
              ? "Choose what happens next."
              : current.stage === "ONE_ACCEPTED"
                ? "One role has reviewed this version."
                : current.stage === "BOTH_ACCEPTED"
                  ? "Both roles reviewed this version."
                  : current.stage === "DECLINED"
                    ? "Shared review stopped."
                    : current.stage.includes("SAVED")
                      ? "Your record is saved."
                      : "Review this version together."}
      </h1>
      <p className="lead">
        Every name and work detail here is fictional. A role confirmation is not
        identity verification, a legal signature, or proof of payment.
      </p>
      {error && (
        <p className="alert" role="alert">
          {error}
        </p>
      )}
      {message && (
        <p className="notice" role="status" aria-live="polite">
          {message}
        </p>
      )}
      <div className="agreement-workspace-grid">
        <div className="agreement-main-column">
          {(current.stage === "CONSENT" || current.stage === "DRAFT") && (
            <div className="product-card">
              <h2>Start with one phrase</h2>
              <p>
                Hindi voice uses Sarvam and English voice uses Deepgram. Audio
                is sent only after you choose to speak, is limited to 15
                seconds, and is not stored by Zubaan. Typed and fictional sample
                modes remain available.
              </p>
              <label className="check-label">
                <input
                  type="checkbox"
                  checked={micConsent}
                  onChange={(e) => setMicConsent(e.target.checked)}
                />
                I understand this short voice turn will be sent to our
                configured speech provider for transcription.
              </label>
              <div className="product-actions">
                {listening ? (
                  <button
                    className="secondary"
                    onClick={() => {
                      if (recorderRef.current) {
                        recorderRef.current.stop();
                        setMessage(
                          "Recording stopped. Sending this short turn for transcription…",
                        );
                      } else {
                        cancelCapture();
                      }
                    }}
                  >
                    {recording
                      ? "Finish and transcribe"
                      : "Cancel microphone request"}
                  </button>
                ) : (
                  <button
                    onClick={() => listen("PROPOSAL")}
                    disabled={
                      transcribing || (!micConsent && !currentHasMicConsent)
                    }
                  >
                    Speak a proposal
                  </button>
                )}
                {(listening || transcribing) && (
                  <>
                    {transcribing && (
                      <span role="status" aria-live="polite">
                        Transcribing this turn…
                      </span>
                    )}
                    <button
                      className="text-button"
                      onClick={() => cancelCapture()}
                    >
                      Cancel voice turn
                    </button>
                  </>
                )}
                <button
                  className="secondary"
                  disabled={listening || transcribing}
                  onClick={() =>
                    submitPhrase(
                      "Teen din painting, saat sau rupaye roz, paanch sau advance.",
                      "SAMPLE",
                    )
                  }
                >
                  Try fictional sample
                </button>
              </div>
              {recording && (
                <div
                  className="voice-equalizer-container"
                  role="status"
                  aria-live="polite"
                >
                  <div className="voice-eq-waves">
                    <span className="eq-bar bar-1"></span>
                    <span className="eq-bar bar-2"></span>
                    <span className="eq-bar bar-3"></span>
                    <span className="eq-bar bar-4"></span>
                    <span className="eq-bar bar-5"></span>
                  </div>
                  <span className="recording-status-pill">
                    🔴 Recording voice (Speak your terms clearly)…
                  </span>
                  {interimPhrase && (
                    <div className="interim-speech-preview">
                      <span className="pulse-dot"></span>
                      <em>&ldquo;{interimPhrase}&rdquo;</em>
                    </div>
                  )}
                </div>
              )}
              <div className="sample-scenarios-box">
                <span className="scenarios-title">
                  Quick Fictional Scenarios (बोलने या टेस्ट करने के उदाहरण):
                </span>
                <div className="scenario-chips-row">
                  <button
                    type="button"
                    className="scenario-chip"
                    disabled={listening || transcribing}
                    onClick={() =>
                      submitPhrase(
                        "Teen din painting, saat sau rupaye roz, paanch sau advance.",
                        "SAMPLE",
                      )
                    }
                  >
                    🎨 पुताई (₹700/दिन · 3 दिन)
                  </button>
                  <button
                    type="button"
                    className="scenario-chip"
                    disabled={listening || transcribing}
                    onClick={() =>
                      submitPhrase(
                        "Paanch din furniture carpentry, aath sau rupaye roz, ek hazaar advance.",
                        "SAMPLE",
                      )
                    }
                  >
                    🪚 बढ़ई (₹800/दिन · 5 दिन)
                  </button>
                  <button
                    type="button"
                    className="scenario-chip"
                    disabled={listening || transcribing}
                    onClick={() =>
                      submitPhrase(
                        "Do din loading aur safai, paanch sau rupaye roz, do sau advance.",
                        "SAMPLE",
                      )
                    }
                  >
                    🏪 किराना हेल्पर (₹500/दिन · 2 दिन)
                  </button>
                  <button
                    type="button"
                    className="scenario-chip dispute-sim-trigger"
                    onClick={() => setDisputeModalOpen(true)}
                  >
                    <Icon name="shield" size={14} /> ⚖️ विवाद निवारण डेमो
                  </button>
                  <label
                    className="scenario-chip audio-upload-label"
                    style={{ cursor: "pointer" }}
                  >
                    <Icon name="audio" size={14} /> 📁 वॉइस नोट अपलोड
                    <input
                      type="file"
                      accept="audio/*"
                      style={{ display: "none" }}
                      disabled={listening || transcribing}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) void handleAudioUpload(file);
                        e.target.value = "";
                      }}
                    />
                  </label>
                </div>
              </div>
              <label htmlFor="proposal-phrase">Or type what was proposed</label>
              <textarea
                id="proposal-phrase"
                rows={3}
                maxLength={500}
                value={phrase}
                onChange={(e) => setPhrase(e.target.value)}
                placeholder="For example: three days of painting at seven hundred rupees per day"
              />
              <button
                className="secondary"
                onClick={() => submitPhrase(phrase, "TEXT")}
                disabled={!phrase.trim()}
              >
                Use this phrase
              </button>
            </div>
          )}
          {(current.stage === "DRAFT" ||
            (current.stage === "READBACK" && !terms)) && (
            <div className="product-card">
              <h2>Confirm the details</h2>
              <p>
                Fill any missing information. Dates use YYYY-MM-DD so the record
                is unambiguous.
              </p>
              <div className="terms-form">
                <label>
                  Worker name
                  <input
                    value={String(
                      form.workerAlias ?? current.draft.workerAlias ?? "",
                    )}
                    onChange={(e) => setField("workerAlias", e.target.value)}
                  />
                </label>
                <label>
                  Hirer name
                  <input
                    value={String(
                      form.hirerAlias ?? current.draft.hirerAlias ?? "",
                    )}
                    onChange={(e) => setField("hirerAlias", e.target.value)}
                  />
                </label>
                <label>
                  Work description
                  <input
                    value={String(
                      form.workLabel ?? current.draft.workLabel ?? "",
                    )}
                    onChange={(e) => setField("workLabel", e.target.value)}
                  />
                </label>
                <label>
                  Start date
                  <input
                    type="date"
                    value={String(
                      form.startDate ?? current.draft.startDate ?? "",
                    )}
                    onChange={(e) => setField("startDate", e.target.value)}
                  />
                </label>
                <label>
                  Whole days
                  <input
                    type="number"
                    min="1"
                    max="30"
                    value={String(
                      form.plannedDays ?? current.draft.plannedDays ?? "",
                    )}
                    onChange={(e) =>
                      setField("plannedDays", Number(e.target.value))
                    }
                  />
                </label>
                <label>
                  Daily rate (₹)
                  <input
                    type="number"
                    min="1"
                    step="0.01"
                    value={
                      form.dailyRatePaise !== undefined
                        ? form.dailyRatePaise / 100
                        : current.draft.dailyRatePaise !== undefined
                          ? current.draft.dailyRatePaise / 100
                          : ""
                    }
                    onChange={(e) =>
                      setField(
                        "dailyRatePaise",
                        Math.round(Number(e.target.value) * 100),
                      )
                    }
                  />
                </label>
                <label>
                  Proposed advance (₹)
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={
                      form.proposedAdvancePaise !== undefined
                        ? form.proposedAdvancePaise / 100
                        : ""
                    }
                    onChange={(e) =>
                      setField(
                        "proposedAdvancePaise",
                        Math.round(Number(e.target.value) * 100),
                      )
                    }
                  />
                </label>
                <label>
                  Payment due date
                  <input
                    type="date"
                    value={String(form.paymentDueDate ?? "")}
                    onChange={(e) => setField("paymentDueDate", e.target.value)}
                  />
                </label>
              </div>
              <button onClick={submitTerms} disabled={busy}>
                {busy ? "Preparing read-back…" : "Review these terms"}
              </button>
            </div>
          )}
          {current.stage === "READBACK" && terms && (
            <div className="product-card readback-card">
              <h2>
                Version {current.revisions.at(-1)?.revisionNo} · complete term
                read-back
              </h2>
              <p>{readbackText(terms, current.locale)}</p>
              <dl className="term-summary">
                <div>
                  <dt>Daily rate</dt>
                  <dd>{money(terms.dailyRatePaise)} / day</dd>
                </div>
                <div>
                  <dt>Planned total</dt>
                  <dd>{total}</dd>
                </div>
                <div>
                  <dt>Advance</dt>
                  <dd>
                    {money(terms.proposedAdvancePaise)} proposed · not received
                  </dd>
                </div>
                <div>
                  <dt>Payment due</dt>
                  <dd>{terms.paymentDueDate}</dd>
                </div>
              </dl>
              <p className="privacy-note">
                The planned total assumes every planned day is worked. It is not
                a payment balance. If you choose spoken read-back, Sarvam
                receives this text to generate speech; Zubaan does not store the
                audio.
              </p>
              <div className="product-actions">
                <button
                  className="secondary"
                  onClick={() => void speakReadback()}
                >
                  Play spoken read-back
                </button>
                <button
                  onClick={() => {
                    const r = controller.confirmReadback(
                      ttsPlayed ? "TTS" : "TEXT",
                    );
                    if (!r.ok)
                      setError(
                        "The read-back is no longer current. Please review the latest version.",
                      );
                    else setMessage("Review recorded. This is not acceptance.");
                  }}
                >
                  I reviewed these terms
                </button>
              </div>
            </div>
          )}
          {current.stage === "PERSONAL_READY" && (
            <div className="product-card">
              <h2>Keep this on your device?</h2>
              <p>
                No record is saved until you choose. Saving creates a fictional
                personal record in this browser’s local database.
              </p>
              <div className="product-actions">
                <button
                  onClick={() => {
                    controller.confirmPersonal();
                    void save();
                  }}
                  disabled={busy}
                >
                  {busy ? "Saving…" : "Save personal record"}
                </button>
                <button
                  className="secondary"
                  onClick={() => {
                    const reviewed = controller.confirmPersonal();
                    if (!reviewed.ok) {
                      setError(
                        "Review the current terms before inviting another role.",
                      );
                      return;
                    }
                    controller.grantConsent("SHARED_REVIEW");
                    const r = controller.openSharedReview();
                    if (!r.ok)
                      setError(
                        `Shared review could not start (${r.messageKey}). The personal option remains available.`,
                      );
                  }}
                >
                  Invite the other role to review
                </button>
                <button
                  className="text-button"
                  onClick={() => controller.discard()}
                >
                  Discard without saving
                </button>
              </div>
              <p className="privacy-note">
                If the other person does not participate, this personal path is
                still available.
              </p>
            </div>
          )}
          {(current.stage === "REVIEWING" || current.stage === "REPAIRING") && (
            <div className="product-card">
              <h2>
                {current.role === "WORKER" ? "Worker review" : "Hirer review"} ·
                revision {current.revisions.at(-1)?.revisionNo}
              </h2>
              {current.role === "HIRER" && !currentHasSharedConsent && (
                <div className="notice">
                  <p>
                    Only continue if you voluntarily agree to review these
                    fictional terms. This role label does not verify identity.
                  </p>
                  <button
                    onClick={() => controller.grantConsent("SHARED_REVIEW")}
                  >
                    I agree to review this version
                  </button>
                </div>
              )}
              {(current.role === "WORKER" || currentHasSharedConsent) && (
                <>
                  <p>{readbackText(terms!, current.locale)}</p>
                  {!currentHasMicConsent && (
                    <label className="check-label">
                      <input
                        type="checkbox"
                        checked={micConsent}
                        onChange={(e) => setMicConsent(e.target.checked)}
                      />
                      I consent to send this role’s fictional voice response to
                      the configured speech provider for transcription.
                    </label>
                  )}
                  {!controller.hasCurrentReadback() && (
                    <div className="product-actions">
                      <button
                        className="secondary"
                        onClick={() => void speakReadback()}
                      >
                        Play spoken read-back
                      </button>
                      <button
                        onClick={() => {
                          const r = controller.confirmReadback(
                            ttsPlayed ? "TTS" : "TEXT",
                          );
                          if (!r.ok)
                            setError("The read-back is no longer current.");
                          else
                            setMessage(
                              "Review recorded. Next, check the daily amount and unit.",
                            );
                        }}
                      >
                        I reviewed this version
                      </button>
                    </div>
                  )}
                  {!terms ||
                  !current.revisions.length ||
                  !current.currentDigest ||
                  !controller.hasCurrentReadback() ? null : !current.decisions.some(
                      (d) =>
                        d.revisionDigest === current.currentDigest &&
                        d.role === current.role &&
                        d.outcome === "ACCEPT",
                    ) && !controller.hasCurrentCheck() ? (
                    <>
                      {current.stage === "REPAIRING" && (
                        <p role="status">
                          The amount or unit did not match. Read the term card,
                          then try again.
                        </p>
                      )}
                      <div className="review-check">
                        <label htmlFor="rate-check">
                          What is the amount for one full day? Include “per
                          day”.
                        </label>
                        <input
                          id="rate-check"
                          value={answer}
                          onChange={(e) => setAnswer(e.target.value)}
                          placeholder="700 per day"
                        />
                        <div className="review-actions">
                          <button
                            onClick={submitCheck}
                            disabled={!answer.trim()}
                          >
                            Check my understanding
                          </button>
                          <button
                            className="secondary"
                            onClick={() => listen("CHECK")}
                            disabled={!micConsent && !currentHasMicConsent}
                          >
                            Speak my answer
                          </button>
                        </div>
                      </div>
                    </>
                  ) : null}
                  {current.stage === "REVIEWING" &&
                    controller.hasCurrentCheck() &&
                    !current.decisions.some(
                      (d) =>
                        d.revisionDigest === current.currentDigest &&
                        d.role === current.role &&
                        d.outcome === "ACCEPT",
                    ) && (
                      <button onClick={accept}>
                        I accept this exact version
                      </button>
                    )}
                </>
              )}
              <div className="review-stop-actions">
                {current.stage === "REVIEWING" && (
                  <button
                    className="text-button danger-button"
                    onClick={() => {
                      const result = controller.decide("DECLINE");
                      if (!result.ok)
                        setError("The review could not be stopped.");
                    }}
                  >
                    Decline shared review and stop
                  </button>
                )}
                <button
                  className="text-button"
                  onClick={() => controller.discard()}
                >
                  Cancel and discard this unsaved conversation
                </button>
              </div>
            </div>
          )}
          {current.stage.includes("SAVED") && (
            <div className="product-card">
              <p role="status">
                Saved in this browser only. Open My agreements to review it.
              </p>
              <a
                className="button-link"
                href={`/app/records/${encodeURIComponent(current.recordId)}`}
              >
                View saved record
              </a>
            </div>
          )}
          {current.stage === "ONE_ACCEPTED" && (
            <div className="product-card">
              <h2>Next: hand over for a separate review</h2>
              <p>
                Only the current revision is awaiting the other role. Earlier
                decisions do not transfer when terms change.
              </p>
              <div className="button-row">
                <button
                  onClick={() => {
                    const result = controller.handover("HIRER");
                    if (!result.ok)
                      setError("The other role can review after a handover.");
                    else {
                      setMessage("");
                      setMicConsent(false);
                    }
                  }}
                >
                  Hand over to hirer on this phone
                </button>
                <button
                  className="secondary"
                  onClick={() => setHandoffOpen(true)}
                >
                  📱 Show QR to Hirer&apos;s Phone
                </button>
              </div>
            </div>
          )}
          {current.stage === "BOTH_ACCEPTED" && (
            <div className="product-card">
              <h2>
                Both roles reviewed revision{" "}
                {current.revisions.at(-1)?.revisionNo}
              </h2>
              <p>
                These are role actions on a shared device. Save only if you
                choose to keep the record in this browser.
              </p>
              <div className="button-row">
                {current.role === "HIRER" ? (
                  <button onClick={() => controller.returnToWorkerForSave()}>
                    Return to worker for final save choice
                  </button>
                ) : (
                  <button onClick={save} disabled={busy}>
                    {busy ? "Saving…" : "Worker: save shared record"}
                  </button>
                )}
                <button
                  className="secondary"
                  onClick={() => setHandoffOpen(true)}
                >
                  📱 Share Verified QR & WhatsApp with Hirer
                </button>
              </div>
            </div>
          )}
          {terms && terms.proposedAdvancePaise > 0 && (
            <UpiIntentCard
              workerAlias={terms.workerAlias}
              proposedAdvancePaise={terms.proposedAdvancePaise}
              workLabel={terms.workLabel}
            />
          )}
          {current.stage === "DECLINED" && (
            <div className="product-card">
              <h2>No record was saved</h2>
              <p>
                Shared review has stopped. If the worker wants a personal copy,
                start a fresh worker-only review. Shared decisions and history
                will not be carried into it.
              </p>
              <button
                onClick={() => {
                  const result = controller.forkPersonalAfterDecline();
                  if (!result.ok) {
                    setError("A fresh personal copy could not be started.");
                    return;
                  }
                  setForm({ ...(controller.snapshot()?.draft ?? {}) });
                  setPhraseSource("MANUAL");
                  setMessage(
                    "A fresh worker-only draft is ready. Review these terms again before saving; shared history was not copied.",
                  );
                }}
              >
                Return to worker and start a personal copy
              </button>
              <a className="button-link secondary" href="/app">
                Leave without saving
              </a>
            </div>
          )}
          {current.stage === "DISCARDED" && (
            <div className="product-card">
              <h2>Nothing was saved</h2>
              <p>This conversation has been discarded.</p>
              <a className="button-link" href="/app">
                Return to workspace
              </a>
            </div>
          )}
          {current.stage === "ONE_ACCEPTED" && terms && (
            <div className="product-card">
              <h2>Propose a change</h2>
              <p>
                A change creates a new revision and requires fresh checks and
                decisions.
              </p>
              <label htmlFor="new-due-date">New payment due date</label>
              <input
                id="new-due-date"
                type="date"
                value={String(form.paymentDueDate ?? terms.paymentDueDate)}
                onChange={(e) => setField("paymentDueDate", e.target.value)}
              />
              <button
                className="secondary"
                onClick={() => {
                  if (form.paymentDueDate === terms.paymentDueDate) {
                    setError(
                      "Choose a different date to create a new revision.",
                    );
                    return;
                  }
                  const r = controller.submitManual(
                    "paymentDueDate",
                    form.paymentDueDate,
                  );
                  if (!r.ok) {
                    setError("The date could not be applied.");
                    return;
                  }
                  setBusy(true);
                  void controller.prepare().then((result) => {
                    setBusy(false);
                    if (!result.ok) setError("The changed terms are invalid.");
                    else
                      setMessage(
                        "New revision created. Both old approvals remain attached to the prior version and do not carry forward.",
                      );
                  });
                }}
              >
                Review revised date
              </button>
            </div>
          )}
        </div>
        <details className="terms-sidebar" open>
          <summary>
            <span>
              <Icon name="book" size={18} /> Terms at a glance
            </span>
            <span className="terms-sidebar-actions">
              <button
                type="button"
                className="glossary-pill-btn"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setGlossaryOpen(true);
                }}
                title="Vernacular Terms Glossary"
              >
                📚 शब्दावली
              </button>
              <span className="terms-source-chip">
                {phraseSource.replace("_", " ")}
              </span>
            </span>
          </summary>
          {previewHasValues ? (
            <dl className="live-terms-list">
              {previewTerms.workLabel && (
                <div>
                  <dt>Work</dt>
                  <dd>{previewTerms.workLabel}</dd>
                </div>
              )}
              {previewTerms.plannedDays !== undefined && (
                <div>
                  <dt>Planned days</dt>
                  <dd>{previewTerms.plannedDays}</dd>
                </div>
              )}
              {previewTerms.dailyRatePaise !== undefined && (
                <div>
                  <dt>Rate per day</dt>
                  <dd>{money(previewTerms.dailyRatePaise)}</dd>
                </div>
              )}
              {previewTotal && (
                <div className="live-total">
                  <dt>Planned total</dt>
                  <dd>{previewTotal}</dd>
                </div>
              )}
              {previewTerms.proposedAdvancePaise !== undefined && (
                <div>
                  <dt>Advance</dt>
                  <dd>
                    {money(previewTerms.proposedAdvancePaise)} proposed · not
                    received
                  </dd>
                </div>
              )}
              {previewTerms.startDate && (
                <div>
                  <dt>Starts</dt>
                  <dd>{previewTerms.startDate}</dd>
                </div>
              )}
              {previewTerms.paymentDueDate && (
                <div>
                  <dt>Payment due</dt>
                  <dd>{previewTerms.paymentDueDate}</dd>
                </div>
              )}
            </dl>
          ) : (
            <p className="empty-terms-preview">
              The terms you enter will appear here. Missing details stay visible
              until you confirm them.
            </p>
          )}
          <ol aria-label="Agreement progress" className="agreement-progress">
            {["Proposal", "Read-back", "Role review", "Save choice"].map(
              (label, index) => (
                <li
                  aria-current={progressStep === index + 1 ? "step" : undefined}
                  className={
                    progressStep >= index + 1 ? "is-complete" : undefined
                  }
                  key={label}
                >
                  <span>
                    {progressStep > index + 1 ? (
                      <Icon name="check" size={13} />
                    ) : (
                      index + 1
                    )}
                  </span>
                  {label}
                </li>
              ),
            )}
          </ol>
          <p className="terms-sidebar-note">
            Fictional information only. A planned total is not a payment
            balance.
          </p>
        </details>
      </div>
      {terms && (
        <HandoffModal
          isOpen={handoffOpen}
          onClose={() => setHandoffOpen(false)}
          terms={terms}
          revisionNo={current.revisions.at(-1)?.revisionNo ?? 1}
          proposedBy={current.role}
          revisionDigest={current.currentDigest ?? undefined}
        />
      )}
      <VernacularExplainerModal
        isOpen={glossaryOpen}
        onClose={() => setGlossaryOpen(false)}
      />
      {disputeModalOpen && (
        <DisputeSimulatorModal
          onClose={() => setDisputeModalOpen(false)}
          onApplyPreset={(presetPhrase) => {
            submitPhrase(presetPhrase, "SAMPLE");
          }}
        />
      )}
    </section>
  );
}

export function Records({ repo }: { repo: ReturnType<typeof makeRepository> }) {
  const [records, setRecords] = useState<RecordAggregate[]>([]);
  const [error, setError] = useState("");
  useEffect(() => {
    let live = true;
    void repo
      .open()
      .then(() => repo.list())
      .then((result) => {
        if (!live) return;
        if (result.ok) setRecords(result.value);
        else setError("Saved records could not be loaded from this browser.");
      });
    return () => {
      live = false;
    };
  }, [repo]);
  return (
    <section className="product-page">
      <p className="eyebrow">Local records</p>
      <h1>My agreements</h1>
      <p className="lead">
        Only records saved in this browser appear here. They are not backed up
        or synced.
      </p>
      {error && <p role="alert">{error}</p>}
      {records.length === 0 ? (
        <div className="product-card">
          <h2>No saved agreements yet</h2>
          <p>
            Try the fictional demo or start a typed agreement. You choose
            whether to save.
          </p>
          <a className="button-link" href="/app/new">
            Start a work agreement
          </a>
        </div>
      ) : (
        <div className="record-list">
          {records.map((record) => {
            const version = record.revisions.find(
              (revision) => revision.revisionId === record.currentRevisionId,
            );
            return (
              <a
                className="product-card record-row"
                key={record.recordId}
                href={`/app/records/${encodeURIComponent(record.recordId)}`}
              >
                <span className="eyebrow">
                  {record.path === "SHARED"
                    ? "Shared role review"
                    : "Personal record"}{" "}
                  · {version?.revisionNo ?? record.revisions.length} version(s)
                </span>
                <h2>
                  {version?.terms.workLabel ?? "Work record"} ·{" "}
                  {version?.terms.workerAlias ?? "Worker"}
                </h2>
                <p>
                  {version?.terms.startDate} · {version?.terms.plannedDays} days
                  · {version ? money(version.terms.dailyRatePaise) : ""} / day
                </p>
              </a>
            );
          })}
        </div>
      )}
    </section>
  );
}

export function RecordDetail({
  repo,
  id,
}: {
  repo: ReturnType<typeof makeRepository>;
  id: string;
}) {
  const [record, setRecord] = useState<RecordAggregate | null>(null);
  const [status, setStatus] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [handoffOpen, setHandoffOpen] = useState(false);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  useEffect(() => {
    let live = true;
    void repo
      .open()
      .then(() => repo.get(id))
      .then((result) => {
        if (!live) return;
        if (result.ok && result.value) setRecord(result.value);
        else if (result.ok) setStatus("Record not found in this browser.");
        else setStatus("The record could not be verified in local storage.");
      });
    return () => {
      live = false;
    };
  }, [id, repo]);
  const download = async () => {
    if (!record) return;
    const output = await makeExport(record, now);
    if (!output.ok) {
      setStatus("Export could not be created.");
      return;
    }
    const text = toDownloadText(output.value);
    const verification = await verifyExport(text, output.value.snapshotDigest);
    if (
      !verification.ok ||
      !verification.value.selfConsistent ||
      !verification.value.matchesExpectedDigest
    ) {
      setStatus("Export verification failed; no download was created.");
      return;
    }
    const url = URL.createObjectURL(
      new Blob([text], { type: "application/json" }),
    );
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `zubaan-${record.recordId}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    setStatus(
      "Export created and its snapshot digest verified in this browser.",
    );
  };
  const removeRecord = async () => {
    if (!record || deleting) return;
    const confirmed = window.confirm(
      "Remove this record from this browser? This cannot be undone. Export it first if you need a copy.",
    );
    if (!confirmed) return;

    setDeleting(true);
    setStatus("");
    const control = await repo.readControl();
    if (!control.ok) {
      setStatus("The record could not be removed from this browser.");
      setDeleting(false);
      return;
    }
    const result = await repo.delete(
      record.recordId,
      record.storageVersion,
      control.value.epoch,
    );
    if (!result.ok) {
      setStatus(
        result.code === "CONFLICT"
          ? "This record changed in another tab. Reload it before removing it."
          : "The record could not be removed from this browser.",
      );
      setDeleting(false);
      return;
    }
    window.location.assign("/app/records?deleted=1");
  };
  if (!record)
    return (
      <section className="product-page">
        <a className="button-link secondary" href="/app/records">
          ← My agreements
        </a>
        <h1>{status || "Loading saved record…"}</h1>
        {status && <p role="alert">{status}</p>}
      </section>
    );
  const terms = record.revisions.find(
    (revision) => revision.revisionId === record.currentRevisionId,
  )?.terms;
  return (
    <section className="product-page">
      <a className="button-link secondary" href="/app/records">
        ← My agreements
      </a>
      <p className="eyebrow">
        {record.path === "SHARED"
          ? "Shared fictional record"
          : "Personal fictional record"}{" "}
        · {record.storageVersion ? `saved v${record.storageVersion}` : "local"}
      </p>
      <h1>
        {terms?.workLabel ?? "Work record"} for {terms?.workerAlias ?? "Worker"}
      </h1>
      <p className="lead">
        This is a locally stored account of role actions. It does not prove
        identity, payment, legal enforceability, or that work occurred.
      </p>
      {terms && (
        <div className="product-card">
          <dl className="term-summary">
            <div>
              <dt>Hirer</dt>
              <dd>{terms.hirerAlias}</dd>
            </div>
            <div>
              <dt>Work</dt>
              <dd>{terms.workLabel}</dd>
            </div>
            <div>
              <dt>Schedule</dt>
              <dd>
                {terms.plannedDays} days from {terms.startDate}
              </dd>
            </div>
            <div>
              <dt>Rate</dt>
              <dd>{money(terms.dailyRatePaise)} / day</dd>
            </div>
            <div>
              <dt>Planned total</dt>
              <dd>{money(terms.dailyRatePaise * terms.plannedDays)}</dd>
            </div>
            <div>
              <dt>Proposed advance</dt>
              <dd>
                {money(terms.proposedAdvancePaise)} · not a payment received
              </dd>
            </div>
            <div>
              <dt>Payment due</dt>
              <dd>{terms.paymentDueDate}</dd>
            </div>
          </dl>
        </div>
      )}
      {terms && terms.proposedAdvancePaise > 0 && (
        <UpiIntentCard
          workerAlias={terms.workerAlias}
          proposedAdvancePaise={terms.proposedAdvancePaise}
          workLabel={terms.workLabel}
        />
      )}
      <div className="product-card">
        <h2>Revision history</h2>
        {record.revisions.map((revision) => (
          <article className="revision-row" key={revision.revisionId}>
            <strong>
              Version {revision.revisionNo} · proposed by {revision.proposedBy}
            </strong>
            <p>
              {revision.changedFields.length
                ? revision.changedFields.join(", ")
                : "Initial terms"}
            </p>
            <code>{revision.digest}</code>
            <small>
              {record.decisions
                .filter(
                  (decision) =>
                    decision.revisionDigest === revision.digest &&
                    decision.outcome === "ACCEPT",
                )
                .map((decision) => decision.role)
                .join(" + ") || "No current role confirmations"}
            </small>
          </article>
        ))}
      </div>
      <div className="product-actions">
        <button className="primary" onClick={() => setHandoffOpen(true)}>
          📱 Show QR & WhatsApp to Worker / Hirer
        </button>
        <button onClick={() => void download()}>
          Export and verify record
        </button>
        <button
          className="secondary"
          onClick={() => void removeRecord()}
          disabled={deleting}
        >
          {deleting ? "Removing…" : "Delete this local record"}
        </button>
        <button className="secondary" onClick={() => setGlossaryOpen(true)}>
          📚 शब्दावली (Glossary)
        </button>
        <a className="button-link secondary" href="/app/settings">
          Settings
        </a>
      </div>
      {status && <p role="status">{status}</p>}
      {terms && (
        <HandoffModal
          isOpen={handoffOpen}
          onClose={() => setHandoffOpen(false)}
          terms={terms}
          revisionNo={
            record.revisions.find(
              (r) => r.revisionId === record.currentRevisionId,
            )?.revisionNo ?? 1
          }
          proposedBy={
            record.revisions.find(
              (r) => r.revisionId === record.currentRevisionId,
            )?.proposedBy ?? "HIRER"
          }
          revisionDigest={
            record.revisions.find(
              (r) => r.revisionId === record.currentRevisionId,
            )?.digest
          }
        />
      )}
      <VernacularExplainerModal
        isOpen={glossaryOpen}
        onClose={() => setGlossaryOpen(false)}
      />
    </section>
  );
}

export function Settings({
  onVoice,
  repo,
}: {
  onVoice: () => void;
  repo: ReturnType<typeof makeRepository>;
}) {
  const [alias, setAlias] = useState(
    () => localStorage.getItem("zubaan-profile-v1") ?? "",
  );
  const [locale, setLocale] = useState(
    () => localStorage.getItem("zubaan-locale-v1") ?? "hi-IN",
  );
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      localStorage.getItem("zubaan-motion-v1") === "reduce" ||
      matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [fontScale, setFontScale] = useState<"standard" | "large" | "largest">(
    () => {
      const saved = localStorage.getItem("zubaan-font-scale-v1");
      return saved === "large" || saved === "largest" ? saved : "standard";
    },
  );
  const [status, setStatus] = useState(() =>
    new URLSearchParams(window.location.search).get("reset") === "done"
      ? "Local records and preferences were cleared from this browser."
      : "",
  );
  useEffect(() => {
    document.documentElement.dataset.motion = reducedMotion ? "reduce" : "full";
  }, [reducedMotion]);
  useEffect(() => {
    document.documentElement.dataset.fontScale = fontScale;
  }, [fontScale]);
  return (
    <section className="product-page">
      <p className="eyebrow">Local preferences</p>
      <h1>Settings</h1>
      <p className="lead">
        Preferences are saved on this device only. They do not create an
        account, prove identity, or grant recording/sharing consent.
      </p>
      <div className="product-card settings-form">
        <label htmlFor="alias">
          Display alias (optional)
          <input
            id="alias"
            maxLength={60}
            value={alias}
            onChange={(e) => setAlias(e.target.value)}
          />
        </label>
        <label htmlFor="pref-locale">
          Preferred language
          <select
            id="pref-locale"
            value={locale}
            onChange={(e) => setLocale(e.target.value)}
          >
            <option value="hi-IN">हिन्दी</option>
            <option value="en-IN">English</option>
          </select>
        </label>
        <label htmlFor="pref-font-scale">
          Text size
          <select
            id="pref-font-scale"
            value={fontScale}
            onChange={(event) =>
              setFontScale(event.target.value as typeof fontScale)
            }
          >
            <option value="standard">Default</option>
            <option value="large">Larger</option>
            <option value="largest">Largest</option>
          </select>
        </label>
        <label className="check-label">
          <input
            type="checkbox"
            checked={reducedMotion}
            onChange={(e) => setReducedMotion(e.target.checked)}
          />{" "}
          Prefer reduced motion
        </label>
        <button
          onClick={() => {
            localStorage.setItem("zubaan-profile-v1", alias.trim());
            localStorage.setItem("zubaan-locale-v1", locale);
            localStorage.setItem(
              "zubaan-motion-v1",
              reducedMotion ? "reduce" : "full",
            );
            localStorage.setItem("zubaan-font-scale-v1", fontScale);
            setStatus("Preferences saved in this browser.");
          }}
        >
          Save preferences
        </button>
        <button className="secondary" onClick={onVoice}>
          Open voice diagnostics
        </button>
        <a className="button-link secondary" href="/app/voice">
          Open multilingual voice studio
        </a>
        <button
          className="text-button danger-button"
          onClick={() => {
            localStorage.removeItem("zubaan-profile-v1");
            localStorage.removeItem("zubaan-locale-v1");
            localStorage.removeItem("zubaan-motion-v1");
            localStorage.removeItem("zubaan-font-scale-v1");
            setAlias("");
            setLocale("hi-IN");
            setReducedMotion(
              matchMedia("(prefers-reduced-motion: reduce)").matches,
            );
            setFontScale("standard");
            setStatus(
              "Profile preferences were cleared. Saved records and theme choice were not changed.",
            );
          }}
        >
          Clear profile preferences
        </button>
        <button
          className="text-button danger-button"
          onClick={() => {
            if (
              !window.confirm(
                "Delete all Zubaan records and local preferences from this browser? This cannot be undone.",
              )
            )
              return;
            void (async () => {
              const opened = await repo.open();
              if (!opened.ok) {
                setStatus(
                  "Local records could not be opened. Nothing was deleted.",
                );
                return;
              }
              const control = await repo.readControl();
              if (!control.ok) {
                setStatus(
                  "Local records could not be reset. Nothing was deleted.",
                );
                return;
              }
              const reset = await repo.reset(newId());
              if (!reset.ok) {
                setStatus("Local records could not be reset.");
                return;
              }
              for (const key of [
                "zubaan-profile-v1",
                "zubaan-locale-v1",
                "zubaan-motion-v1",
                "zubaan-font-scale-v1",
                "zubaan-theme",
              ])
                localStorage.removeItem(key);
              window.location.assign("/app/settings?reset=done");
            })();
          }}
        >
          Delete local records and reset preferences
        </button>
        {status && <p role="status">{status}</p>}
      </div>
    </section>
  );
}
