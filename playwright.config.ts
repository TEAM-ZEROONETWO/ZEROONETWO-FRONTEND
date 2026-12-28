import { defineConfig, devices } from "@playwright/test";

// 개발 서버(3000)와 겹치지 않는 포트를 쓴다.
const PORT = 3100;
const isCI = Boolean(process.env.CI);

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  reporter: isCI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  // 브라우저를 따로 내려받지 않고 설치된 Chrome을 쓴다.
  projects: [{ name: "chrome", use: { ...devices["Desktop Chrome"], channel: "chrome" } }],
  webServer: {
    command: `pnpm build && pnpm start -p ${PORT}`,
    port: PORT,
    timeout: 120_000,
    env: {
      NEXT_PUBLIC_API_BASE_URL: "",
      NEXT_PUBLIC_API_MOCKING: "enabled",
    },
  },
});
