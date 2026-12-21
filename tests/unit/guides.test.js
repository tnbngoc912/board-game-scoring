import { describe, it, expect, vi, afterEach } from 'vitest'
import {
  GUIDE_CATEGORIES,
  getGuideBySlug,
  getGuideGameInfo,
  getRelatedGuides,
  listGuides,
  listGuideSlugs,
} from '../../src/data/guides'
import sitemap from '../../src/app/sitemap'

describe('guides data layer & sitemap integration', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('nạp đủ 10 bài viết biên tập với cấu trúc chuẩn SEO và liên kết nội bộ', async () => {
    const summaries = listGuides()
    const slugs = listGuideSlugs()

    expect(summaries).toHaveLength(10)
    expect(slugs).toHaveLength(10)

    const validCategories = new Set(GUIDE_CATEGORIES.filter((c) => c.id !== 'all').map((c) => c.id))

    for (const summary of summaries) {
      expect(validCategories.has(summary.category)).toBe(true)
      const article = await getGuideBySlug(summary.slug)
      expect(article).toBeTruthy()
      expect(article.slug).toBe(summary.slug)
      expect(article.title).toBe(summary.title)
      expect(typeof article.coverImage === 'string' && article.coverImage.length > 0).toBe(true)
      expect(Array.isArray(article.intro) && article.intro.length >= 1).toBe(true)
      expect(Array.isArray(article.sections) && article.sections.length >= 3).toBe(true)
      expect(Array.isArray(article.relatedGameSlugs) && article.relatedGameSlugs.length >= 2).toBe(
        true,
      )
      for (const gameSlug of article.relatedGameSlugs) {
        const gameInfo = getGuideGameInfo(gameSlug)
        expect(gameInfo?.thumbnailUrl).toBeTruthy()
      }
      expect(Array.isArray(article.faqs) && article.faqs.length >= 3).toBe(true)
    }
  })

  it('lọc bài viết theo chuyên mục và gợi ý bài viết liên quan không trùng lặp', async () => {
    const scoringGuides = listGuides('tinh-diem')
    expect(scoringGuides.length).toBeGreaterThanOrEqual(2)
    expect(scoringGuides.every((item) => item.category === 'tinh-diem')).toBe(true)

    const related = getRelatedGuides('meo-choi-azul-cho-nguoi-moi-dat-diem-cao', 3)
    expect(related).toHaveLength(3)
    expect(related.some((item) => item.slug === 'meo-choi-azul-cho-nguoi-moi-dat-diem-cao')).toBe(
      false,
    )

    expect(await getGuideBySlug('khong-ton-tai')).toBeNull()
  })

  it('sitemap bao gồm /guides và toàn bộ 10 bài /guides/[slug]', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          data: [{ slug: 'azul', updatedAt: '2026-12-20T00:00:00Z' }],
        }),
      }),
    )

    const entries = await sitemap()
    const urls = entries.map((item) => item.url)

    expect(urls).toContain('https://www.homeboard.fun/guides')
    expect(urls).toContain('https://www.homeboard.fun/games/azul')
    for (const slug of listGuideSlugs()) {
      expect(urls).toContain(`https://www.homeboard.fun/guides/${slug}`)
    }
  })
})
