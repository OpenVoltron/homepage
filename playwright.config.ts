import { defineConfig } from "@playwright/test";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  workers: 2,
  reporter: "list",
  use: {
    baseURL: `http://127.0.0.1:3100${basePath}/`,
    viewport: { width: 1440, height: 1000 },
    colorScheme: "light",
    launchOptions: {
      executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome",
      args: ["--no-sandbox"],
    },
    screenshot: "only-on-failure",
  },
  webServer: {
    command: "python3 scripts/serve.py",
    url: `http://127.0.0.1:3100${basePath}/`,
    reuseExistingServer: false,
    timeout: 20000,
    stdout: "ignore",
    stderr: "ignore",
  },
});
