import { fetchSeoPagesConfig } from '../lib/seo'
import { OG_IMAGE_SIZE, renderHomeBoardOgImage } from '../lib/ogImage'

export const runtime = 'nodejs'
export const revalidate = 300
export const alt = 'HomeBoard — Tính điểm & Quản lý hội nhóm Board Game'
export const size = OG_IMAGE_SIZE
export const contentType = 'image/png'

export default async function Image() {
  const pages = await fetchSeoPagesConfig()
  const config = pages?.home

  return renderHomeBoardOgImage({
    title: 'HomeBoard',
    subtitle: 'Tính điểm Board Game & Lưu lịch sử hội nhóm miễn phí',
    urlPath: 'homeboard.fun',
    badgeText: 'BGScore · Board Game Scoring',
    rightImageUrl: config?.ogImage || '',
  })
}
