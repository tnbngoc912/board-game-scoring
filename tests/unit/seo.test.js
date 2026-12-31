import { describe, expect, it, vi } from 'vitest'
import {
  DEFAULT_SEO_PAGES,
  SITE_URL,
  buildDynamicPageOgUrl,
  buildGameSeoMetadata,
  buildPageMetadata,
  fetchSeoPagesConfig,
} from '../../src/lib/seo'

describe('src/lib/seo', () => {
  describe('fetchSeoPagesConfig', () => {
    it('fetches dynamic SEO pages config with revalidate=300 and merges with defaults', async () => {
      const mockFetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          success: true,
          data: {
            home: {
              title: 'BGScore Dynamic Home',
              description: 'Mô tả trang chủ động từ Admin',
              keywords: ['boardgame dynamic', 'bgscore'],
              ogImage: 'https://cdn.homeboard.fun/og-home.png',
            },
            games: {
              title: '   ',
              description: 'Mô tả danh sách game mới',
              keywords: [],
              ogImage: '',
            },
          },
        }),
      })

      const result = await fetchSeoPagesConfig({
        backendUrl: 'https://api.example.com',
        fetchImpl: mockFetch,
      })

      expect(mockFetch).toHaveBeenCalledTimes(1)
      const [url, init] = mockFetch.mock.calls[0]
      expect(url).toBe('https://api.example.com/api/v1/public/seo/pages')
      expect(init.next).toEqual({ revalidate: 300 })
      expect(init.signal).toBeInstanceOf(AbortSignal)

      expect(result.home).toEqual({
        title: 'BGScore Dynamic Home',
        description: 'Mô tả trang chủ động từ Admin',
        keywords: ['boardgame dynamic', 'bgscore'],
        ogImage: 'https://cdn.homeboard.fun/og-home.png',
      })
      expect(result.games.title).toBe(DEFAULT_SEO_PAGES.games.title)
      expect(result.games.description).toBe('Mô tả danh sách game mới')
      expect(result.games.keywords).toEqual(DEFAULT_SEO_PAGES.games.keywords)
      expect(result.games.ogImage).toBe(DEFAULT_SEO_PAGES.games.ogImage)
      expect(result.random).toEqual(DEFAULT_SEO_PAGES.random)
      expect(result.about).toEqual(DEFAULT_SEO_PAGES.about)
    })

    it('falls back safely to DEFAULT_SEO_PAGES on network error', async () => {
      const mockFetch = vi.fn().mockRejectedValue(new Error('ECONNREFUSED'))

      const result = await fetchSeoPagesConfig({ fetchImpl: mockFetch })

      expect(result).toEqual(DEFAULT_SEO_PAGES)
    })

    it('falls back safely to DEFAULT_SEO_PAGES on non-OK HTTP status', async () => {
      const mockFetch = vi.fn().mockResolvedValue({
        ok: false,
        status: 503,
        json: async () => ({ success: false }),
      })

      const result = await fetchSeoPagesConfig({ fetchImpl: mockFetch })

      expect(result).toEqual(DEFAULT_SEO_PAGES)
    })

    it('aborts and falls back safely to DEFAULT_SEO_PAGES when request times out', async () => {
      const mockFetch = vi.fn((_url, { signal }) => {
        return new Promise((_resolve, reject) => {
          signal.addEventListener('abort', () => {
            reject(new DOMException('Aborted', 'AbortError'))
          })
        })
      })

      const result = await fetchSeoPagesConfig({
        timeoutMs: 25,
        fetchImpl: mockFetch,
      })

      expect(result).toEqual(DEFAULT_SEO_PAGES)
    })

    it('falls back safely to DEFAULT_SEO_PAGES when payload is invalid', async () => {
      const mockFetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ success: true, data: null }),
      })

      const result = await fetchSeoPagesConfig({ fetchImpl: mockFetch })

      expect(result).toEqual(DEFAULT_SEO_PAGES)
    })
  })

  describe('buildPageMetadata', () => {
    it('builds Next.js metadata merging dynamic pages and overrides', () => {
      const dynamicPages = {
        games: {
          title: 'Kho Board Game 2026 | BGScore',
          description: 'Danh sách hơn 100 tựa boardgame Việt Nam',
          keywords: ['kho boardgame', 'tính điểm'],
          ogImage: 'https://cdn.homeboard.fun/games-og.jpg',
        },
      }

      const meta = buildPageMetadata('games', dynamicPages, {
        alternates: { canonical: `${SITE_URL}/games` },
        openGraph: { url: `${SITE_URL}/games` },
      })

      expect(meta.title).toBe('Kho Board Game 2026 | BGScore')
      expect(meta.description).toBe('Danh sách hơn 100 tựa boardgame Việt Nam')
      expect(meta.keywords).toEqual(['kho boardgame', 'tính điểm'])
      expect(meta.alternates).toEqual({ canonical: `${SITE_URL}/games` })
      const expectedOgUrl = buildDynamicPageOgUrl('games', 'https://cdn.homeboard.fun/games-og.jpg')
      expect(meta.openGraph).toEqual({
        title: 'Kho Board Game 2026 | BGScore',
        description: 'Danh sách hơn 100 tựa boardgame Việt Nam',
        type: 'website',
        locale: 'vi_VN',
        alternateLocale: ['en_US'],
        siteName: 'HomeBoard',
        url: `${SITE_URL}/games`,
        images: [
          {
            url: expectedOgUrl,
            width: 1200,
            height: 630,
            alt: 'Kho Board Game 2026 | BGScore',
          },
        ],
      })
      expect(meta.twitter).toEqual({
        card: 'summary_large_image',
        title: 'Kho Board Game 2026 | BGScore',
        description: 'Danh sách hơn 100 tựa boardgame Việt Nam',
        images: [expectedOgUrl],
      })
    })

    it('falls back to DEFAULT_SEO_PAGES when dynamic config is missing or empty', () => {
      const meta = buildPageMetadata('about', {
        about: { title: '  ', description: '', keywords: [], ogImage: '' },
      })

      expect(meta.title).toBe(DEFAULT_SEO_PAGES.about.title)
      expect(meta.description).toBe(DEFAULT_SEO_PAGES.about.description)
      expect(meta.keywords).toEqual(DEFAULT_SEO_PAGES.about.keywords)
      expect(meta.openGraph.images).toEqual([
        {
          url: `${SITE_URL}/about/opengraph-image`,
          width: 1200,
          height: 630,
          alt: DEFAULT_SEO_PAGES.about.title,
        },
      ])
    })
  })

  describe('buildGameSeoMetadata', () => {
    it('prioritizes seo_title and seo_description when provided by Admin', () => {
      const game = {
        name: 'Catan',
        description: 'Mô tả gốc của Catan',
        seo_title: '  Bảng tính điểm Catan chuẩn 2026 | BGScore  ',
        seo_description: '  Ghi điểm Catan tự động trên điện thoại cực nhanh.  ',
        thumbnail_url: 'https://cdn.homeboard.fun/catan.jpg',
      }

      const meta = buildGameSeoMetadata(game, {
        slug: 'catan',
        canonicalUrl: `${SITE_URL}/games/catan`,
      })

      expect(meta.title).toBe('Bảng tính điểm Catan chuẩn 2026 | BGScore')
      expect(meta.description).toBe('Ghi điểm Catan tự động trên điện thoại cực nhanh.')
      expect(meta.alternates).toEqual({ canonical: `${SITE_URL}/games/catan` })
      expect(meta.openGraph).toEqual({
        title: 'Bảng tính điểm Catan chuẩn 2026 | BGScore',
        description: 'Ghi điểm Catan tự động trên điện thoại cực nhanh.',
        url: `${SITE_URL}/games/catan`,
        type: 'article',
        locale: 'vi_VN',
        images: [{ url: 'https://cdn.homeboard.fun/catan.jpg', alt: 'Board game Catan' }],
      })
      expect(meta.twitter).toEqual({
        card: 'summary_large_image',
        title: 'Bảng tính điểm Catan chuẩn 2026 | BGScore',
        description: 'Ghi điểm Catan tự động trên điện thoại cực nhanh.',
        images: ['https://cdn.homeboard.fun/catan.jpg'],
      })
    })

    it('falls back to default title and game.description when seo fields are blank', () => {
      const game = {
        name: 'Splendor',
        description: 'Game thu thập đá quý kinh điển.',
        seo_title: '   ',
        seo_description: '',
      }

      const meta = buildGameSeoMetadata(game, {
        slug: 'splendor',
      })

      expect(meta.title).toBe('Tính điểm Splendor — Board Game | HomeBoard')
      expect(meta.description).toBe('Game thu thập đá quý kinh điển.')
      expect(meta.openGraph.images).toEqual([
        {
          url: '/og-image.png?v=2',
          width: 1200,
          height: 1200,
          alt: 'Board game Splendor',
        },
      ])
    })

    it('falls back safely when game is null', () => {
      const meta = buildGameSeoMetadata(null, {
        slug: 'ticket-to-ride',
        displayName: 'Ticket To Ride',
      })

      expect(meta.title).toBe('Tính điểm Ticket To Ride — Board Game | HomeBoard')
      expect(meta.description).toContain('Ticket To Ride')
      expect(meta.alternates.canonical).toBe(`${SITE_URL}/games/ticket-to-ride`)
      expect(meta.keywords).toContain('tính điểm Ticket To Ride')
    })
  })
})
