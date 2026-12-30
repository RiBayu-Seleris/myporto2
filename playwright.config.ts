import { defineConfig, devices } from '@playwright/test'

// CHROMIUM_PATH / CHROMIUM_ARGS let the suite run against a system or bundled Chromium
// where Playwright's own browser download is not possible.
const executablePath = process.env.CHROMIUM_PATH
const args = process.env.CHROMIUM_ARGS ? JSON.parse(process.env.CHROMIUM_ARGS) : undefined

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  // Visual baselines are per OS and browser; write missing ones instead of failing on a new machine.
  updateSnapshots: 'missing',
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:4173',
    trace: 'off',
    launchOptions: executablePath ? { executablePath, args } : {},
  },
  webServer: {
    command: 'npx vite preview --port 4173 --strictPort',
    url: 'http://localhost:4173',
    reuseExistingServer: true,
  },
  projects: [
    {
      name: 'desktop',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 }, channel: undefined },
    },
    { name: 'mobile', use: { ...devices['Pixel 7'], channel: undefined } },
  ],
})
