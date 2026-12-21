import { listGuides } from '../data/guides'

const SITE_URL = 'https://www.homeboard.fun'
const BACKEND_URL = process.env.BACKEND_PROXY_TARGET || 'https://api.homeboard.fun'

export const revalidate = 3600

async function fetchPublicGameSitemapItems() {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), 4000)

  try {
    const response = await fetch(`${BACKEND_URL}/api/v1/public/games/sitemap`, {
      signal: controller.signal,
      next: { revalidate: 3600 },
    })

    if (!response.ok) {
      return []
    }

    const payload = await response.json()
    const items = Array.isArray(payload?.data) ? payload.data : []
    return items.filter((item) => item && typeof item.slug === 'string' && item.slug.trim())
  } catch {
    return []
  } finally {
    clearTimeout(timeoutId)
  }
}

export default async function sitemap() {
  const now = new Date()

  const staticRoutes = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/games`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/guides`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/random`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.5,
    },
  ]

  const gameItems = await fetchPublicGameSitemapItems()
  const gameRoutes = gameItems.map((item) => ({
    url: `${SITE_URL}/games/${encodeURIComponent(item.slug.trim())}`,
    lastModified: item.updatedAt ? new Date(item.updatedAt) : now,
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  const guideRoutes = listGuides().map((guide) => ({
    url: `${SITE_URL}/guides/${encodeURIComponent(guide.slug)}`,
    lastModified: guide.updatedAt ? new Date(guide.updatedAt) : now,
    changeFrequency: 'monthly',
    priority: 0.85,
  }))

  return [...staticRoutes, ...guideRoutes, ...gameRoutes]
}
