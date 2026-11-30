import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const voiceGatewayTarget =
  process.env.ZUBAAN_VOICE_GATEWAY_URL ?? "http://127.0.0.1:8081";

export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss()],
  server: {
    proxy: { "/api/voice": voiceGatewayTarget },
  },
  test: {
    environment: "node",
    include: ["tests/unit/**/*.test.ts"],
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      thresholds: {
        "src/domain/**/*.ts": { branches: 80 },
        "src/nlp/**/*.ts": { branches: 80 },
      },
    },
  },
});
