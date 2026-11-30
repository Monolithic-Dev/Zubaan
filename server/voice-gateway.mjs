import { createServer } from "node:http";
import {
  sarvamSpeakers,
  speechLanguage,
  speechLanguages,
} from "./speech-languages.mjs";

const port = Number(process.env.ZUBAAN_VOICE_PORT || process.env.PORT || 8081);
const DEEPGRAM_API_KEY = process.env.DEEPGRAM_API_KEY || "";
const SARVAM_API_KEY = process.env.SARVAM_API_KEY || "";
const MAX_AUDIO_BYTES = 5 * 1024 * 1024;
const MAX_TEXT_CHARS = 500;
const allowedTypes = new Set([
  "audio/webm",
  "audio/webm;codecs=opus",
  "audio/mp4",
  "audio/mpeg",
  "audio/wav",
  "audio/ogg",
  "audio/ogg;codecs=opus",
]);
const requestWindows = new Map();
function overRateLimit(req, route) {
  const now = Date.now();
  // Only trust X-Real-IP when reached behind Nginx, which overwrites the header.
  const forwardedAddress =
    process.env.TRUST_PROXY === "true" ? req.headers["x-real-ip"] : undefined;
  const client =
    (typeof forwardedAddress === "string" && forwardedAddress) ||
    req.socket.remoteAddress ||
    "unknown";
  const key = `${client}:${route}`;
  const current = requestWindows.get(key);
  if (!current || now - current.startedAt >= 60_000) {
    requestWindows.set(key, { startedAt: now, count: 1 });
    return false;
  }
  current.count += 1;
  return current.count > (route === "transcribe" ? 12 : 20);
}

function send(res, status, body, type = "application/json; charset=utf-8") {
  res.writeHead(status, {
    "content-type": type,
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
  });
  res.end(type.startsWith("application/json") ? JSON.stringify(body) : body);
}

async function readBody(req, maxBytes) {
  const parts = [];
  let size = 0;
  for await (const part of req) {
    size += part.length;
    if (size > maxBytes)
      throw Object.assign(new Error("Request is too large."), { status: 413 });
    parts.push(part);
  }
  return Buffer.concat(parts);
}

