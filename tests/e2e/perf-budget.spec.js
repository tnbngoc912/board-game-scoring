import { expect, test } from '@playwright/test'
import { setupAuthenticatedSession, setupPublicApiMocks } from './helpers/mockApi.js'

const CWV_BUDGET = {
  maxLcpMs: 2500, // Google Core Web Vitals "Good" threshold
  maxCls: 0.1, // Google Core Web Vitals "Good" threshold
  maxRenderBlockingCss: 0, // Bắt buộc inlineCss không còn CSS chặn render
}

async function attachPerformanceObservers(page) {
  await page.addInitScript(() => {
    window.__cwv = { lcp: 0, cls: 0, fcp: 0 }

    try {
      new PerformanceObserver((list) => {
        const entries = list.getEntries()
        const last = entries[entries.length - 1]
        if (last) window.__cwv.lcp = Math.round(last.startTime)
      }).observe({ type: 'largest-contentful-paint', buffered: true })
    } catch {}

    try {
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) {
            window.__cwv.cls += entry.value
          }
        }
      }).observe({ type: 'layout-shift', buffered: true })
    } catch {}

    try {
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.name === 'first-contentful-paint') {
            window.__cwv.fcp = Math.round(entry.startTime)
          }
        }
      }).observe({ type: 'paint', buffered: true })
    } catch {}
  })
}

async function collectMetrics(page) {
  await page.waitForTimeout(400)
  return page.evaluate(() => {
    const resources = performance.getEntriesByType('resource')
    const renderBlockingCss = resources.filter(
      (r) => r.initiatorType === 'link' && r.name.includes('.css') && r.renderBlockingStatus === 'blocking'
    )
    const jsBytes = resources
      .filter((r) => r.initiatorType === 'script' || r.name.endsWith('.js'))
      .reduce((sum, r) => sum + (r.transferSize || 0), 0)

    return {
      lcp: window.__cwv?.lcp || 0,
      fcp: window.__cwv?.fcp || 0,
      cls: Number((window.__cwv?.cls || 0).toFixed(4)),
      renderBlockingCss: renderBlockingCss.length,
      jsTransferKb: Number((jsBytes / 1024).toFixed(1)),
    }
  })
}

const ROUTES_TO_AUDIT = [
  { path: '/login', auth: false, readySelector: 'form' },
  { path: '/forgot-password', auth: false, readySelector: 'form' },
  { path: '/', auth: true, readyText: 'Dune: Imperium – Uprising' },
  { path: '/history', auth: true, readyText: 'áp đảo sức mạnh' },
  { path: '/history/m-1', auth: true, readyText: 'Dune: Imperium – Uprising' },
  { path: '/achievements', auth: true, readySelector: '.achievements-screen' },
  { path: '/group-games', auth: true, readyText: 'Dune: Imperium – Uprising' },
  { path: '/account', auth: true, readyText: 'CLB Homefun' },
  { path: '/change-password', auth: true, readySelector: 'form' },
  { path: '/games', auth: false, publicApi: true, readyText: 'Dune: Imperium – Uprising' },
  { path: '/random', auth: false, publicApi: true, readyText: 'Dune: Imperium – Uprising' },
  { path: '/privacy-policy', auth: false, readySelector: '.legal-title' },
  { path: '/terms', auth: false, readySelector: '.legal-title' },
  { path: '/about', auth: false, readySelector: '.legal-title' },
]

test.describe('Core Web Vitals Performance Budget (Production Build, Mobile 390x844)', () => {
  for (const route of ROUTES_TO_AUDIT) {
    test(`${route.path} đạt ngưỡng LCP ≤ ${CWV_BUDGET.maxLcpMs}ms, CLS ≤ ${CWV_BUDGET.maxCls}, Blocking CSS = 0`, async ({
      page,
    }) => {
      await attachPerformanceObservers(page)
      if (route.auth) {
        await setupAuthenticatedSession(page)
      } else if (route.publicApi) {
        await setupPublicApiMocks(page)
      } else {
        await page.addInitScript(() => {
          window.sessionStorage.setItem('bg_splash_shown', 'true')
        })
      }

      await page.goto(route.path, { waitUntil: 'networkidle' })
      if (route.readySelector) {
        await expect(page.locator(route.readySelector).first()).toBeVisible()
      } else if (route.readyText) {
        await expect(page.getByText(route.readyText).first()).toBeVisible()
      }

      const metrics = await collectMetrics(page)
      console.log(
        `[PERF] ${route.path.padEnd(18)} | LCP: ${String(metrics.lcp).padStart(4)}ms | FCP: ${String(metrics.fcp).padStart(4)}ms | CLS: ${metrics.cls.toFixed(4)} | BlockingCSS: ${metrics.renderBlockingCss} | JS: ${metrics.jsTransferKb} kB`
      )

      expect(metrics.lcp, `LCP quá chậm ở ${route.path}`).toBeLessThanOrEqual(CWV_BUDGET.maxLcpMs)
      expect(metrics.cls, `CLS bị nhảy layout ở ${route.path}`).toBeLessThanOrEqual(CWV_BUDGET.maxCls)
      expect(metrics.renderBlockingCss, `Phát hiện CSS render-blocking ở ${route.path}`).toBeLessThanOrEqual(
        CWV_BUDGET.maxRenderBlockingCss
      )
    })
  }
})
