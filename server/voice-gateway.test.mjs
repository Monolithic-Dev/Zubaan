import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const port = 19081 + Math.floor(Math.random() * 1000);
let child;
let providerChild;
const base = `http://127.0.0.1:${port}`;
const providerPort = port + 1001;
const providerBase = `http://127.0.0.1:${providerPort}`;

before(async () => {
  child = spawn(
    process.execPath,
    [fileURLToPath(new URL("./voice-gateway.mjs", import.meta.url))],
    {
      env: {
        ...process.env,
        PORT: String(port),
        DEEPGRAM_API_KEY: "",
        SARVAM_API_KEY: "",
      },
      stdio: "ignore",
    },
  );
  for (let attempt = 0; attempt < 50; attempt += 1) {
    try {
      if ((await fetch(`${base}/healthz`)).ok) return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }
  throw new Error("Voice gateway did not start");
});
after(() => {
  child?.kill();
  providerChild?.kill();
});

test("health reports provider availability without exposing credentials", async () => {
  const response = await fetch(`${base}/healthz`);
  const body = await response.json();
  assert.deepEqual(body, {
    ok: true,
    providers: { deepgram: false, sarvam: false },
  });
  assert.equal(JSON.stringify(body).includes("KEY"), false);
});
test("public capability endpoint reveals configuration state only", async () => {
  const response = await fetch(`${base}/api/voice/capabilities`);
  assert.deepEqual(await response.json(), {
    stt: { "hi-IN": false, "en-IN": false },
    tts: false,
  });
});
test("transcription rejects missing locale and unsupported audio before provider calls", async () => {
  const missingLocale = await fetch(`${base}/api/voice/transcribe`, {
    method: "POST",
    headers: { "content-type": "audio/webm" },
    body: Buffer.from("audio"),
  });
  assert.equal(missingLocale.status, 400);
  const unsupported = await fetch(`${base}/api/voice/transcribe`, {
    method: "POST",
    headers: {
      "content-type": "application/octet-stream",
      "x-voice-locale": "hi-IN",
    },
    body: Buffer.from("audio"),
  });
  assert.equal(unsupported.status, 415);
});
test("unconfigured language provider fails clearly without accepting speech", async () => {
  const response = await fetch(`${base}/api/voice/transcribe`, {
    method: "POST",
    headers: { "content-type": "audio/webm", "x-voice-locale": "hi-IN" },
    body: Buffer.from("audio"),
  });
  assert.equal(response.status, 503);
});
test("synthesis validates text and locale before provider calls", async () => {
  const response = await fetch(`${base}/api/voice/synthesize`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ text: "hello", locale: "fr-FR" }),
  });
  assert.equal(response.status, 400);
});

test("Hindi and English speech plus Sarvam read-back reach their intended providers", async () => {
  providerChild = spawn(
    process.execPath,
    [fileURLToPath(new URL("./voice-gateway.mjs", import.meta.url))],
    {
      env: {
        ...process.env,
        PORT: String(providerPort),
        DEEPGRAM_API_KEY: "deepgram-test-key",
        SARVAM_API_KEY: "sarvam-test-key",
        NODE_OPTIONS: `--import=${pathToFileURL(fileURLToPath(new URL("./mock-providers.mjs", import.meta.url))).href}`,
      },
      stdio: "ignore",
    },
  );
  let ready = false;
  for (let attempt = 0; attempt < 50; attempt += 1) {
    try {
      if ((await fetch(`${providerBase}/healthz`)).ok) {
        ready = true;
        break;
      }
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }
  assert.equal(ready, true);

  const hindi = await fetch(`${providerBase}/api/voice/transcribe`, {
    method: "POST",
    headers: { "content-type": "audio/webm", "x-voice-locale": "hi-IN" },
    body: Buffer.from("fictional hindi audio"),
  });
  assert.deepEqual(await hindi.json(), {
    transcript: "Hindi sample transcript",
    provider: "Sarvam Saaras",
  });

  const english = await fetch(`${providerBase}/api/voice/transcribe`, {
    method: "POST",
    headers: { "content-type": "audio/webm", "x-voice-locale": "en-IN" },
    body: Buffer.from("fictional english audio"),
  });
  assert.deepEqual(await english.json(), {
    transcript: "English sample transcript",
    provider: "Deepgram Nova-3",
  });

  const tts = await fetch(`${providerBase}/api/voice/synthesize`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ text: "नमस्ते", locale: "hi-IN" }),
  });
  assert.equal(tts.status, 200);
  assert.equal(tts.headers.get("content-type"), "audio/mpeg");
  assert.equal((await tts.arrayBuffer()).byteLength, 4);
});
