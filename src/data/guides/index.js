/**
 * Data layer cho chuyên mục bài viết hướng dẫn (/guides & /guides/[slug]).
 *
 * Metadata nhẹ nằm ở GUIDE_SUMMARIES để trang danh sách /guides và sitemap.js
 * không phải nạp toàn bộ nội dung bài viết. Nội dung từng bài được tách riêng
 * theo slug và nạp lười ở Server Component qua `getGuideBySlug(slug)`.
 */

export const GUIDE_CATEGORIES = [
  { id: 'all', label: 'Tất cả bài viết' },
  { id: 'chon-game', label: 'Chọn Board Game' },
  { id: 'tinh-diem', label: 'Luật & Tính điểm' },
  { id: 'nhap-mon', label: 'Mẹo & Chiến thuật' },
  { id: 'to-chuc-nhom', label: 'Kinh nghiệm nhóm chơi' },
]

export const GUIDE_SUMMARIES = [
  {
    slug: 'top-board-game-2-nguoi-hay-nhat',
    title: 'Top Board Game 2 Người Hay Nhất Cho Cặp Đôi & Bạn Thân',
    excerpt:
      'Gợi ý những tựa board game chơi cực hay ở chế độ 2 người — từ nhẹ nhàng dễ học như Azul, Wingspan đến đấu trí căng não như Five Tribes và Dune: Imperium.',
    category: 'chon-game',
    categoryLabel: 'Chọn Board Game',
    publishedAt: '2026-12-10',
    updatedAt: '2026-12-21',
    readingMinutes: 6,
  },
  {
    slug: 'top-board-game-4-nguoi-choi-cuoi-tuan',
    title: 'Top Board Game 4 Người Chơi Cuối Tuần Cực Cuốn',
    excerpt:
      'Tổng hợp các tựa board game tỏa sáng nhất ở đúng bàn 4 người: nhịp tương tác vừa đủ, không chờ lượt quá lâu và có sẵn bảng tính điểm chuẩn trên HomeBoard.',
    category: 'chon-game',
    categoryLabel: 'Chọn Board Game',
    publishedAt: '2026-12-11',
    updatedAt: '2026-12-21',
    readingMinutes: 7,
  },
  {
    slug: 'chon-board-game-cho-nguoi-moi-bat-dau',
    title: 'Cách Chọn Board Game Cho Người Mới Bắt Đầu (Gateway Games)',
    excerpt:
      'Hướng dẫn chọn tựa board game đầu tiên phù hợp với nhóm bạn hoặc gia đình theo 4 tiêu chí: thời lượng, độ khó luật, sĩ số và phong cách tương tác.',
    category: 'chon-game',
    categoryLabel: 'Chọn Board Game',
    publishedAt: '2026-12-12',
    updatedAt: '2026-12-21',
    readingMinutes: 6,
  },
  {
    slug: 'cach-tinh-diem-eurogame-khong-bi-nham',
    title: 'Mẹo Tính Điểm Eurogame Nhiều Cột Không Bị Nhầm Cuối Ván',
    excerpt:
      'Quy trình 5 bước tổng kết điểm cho các tựa game nhiều hạng mục như Terraforming Mars, Scythe, Five Tribes hay Wingspan nhanh gọn và minh bạch.',
    category: 'tinh-diem',
    categoryLabel: 'Luật & Tính điểm',
    publishedAt: '2026-12-13',
    updatedAt: '2026-12-21',
    readingMinutes: 6,
  },
  {
    slug: 'luat-phan-xu-hoa-tie-breaker-board-game-pho-bien',
    title: 'Tổng Hợp Luật Phân Xử Hòa (Tie-Breaker) Các Board Game Phổ Biến',
    excerpt:
      'Tra cứu nhanh luật phân xử hòa chính thức của Azul, Wingspan, Terraforming Mars, Dune: Imperium, Scythe, Concordia và Lost Ruins of Arnak ngay bên bàn chơi.',
    category: 'tinh-diem',
    categoryLabel: 'Luật & Tính điểm',
    publishedAt: '2026-12-14',
    updatedAt: '2026-12-21',
    readingMinutes: 7,
  },
  {
    slug: 'so-sanh-dune-imperium-va-dune-imperium-uprising',
    title: 'So Sánh Dune: Imperium Và Dune: Imperium – Uprising: Nên Chọn Bản Nào?',
    excerpt:
      'Phân tích chi tiết sự khác nhau về cơ chế Điệp viên, Giun cát, nhịp tính điểm VP và số người chơi giữa Dune: Imperium bản gốc và Uprising.',
    category: 'nhap-mon',
    categoryLabel: 'Mẹo & Chiến thuật',
    publishedAt: '2026-12-15',
    updatedAt: '2026-12-21',
    readingMinutes: 7,
  },
  {
    slug: 'meo-choi-azul-cho-nguoi-moi-dat-diem-cao',
    title: 'Mẹo Chơi Azul Cho Người Mới: 5 Chiến Thuật Dễ Đạt 80+ Điểm',
    excerpt:
      'Làm sao hạn chế bị trừ điểm hàng sàn và ăn trọn combo cột dọc +7, bộ 5 màu +10 trong Azul? Tổng hợp 5 nguyên tắc thực chiến dễ áp dụng ngay.',
    category: 'nhap-mon',
    categoryLabel: 'Mẹo & Chiến thuật',
    publishedAt: '2026-12-16',
    updatedAt: '2026-12-21',
    readingMinutes: 6,
  },
  {
    slug: 'huong-dan-xay-engine-wingspan-hieu-qua',
    title: 'Hướng Dẫn Xây Động Cơ (Engine) Trong Wingspan Hiệu Quả Qua 4 Vòng',
    excerpt:
      'Phân bổ 26 lượt hành động trong Wingspan sao cho tối ưu điểm Chim, Trứng, Thẻ Thưởng và Bài Nhét mà không bị hụt thức ăn ở vòng đầu.',
    category: 'nhap-mon',
    categoryLabel: 'Mẹo & Chiến thuật',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-21',
    readingMinutes: 7,
  },
  {
    slug: 'huong-dan-to-chuc-buoi-choi-board-game-nhom',
    title: 'Kinh Nghiệm Tổ Chức Buổi Chơi Board Game Nhóm Vui & Gọn',
    excerpt:
      'Từ khâu chọn game theo sĩ số, chia thứ tự game nóng máy – game chính, dạy luật trong 10 phút đến dùng vòng quay chọn game tránh mất thời gian tranh luận.',
    category: 'to-chuc-nhom',
    categoryLabel: 'Kinh nghiệm nhóm chơi',
    publishedAt: '2026-12-18',
    updatedAt: '2026-12-21',
    readingMinutes: 6,
  },
  {
    slug: 'theo-doi-lich-su-va-ty-le-thang-nhom-board-game',
    title: 'Cách Theo Dõi Lịch Sử Ván Đấu & Tỷ Lệ Thắng Cho Hội Chơi Board Game',
    excerpt:
      'Tại sao các nhóm chơi board game lâu năm đều ghi chép lịch sử trận đấu? Cách lưu điểm, theo dõi phe phái và đọc bảng xếp hạng công bằng trên HomeBoard.',
    category: 'to-chuc-nhom',
    categoryLabel: 'Kinh nghiệm nhóm chơi',
    publishedAt: '2026-12-19',
    updatedAt: '2026-12-21',
    readingMinutes: 5,
  },
]

