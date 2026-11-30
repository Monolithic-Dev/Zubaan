import { useEffect, useMemo } from "react";
import { AppShell } from "../ui/AppShell";
import { Home } from "../ui/Home";
import { Help } from "../ui/Help";
import { VoicePreflight } from "../ui/VoicePreflight";
import { SpeechStudio } from "../ui/SpeechStudio";
import { VerificationView } from "../ui/VerificationView";
import { PitchDeck } from "../ui/PitchDeck";
import { BrowserAsrAdapter } from "../voice/browserAsr";
import { BrowserTtsAdapter, selectVoice } from "../voice/browserTts";
import { browserRecognitionEnvironment } from "../voice/webSpeechTypes";
import { createPreflightTurnManager } from "../voice/turnManager";
import type { Locale } from "../domain/types";
import {
  AgreementFlow,
  makeRepository,
  RecordDetail,
  Records,
  Settings,
  Workspace,
} from "../ui/Product";

const prompts: Record<Locale, string> = {
  "en-IN":
    "Three days of painting at seven hundred rupees per day. Planned total: two thousand one hundred rupees. Five hundred rupees is a proposed advance, not a payment received.",
  "hi-IN":
    "तीन दिन पेंटिंग का काम, सात सौ रुपये प्रति दिन। तीनों दिन काम होने पर कुल दो हजार एक सौ रुपये। पाँच सौ रुपये का अग्रिम प्रस्ताव है, मिला हुआ भुगतान नहीं।",
};
const fixtures = {
  "P01-L01": "तीन दिन पेंटिंग, सात सौ रुपये रोज़।",
  "P01-L05": "Three days of painting at seven hundred rupees per day.",
  "P01-L09": "Teen din painting, saat sau roz, paanch sau advance.",
};

export function App() {
  const path = window.location.pathname.replace(/\/$/, "") || "/";
  const repo = useMemo(() => makeRepository(), []);
  const manager = useMemo(() => {
    if (path !== "/app/settings/voice") return null;
    const tts = new BrowserTtsAdapter(
      "speechSynthesis" in window ? window.speechSynthesis : null,
    );
    const asr = new BrowserAsrAdapter(browserRecognitionEnvironment());
    return createPreflightTurnManager({
      asr,
      tts,
      newId: () => globalThis.crypto?.randomUUID?.() ?? "unavailable",
      isSecure: () => window.isSecureContext,
      cryptoAvailable: () => !!globalThis.crypto?.randomUUID,
      speechIdle: () => tts.idle(),
      selectedVoice: (locale) => selectVoice(tts.voices(), locale),
      fixtures,
      prompts,
    });
  }, [path]);
  useEffect(() => () => manager?.dispose(), [manager]);

  let content;
  if (path === "/") {
    content = (
      <Home
        onStart={() => window.location.assign("/app")}
        onDemo={() => window.location.assign("/app/new?demo=1")}
        onHelp={() => window.location.assign("/help")}
        onVoice={() => window.location.assign("/app/voice")}
      />
    );
  } else if (path === "/app") {
    content = (
      <Workspace onNew={() => window.location.assign("/app/new")} repo={repo} />
    );
  } else if (path === "/app/new") {
    content = (
      <AgreementFlow
        repo={repo}
        onSaved={(id) =>
          window.location.assign(`/app/records/${encodeURIComponent(id)}`)
        }
      />
    );
  } else if (path === "/app/records") {
    content = <Records repo={repo} />;
  } else if (path.startsWith("/app/records/")) {
    const id = decodeURIComponent(path.slice("/app/records/".length));
    content = <RecordDetail repo={repo} id={id} />;
  } else if (path === "/app/verify" || path.startsWith("/app/verify")) {
    content = (
      <VerificationView
        repo={repo}
        onHome={() => window.location.assign("/app")}
      />
    );
  } else if (path === "/pitch" || path === "/deck" || path === "/app/pitch") {
    content = <PitchDeck />;
  } else if (path === "/app/settings") {
    content = (
      <Settings
        repo={repo}
        onVoice={() => window.location.assign("/app/settings/voice")}
      />
    );
  } else if (path === "/app/settings/voice" && manager) {
    content = (
      <VoicePreflight
        manager={manager}
        prompts={prompts}
        onBack={() => window.location.assign("/app/settings")}
      />
    );
  } else if (path === "/app/voice") {
    content = <SpeechStudio />;
  } else if (path === "/help") {
    content = <Help onBack={() => window.location.assign("/")} />;
  } else {
    content = (
      <section className="product-page">
        <p className="eyebrow">Page not found</p>
        <h1>This page isn’t here.</h1>
        <a className="button-link" href="/app">
          Open workspace
        </a>
      </section>
    );
  }
  return <AppShell>{content}</AppShell>;
}
