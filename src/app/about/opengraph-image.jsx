import { fetchSeoPagesConfig } from '../../lib/seo'
import { OG_IMAGE_SIZE, renderHomeBoardOgImage } from '../../lib/ogImage'

export const runtime = 'nodejs'
export const revalidate = 300
export const alt = 'Giới thiệu HomeBoard — Nền tảng Board Game Việt Nam'
export const size = OG_IMAGE_SIZE
export const contentType = 'image/png'

export default async function Image() {
  const pages = await fetchSeoPagesConfig()
  const config = pages?.about

  return renderHomeBoardOgImage({
    title: 'Giới thiệu HomeBoard',
    subtitle: 'Công cụ ghi điểm & đồng hành cùng mọi buổi tụ họp',
    urlPath: 'homeboard.fun/about',
    badgeText: 'BGScore · Cộng đồng Board Game',
    rightImageUrl: config?.ogImage || '',
  })
}
