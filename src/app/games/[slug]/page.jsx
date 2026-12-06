import '../../../styles/features/public-hub.css'
import { GameDetailClient } from './GameDetailClient'

const SITE_URL = 'https://www.homeboard.fun'
const BACKEND_URL = process.env.BACKEND_PROXY_TARGET || 'https://api.homeboard.fun'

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

export async function generateMetadata({ params }) {
  const { slug } = await params
  const game = await fetchPublicGameServer(slug)

  const displayName = game?.name || humanizeSlug(slug) || 'Chi tiết BoardGame'
  const title = `${displayName} — Bảng điểm & Thông tin BoardGame | BGScore`
  const description =
    game?.description ||
    `Xem thông tin số người chơi, thời lượng, cấu trúc bảng điểm mẫu và danh sách phe phái của ${displayName} trên BGScore.`
  const canonicalUrl = `${SITE_URL}/games/${encodeURIComponent(slug)}`

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: 'article',
      images: game?.thumbnail_url
        ? [{ url: game.thumbnail_url, alt: displayName }]
        : [{ url: '/og-image.png', width: 1200, height: 1200, alt: displayName }],
    },
  }
}

export default async function PublicGameDetailPage({ params }) {
  const { slug } = await params
  const initialGame = await fetchPublicGameServer(slug)

  return <GameDetailClient slug={slug} initialGame={initialGame} />
}
