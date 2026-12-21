/**
 * Data layer cho chuyên mục bài viết hướng dẫn (/guides & /guides/[slug]).
 *
 * Metadata nhẹ (kèm ảnh bìa thật) nằm ở GUIDE_SUMMARIES để trang danh sách /guides
 * và sitemap.js không phải nạp toàn bộ nội dung bài viết. Nội dung từng bài được
 * tách riêng theo slug và nạp lười ở Server Component qua `getGuideBySlug(slug)`.
 */

export const GUIDE_CATEGORIES = [
  { id: 'all', label: 'Tất cả bài viết' },
  { id: 'chon-game', label: 'Chọn Board Game' },
  { id: 'tinh-diem', label: 'Luật & Tính điểm' },
  { id: 'nhap-mon', label: 'Mẹo & Chiến thuật' },
  { id: 'to-chuc-nhom', label: 'Kinh nghiệm nhóm chơi' },
]

export const GUIDE_GAME_CATALOG = {
  azul: {
    slug: 'azul',
    name: 'Azul',
    players: '2–4 người',
    playTime: '30–45 phút',
    scoringLabel: 'Nhập tổng điểm',
    thumbnailUrl:
      'https://pub-70f2144755a54a8b9eb91429661197f9.r2.dev/boardgames/drive_1FHH4dN7NzYcBqQ02xD_brfehbRRcF2N9_azulthumb.jpg',
  },
  wingspan: {
    slug: 'wingspan',
    name: 'Wingspan',
    players: '1–5 người',
    playTime: '40–70 phút',
    scoringLabel: '6 cột điểm',
    thumbnailUrl:
      'https://pub-70f2144755a54a8b9eb91429661197f9.r2.dev/boardgames/drive_1-m1PepK3_CwMqvl_N-AQmau7yRlm1j_z_wingspanthumb.jpg',
  },
  'terraforming-mars': {
    slug: 'terraforming-mars',
    name: 'Terraforming Mars',
    players: '1–5 người',
    playTime: '120 phút',
    scoringLabel: '7 cột điểm',
    thumbnailUrl:
      'https://pub-70f2144755a54a8b9eb91429661197f9.r2.dev/boardgames/drive_1vta_7ctv6dcmJTwPoHxS2ptmnkhsSwbn_terraforming-marsthumb.jpg',
  },
  'dune-imperium': {
    slug: 'dune-imperium',
    name: 'Dune: Imperium',
    players: '1–4 người',
    playTime: '60–120 phút',
    scoringLabel: 'VP · 8 lãnh chúa',
    thumbnailUrl:
      'https://pub-70f2144755a54a8b9eb91429661197f9.r2.dev/boardgames/drive_1QOJT3A1j-oj1WWzV7gYSfXNRmrId7ztL_dune-imperiumthumb.jpg',
  },
  'dune-imperium-uprising': {
    slug: 'dune-imperium-uprising',
    name: 'Dune: Imperium – Uprising',
    players: '2–6 người',
    playTime: '60–120 phút',
    scoringLabel: 'VP · 9 lãnh chúa',
    thumbnailUrl:
      'https://pub-70f2144755a54a8b9eb91429661197f9.r2.dev/boardgames/1796096518959_pic7664424.webp',
  },
  scythe: {
    slug: 'scythe',
    name: 'Scythe',
    players: '1–7 người',
    playTime: '115 phút',
    scoringLabel: '6 cột điểm',
    thumbnailUrl:
      'https://pub-70f2144755a54a8b9eb91429661197f9.r2.dev/boardgames/drive_1O9CnidupZ6nCGB2Vau6KpYIn68_j-F59_scythethumb.jpg',
  },
  'lost-ruins-of-arnak': {
    slug: 'lost-ruins-of-arnak',
    name: 'Lost Ruins of Arnak',
    players: '1–4 người',
    playTime: '30–120 phút',
    scoringLabel: '6 cột điểm',
    thumbnailUrl:
      'https://pub-70f2144755a54a8b9eb91429661197f9.r2.dev/boardgames/drive_154ovp7biZ5IB9ZY3PgKg9OkSHC6pWUuC_lost-ruins-of-arnakthumb.jpg',
  },
  concordia: {
    slug: 'concordia',
    name: 'Concordia',
    players: '2–5 người',
    playTime: '100 phút',
    scoringLabel: 'Tính theo vị thần',
    thumbnailUrl:
      'https://pub-70f2144755a54a8b9eb91429661197f9.r2.dev/boardgames/drive_18cFtQlvtoHx_oIT0F2tKTzwuRleumkPh_concordiathumb.jpg',
  },
  'five-tribes-the-djinns-of-naqala': {
    slug: 'five-tribes-the-djinns-of-naqala',
    name: 'Five Tribes: The Djinns of Naqala',
    players: '2–4 người',
    playTime: '40–80 phút',
    scoringLabel: '8 cột điểm',
    thumbnailUrl:
      'https://pub-70f2144755a54a8b9eb91429661197f9.r2.dev/boardgames/drive_17xBPVkSgyjBpOQ3qUQ44qUX-IQhLQxjr_five-tribes-the-djinns-of-naqalathumb.jpg',
  },
  'phuc-dung-restoration': {
    slug: 'phuc-dung-restoration',
    name: 'Phục Dựng (Restoration)',
    players: '2–4 người',
    playTime: '45–60 phút',
    scoringLabel: '6 cột điểm',
    thumbnailUrl:
      'https://pub-70f2144755a54a8b9eb91429661197f9.r2.dev/boardgames/drive_102oByx3Ma13XtbdZ24PUGpI77nimjGHh_phuc-dung-restorationthumb.png',
  },
  red7: {
    slug: 'red7',
    name: 'Red7',
    players: '2–4 người',
    playTime: '10–15 phút',
    scoringLabel: 'Chọn người thắng',
    thumbnailUrl:
      'https://pub-70f2144755a54a8b9eb91429661197f9.r2.dev/boardgames/drive_15j1rAw715igqZyqfKk2pfYod9EX5c1X3_red7thumb.png',
  },
}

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
    coverImage: '/images/guides/gateway-tabletop.jpg',
    coverAlt: 'Bàn chơi board game 2 người với quân gỗ ấm cúng',
    coverCaption: 'Những tựa board game có nhịp chơi gọn gàng, tương tác trực diện rất hợp cho buổi tối 2 người.',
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
    coverImage: '/images/guides/group-night.jpg',
    coverAlt: 'Nhóm bạn quây quần chơi board game cuối tuần',
    coverCaption: 'Bàn 4 người là sĩ số vàng giúp hầu hết các tựa board game chiến thuật đạt độ cân bằng tốt nhất.',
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
    coverImage: '/images/guides/gateway-tabletop.jpg',
    coverAlt: 'Thành phần board game cổ điển dễ tiếp cận cho người mới',
    coverCaption: 'Một tựa Gateway Game hay giúp người mới nắm luật chỉ trong 5–10 phút và muốn chơi ngay ván thứ hai.',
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
    coverImage: '/images/guides/eurogame-table.jpg',
    coverAlt: 'Bàn chơi Eurogame nhiều tài nguyên và khu vực bản đồ',
    coverCaption: 'Các tựa Eurogame có nhiều nguồn điểm và tài nguyên cần quy trình tổng kết rõ ràng theo từng cột.',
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
    coverImage: '/images/guides/tie-breaker-strategy.jpg',
    coverAlt: 'Cận cảnh các quân cờ gỗ chiến thuật trên bàn đấu',
    coverCaption: 'Khi hai người bằng tổng điểm cuối ván, nắm đúng thứ tự phân xử hòa giúp chốt kết quả công bằng ngay lập tức.',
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
    coverImage:
      'https://pub-70f2144755a54a8b9eb91429661197f9.r2.dev/boardgames/1796096518959_pic7664424.webp',
    coverAlt: 'Bìa hộp board game Dune: Imperium – Uprising',
    coverCaption: 'Dune: Imperium và Dune: Imperium – Uprising dùng chung khung Deck-building + Worker Placement nhưng nhịp chiến trận rất khác nhau.',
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
    coverImage:
      'https://pub-70f2144755a54a8b9eb91429661197f9.r2.dev/boardgames/drive_1FHH4dN7NzYcBqQ02xD_brfehbRRcF2N9_azulthumb.jpg',
    coverAlt: 'Bìa hộp board game Azul với họa tiết gạch men Azulejos',
    coverCaption: 'Tối ưu cụm gạch ở 3 cột giữa và kiểm soát hàng sàn là chìa khóa giúp điểm Azul vượt mốc 80.',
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
    coverImage:
      'https://pub-70f2144755a54a8b9eb91429661197f9.r2.dev/boardgames/drive_1-m1PepK3_CwMqvl_N-AQmau7yRlm1j_z_wingspanthumb.jpg',
    coverAlt: 'Bìa hộp board game Wingspan',
    coverCaption: 'Wingspan chỉ có 26 lượt cho cả 4 vòng — xây động cơ gọn từ vòng 1 quyết định tốc độ bứt điểm cuối trận.',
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
    coverImage: '/images/guides/group-night.jpg',
    coverAlt: 'Cả nhóm cùng chơi board game quanh bàn gỗ',
    coverCaption: 'Chuẩn bị sẵn 2–3 lựa chọn theo sĩ số và dạy luật dưới 10 phút giúp buổi chơi mượt từ đầu tới cuối.',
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
    coverImage: '/images/guides/eurogame-table.jpg',
    coverAlt: 'Bàn chơi board game chiến thuật của hội bạn',
    coverCaption: 'Lưu lại lịch sử ván đấu biến các buổi tụ tập cuối tuần thành bảng thành tích đáng nhớ cho cả hội.',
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

export function getGuideGameInfo(slug) {
  const key = normalizeSlug(slug)
  return GUIDE_GAME_CATALOG[key] || null
}

export async function getGuideBySlug(slug) {
  const key = normalizeSlug(slug)
  const loader = GUIDE_ARTICLE_LOADERS[key]
  if (!loader) return null

  const mod = await loader()
  const article = mod?.default || null
  if (!article) return null

  const summary = GUIDE_SUMMARIES.find((item) => item.slug === key)
  return {
    ...(summary || {}),
    ...article,
    coverImage: article.coverImage || summary?.coverImage || null,
    coverAlt: article.coverAlt || summary?.coverAlt || article.title,
    coverCaption: article.coverCaption || summary?.coverCaption || null,
  }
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
