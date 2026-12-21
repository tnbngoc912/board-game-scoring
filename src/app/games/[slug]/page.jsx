import '../../../styles/features/public-hub.css'
import { GameDetailClient } from './GameDetailClient'
import { buildGameSeoMetadata } from '../../../lib/seo'
import { getGameGuideBySlug } from '../../../data/gameGuides'

const SITE_URL = 'https://www.homeboard.fun'
const BACKEND_URL = process.env.BACKEND_PROXY_TARGET || 'https://api.homeboard.fun'

export const revalidate = 300

function humanizeSlug(slug = '') {
  return decodeURIComponent(String(slug))
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase())
    .trim()
}

async function fetchPublicGameServer(slug) {
  if (!slug) return null

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), 3000)

  try {
    const res = await fetch(`${BACKEND_URL}/api/v1/public/games/${encodeURIComponent(slug)}`, {
      signal: controller.signal,
      next: { revalidate: 300 },
    })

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

async function fetchRelatedGamesServer(currentSlug, currentGame) {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), 3000)

  try {
    const res = await fetch(`${BACKEND_URL}/api/v1/public/games?page=1&limit=16`, {
      signal: controller.signal,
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

    // Ưu tiên game trùng thể loại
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
  const { slug } = await params
  const game = await fetchPublicGameServer(slug)

  const displayName = game?.name || humanizeSlug(slug) || 'Board Game'
  const canonicalUrl = `${SITE_URL}/games/${encodeURIComponent(slug)}`
  const ogImageUrl = `${SITE_URL}/games/${encodeURIComponent(slug)}/opengraph-image`

  return buildGameSeoMetadata(game, {
    slug,
    displayName,
    canonicalUrl,
    ogImages: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: `Board game ${displayName} — HomeBoard`,
      },
    ],
  })
}

function formatPlayersText(min, max) {
  if (!min && !max) return '2 người trở lên'
  if (min && max && min !== max) return `${min}–${max} người`
  return `${min || max} người`
}

function formatPlayTimeText(min, max) {
  if (!min && !max) return 'linh hoạt tùy nhóm chơi'
  if (min && max && min !== max) return `${min}–${max} phút`
  return `${min || max} phút`
}

function buildGameFaqs(game, displayName) {
  if (!game) return []

  const playersText = formatPlayersText(game.min_players, game.max_players)
  const playTimeText = formatPlayTimeText(game.min_play_time, game.max_play_time)
  const scoreColumns = Array.isArray(game.score_columns) ? game.score_columns : []
  const factions = Array.isArray(game.factions) ? game.factions : []

  let scoringAnswer = `Trong ${displayName}, người chơi nhập tổng điểm cuối ván trực tiếp trên bảng điểm BGScore để tự động xếp hạng.`
  if (game.scoring_type === 'WINNER_ONLY') {
    scoringAnswer = `${displayName} chấm kết quả theo người thắng hoặc phe giành chiến thắng cuối ván, không cần cộng nhiều cột điểm lẻ.`
  } else if (scoreColumns.length > 0) {
    const colNames = scoreColumns
      .map((col) => (col?.name ? String(col.name).trim() : ''))
      .filter(Boolean)
    scoringAnswer = `Tổng điểm ${displayName} được cộng từ ${colNames.length} mục: ${colNames.join(', ')}. Bạn có thể nhập từng mục trên BGScore để hệ thống tự cộng tổng nhanh.`
  }

  const faqs = [
    {
      question: `${displayName} chơi được mấy người và mất bao lâu?`,
      answer: `Board game ${displayName} hỗ trợ ${playersText}, thời lượng trung bình mỗi ván khoảng ${playTimeText}.`,
    },
    {
      question: `Cách tính điểm ${displayName} gồm những mục nào?`,
      answer: scoringAnswer,
    },
  ]

  if (factions.length > 0) {
    const factionNames = factions
      .map((f) => (f?.name ? String(f.name).trim() : ''))
      .filter(Boolean)
    const preview =
      factionNames.length > 10
        ? `${factionNames.slice(0, 10).join(', ')} và ${factionNames.length - 10} phe khác`
        : factionNames.join(', ')
    faqs.push({
      question: `${displayName} có những phe phái / nhân vật nào?`,
      answer: `${displayName} có ${factions.length} phe phái / nhân vật trên BGScore, gồm: ${preview}.`,
    })
  }

  return faqs
}

export function resolveGameFaqs(game, displayName, guide = null) {
  if (Array.isArray(guide?.customFaqs) && guide.customFaqs.length > 0) {
    return guide.customFaqs.filter((item) => item?.question && item?.answer)
  }
  return buildGameFaqs(game, displayName)
}

export default async function PublicGameDetailPage({ params }) {
  const { slug } = await params
  const [initialGame, guide] = await Promise.all([
    fetchPublicGameServer(slug),
    getGameGuideBySlug(slug),
  ])
  const relatedGames = await fetchRelatedGamesServer(slug, initialGame)
  const displayName = initialGame?.name || humanizeSlug(slug) || 'Board Game'
  const canonicalUrl = `${SITE_URL}/games/${encodeURIComponent(slug)}`
  const faqs = resolveGameFaqs(initialGame, displayName, guide)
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
          name: 'Trang chủ',
          item: `${SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Board Game',
          item: `${SITE_URL}/games`,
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
      inLanguage: 'vi-VN',
      description:
        initialGame.description ||
        `Board game ${displayName} dành cho ${formatPlayersText(initialGame.min_players, initialGame.max_players)}, thời lượng ${formatPlayTimeText(initialGame.min_play_time, initialGame.max_play_time)}.`,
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
