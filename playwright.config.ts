import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  testMatch: "**/*.pw.ts",
  workers: 1,
  timeout: 60000,
  use: {
    actionTimeout: 6000,
    baseURL: "http://127.0.0.1:4197",
    channel: process.env.PW_CHANNEL || "chrome",
    screenshot: "only-on-failure",
    viewport: { width: 1280, height: 800 },
  },
  webServer: {
    command: "npm run dev -- --port 4197 --strictPort",
    url: "http://127.0.0.1:4197",
    reuseExistingServer: false,
  },
});
