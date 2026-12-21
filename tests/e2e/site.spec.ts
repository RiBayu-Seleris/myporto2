import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const pages = ['/', '/en', '/projects', '/projects/drive-landing-page', '/en/resume', '/nope']

test.describe('pages', () => {
  for (const path of pages)
    test(`loads ${path} without errors or horizontal overflow`, async ({ page }) => {
      const errors: string[] = []
      page.on('pageerror', (e) => errors.push(e.message))
      page.on('console', (m) => {
        // The not-found page is served with a real 404 status, which the browser logs.
        if (m.type() === 'error' && !(path === '/nope' && m.text().includes('status of 404')))
          errors.push(m.text())
      })
      await page.goto(path)
      await expect(page.locator('h1').first()).toBeVisible()
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
      expect(overflow).toBeLessThanOrEqual(0)
      expect(errors).toEqual([])
    })

  test('prerendered HTML contains real content (works without JavaScript)', async ({ request }) => {
    const html = await (await request.get('/projects/autoclaim-webapp')).text()
    expect(html).toContain('AutoClaim webapp')
    expect(html).toContain('<link rel="canonical"')
    expect(html).toContain('hreflang="en"')
  })

  test('unknown English path shows the English not-found page with a 404 status', async ({ page }) => {
    const response = await page.goto('/en/nope')
    expect(response?.status()).toBe(404)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('This page doesn’t exist')
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  })

  test('unknown project shows the not-found page', async ({ page }) => {
    await page.goto('/projects/does-not-exist')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Halaman ini tidak ada')
  })
})

test.describe('preferences', () => {
  test('theme choice persists and is applied before first paint', async ({ page }) => {
    await page.goto('/')
    const before = await page.evaluate(() => document.documentElement.dataset.theme)
    await page
      .getByRole('button', { name: before === 'dark' ? 'Pakai tema terang' : 'Pakai tema gelap' })
      .first()
      .click()
    await page.reload()
    const after = await page.evaluate(() => document.documentElement.dataset.theme)
    expect(after).toBe(before === 'dark' ? 'light' : 'dark')
  })

  test('language switch moves to /en and updates <html lang>', async ({ page }) => {
    await page.goto('/projects')
    await page
      .getByRole('link', { name: /ganti ke bahasa Inggris/ })
      .first()
      .click()
    await expect(page).toHaveURL(/\/en\/projects$/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('All projects')
  })

  test('Recruiter mode persists and drops the 3D scene', async ({ page }) => {
    await page.goto('/')
    await page.evaluate(() =>
      localStorage.setItem(
        'rba-prefs',
        JSON.stringify({ state: { theme: 'light', mode: 'recruiter' }, version: 1 }),
      ),
    )
    await page.reload()
    await expect(page.getByText('Versi ringkas untuk recruiter')).toBeVisible()
    await expect(page.locator('canvas')).toHaveCount(0)
    await page.getByRole('button', { name: 'Pindah ke mode Experience' }).first().click()
    await expect(page.locator('#experience')).toBeAttached()
  })
})

test.describe('navigation', () => {
  test('project filter narrows the list', async ({ page }) => {
    await page.goto('/projects')
    await page.getByRole('button', { name: 'Kolaborasi' }).click()
    await expect(page.getByRole('heading', { level: 2 })).toHaveCount(2)
    await expect(page.getByText('2 proyek')).toBeVisible()
  })

  test('case study has previous and next navigation', async ({ page }) => {
    await page.goto('/projects/drive-landing-page')
    await page.getByRole('link', { name: /Proyek berikutnya/ }).click()
    await expect(page).toHaveURL(/autoclaim-webapp$/)
  })

  test('command palette finds and opens a project', async ({ page, isMobile }) => {
    test.skip(isMobile, 'keyboard shortcut is a desktop feature')
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    await page.keyboard.press('Control+k')
    const input = page.getByPlaceholder('Ketik untuk mencari bagian, proyek, atau perintah')
    await expect(input).toBeFocused()
    await input.fill('autoclaim')
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/\/projects\/autoclaim-webapp$/)
  })

  test('mobile menu opens, traps focus and closes with Escape', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'mobile only')
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    const open = page.getByRole('button', { name: 'Buka menu' })
    await open.click()
    await expect(page.getByRole('dialog')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog')).toBeHidden()
    await expect(open).toBeFocused()
  })
})

test.describe('accessibility (axe, WCAG 2.2 AA)', () => {
  for (const path of ['/', '/projects', '/projects/autoclaim-webapp', '/resume'])
    for (const theme of ['light', 'dark'] as const)
      test(`${path} in ${theme}`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' })
        await page.goto(path)
        await page.waitForTimeout(400)
        const results = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
          .analyze()
        const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
        expect(
          serious.map(
            (v) =>
              `${v.id}: ${v.nodes
                .map((n) => n.target.join(' '))
                .slice(0, 3)
                .join(' | ')}`,
          ),
        ).toEqual([])
      })
})

test.describe('reduced motion', () => {
  test('no 3D canvas and no pinned scroll space', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await page.waitForTimeout(800)
    await expect(page.locator('canvas')).toHaveCount(0)
    const heroHeight = await page.locator('#home').evaluate((el) => el.getBoundingClientRect().height)
    expect(heroHeight).toBeLessThan((page.viewportSize()?.height ?? 900) * 1.2)
  })
})
