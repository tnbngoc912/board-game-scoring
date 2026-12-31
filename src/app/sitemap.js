import { listGuides } from '../data/guides'
import { buildLocalizedUrl, LOCALIZED_PUBLIC_ROUTES } from '../lib/seo'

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

function withBilingualAlternates(pathname, entry) {
  const viUrl = buildLocalizedUrl(pathname, 'vi')
  const enUrl = buildLocalizedUrl(pathname, 'en')
  return [
    {
      ...entry,
      url: viUrl,
      alternates: {
        languages: {
          vi: viUrl,
          en: enUrl,
        },
      },
    },
    {
      ...entry,
      url: enUrl,
      alternates: {
        languages: {
          vi: viUrl,
          en: enUrl,
        },
      },
    },
  ]
}

export default async function sitemap() {
  const now = new Date()

  const staticRouteDefs = [
    { path: '/', changeFrequency: 'daily', priority: 1.0 },
    { path: '/games', changeFrequency: 'daily', priority: 0.9 },
    { path: '/guides', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/random', changeFrequency: 'weekly', priority: 0.85 },
    { path: '/about', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/privacy-policy', changeFrequency: 'yearly', priority: 0.5 },
    { path: '/terms', changeFrequency: 'yearly', priority: 0.5 },
  ]

  const staticRoutes = staticRouteDefs.flatMap((def) => {
    const base = {
      lastModified: now,
      changeFrequency: def.changeFrequency,
      priority: def.priority,
    }
    if (LOCALIZED_PUBLIC_ROUTES.includes(def.path)) {
      return withBilingualAlternates(def.path, base)
    }
    return [{ ...base, url: buildLocalizedUrl(def.path, 'vi') }]
  })

  const gameItems = await fetchPublicGameSitemapItems()
  const gameRoutes = gameItems.flatMap((item) => {
    const path = `/games/${encodeURIComponent(item.slug.trim())}`
    return withBilingualAlternates(path, {
      lastModified: item.updatedAt ? new Date(item.updatedAt) : now,
      changeFrequency: 'weekly',
      priority: 0.8,
    })
  })

  // Guides hiện chỉ có nội dung biên tập tiếng Việt -> giữ chỉ mục VI để tránh duplicate/thin content
  const guideRoutes = listGuides().map((guide) => ({
    url: `${SITE_URL}/guides/${encodeURIComponent(guide.slug)}`,
    lastModified: guide.updatedAt ? new Date(guide.updatedAt) : now,
    changeFrequency: 'monthly',
    priority: 0.85,
  }))

  return [...staticRoutes, ...guideRoutes, ...gameRoutes]
}
