import { setRequestLocale } from 'next-intl/server'
import '../../../../styles/features/public-hub.css'
import { GameDetailClient } from './GameDetailClient'
import {
  buildGameSeoMetadata,
  buildLocaleAlternates,
  buildLocalizedUrl,
  SITE_URL,
} from '../../../../lib/seo'
import { getGameGuideBySlug } from '../../../../data/gameGuides'

const BACKEND_URL = process.env.BACKEND_PROXY_TARGET || 'https://api.homeboard.fun'

export const revalidate = 300

function humanizeSlug(slug = '') {
  return decodeURIComponent(String(slug))
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase())
    .trim()
}

async function fetchPublicGameServer(slug, locale = 'vi') {
  if (!slug) return null

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), 3000)

  try {
    const langSuffix = locale === 'en' ? '?lang=en' : ''
    const res = await fetch(
      `${BACKEND_URL}/api/v1/public/games/${encodeURIComponent(slug)}${langSuffix}`,
      {
        signal: controller.signal,
        headers: { 'Accept-Language': locale },
        next: { revalidate: 300 },
      },
    )

    if (!res.ok) {
      return null
    }

    const payload = await res.json()
    return payload?.data || null
  } catch {
    return null
  } finally {
    clearTimeout(timeoutId)
  }
}

async function fetchRelatedGamesServer(currentSlug, currentGame, locale = 'vi') {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), 3000)

  try {
    const langSuffix = locale === 'en' ? '&lang=en' : ''
    const res = await fetch(`${BACKEND_URL}/api/v1/public/games?page=1&limit=16${langSuffix}`, {
      signal: controller.signal,
      headers: { 'Accept-Language': locale },
      next: { revalidate: 300 },
    })
    if (!res.ok) return []

    const payload = await res.json()
    const rawList = Array.isArray(payload?.data)
      ? payload.data
      : Array.isArray(payload?.data?.results)
        ? payload.data.results
        : []

    const currentCatIds = new Set(
      (Array.isArray(currentGame?.category_ids) ? currentGame.category_ids : [])
        .map((c) => String(typeof c === 'string' ? c : c?._id || c?.name || ''))
        .filter(Boolean),
    )

    const candidates = rawList.filter((item) => {
      if (!item?.name) return false
      if (currentGame?._id && String(item._id) === String(currentGame._id)) return false
      if (item.slug && String(item.slug) === String(currentSlug)) return false
      return true
    })

    candidates.sort((a, b) => {
      const aMatch = (Array.isArray(a.category_ids) ? a.category_ids : []).some((c) =>
        currentCatIds.has(String(typeof c === 'string' ? c : c?._id || c?.name || '')),
      )
      const bMatch = (Array.isArray(b.category_ids) ? b.category_ids : []).some((c) =>
        currentCatIds.has(String(typeof c === 'string' ? c : c?._id || c?.name || '')),
      )
      return Number(bMatch) - Number(aMatch)
    })

    return candidates.slice(0, 4)
  } catch {
    return []
  } finally {
    clearTimeout(timeoutId)
  }
}

export async function generateMetadata({ params }) {
  const { slug, locale } = await params
  const game = await fetchPublicGameServer(slug, locale)

  const displayName = game?.name || humanizeSlug(slug) || 'Board Game'
  const ogImageUrl = `${SITE_URL}/games/${encodeURIComponent(slug)}/opengraph-image`

  const metadata = buildGameSeoMetadata(
    game,
    {
      slug,
      displayName,
      ogImages: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `Board game ${displayName} — HomeBoard`,
        },
      ],
    },
    locale,
  )

  return {
    ...metadata,
    alternates: buildLocaleAlternates(`/games/${encodeURIComponent(slug)}`, locale),
  }
}

function formatPlayersText(min, max, locale = 'vi') {
  const isEn = locale === 'en'
  if (!min && !max) return isEn ? '2 or more players' : '2 người trở lên'
  if (min && max && min !== max) return isEn ? `${min}–${max} players` : `${min}–${max} người`
  return isEn ? `${min || max} players` : `${min || max} người`
}

function formatPlayTimeText(min, max, locale = 'vi') {
  const isEn = locale === 'en'
  if (!min && !max) return isEn ? 'flexible depending on the group' : 'linh hoạt tùy nhóm chơi'
  if (min && max && min !== max) return isEn ? `${min}–${max} minutes` : `${min}–${max} phút`
  return isEn ? `${min || max} minutes` : `${min || max} phút`
}

