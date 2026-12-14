import { fetchSeoPagesConfig } from '../../lib/seo'
import { OG_IMAGE_SIZE, renderHomeBoardOgImage } from '../../lib/ogImage'

export const runtime = 'nodejs'
export const revalidate = 300
export const alt = 'Thư viện Board Game & Bảng điểm chuẩn | HomeBoard'
export const size = OG_IMAGE_SIZE
export const contentType = 'image/png'

export default async function Image() {
  const pages = await fetchSeoPagesConfig()
  const config = pages?.games

  return renderHomeBoardOgImage({
    title: 'Thư viện Board Game',
    subtitle: 'Tra cứu luật chơi, số người & bảng điểm chuẩn',
    urlPath: 'homeboard.fun/games',
    badgeText: 'BGScore · Thư viện Board Game',
    rightImageUrl: config?.ogImage || '',
  })
}
