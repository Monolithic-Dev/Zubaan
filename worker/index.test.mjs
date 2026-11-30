import assert from "node:assert/strict";
import test from "node:test";
import worker from "./index.mjs";

const assets = { fetch: async () => new Response("asset", { status: 200 }) };

test("health is keyless and adds security headers", async () => {
  const response = await worker.fetch(
    new Request("https://zubaan.test/healthz"),
    {
      ASSETS: assets,
    },
  );
  assert.equal(response.status, 200);
  assert.equal(await response.text(), "ok\n");
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(
    response.headers.get("permissions-policy"),
    "microphone=(self), camera=(), geolocation=()",
  );
});

test("capabilities expose only configured boolean state", async () => {
  const response = await worker.fetch(
    new Request("https://zubaan.test/api/voice/capabilities"),
    {
      ASSETS: assets,
      SARVAM_API_KEY: "private-sarvam",
      DEEPGRAM_API_KEY: "private-dg",
    },
  );
  const body = await response.json();
  assert.equal(response.status, 200);
  assert.deepEqual(body.stt, { "hi-IN": true, "en-IN": true });
  assert.equal(body.languages.length, 23);
  assert.equal(JSON.stringify(body).includes("private-"), false);
});

test("unsupported speech content type is rejected before provider access", async () => {
  const response = await worker.fetch(
    new Request("https://zubaan.test/api/voice/transcribe", {
      method: "POST",
      headers: {
        "content-type": "application/octet-stream",
        "x-voice-locale": "hi-IN",
      },
      body: new Uint8Array([1, 2, 3]),
    }),
    { ASSETS: assets, SARVAM_API_KEY: "test-key" },
  );
  assert.equal(response.status, 415);
});

test("unconfigured speech returns 503 without an upstream request", async () => {
  const response = await worker.fetch(
    new Request("https://zubaan.test/api/voice/transcribe", {
      method: "POST",
      headers: {
        "content-type": "audio/webm",
        "x-voice-locale": "hi-IN",
      },
      body: new Uint8Array([1, 2, 3]),
    }),
    { ASSETS: assets },
  );
  assert.equal(response.status, 503);
  assert.match((await response.json()).message, /not configured/);
});

test("Hindi transcription routes through Sarvam and returns only the transcript", async () => {
  const originalFetch = globalThis.fetch;
  let providerRequest;
  globalThis.fetch = async (input, init) => {
    providerRequest = { input, init };
    return Response.json({ transcript: "teen din painting" });
  };
  try {
    const response = await worker.fetch(
      new Request("https://zubaan.test/api/voice/transcribe", {
        method: "POST",
        headers: {
          "content-type": "audio/webm;codecs=opus",
          "x-voice-locale": "hi-IN",
          "cf-connecting-ip": "192.0.2.10",
        },
        body: new Uint8Array([1, 2, 3]),
      }),
      { ASSETS: assets, SARVAM_API_KEY: "test-secret" },
    );
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(body.transcript, "teen din painting");
    assert.equal(body.provider, "Sarvam Saaras");
    assert.equal(providerRequest.input, "https://api.sarvam.ai/speech-to-text");
    assert.equal(
      providerRequest.init.headers["api-subscription-key"],
      "test-secret",
    );
    assert.equal(providerRequest.init.body.get("model"), "saaras:v4");
    assert.equal(providerRequest.init.body.get("mode"), "codemix");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("English read-back routes to Sarvam and returns audio", async () => {
  const originalFetch = globalThis.fetch;
  let requestBody;
  globalThis.fetch = async (_input, init) => {
    requestBody = JSON.parse(init.body);
    return new Response(new Uint8Array([1, 2, 3]), {
      status: 200,
      headers: { "content-type": "audio/mpeg" },
    });
  };
  try {
    const response = await worker.fetch(
      new Request("https://zubaan.test/api/voice/synthesize", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "cf-connecting-ip": "192.0.2.11",
        },
        body: JSON.stringify({
          text: "Seven hundred rupees per day.",
          locale: "en-IN",
        }),
      }),
      { ASSETS: assets, SARVAM_API_KEY: "test-secret" },
    );
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("content-type"), "audio/mpeg");
    assert.equal(requestBody.model, "bulbul:v3");
    assert.equal(requestBody.language_code, "en-IN");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("asset requests are served through the asset binding", async () => {
  const response = await worker.fetch(new Request("https://zubaan.test/"), {
    ASSETS: assets,
  });
  assert.equal(response.status, 200);
  assert.equal(await response.text(), "asset");
  assert.equal(
    response.headers
      .get("content-security-policy")
      ?.includes("default-src 'self'"),
    true,
  );
});
