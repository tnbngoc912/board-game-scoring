import { expect, test } from '@playwright/test'
import { setupAuthenticatedSession, setupPublicApiMocks } from './helpers/mockApi.js'

test.describe('Localization (VI / EN) & Language Switcher E2E', () => {
  test('Truy cập / với Accept-Language: en-US vẫn giữ nguyên tiếng Việt (không redirect SEO)', async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      locale: 'en-US',
      extraHTTPHeaders: { 'Accept-Language': 'en-US,en;q=0.9' },
    })
    const page = await context.newPage()
    await setupPublicApiMocks(page)

    await page.goto('/')
    expect(new URL(page.url()).pathname).toBe('/')
    await expect(page.locator('html')).toHaveAttribute('lang', 'vi')
    await expect(page.getByRole('link', { name: 'Đăng nhập' }).first()).toBeVisible()
    await context.close()
  })

  test('Public Landing /en hiển thị tiếng Anh và switch VI↔EN hoạt động mượt mà', async ({ page }) => {
    await setupPublicApiMocks(page)
    await page.goto('/en')

    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.getByRole('link', { name: 'Sign In' }).first()).toBeVisible()
    await expect(page.getByRole('button', { name: 'English' })).toHaveAttribute('aria-pressed', 'true')

    await page.getByRole('button', { name: 'Tiếng Việt' }).click()
    await expect(page).toHaveURL(/\/$/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'vi')
    await expect(page.getByRole('link', { name: 'Đăng nhập' }).first()).toBeVisible()
  })

  test('Login screen /en/login có Language Switcher trên header và chuyển ngôn ngữ giữ đúng trang', async ({ page }) => {
    await page.addInitScript(() => {
      window.sessionStorage.setItem('bg_splash_shown', 'true')
    })
    await page.goto('/en/login')

    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Forgot password?' })).toBeVisible()

    await page.getByRole('button', { name: 'Tiếng Việt' }).click()
    await expect(page).toHaveURL(/\/login$/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'vi')
    await expect(page.getByRole('heading', { name: 'Đăng nhập' })).toBeVisible()
  })

  test('Các trang công khai tiếng Anh (/en/games, /en/games/[slug], /en/random, /en/about, /en/privacy-policy, /en/terms)', async ({ page }) => {
    await setupPublicApiMocks(page)

    await page.goto('/en/games')
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.getByRole('heading', { name: 'Board Game Catalog & Score Sheets' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Dune: Imperium – Uprising' }).first()).toBeVisible()

    await page.goto('/en/games/dune-imperium-uprising')
    await expect(page.getByRole('heading', { name: 'Dune: Imperium – Uprising', exact: true })).toBeVisible()
    await expect(page.getByText('Score Sheet Structure')).toBeVisible()
    await expect(page.getByText('Quick Play & Scoring Guide for Dune: Imperium – Uprising')).toBeVisible()

    await page.goto('/en/random')
    await expect(page.getByRole('heading', { name: 'Random Board Game Picker Wheel' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Spin Now!' })).toBeEnabled()

    await page.goto('/en/about')
    await expect(page.getByRole('heading', { name: 'About BGScore' })).toBeVisible()

    await page.goto('/en/privacy-policy')
    await expect(page.getByRole('heading', { name: 'Privacy Policy' })).toBeVisible()

    await page.goto('/en/terms')
    await expect(page.getByRole('heading', { name: 'Terms of Service' })).toBeVisible()
  })

  test('Màn hình Account, Achievements, Group Shelf & History Detail tiếng Anh + gửi Accept-Language: en và lưu preference', async ({ page }) => {
    const capturedHeaders = []
    let savedLocalePreference = null

    await setupAuthenticatedSession(page)

    // Theo dõi header Accept-Language và PATCH /users/me/preferences
    await page.route('**/api/v1/**', async (route) => {
      const req = route.request()
      const url = new URL(req.url())
      const acceptLang = req.headers()['accept-language']
      if (acceptLang) {
        capturedHeaders.push({ path: url.pathname, acceptLang })
      }
      if (url.pathname.endsWith('/users/me/preferences') && req.method() === 'PATCH') {
        try {
          savedLocalePreference = req.postDataJSON()
        } catch {
          savedLocalePreference = null
        }
        return route.fulfill({ json: { success: true, data: { preferred_locale: savedLocalePreference?.preferred_locale || 'vi' } } })
      }
      return route.fallback()
    })

    // 1. Account tiếng Anh + kiểm tra row Language Switcher
    await page.goto('/en/account')
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.getByText('CLUB / PLAYGROUP')).toBeVisible()
    await expect(page.getByText('Language', { exact: true })).toBeVisible()
    await expect(page.getByText('Seasonal effects')).toBeVisible()
    expect(capturedHeaders.some((h) => h.acceptLang === 'en')).toBe(true)

    // 2. Achievements tiếng Anh (không dùng ảnh tiếng Việt)
    await page.goto('/en/achievements')
    await expect(page.getByRole('heading', { name: 'Your Achievements' })).toBeVisible()
    await expect(page.getByText('TOTAL PLAYS')).toBeVisible()

    // 3. Group Shelf tiếng Anh
    await page.goto('/en/group-games')
    await expect(page.getByText('Group Shelf')).toBeVisible()
    await expect(page.getByText('4 games on shelf')).toBeVisible()

    // 4. History & Match Detail giữ nguyên prefix /en/history/m-1
    await page.goto('/en/history')
    await expect(page.getByText(/áp đảo sức mạnh/)).toBeVisible()
    await page.getByText(/áp đảo sức mạnh/).click()
    await expect(page).toHaveURL(/\/en\/history\/m-1$/)
    await expect(page.getByText('Score Sheet', { exact: true })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Comments', exact: true })).toBeVisible()

    // 5. Đổi ngôn ngữ từ EN -> VI ở trang Account và kiểm tra PATCH preference
    await page.goto('/en/account')
    await page.getByRole('button', { name: 'Tiếng Việt' }).click()
    await expect(page).toHaveURL(/\/account$/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'vi')
    await expect(page.getByText('CÂU LẠC BỘ / NHÓM CHƠI')).toBeVisible()
    expect(savedLocalePreference).toEqual({ preferred_locale: 'vi' })
  })
})
