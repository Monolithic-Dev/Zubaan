import {
  sarvamSpeakers,
  speechLanguage,
  speechLanguages,
} from "../server/speech-languages.mjs";

const MAX_AUDIO_BYTES = 5 * 1024 * 1024;
const MAX_TEXT_CHARS = 500;
const MAX_JSON_BYTES = 16 * 1024;
const MAX_AUDIO_OUTPUT_BYTES = 8 * 1024 * 1024;
const allowedAudioTypes = new Set([
  "audio/webm",
  "audio/mp4",
  "audio/mpeg",
  "audio/wav",
  "audio/ogg",
]);
const rateWindows = new Map();

const securityHeaders = {
  "content-security-policy":
    "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; media-src 'self' blob:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
  "permissions-policy": "microphone=(self), camera=(), geolocation=()",
  "x-content-type-options": "nosniff",
  "referrer-policy": "no-referrer",
  "x-frame-options": "DENY",
};

function respond(
  body,
  status = 200,
  contentType = "application/json; charset=utf-8",
) {
  const headers = new Headers(securityHeaders);
  headers.set("content-type", contentType);
  headers.set("cache-control", "no-store");
  return new Response(body, { status, headers });
}

function json(body, status = 200) {
  return respond(JSON.stringify(body), status);
}

function configured(env, provider) {
  return provider === "sarvam"
    ? Boolean(env.SARVAM_API_KEY)
    : Boolean(env.DEEPGRAM_API_KEY);
}

function overRateLimit(request, route) {
  const client = request.headers.get("cf-connecting-ip") || "unknown";
  const key = `${client}:${route}`;
  const now = Date.now();
  let current = rateWindows.get(key);
  if (!current || now - current.startedAt >= 60_000) {
    current = { startedAt: now, count: 0 };
    rateWindows.set(key, current);
  }
  current.count += 1;
  return current.count > (route === "transcribe" ? 12 : 20);
}

async function readBoundedBody(request, maxBytes) {
  const reader = request.body?.getReader();
  if (!reader) return new Uint8Array();

  const chunks = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        throw Object.assign(new Error("Request is too large."), {
          status: 413,
        });
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const body = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return body;
}

async function handleTranscription(request, env) {
  if (overRateLimit(request, "transcribe")) {
    return json(
      {
        message: "Too many voice requests. Wait a minute before trying again.",
      },
      429,
    );
  }

  const locale = request.headers.get("x-voice-locale");
  const language = speechLanguage(locale);
  if (!language) return json({ message: "Unsupported speech locale." }, 400);

  const contentType = (request.headers.get("content-type") || "")
    .split(";")[0]
    .trim()
    .toLowerCase();
  if (!allowedAudioTypes.has(contentType)) {
    return json({ message: "Unsupported audio format." }, 415);
  }

  const audio = await readBoundedBody(request, MAX_AUDIO_BYTES);
  if (!audio.byteLength) return json({ message: "Audio was empty." }, 400);

  if (!configured(env, language.stt)) {
    return json(
      { message: `Speech recognition is not configured for ${locale}.` },
      503,
    );
  }

  let upstream;
  if (language.stt === "sarvam") {
    const form = new FormData();
    const extension =
      contentType === "audio/mp4"
        ? "m4a"
        : contentType === "audio/wav"
          ? "wav"
          : contentType === "audio/ogg"
            ? "ogg"
            : "webm";
    form.append(
      "file",
      new Blob([audio], { type: contentType }),
      `turn.${extension}`,
    );
    form.append("model", "saaras:v4");
    form.append("language_code", locale);
    form.append("mode", locale === "hi-IN" ? "codemix" : "transcribe");
    upstream = await fetch("https://api.sarvam.ai/speech-to-text", {
      method: "POST",
      headers: { "api-subscription-key": env.SARVAM_API_KEY },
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
        authorization: `Token ${env.DEEPGRAM_API_KEY}`,
        "content-type": contentType,
      },
      body: audio,
      signal: AbortSignal.timeout(30_000),
    });
  }

  if (!upstream.ok) {
    const status =
      upstream.status === 429 ? 429 : upstream.status >= 500 ? 502 : 422;
    return json(
      {
        message:
          "The speech provider could not transcribe this turn. Try again or type your phrase.",
      },
      status,
    );
  }

  const data = await upstream.json();
  const transcript =
    language.stt === "sarvam"
      ? data.transcript
      : data.results?.channels?.[0]?.alternatives?.[0]?.transcript;
  if (typeof transcript !== "string" || !transcript.trim()) {
    return json(
      { message: "No speech was recognized. Try again or type your phrase." },
      422,
    );
  }

  return json({
    transcript: transcript.slice(0, MAX_TEXT_CHARS),
    provider: language.stt === "sarvam" ? "Sarvam Saaras" : "Deepgram Nova-3",
  });
}

