import { useState } from "react";
import type { Route } from "./routes";
import { AppShell } from "../ui/AppShell";
import { Home } from "../ui/Home";
import { Help } from "../ui/Help";
import { VoicePreflight } from "../ui/VoicePreflight";
import { BrowserAsrAdapter } from "../voice/browserAsr";
import { BrowserTtsAdapter, selectVoice } from "../voice/browserTts";
import { browserRecognitionEnvironment } from "../voice/webSpeechTypes";
import { createPreflightTurnManager } from "../voice/turnManager";
import type { Locale } from "../domain/types";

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
  const [route, setRoute] = useState<Route>("HOME");
  const [manager, setManager] = useState<ReturnType<
    typeof createPreflightTurnManager
  > | null>(null);
  const enter = () => {
    const tts = new BrowserTtsAdapter(
      "speechSynthesis" in window ? window.speechSynthesis : null,
    );
    const asr = new BrowserAsrAdapter(browserRecognitionEnvironment());
    setManager(
      createPreflightTurnManager({
        asr,
        tts,
        newId: () => globalThis.crypto?.randomUUID?.() ?? "unavailable",
        isSecure: () => window.isSecureContext,
        cryptoAvailable: () => !!globalThis.crypto?.randomUUID,
        speechIdle: () => tts.idle(),
        selectedVoice: (locale) => selectVoice(tts.voices(), locale),
        fixtures,
        prompts,
      }),
    );
    setRoute("PREFLIGHT");
  };
  const leave = () => {
    manager?.dispose();
    setManager(null);
    setRoute("HOME");
  };
  return (
    <AppShell>
      {route === "HOME" ? (
        <Home onPreflight={enter} onHelp={() => setRoute("HELP")} />
      ) : route === "HELP" ? (
        <Help onBack={() => setRoute("HOME")} />
      ) : manager ? (
        <VoicePreflight manager={manager} prompts={prompts} onBack={leave} />
      ) : null}
    </AppShell>
  );
}
