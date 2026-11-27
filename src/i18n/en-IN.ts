export const enIN = {
  "voice.unsupported":
    "Speech recognition is unavailable in this browser or context. Use typed or sample input.",
  "voice.permissionDenied":
    "Microphone permission is blocked. Enable it in Chrome or use typed/sample input.",
  "voice.network":
    "The speech service did not respond. Try one shorter phrase, or use text.",
  "voice.noSpeech":
    "No final speech was received. Try one shorter phrase, or use text.",
  "voice.timeout": "The voice service timed out. Use typed or sample input.",
  "voice.ttsUnavailable":
    "Speech output is unavailable in this language. Read the prompt instead.",
  "voice.aborted": "Voice playback was canceled.",
  "voice.invalidState":
    "A voice turn is still active. Finish or cancel it first.",
  "voice.limit": "Keep the probe under 500 characters.",
  "voice.invalidInput": "Enter a short fictional phrase.",
  "voice.noConsent": "Allow microphone or playback explicitly first.",
  "voice.staleTurn": "That voice turn is no longer current.",
  "voice.quarantined":
    "The browser did not release the voice turn. Close or reload the tab if its microphone indicator remains on.",
  "voice.insecure": "Open on localhost or HTTPS to use microphone checks.",
  "voice.cryptoUnavailable":
    "Secure browser IDs are unavailable; voice checks are disabled.",
} as const;