const server = createServer(async (req, res) => {
  if (req.method === "GET" && req.url === "/api/voice/capabilities") {
    return send(res, 200, {
      stt: {
        "hi-IN": Boolean(SARVAM_API_KEY),
        "en-IN": Boolean(DEEPGRAM_API_KEY),
      },
      tts: Boolean(SARVAM_API_KEY),
      languages: speechLanguages.map((language) => ({
        code: language.code,
        name: language.name,
        stt:
          language.stt === "deepgram"
            ? Boolean(DEEPGRAM_API_KEY)
            : Boolean(SARVAM_API_KEY),
        tts: language.tts && Boolean(SARVAM_API_KEY),
      })),
    });
  }
  if (req.method === "GET" && req.url === "/healthz")
    return send(res, 200, {
      ok: true,
      providers: {
        deepgram: Boolean(DEEPGRAM_API_KEY),
        sarvam: Boolean(SARVAM_API_KEY),
      },
    });
  if (req.method !== "POST")
    return send(res, 405, { message: "Method not allowed." });
  try {
    if (req.url === "/api/voice/transcribe") {
      if (overRateLimit(req, "transcribe"))
        return send(res, 429, {
          message:
            "Too many voice requests. Wait a minute before trying again.",
        });
      const locale = req.headers["x-voice-locale"];
      const language = speechLanguage(locale);
      if (!language)
        return send(res, 400, { message: "Unsupported speech locale." });
      const contentType = String(req.headers["content-type"] || "")
        .split(";")[0]
        .toLowerCase();
      if (!allowedTypes.has(contentType))
        return send(res, 415, { message: "Unsupported audio format." });
      const audio = await readBody(req, MAX_AUDIO_BYTES);
      if (!audio.length) return send(res, 400, { message: "Audio was empty." });
      const provider = language.stt;
      if (
        (provider === "sarvam" && !SARVAM_API_KEY) ||
        (provider === "deepgram" && !DEEPGRAM_API_KEY)
      )
        return send(res, 503, {
          message: `Speech recognition is not configured for ${locale}.`,
        });
      let upstream;
      if (provider === "sarvam") {
        const form = new FormData();
        form.append(
          "file",
          new Blob([audio], { type: contentType }),
          contentType === "audio/mp4"
            ? "turn.m4a"
            : contentType === "audio/wav"
              ? "turn.wav"
              : "turn.webm",
        );
        form.append("model", "saaras:v4");
        form.append("language_code", locale);
        form.append("mode", locale === "hi-IN" ? "codemix" : "transcribe");
        upstream = await fetch("https://api.sarvam.ai/speech-to-text", {
          method: "POST",
          headers: { "api-subscription-key": SARVAM_API_KEY },
          body: form,
          signal: AbortSignal.timeout(30_000),
        });
      } else {
        const url = new URL("https://api.deepgram.com/v1/listen");
        url.searchParams.set("model", "nova-3");
        url.searchParams.set("language", locale);
        url.searchParams.set("smart_format", "true");
        url.searchParams.set("mip_opt_out", "true");
        upstream = await fetch(url, {
          method: "POST",
          headers: {
            authorization: `Token ${DEEPGRAM_API_KEY}`,
            "content-type": contentType,
          },
          body: audio,
          signal: AbortSignal.timeout(30_000),
        });
      }
      if (!upstream.ok) {
        const status =
          upstream.status === 429 ? 429 : upstream.status >= 500 ? 502 : 422;
        return send(res, status, {
          message:
            "The speech provider could not transcribe this turn. Try again or type your phrase.",
        });
      }
      const data = await upstream.json();
      const transcript =
        provider === "sarvam"
          ? data.transcript
          : data.results?.channels?.[0]?.alternatives?.[0]?.transcript;
      if (typeof transcript !== "string" || !transcript.trim())
        return send(res, 422, {
          message: "No speech was recognized. Try again or type your phrase.",
        });
      return send(res, 200, {
        transcript: transcript.slice(0, MAX_TEXT_CHARS),
        provider: provider === "sarvam" ? "Sarvam Saaras" : "Deepgram Nova-3",
      });
    }
    if (req.url === "/api/voice/synthesize") {
      if (overRateLimit(req, "synthesize"))
        return send(res, 429, {
          message:
            "Too many read-back requests. Wait a minute before trying again.",
        });
      const body = JSON.parse(
        (await readBody(req, 16 * 1024)).toString("utf8"),
      );
      if (
        typeof body.text !== "string" ||
        !body.text.trim() ||
        body.text.length > MAX_TEXT_CHARS ||
        !speechLanguage(body.locale)?.tts
      )
        return send(res, 400, {
          message: "Read-back text or locale is invalid.",
        });
      if (!SARVAM_API_KEY)
        return send(res, 503, {
          message: "Sarvam speech playback is not configured.",
        });
      const upstream = await fetch(
        "https://api.sarvam.ai/text-to-speech/stream",
        {
          method: "POST",
          headers: {
            "api-subscription-key": SARVAM_API_KEY,
            "content-type": "application/json",
          },
          body: JSON.stringify({
            text: body.text,
            language_code: body.locale,
            model: "bulbul:v3",
            speaker: sarvamSpeakers[body.locale],
            output_audio_codec: "mp3",
          }),
          signal: AbortSignal.timeout(30_000),
        },
      );
      if (!upstream.ok)
        return send(res, upstream.status === 429 ? 429 : 502, {
          message:
            "Sarvam could not synthesize this read-back. Review the visible terms instead.",
        });
      const audio = Buffer.from(await upstream.arrayBuffer());
      if (!audio.length || audio.length > 8 * 1024 * 1024)
        return send(res, 502, {
          message: "Speech provider returned invalid audio.",
        });
      return send(res, 200, audio, "audio/mpeg");
    }
    return send(res, 404, { message: "Not found." });
  } catch (error) {
    const status = error?.status || (error instanceof SyntaxError ? 400 : 502);
    return send(res, status, {
      message:
        status === 413
          ? "Audio must be 5 MB or smaller."
          : "Speech service request failed. Try again or use typed input.",
    });
  }
});

server.listen(port, "0.0.0.0", () =>
  process.stdout.write(`Voice gateway listening on ${port}\n`),
);
for (const signal of ["SIGTERM", "SIGINT"])
  process.on(signal, () => server.close(() => process.exit(0)));
