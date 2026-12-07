import { expect, test } from '@playwright/test'
import { setupPublicApiMocks } from './helpers/mockApi.js'

const VIEWPORTS = [
  { name: 'Tablet', width: 768, height: 1024 },
  { name: 'Desktop', width: 1280, height: 800 },
]

const PUBLIC_ROUTES = [
  { path: '/games', readyText: 'Dune: Imperium – Uprising' },
  { path: '/games/dune-imperium-uprising', readyText: 'Dune: Imperium – Uprising' },
  { path: '/random', readyText: 'Dune: Imperium – Uprising' },
  { path: '/privacy-policy', readyText: 'Chính sách bảo mật' },
  { path: '/terms', readyText: 'Điều khoản sử dụng' },
  { path: '/about', readyText: 'BGScore' },
]

async function waitForStableUi(page) {
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(250)
}

for (const vp of VIEWPORTS) {
  test.describe(`Public Pages Responsive (${vp.name} ${vp.width}x${vp.height})`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } })

    for (const route of PUBLIC_ROUTES) {
      test(`${route.path} không tràn ngang ở ${vp.name}`, async ({ page }) => {
        await page.addInitScript(() => {
          window.sessionStorage.setItem('bg_splash_shown', 'true')
        })
        await setupPublicApiMocks(page)
        await page.goto(route.path)
        await expect(page.getByText(route.readyText).first()).toBeVisible()
        await waitForStableUi(page)

        const overflow = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }))
        expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.innerWidth)

        if (vp.name === 'Desktop' && route.path === '/games') {
          const gridInfo = await page.evaluate(() => {
            const cards = Array.from(document.querySelectorAll('.public-hub-grid .public-game-card'))
            if (cards.length < 2) return null
            const firstTop = Math.round(cards[0].getBoundingClientRect().top)
            const secondTop = Math.round(cards[1].getBoundingClientRect().top)
            return { firstTop, secondTop, cardCount: cards.length }
          })
          expect(gridInfo).not.toBeNull()
          expect(Math.abs(gridInfo.firstTop - gridInfo.secondTop)).toBeLessThanOrEqual(2)
          await expect(page).toHaveScreenshot('games-desktop.png')
        }

        if (vp.name === 'Desktop' && route.path === '/random') {
          await expect(page.locator('.random-wheel-canvas')).toBeVisible()
          await expect(page).toHaveScreenshot('random-desktop.png')
        }
      })
    }
  })
}
