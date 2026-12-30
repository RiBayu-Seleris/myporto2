import { expect, test } from '@playwright/test'

/**
 * Visual regression: compares screenshots with the baselines in visual.spec.ts-snapshots/.
 * Runs with reduced motion so nothing is mid-animation. Baselines are per browser and operating system;
 * missing ones are written on the first run (see updateSnapshots in playwright.config.ts).
 * After an intended design change, refresh them with `npx playwright test visual --update-snapshots`.
 */
test.use({ reducedMotion: 'reduce' })

const shots = [
  { name: 'home-hero', path: '/', locator: '#home' },
  { name: 'home-expertise', path: '/', locator: '#expertise' },
  { name: 'projects', path: '/projects', locator: 'main' },
  { name: 'resume', path: '/resume', locator: 'main' },
]

for (const theme of ['light', 'dark'] as const)
  for (const shot of shots)
    test(`${shot.name} looks the same in ${theme}`, async ({ page }) => {
      await page.addInitScript(
        (t) =>
          localStorage.setItem(
            'rba-prefs',
            JSON.stringify({ state: { theme: t, mode: 'experience' }, version: 1 }),
          ),
        theme,
      )
      await page.goto(shot.path)
      await page.evaluate(() => document.fonts.ready)
      await expect(page.locator(shot.locator).first()).toHaveScreenshot(`${shot.name}-${theme}.png`, {
        animations: 'disabled',
        maxDiffPixelRatio: 0.01,
      })
    })