const GUIDE_ARTICLE_LOADERS = {
  'top-board-game-2-nguoi-hay-nhat': () => import('./articles/top-board-game-2-nguoi-hay-nhat.js'),
  'top-board-game-4-nguoi-choi-cuoi-tuan': () =>
    import('./articles/top-board-game-4-nguoi-choi-cuoi-tuan.js'),
  'chon-board-game-cho-nguoi-moi-bat-dau': () =>
    import('./articles/chon-board-game-cho-nguoi-moi-bat-dau.js'),
  'cach-tinh-diem-eurogame-khong-bi-nham': () =>
    import('./articles/cach-tinh-diem-eurogame-khong-bi-nham.js'),
  'luat-phan-xu-hoa-tie-breaker-board-game-pho-bien': () =>
    import('./articles/luat-phan-xu-hoa-tie-breaker-board-game-pho-bien.js'),
  'so-sanh-dune-imperium-va-dune-imperium-uprising': () =>
    import('./articles/so-sanh-dune-imperium-va-dune-imperium-uprising.js'),
  'meo-choi-azul-cho-nguoi-moi-dat-diem-cao': () =>
    import('./articles/meo-choi-azul-cho-nguoi-moi-dat-diem-cao.js'),
  'huong-dan-xay-engine-wingspan-hieu-qua': () =>
    import('./articles/huong-dan-xay-engine-wingspan-hieu-qua.js'),
  'huong-dan-to-chuc-buoi-choi-board-game-nhom': () =>
    import('./articles/huong-dan-to-chuc-buoi-choi-board-game-nhom.js'),
  'theo-doi-lich-su-va-ty-le-thang-nhom-board-game': () =>
    import('./articles/theo-doi-lich-su-va-ty-le-thang-nhom-board-game.js'),
}

function normalizeSlug(slug) {
  if (typeof slug !== 'string') return ''
  return slug.trim().toLowerCase()
}

export function listGuides(category = 'all') {
  const sorted = [...GUIDE_SUMMARIES].sort((a, b) =>
    String(b.publishedAt).localeCompare(String(a.publishedAt)),
  )
  if (!category || category === 'all') return sorted
  return sorted.filter((item) => item.category === category)
}

export function listGuideSlugs() {
  return GUIDE_SUMMARIES.map((item) => item.slug)
}

export async function getGuideBySlug(slug) {
  const key = normalizeSlug(slug)
  const loader = GUIDE_ARTICLE_LOADERS[key]
  if (!loader) return null

  const mod = await loader()
  return mod?.default || null
}

export function getRelatedGuides(currentSlug, limit = 3) {
  const key = normalizeSlug(currentSlug)
  const current = GUIDE_SUMMARIES.find((item) => item.slug === key)
  const candidates = GUIDE_SUMMARIES.filter((item) => item.slug !== key)

  if (current) {
    candidates.sort((a, b) => {
      const aSame = Number(a.category === current.category)
      const bSame = Number(b.category === current.category)
      if (bSame !== aSame) return bSame - aSame
      return String(b.publishedAt).localeCompare(String(a.publishedAt))
    })
  }

  return candidates.slice(0, limit)
}
