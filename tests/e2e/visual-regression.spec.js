import { expect, test } from '@playwright/test'
import { setupAuthenticatedSession, setupPublicApiMocks } from './helpers/mockApi.js'

async function waitForStableUi(page) {
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(250)
}

test.describe('Visual Regression & Layout Guard (Mobile 390x844)', () => {
  test('Login screen khớp UI chuẩn', async ({ page }) => {
    await page.addInitScript(() => {
      window.sessionStorage.setItem('bg_splash_shown', 'true')
    })
    await page.goto('/login')
    await expect(page.locator('form')).toBeVisible()
    await waitForStableUi(page)

    await expect(page).toHaveScreenshot('login-mobile.png')
  })

  test('Home screen khớp UI chuẩn và không hở khoảng trống trên bottom-nav', async ({ page }) => {
    await setupAuthenticatedSession(page)
    await page.goto('/')
    await expect(page.getByText('Dune: Imperium – Uprising')).toBeVisible()
    await waitForStableUi(page)

    // Guard chống hồi quy lỗi khoảng trống 16px giữa vùng cuộn và bottom-nav
    const layoutMetrics = await page.evaluate(() => {
      const scrollEl = document.querySelector('.home-screen .pull-to-refresh-container')
      const navEl = document.querySelector('.bottom-nav')
      if (!scrollEl || !navEl) return null
      return {
        scrollBottom: Math.round(scrollEl.getBoundingClientRect().bottom),
        navTop: Math.round(navEl.getBoundingClientRect().top),
      }
    })
    expect(layoutMetrics).not.toBeNull()
    expect(layoutMetrics.scrollBottom).toBeGreaterThanOrEqual(layoutMetrics.navTop)

    await expect(page).toHaveScreenshot('home-mobile.png')
  })

  test('History screen khớp UI chuẩn và không hở khoảng trống trên bottom-nav', async ({ page }) => {
    await setupAuthenticatedSession(page)
    await page.goto('/history')
    await expect(page.getByText(/áp đảo sức mạnh/)).toBeVisible()
    await waitForStableUi(page)

    const layoutMetrics = await page.evaluate(() => {
      const scrollEl = document.querySelector('.history-screen .pull-to-refresh-container')
      const navEl = document.querySelector('.bottom-nav')
      if (!scrollEl || !navEl) return null
      return {
        scrollBottom: Math.round(scrollEl.getBoundingClientRect().bottom),
        navTop: Math.round(navEl.getBoundingClientRect().top),
      }
    })
    expect(layoutMetrics).not.toBeNull()
    expect(layoutMetrics.scrollBottom).toBeGreaterThanOrEqual(layoutMetrics.navTop)

    await expect(page).toHaveScreenshot('history-mobile.png')
  })

  test('Achievements screen khớp UI chuẩn', async ({ page }) => {
    await setupAuthenticatedSession(page)
    await page.goto('/achievements')
    await expect(page.locator('.achievements-screen')).toBeVisible()
    await waitForStableUi(page)

    await expect(page).toHaveScreenshot('achievements-mobile.png')
  })

  test('Group Games screen khớp UI chuẩn', async ({ page }) => {
    await setupAuthenticatedSession(page)
    await page.goto('/group-games')
    await expect(page.getByText('Dune: Imperium – Uprising')).toBeVisible()
    await waitForStableUi(page)

    await expect(page).toHaveScreenshot('group-games-mobile.png')
  })

  test('Account screen khớp UI chuẩn', async ({ page }) => {
    await setupAuthenticatedSession(page)
    await page.goto('/account')
    await expect(page.getByText('CLB Homefun')).toBeVisible()
    await waitForStableUi(page)

    await expect(page).toHaveScreenshot('account-mobile.png')
  })

  test('Forgot Password screen khớp UI chuẩn', async ({ page }) => {
    await page.addInitScript(() => {
      window.sessionStorage.setItem('bg_splash_shown', 'true')
    })
    await page.goto('/forgot-password')
    await expect(page.locator('form')).toBeVisible()
    await waitForStableUi(page)

    await expect(page).toHaveScreenshot('forgot-password-mobile.png')
  })

  test('Change Password screen khớp UI chuẩn', async ({ page }) => {
    await setupAuthenticatedSession(page)
    await page.goto('/change-password')
    await expect(page.locator('form')).toBeVisible()
    await waitForStableUi(page)

    await expect(page).toHaveScreenshot('change-password-mobile.png')
  })

  test('History Detail screen (/history/[id]) khớp UI chuẩn', async ({ page }) => {
    await setupAuthenticatedSession(page)
    await page.goto('/history/m-1')
    await expect(page.getByText('Dune: Imperium – Uprising').first()).toBeVisible()
    await waitForStableUi(page)

    await expect(page).toHaveScreenshot('history-detail-mobile.png')
  })

  test('Game Overview screen (/game) khớp UI chuẩn', async ({ page }) => {
    await setupAuthenticatedSession(page)
    await page.goto('/')
    await expect(page.getByText('Dune: Imperium – Uprising')).toBeVisible()
    await page.getByText('Dune: Imperium – Uprising').click()
    await expect(page).toHaveURL(/\/game/)
    await expect(page.getByText('Dune: Imperium – Uprising')).toBeVisible()
    await waitForStableUi(page)

    await expect(page).toHaveScreenshot('game-overview-mobile.png')
  })

  test('Public Games Hub (/games) khớp UI chuẩn và cuộn được độc lập', async ({ page }) => {
    await setupPublicApiMocks(page)
    await page.goto('/games')
    await expect(page.getByText('Dune: Imperium – Uprising')).toBeVisible()
    await waitForStableUi(page)

    const overflowY = await page.evaluate(() => {
      const el = document.querySelector('.public-hub-page')
      return el ? window.getComputedStyle(el).overflowY : null
    })
    expect(overflowY).toBe('auto')

    await expect(page).toHaveScreenshot('games-hub-mobile.png')
  })

  test('Public Game Detail (/games/dune-imperium-uprising) khớp UI chuẩn', async ({ page }) => {
    await setupPublicApiMocks(page)
    await page.goto('/games/dune-imperium-uprising')
    await expect(page.getByRole('heading', { name: 'Dune: Imperium – Uprising', exact: true })).toBeVisible()
    await expect(page.getByText('Cấu trúc bảng điểm mẫu')).toBeVisible()
    await waitForStableUi(page)

    await expect(page).toHaveScreenshot('game-detail-public-mobile.png')
  })

  test('Privacy Policy (/privacy-policy) khớp UI chuẩn và cuộn được độc lập', async ({ page }) => {
    await setupPublicApiMocks(page)
    await page.goto('/privacy-policy')
    await expect(page.getByRole('heading', { name: 'Chính sách bảo mật' })).toBeVisible()
    await waitForStableUi(page)

    const overflowY = await page.evaluate(() => {
      const el = document.querySelector('.legal-page')
      return el ? window.getComputedStyle(el).overflowY : null
    })
    expect(overflowY).toBe('auto')

    await expect(page).toHaveScreenshot('privacy-policy-mobile.png')
  })

  test('Terms (/terms) khớp UI chuẩn', async ({ page }) => {
    await setupPublicApiMocks(page)
    await page.goto('/terms')
    await expect(page.getByRole('heading', { name: 'Điều khoản sử dụng' })).toBeVisible()
    await waitForStableUi(page)

    await expect(page).toHaveScreenshot('terms-mobile.png')
  })

  test('About (/about) khớp UI chuẩn', async ({ page }) => {
    await setupPublicApiMocks(page)
    await page.goto('/about')
    await expect(page.getByRole('heading', { name: 'Giới thiệu BGScore' })).toBeVisible()
    await waitForStableUi(page)

    await expect(page).toHaveScreenshot('about-mobile.png')
  })

  test('Random Game Wheel (/random) khớp UI chuẩn, cuộn độc lập và quay được kết quả', async ({ page }) => {
    await setupPublicApiMocks(page)
    await page.goto('/random')
    await expect(page.getByRole('heading', { name: 'Vòng quay chọn BoardGame ngẫu nhiên' })).toBeVisible()
    await expect(page.getByText('Dune: Imperium – Uprising')).toBeVisible()
    await expect(page.locator('.random-wheel-canvas')).toBeVisible()
    await waitForStableUi(page)

    const overflowY = await page.evaluate(() => {
      const el = document.querySelector('.random-page')
      return el ? window.getComputedStyle(el).overflowY : null
    })
    expect(overflowY).toBe('auto')

    await expect(page).toHaveScreenshot('random-mobile.png')

    const spinBtn = page.getByRole('button', { name: 'Quay ngay!' })
    await expect(spinBtn).toBeEnabled()
    await spinBtn.click()
    await expect(page.locator('.random-result-card')).toBeVisible({ timeout: 8000 })
  })
})
