/**
 * Data layer quản lý nội dung hướng dẫn tính điểm chuyên sâu cho từng tựa game (/games/[slug]).
 *
 * Mỗi tựa game được tách thành một file độc lập và nạp lười (dynamic import) ở phía server
 * để không đưa toàn bộ nội dung bài viết vào JS bundle phía client. Khi cần chuyển nguồn
 * dữ liệu sang Backend API / Database trong tương lai, chỉ cần thay đổi phần triển khai
 * bên trong `getGameGuideBySlug` mà không cần sửa UI hay route.
 */

const GAME_GUIDE_LOADERS = {
  azul: () => import('./games/azul.js'),
  wingspan: () => import('./games/wingspan.js'),
  'terraforming-mars': () => import('./games/terraforming-mars.js'),
  'dune-imperium': () => import('./games/dune-imperium.js'),
  'dune-imperium-uprising': () => import('./games/dune-imperium-uprising.js'),
  scythe: () => import('./games/scythe.js'),
  'lost-ruins-of-arnak': () => import('./games/lost-ruins-of-arnak.js'),
  concordia: () => import('./games/concordia.js'),
  'five-tribes-the-djinns-of-naqala': () => import('./games/five-tribes-the-djinns-of-naqala.js'),
  'phuc-dung-restoration': () => import('./games/phuc-dung-restoration.js'),
}

function normalizeSlug(slug) {
  if (typeof slug !== 'string') return ''
  return slug.trim().toLowerCase()
}

export function listGameGuideSlugs() {
  return Object.keys(GAME_GUIDE_LOADERS)
}

export function hasGameGuide(slug) {
  return Boolean(GAME_GUIDE_LOADERS[normalizeSlug(slug)])
}

export async function getGameGuideBySlug(slug) {
  const key = normalizeSlug(slug)
  const loader = GAME_GUIDE_LOADERS[key]
  if (!loader) return null

  const mod = await loader()
  return mod?.default || null
}
