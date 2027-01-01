import { getTranslations, setRequestLocale } from 'next-intl/server'
import { RandomWheelClient } from './RandomWheelClient'
import {
  buildLocaleAlternates,
  buildLocalizedUrl,
  buildPageMetadata,
  fetchSeoPagesConfig,
} from '../../../lib/seo'

const BACKEND_URL = process.env.BACKEND_PROXY_TARGET || 'https://api.homeboard.fun'

export const revalidate = 300

async function fetchInitialPublicGames(locale = 'vi') {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), 3000)

  try {
    const langParam = locale === 'en' ? '&lang=en' : ''
    const res = await fetch(`${BACKEND_URL}/api/v1/public/games?limit=50${langParam}`, {
      signal: controller.signal,
      headers: { 'Accept-Language': locale },
      next: { revalidate: 300 },
    })
    if (!res.ok) return []
    const payload = await res.json()
    return Array.isArray(payload?.data?.results)
      ? payload.data.results
      : Array.isArray(payload?.data)
        ? payload.data
        : []
  } catch {
    return []
  } finally {
    clearTimeout(timeoutId)
  }
}

export async function generateMetadata({ params }) {
  const { locale } = await params
  const seoPages = await fetchSeoPagesConfig({ locale })
  const pageUrl = buildLocalizedUrl('/random', locale)

  return buildPageMetadata(
    'random',
    seoPages,
    {
      alternates: buildLocaleAlternates('/random', locale),
      openGraph: {
        url: pageUrl,
      },
    },
    locale,
  )
}

export default async function RandomGameWheelPage({ params }) {
  const { locale } = await params
  setRequestLocale(locale)
  const isEn = locale === 'en'
  const t = await getTranslations({ locale, namespace: 'random' })

  const [seoPages, initialGames] = await Promise.all([
    fetchSeoPagesConfig({ locale }),
    fetchInitialPublicGames(locale),
  ])

  const faqs = [
    { question: t('faqs.q1'), answer: t('faqs.a1') },
    { question: t('faqs.q2'), answer: t('faqs.a2') },
    { question: t('faqs.q3'), answer: t('faqs.a3') },
  ]

  const pageUrl = buildLocalizedUrl('/random', locale)
  const homeUrl = buildLocalizedUrl('/', locale)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: isEn
          ? 'Random Board Game Picker Wheel — BGScore'
          : 'Vòng quay chọn Board Game ngẫu nhiên — BGScore',
        url: pageUrl,
        applicationCategory: 'GameApplication',
        operatingSystem: 'All',
        inLanguage: isEn ? 'en-US' : 'vi-VN',
        description: seoPages.random.description,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: isEn ? 'USD' : 'VND',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Trang chủ', item: homeUrl },
          {
            '@type': 'ListItem',
            position: 2,
            name: isEn ? 'Random Board Game Picker' : 'Vòng quay chọn Board Game',
            item: pageUrl,
          },
        ],
      },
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
      <RandomWheelClient faqs={faqs} initialGames={initialGames} />
    </>
  )
}
