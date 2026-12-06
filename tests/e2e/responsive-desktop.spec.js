import { expect, test } from '@playwright/test'
import { setupAuthenticatedSession, setupPublicApiMocks } from './helpers/mockApi.js'

async function waitForStableUi(page) {
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(250)
}

async function assertNoHorizontalOverflow(page) {
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }))
  expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.innerWidth)
}

const ROUTES = [
  {
    name: 'Public Games Hub (/games)',
    path: '/games',
    auth: 'public',
    ready: (page) => expect(page.getByText('Dune: Imperium – Uprising')).toBeVisible(),
  },
  {
    name: 'Public Game Detail (/games/dune-imperium-uprising)',
    path: '/games/dune-imperium-uprising',
    auth: 'public',
    ready: (page) =>
      expect(
        page.getByRole('heading', { name: 'Dune: Imperium – Uprising', exact: true })
      ).toBeVisible(),
  },
  {
    name: 'Privacy Policy (/privacy-policy)',
    path: '/privacy-policy',
    auth: 'public',
    ready: (page) => expect(page.getByRole('heading', { name: 'Chính sách bảo mật' })).toBeVisible(),
  },
  {
    name: 'Home (/)',
    path: '/',
    auth: 'authenticated',
    ready: (page) => expect(page.getByText('Dune: Imperium – Uprising')).toBeVisible(),
  },
  {
    name: 'History Detail (/history/m-1)',
    path: '/history/m-1',
    auth: 'authenticated',
    ready: (page) => expect(page.getByText('Dune: Imperium – Uprising').first()).toBeVisible(),
  },
  {
    name: 'Login (/login)',
    path: '/login',
    auth: 'guest',
    ready: (page) => expect(page.locator('form')).toBeVisible(),
  },
]

async function preparePage(page, auth) {
  if (auth === 'authenticated') {
    await setupAuthenticatedSession(page)
  } else if (auth === 'public') {
    await setupPublicApiMocks(page)
  } else {
    await page.addInitScript(() => {
      window.sessionStorage.setItem('bg_splash_shown', 'true')
      window.localStorage.setItem('ios_install_prompt_dismissed', 'true')
    })
  }
}

test.describe('Responsive Layout Guard (Tablet 768x1024)', () => {
  test.use({ viewport: { width: 768, height: 1024 } })

  for (const route of ROUTES) {
    test(`${route.name} không tràn ngang trên Tablet`, async ({ page }) => {
      await preparePage(page, route.auth)
      await page.goto(route.path)
      await route.ready(page)
      await waitForStableUi(page)

      await assertNoHorizontalOverflow(page)
    })
  }
})

test.describe('Responsive Layout Guard & Visual Baseline (Desktop 1280x800)', () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  for (const route of ROUTES) {
    test(`${route.name} hiển thị chuẩn trên Desktop`, async ({ page }) => {
      await preparePage(page, route.auth)
      await page.goto(route.path)
      await route.ready(page)
      await waitForStableUi(page)

      await assertNoHorizontalOverflow(page)

      if (route.path === '/games') {
        const gridMetrics = await page.evaluate(() => {
          const grid = document.querySelector('.public-hub-grid')
          const cards = Array.from(document.querySelectorAll('.public-game-card'))
          if (!grid || cards.length < 2) return null
          const computedColumns = window
            .getComputedStyle(grid)
            .gridTemplateColumns.split(' ')
            .filter(Boolean).length
          const firstRect = cards[0].getBoundingClientRect()
          const secondRect = cards[1].getBoundingClientRect()
          return {
            computedColumns,
            firstTop: Math.round(firstRect.top),
            secondTop: Math.round(secondRect.top),
            secondLeft: Math.round(secondRect.left),
            firstRight: Math.round(firstRect.right),
          }
        })

        expect(gridMetrics).not.toBeNull()
        expect(gridMetrics.computedColumns).toBeGreaterThanOrEqual(2)
        expect(Math.abs(gridMetrics.firstTop - gridMetrics.secondTop)).toBeLessThanOrEqual(2)
        expect(gridMetrics.secondLeft).toBeGreaterThanOrEqual(gridMetrics.firstRight - 1)

        await expect(page).toHaveScreenshot('games-desktop.png')
      }

      if (route.path === '/') {
        const navMetrics = await page.evaluate(() => {
          const shell = document.querySelector('.app-shell')
          const nav = document.querySelector('.bottom-nav')
          if (!shell || !nav) return null
          const shellRect = shell.getBoundingClientRect()
          const navRect = nav.getBoundingClientRect()
          return {
            shellLeft: shellRect.left,
            shellRight: shellRect.right,
            shellCenter: shellRect.left + shellRect.width / 2,
            navLeft: navRect.left,
            navRight: navRect.right,
            navCenter: navRect.left + navRect.width / 2,
          }
        })

        expect(navMetrics).not.toBeNull()
        expect(navMetrics.navLeft).toBeGreaterThanOrEqual(navMetrics.shellLeft - 1)
        expect(navMetrics.navRight).toBeLessThanOrEqual(navMetrics.shellRight + 1)
        expect(Math.abs(navMetrics.navCenter - navMetrics.shellCenter)).toBeLessThanOrEqual(2)

        await expect(page).toHaveScreenshot('home-desktop.png')
      }
    })
  }
})
