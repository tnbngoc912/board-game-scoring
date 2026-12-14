import { OG_IMAGE_SIZE, renderHomeBoardOgImage } from '../../../lib/ogImage'

export const runtime = 'nodejs'
export const revalidate = 300
export const alt = 'HomeBoard — Bảng điểm & Thông tin Board Game'
export const size = OG_IMAGE_SIZE
export const contentType = 'image/png'

const BACKEND_URL = (process.env.BACKEND_PROXY_TARGET || 'https://api.homeboard.fun').replace(/\/+$/, '')

function humanizeSlug(slug = '') {
  return decodeURIComponent(String(slug))
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase())
    .trim()
}

async function fetchGameData(slug) {
  if (!slug) return null
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), 3000)
  try {
    const res = await fetch(`${BACKEND_URL}/api/v1/public/games/${encodeURIComponent(slug)}`, {
      signal: controller.signal,
      next: { revalidate: 300 },
    })
    if (!res.ok) return null
    const payload = await res.json()
    return payload?.data || null
  } catch {
    return null
  } finally {
    clearTimeout(timeoutId)
  }
}

function buildMetaSubtitle(game) {
  const parts = []
  if (game?.min_players || game?.max_players) {
    const min = game.min_players
    const max = game.max_players
    parts.push(min && max && min !== max ? `${min}–${max} người chơi` : `${min || max} người chơi`)
  }
  if (game?.min_play_time || game?.max_play_time) {
    const min = game.min_play_time
    const max = game.max_play_time
    parts.push(min && max && min !== max ? `${min}–${max} phút` : `${min || max} phút`)
  }
  if (parts.length > 0) {
    return `${parts.join(' · ')} · Bảng điểm HomeBoard`
  }
  return 'Bảng điểm & Thông tin Board Game · HomeBoard'
}

export default async function Image({ params }) {
  const { slug } = await params
  const game = await fetchGameData(slug)

  const displayName = (game?.name || humanizeSlug(slug) || 'Board Game').trim()
  const subtitle = buildMetaSubtitle(game)
  const slugPath = `homeboard.fun/games/${decodeURIComponent(String(slug || ''))}`

  return renderHomeBoardOgImage({
    title: displayName,
    subtitle,
    urlPath: slugPath,
    badgeText: 'BGScore · Thư viện Board Game',
    rightImageUrl: game?.thumbnail_url || '',
  })
}
