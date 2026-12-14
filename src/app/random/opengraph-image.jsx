import { fetchSeoPagesConfig } from '../../lib/seo'
import { OG_IMAGE_SIZE, renderHomeBoardOgImage } from '../../lib/ogImage'

export const runtime = 'nodejs'
export const revalidate = 300
export const alt = 'Vòng quay chọn Board Game ngẫu nhiên | HomeBoard'
export const size = OG_IMAGE_SIZE
export const contentType = 'image/png'

export default async function Image() {
  const pages = await fetchSeoPagesConfig()
  const config = pages?.random

  return renderHomeBoardOgImage({
    title: 'Vòng quay chọn Game',
    subtitle: 'Lọc theo số người chơi & quay chốt game trong 5 giây',
    urlPath: 'homeboard.fun/random',
    badgeText: 'BGScore · Chọn game ngẫu nhiên',
    rightImageUrl: config?.ogImage || '',
  })
}
