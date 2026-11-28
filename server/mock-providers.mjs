import { sarvamSpeakers } from "./speech-languages.mjs";

const nativeFetch = globalThis.fetch;

globalThis.fetch = async (input, init = {}) => {
  const url = new URL(input instanceof Request ? input.url : input);
  const headers = new Headers(init.headers);
  if (url.hostname === "api.deepgram.com") {
    if (headers.get("authorization") !== "Token deepgram-test-key")
      return new Response("unauthorized", { status: 401 });
    return Response.json({
      results: {
        channels: [
          { alternatives: [{ transcript: "English sample transcript" }] },
        ],
      },
    });
  }
  if (url.hostname === "api.sarvam.ai" && url.pathname === "/speech-to-text") {
    if (headers.get("api-subscription-key") !== "sarvam-test-key")
      return new Response("unauthorized", { status: 401 });
    const form = init.body;
    const language =
      form instanceof FormData ? form.get("language_code") : null;
    if (
      !(form instanceof FormData) ||
      form.get("model") !== "saaras:v4" ||
      !["codemix", "transcribe"].includes(form.get("mode")) ||
      !language ||
      form.get("mode") !== (language === "hi-IN" ? "codemix" : "transcribe")
    )
      return new Response("bad request", { status: 400 });
    return Response.json({ transcript: `Sample transcript (${language})` });
  }
  if (
    url.hostname === "api.sarvam.ai" &&
    url.pathname === "/text-to-speech/stream"
  ) {
    if (headers.get("api-subscription-key") !== "sarvam-test-key")
      return new Response("unauthorized", { status: 401 });
    const body = JSON.parse(init.body);
    if (
      body.model !== "bulbul:v3" ||
      body.speaker !== sarvamSpeakers[body.language_code]
    )
      return new Response("bad request", { status: 400 });
    return new Response(new Uint8Array([0x49, 0x44, 0x33, 0x03]), {
      headers: { "content-type": "audio/mpeg" },
    });
  }
  return nativeFetch(input, init);
};