function buildGameFaqs(game, displayName, locale = 'vi') {
  if (!game) return []
  const isEn = locale === 'en'

  const playersText = formatPlayersText(game.min_players, game.max_players, locale)
  const playTimeText = formatPlayTimeText(game.min_play_time, game.max_play_time, locale)
  const scoreColumns = Array.isArray(game.score_columns) ? game.score_columns : []
  const factions = Array.isArray(game.factions) ? game.factions : []

  let scoringAnswer = isEn
    ? `In ${displayName}, players enter their final total score directly on BGScore for automatic rankings.`
    : `Trong ${displayName}, người chơi nhập tổng điểm cuối ván trực tiếp trên bảng điểm BGScore để tự động xếp hạng.`

  if (game.scoring_type === 'WINNER_ONLY') {
    scoringAnswer = isEn
      ? `${displayName} records only the winning player or faction at the end of the match—no category breakdown required.`
      : `${displayName} chấm kết quả theo người thắng hoặc phe giành chiến thắng cuối ván, không cần cộng nhiều cột điểm lẻ.`
  } else if (scoreColumns.length > 0) {
    const colNames = scoreColumns
      .map((col) => (col?.name ? String(col.name).trim() : ''))
      .filter(Boolean)
    scoringAnswer = isEn
      ? `Final scores in ${displayName} are summed from ${colNames.length} categories: ${colNames.join(', ')}. Enter each category on BGScore for instant tallying.`
      : `Tổng điểm ${displayName} được cộng từ ${colNames.length} mục: ${colNames.join(', ')}. Bạn có thể nhập từng mục trên BGScore để hệ thống tự cộng tổng nhanh.`
  }

  const faqs = [
    {
      question: isEn
        ? `How many players and how long does ${displayName} take?`
        : `${displayName} chơi được mấy người và mất bao lâu?`,
      answer: isEn
        ? `${displayName} supports ${playersText}, with an average play time of ${playTimeText}.`
        : `Board game ${displayName} hỗ trợ ${playersText}, thời lượng trung bình mỗi ván khoảng ${playTimeText}.`,
    },
    {
      question: isEn
        ? `What scoring categories are in ${displayName}?`
        : `Cách tính điểm ${displayName} gồm những mục nào?`,
      answer: scoringAnswer,
    },
  ]

  if (factions.length > 0) {
    const factionNames = factions
      .map((f) => (f?.name ? String(f.name).trim() : ''))
      .filter(Boolean)
    const preview =
      factionNames.length > 10
        ? isEn
          ? `${factionNames.slice(0, 10).join(', ')} and ${factionNames.length - 10} more`
          : `${factionNames.slice(0, 10).join(', ')} và ${factionNames.length - 10} phe khác`
        : factionNames.join(', ')
    faqs.push({
      question: isEn
        ? `Which factions or characters are in ${displayName}?`
        : `${displayName} có những phe phái / nhân vật nào?`,
      answer: isEn
        ? `${displayName} includes ${factions.length} factions / characters on BGScore: ${preview}.`
        : `${displayName} có ${factions.length} phe phái / nhân vật trên BGScore, gồm: ${preview}.`,
    })
  }

  return faqs
}

export function resolveGameFaqs(game, displayName, guide = null, locale = 'vi') {
  if (locale !== 'en' && Array.isArray(guide?.customFaqs) && guide.customFaqs.length > 0) {
    return guide.customFaqs.filter((item) => item?.question && item?.answer)
  }
  return buildGameFaqs(game, displayName, locale)
}

export default async function PublicGameDetailPage({ params }) {
  const { slug, locale } = await params
  setRequestLocale(locale)
  const isEn = locale === 'en'

  const [initialGame, guide] = await Promise.all([
    fetchPublicGameServer(slug, locale),
    isEn ? Promise.resolve(null) : getGameGuideBySlug(slug),
  ])
  const relatedGames = await fetchRelatedGamesServer(slug, initialGame, locale)
  const displayName = initialGame?.name || humanizeSlug(slug) || 'Board Game'
  const canonicalUrl = buildLocalizedUrl(`/games/${encodeURIComponent(slug)}`, locale)
  const homeUrl = buildLocalizedUrl('/', locale)
  const gamesUrl = buildLocalizedUrl('/games', locale)
  const faqs = resolveGameFaqs(initialGame, displayName, guide, locale)
  const categories = Array.isArray(initialGame?.category_ids)
    ? initialGame.category_ids
        .map((cat) => (typeof cat === 'string' ? cat : cat?.name))
        .filter(Boolean)
    : []

  const graph = [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: isEn ? 'Home' : 'Trang chủ',
          item: homeUrl,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: isEn ? 'Board Games' : 'Board Game',
          item: gamesUrl,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: displayName,
          item: canonicalUrl,
        },
      ],
    },
  ]

  if (initialGame) {
    const gameEntity = {
      '@type': 'Game',
      name: displayName,
      url: canonicalUrl,
      inLanguage: isEn ? 'en-US' : 'vi-VN',
      description:
        initialGame.description ||
        (isEn
          ? `${displayName} board game for ${formatPlayersText(initialGame.min_players, initialGame.max_players, locale)}, average play time ${formatPlayTimeText(initialGame.min_play_time, initialGame.max_play_time, locale)}.`
          : `Board game ${displayName} dành cho ${formatPlayersText(initialGame.min_players, initialGame.max_players, locale)}, thời lượng ${formatPlayTimeText(initialGame.min_play_time, initialGame.max_play_time, locale)}.`),
    }
    if (initialGame.thumbnail_url) {
      gameEntity.image = initialGame.thumbnail_url
    }
    if (categories.length > 0) {
      gameEntity.genre = categories
    }
    if (initialGame.min_players || initialGame.max_players) {
      gameEntity.numberOfPlayers = {
        '@type': 'QuantitativeValue',
        ...(initialGame.min_players ? { minValue: initialGame.min_players } : {}),
        ...(initialGame.max_players ? { maxValue: initialGame.max_players } : {}),
      }
    }
    if (guide?.updatedAt) {
      gameEntity.dateModified = guide.updatedAt
    }
    graph.push(gameEntity)
  }

  if (faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    })
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': graph,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GameDetailClient
        slug={slug}
        initialGame={initialGame}
        guide={guide}
        faqs={faqs}
        relatedGames={relatedGames}
      />
    </>
  )
}
