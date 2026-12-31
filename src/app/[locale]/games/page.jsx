import { getTranslations, setRequestLocale } from 'next-intl/server'
import '../../../styles/features/public-hub.css'
import { GamesHubClient } from './GamesHubClient'
import {
  buildLocaleAlternates,
  buildLocalizedUrl,
  buildPageMetadata,
  fetchSeoPagesConfig,
} from '../../../lib/seo'

const BACKEND_URL = process.env.BACKEND_PROXY_TARGET || 'https://api.homeboard.fun'

export const revalidate = 300

export async function generateMetadata({ params }) {
  const { locale } = await params
  const seoPages = await fetchSeoPagesConfig({ locale })
  const pageUrl = buildLocalizedUrl('/games', locale)

  return buildPageMetadata(
    'games',
    seoPages,
    {
      alternates: buildLocaleAlternates('/games', locale),
      openGraph: {
        url: pageUrl,
      },
    },
    locale,
  )
}

function getGameSlug(game) {
  if (game?.slug && typeof game.slug === 'string' && game.slug.trim()) {
    return game.slug.trim()
  }
  if (game?.name) {
    return game.name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
  }
  return String(game?._id || '')
}

async function fetchInitialHubData(locale = 'vi') {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), 3000)

  try {
    const langQuery = locale === 'en' ? '&lang=en' : ''
    const catLangQuery = locale === 'en' ? '?lang=en' : ''
    const headers = { 'Accept-Language': locale }
    const [gamesRes, categoriesRes] = await Promise.all([
      fetch(`${BACKEND_URL}/api/v1/public/games?page=1&limit=12${langQuery}`, {
        signal: controller.signal,
        headers,
        next: { revalidate: 300 },
      }),
      fetch(`${BACKEND_URL}/api/v1/public/categories${catLangQuery}`, {
        signal: controller.signal,
        headers,
        next: { revalidate: 300 },
      }),
    ])

    let games = []
    let totalResults = 0
    let totalPages = 1

    if (gamesRes.ok) {
      const payload = await gamesRes.json()
      const data = payload?.data
      if (Array.isArray(data)) {
        games = data
        totalResults = data.length
      } else if (Array.isArray(data?.results)) {
        games = data.results
        totalResults = typeof data.totalResults === 'number' ? data.totalResults : games.length
        totalPages = typeof data.totalPages === 'number' ? Math.max(1, data.totalPages) : 1
      }
    }

    let categories = []
    if (categoriesRes.ok) {
      const catPayload = await categoriesRes.json()
      categories = Array.isArray(catPayload?.data) ? catPayload.data : []
    }

    return { games, totalResults, totalPages, categories }
  } catch {
    return { games: [], totalResults: 0, totalPages: 1, categories: [] }
  } finally {
    clearTimeout(timeoutId)
  }
}

export default async function PublicGamesPage({ params }) {
  const { locale } = await params
  setRequestLocale(locale)
  const isEn = locale === 'en'
  const t = await getTranslations({ locale, namespace: 'public.gamesHub' })

  const [{ games, totalResults, totalPages, categories }, seoPages] = await Promise.all([
    fetchInitialHubData(locale),
    fetchSeoPagesConfig({ locale }),
  ])

  const faqs = [
    { question: t('faqs.q1'), answer: t('faqs.a1') },
    { question: t('faqs.q2'), answer: t('faqs.a2') },
    { question: t('faqs.q3'), answer: t('faqs.a3') },
  ]

  const pageUrl = buildLocalizedUrl('/games', locale)
  const homeUrl = buildLocalizedUrl('/', locale)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: isEn ? 'Board Game Catalog & Online Score Sheets' : 'Danh sách Board Game & Tính điểm online',
        url: pageUrl,
        inLanguage: isEn ? 'en-US' : 'vi-VN',
        description: seoPages.games.description,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Trang chủ', item: homeUrl },
          { '@type': 'ListItem', position: 2, name: isEn ? 'Board Games' : 'Board Game', item: pageUrl },
        ],
      },
      ...(games.length > 0
        ? [
            {
              '@type': 'ItemList',
              name: isEn ? 'Popular Board Games on BGScore' : 'Danh sách Board Game phổ biến trên BGScore',
              numberOfItems: totalResults || games.length,
              itemListElement: games.map((game, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: game.name,
                url: buildLocalizedUrl(`/games/${encodeURIComponent(getGameSlug(game))}`, locale),
              })),
            },
          ]
        : []),
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GamesHubClient
        initialGames={games}
        initialTotalResults={totalResults}
        initialTotalPages={totalPages}
        initialCategories={categories}
        faqs={faqs}
      />
    </>
  )
}
