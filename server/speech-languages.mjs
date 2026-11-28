export const speechLanguages = [
  { code: "as-IN", name: "Assamese", stt: "sarvam", tts: false },
  { code: "bn-IN", name: "Bengali", stt: "sarvam", tts: true },
  { code: "brx-IN", name: "Bodo", stt: "sarvam", tts: false },
  { code: "doi-IN", name: "Dogri", stt: "sarvam", tts: false },
  { code: "en-IN", name: "English (India)", stt: "deepgram", tts: true },
  { code: "gu-IN", name: "Gujarati", stt: "sarvam", tts: true },
  { code: "hi-IN", name: "Hindi", stt: "sarvam", tts: true },
  { code: "kn-IN", name: "Kannada", stt: "sarvam", tts: true },
  { code: "kok-IN", name: "Konkani", stt: "sarvam", tts: false },
  { code: "ks-IN", name: "Kashmiri", stt: "sarvam", tts: false },
  { code: "mai-IN", name: "Maithili", stt: "sarvam", tts: false },
  { code: "ml-IN", name: "Malayalam", stt: "sarvam", tts: true },
  { code: "mni-IN", name: "Manipuri", stt: "sarvam", tts: false },
  { code: "mr-IN", name: "Marathi", stt: "sarvam", tts: true },
  { code: "ne-IN", name: "Nepali", stt: "sarvam", tts: false },
  { code: "od-IN", name: "Odia", stt: "sarvam", tts: true },
  { code: "pa-IN", name: "Punjabi", stt: "sarvam", tts: true },
  { code: "sa-IN", name: "Sanskrit", stt: "sarvam", tts: false },
  { code: "sat-IN", name: "Santali", stt: "sarvam", tts: false },
  { code: "sd-IN", name: "Sindhi", stt: "sarvam", tts: false },
  { code: "ta-IN", name: "Tamil", stt: "sarvam", tts: true },
  { code: "te-IN", name: "Telugu", stt: "sarvam", tts: true },
  { code: "ur-IN", name: "Urdu", stt: "sarvam", tts: false },
];

export const sarvamSpeakers = {
  "bn-IN": "rehan",
  "en-IN": "ratan",
  "gu-IN": "priya",
  "hi-IN": "shubh",
  "kn-IN": "shubh",
  "ml-IN": "shubh",
  "mr-IN": "priya",
  "od-IN": "shubh",
  "pa-IN": "mani",
  "ta-IN": "ratan",
  "te-IN": "shubh",
};

export function speechLanguage(code) {
  return speechLanguages.find((language) => language.code === code);
}
