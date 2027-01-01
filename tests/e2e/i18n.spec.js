import { expect, test } from '@playwright/test'
import { setupAuthenticatedSession, setupPublicApiMocks } from './helpers/mockApi.js'

test.describe('Localization (VI / EN) & Language Switcher E2E', () => {
  test.describe.configure({ mode: 'serial' })

  test('Googlebot truy cập / với Accept-Language: en-US vẫn nhận 200 OK tiếng Việt (bảo vệ SEO)', async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      locale: 'en-US',
      userAgent: 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
      extraHTTPHeaders: { 'Accept-Language': 'en-US,en;q=0.9' },
    })
    const page = await context.newPage()
    await setupPublicApiMocks(page)

    const response = await page.goto('/')
    expect(response?.status()).toBe(200)
    expect(new URL(page.url()).pathname).toBe('/')
    await expect(page.locator('html')).toHaveAttribute('lang', 'vi')
    await expect(page.getByRole('link', { name: 'Đăng nhập' }).first()).toBeVisible()
    await context.close()
  })

  test('Người dùng thật trình duyệt en-US tự nhận /en, đổi sang VI được nhớ bằng cookie và /guides luôn giữ VI', async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      locale: 'en-US',
      extraHTTPHeaders: { 'Accept-Language': 'en-US,en;q=0.9' },
    })
    const page = await context.newPage()
    await setupPublicApiMocks(page)

    // 1. Lần đầu truy cập / với trình duyệt en-US -> tự chuyển sang /en
    await page.goto('/')
    await expect(page).toHaveURL(/\/en$/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.getByRole('link', { name: 'Sign In' }).first()).toBeVisible()

    // 2. Truy cập /guides vẫn giữ nguyên tiếng Việt (không bị redirect sang /en/guides)
    await page.goto('/guides')
    expect(new URL(page.url()).pathname).toBe('/guides')
    await expect(page.locator('html')).toHaveAttribute('lang', 'vi')

    // 3. Chủ động bấm switch sang Tiếng Việt trên /en -> lưu cookie NEXT_LOCALE=vi
    await page.goto('/en')
    await page.getByRole('button', { name: 'Tiếng Việt' }).click()
    await expect(page).toHaveURL(/\/$/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'vi')

    // 4. Mở lại / lần sau (dù trình duyệt vẫn en-US) -> tôn trọng cookie NEXT_LOCALE=vi
    await page.goto('/')
    expect(new URL(page.url()).pathname).toBe('/')
    await expect(page.locator('html')).toHaveAttribute('lang', 'vi')
    await context.close()
  })

  test('Nhớ lựa chọn EN qua cookie NEXT_LOCALE khi mở lại / (PWA) dù trình duyệt cài vi-VN', async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      locale: 'vi-VN',
      extraHTTPHeaders: { 'Accept-Language': 'vi-VN,vi;q=0.9' },
    })
    await context.addCookies([
      { name: 'NEXT_LOCALE', value: 'en', url: 'http://127.0.0.1:3100' },
    ])
    const page = await context.newPage()
    await setupPublicApiMocks(page)

    await page.goto('/')
    await expect(page).toHaveURL(/\/en$/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.getByRole('link', { name: 'Sign In' }).first()).toBeVisible()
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

    // Giữ trạng thái hover lên nút active VI để chắc chắn chữ không bị trùng màu nền trắng
    const activeViBtn = page.getByRole('button', { name: 'Tiếng Việt' })
    await activeViBtn.hover()
    const pillColors = await activeViBtn.evaluate((el) => {
      const style = window.getComputedStyle(el)
      return { color: style.color, backgroundColor: style.backgroundColor }
    })
    expect(pillColors.backgroundColor).toBe('rgb(255, 255, 255)')
    expect(pillColors.color).not.toBe(pillColors.backgroundColor)
    expect(pillColors.color).toBe('rgb(127, 86, 53)')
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

    // 5. Đổi ngôn ngữ từ EN -> VI ở trang Account và kiểm tra PATCH preference + UI khớp box khác
    await page.goto('/en/account')
    await page.getByRole('button', { name: 'Tiếng Việt' }).click()
    await expect(page).toHaveURL(/\/account$/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'vi')
    await expect(page.getByText('CÂU LẠC BỘ / NHÓM CHƠI')).toBeVisible()
    expect(savedLocalePreference).toEqual({ preferred_locale: 'vi' })

    const accountTileMetrics = await page.evaluate(() => {
      const langTile = document.querySelector('.lang-switcher-tile')
      const seasonalTile = document.querySelector('.btn-account-quick-toggle')
      const actionBtn = document.querySelector('.btn-account-action')
      const langTitle = document.querySelector('.lang-switcher-tile-title')
      const langSwitch = langTile?.querySelector('.lang-switcher-compact')
      const seasonalTitle = document.querySelector('.account-quick-toggle-title')
      const seasonalSwitch = seasonalTile?.querySelector('.seasonal-toggle-switch')
      const langRect = langTile?.getBoundingClientRect()
      const seasonalRect = seasonalTile?.getBoundingClientRect()
      const centerY = (el) => {
        const r = el?.getBoundingClientRect()
        return r ? r.top + r.height / 2 : -1
      }
      return {
        langBg: langTile ? window.getComputedStyle(langTile).backgroundColor : null,
        seasonalBg: seasonalTile ? window.getComputedStyle(seasonalTile).backgroundColor : null,
        actionBg: actionBtn ? window.getComputedStyle(actionBtn).backgroundColor : null,
        sameRow: langRect && seasonalRect ? Math.abs(langRect.top - seasonalRect.top) <= 2 : false,
        sameWidth: langRect && seasonalRect ? Math.abs(langRect.width - seasonalRect.width) <= 2 : false,
        sameHeight: langRect && seasonalRect ? Math.abs(langRect.height - seasonalRect.height) <= 2 : false,
        sideBySide: langRect && seasonalRect ? seasonalRect.left > langRect.right : false,
        tileHeight: langRect ? langRect.height : 999,
        langInline: Math.abs(centerY(langTitle) - centerY(langSwitch)) <= 2,
        seasonalInline: Math.abs(centerY(seasonalTitle) - centerY(seasonalSwitch)) <= 2,
        langTitleOverflow: langTitle ? langTitle.scrollWidth > langTitle.clientWidth : true,
        seasonalTitleOverflow: seasonalTitle ? seasonalTitle.scrollWidth > seasonalTitle.clientWidth : true,
      }
    })
    expect(accountTileMetrics.langBg).toBe(accountTileMetrics.actionBg)
    expect(accountTileMetrics.seasonalBg).toBe(accountTileMetrics.actionBg)
    expect(accountTileMetrics.sameRow).toBe(true)
    expect(accountTileMetrics.sameWidth).toBe(true)
    expect(accountTileMetrics.sameHeight).toBe(true)
    expect(accountTileMetrics.sideBySide).toBe(true)
    expect(accountTileMetrics.tileHeight).toBeLessThanOrEqual(52)
    expect(accountTileMetrics.langInline).toBe(true)
    expect(accountTileMetrics.seasonalInline).toBe(true)
    expect(accountTileMetrics.langTitleOverflow).toBe(false)
    expect(accountTileMetrics.seasonalTitleOverflow).toBe(false)
  })
})