async function handleSynthesis(request, env) {
  if (overRateLimit(request, "synthesize")) {
    return json(
      {
        message:
          "Too many read-back requests. Wait a minute before trying again.",
      },
      429,
    );
  }

  const bytes = await readBoundedBody(request, MAX_JSON_BYTES);
  let body;
  try {
    body = JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return json({ message: "Read-back text or locale is invalid." }, 400);
  }
  if (
    typeof body.text !== "string" ||
    !body.text.trim() ||
    body.text.length > MAX_TEXT_CHARS ||
    !speechLanguage(body.locale)?.tts
  ) {
    return json({ message: "Read-back text or locale is invalid." }, 400);
  }
  if (!env.SARVAM_API_KEY) {
    return json({ message: "Sarvam speech playback is not configured." }, 503);
  }

  const upstream = await fetch("https://api.sarvam.ai/text-to-speech/stream", {
    method: "POST",
    headers: {
      "api-subscription-key": env.SARVAM_API_KEY,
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
  });
  if (!upstream.ok) {
    return json(
      {
        message:
          "Sarvam could not synthesize this read-back. Review the visible terms instead.",
      },
      upstream.status === 429 ? 429 : 502,
    );
  }

  const audio = await upstream.arrayBuffer();
  if (!audio.byteLength || audio.byteLength > MAX_AUDIO_OUTPUT_BYTES) {
    return json({ message: "Speech provider returned invalid audio." }, 502);
  }
  return respond(audio, 200, "audio/mpeg");
}

async function handleVoice(request, env, url) {
  if (url.pathname === "/api/voice/capabilities" && request.method === "GET") {
    return json({
      stt: {
        "hi-IN": configured(env, "sarvam"),
        "en-IN": configured(env, "deepgram"),
      },
      tts: configured(env, "sarvam"),
      languages: speechLanguages.map((language) => ({
        code: language.code,
        name: language.name,
        stt: configured(env, language.stt),
        tts: language.tts && configured(env, "sarvam"),
      })),
    });
  }
  if (request.method !== "POST") {
    return json({ message: "Method not allowed." }, 405);
  }
  try {
    if (url.pathname === "/api/voice/transcribe") {
      return await handleTranscription(request, env);
    }
    if (url.pathname === "/api/voice/synthesize") {
      return await handleSynthesis(request, env);
    }
    return json({ message: "Not found." }, 404);
  } catch (error) {
    const status = error?.status || 502;
    return json(
      {
        message:
          status === 413
            ? "The request exceeds the allowed size. Audio must be 5 MB or smaller."
            : "Speech service request failed. Try again or use typed input.",
      },
      status,
    );
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    let response;
    if (url.pathname === "/healthz") {
      response =
        request.method === "GET" || request.method === "HEAD"
          ? new Response(request.method === "HEAD" ? null : "ok\n", {
              status: 200,
              headers: { "content-type": "text/plain; charset=utf-8" },
            })
          : json({ message: "Method not allowed." }, 405);
    } else if (url.pathname.startsWith("/api/voice/")) {
      response = await handleVoice(request, env, url);
    } else if (url.pathname.startsWith("/api/")) {
      response = json({ message: "Not found." }, 404);
    } else {
      response = await env.ASSETS.fetch(request);
    }

    const headers = new Headers(response.headers);
    for (const [name, value] of Object.entries(securityHeaders)) {
      headers.set(name, value);
    }
    if (url.pathname.startsWith("/api/") || url.pathname === "/healthz") {
      headers.set("cache-control", "no-store");
    }
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};
