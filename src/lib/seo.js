export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.homeboard.fun').replace(/\/+$/, '')

const DEFAULT_OG_IMAGE = '/og-image.png?v=2'
const SEO_FETCH_TIMEOUT_MS = 3000
const SEO_REVALIDATE_SECONDS = 300

export const DEFAULT_SEO_PAGES = {
  home: {
    title: 'HomeBoard — Tính điểm Board Game online miễn phí (BGScore)',
    description:
      'Web tính điểm, ghi điểm và lưu lịch sử chơi board game miễn phí trên điện thoại. Có sẵn bảng điểm nhiều tựa boardgame phổ biến và vòng quay chọn game ngẫu nhiên.',
    keywords: [
      'HomeBoard',
      'HomeBoardFun',
      'homeboard.fun',
      'tính điểm board game',
      'ghi điểm boardgame',
      'chấm điểm board game',
      'bảng điểm boardgame',
      'app tính điểm board game',
      'lưu điểm board game',
      'board game online',
      'chọn board game ngẫu nhiên',
      'BGScore',
    ],
    ogImage: DEFAULT_OG_IMAGE,
  },
  games: {
    title: 'Danh sách Board Game & Tính điểm online | HomeBoard',
    description:
      'Tra cứu các tựa board game phổ biến, số người chơi, thời gian chơi, cách tính điểm và phe phái. Chọn game và ghi điểm nhanh miễn phí trên HomeBoard.',
    keywords: [
      'danh sách board game',
      'các game board game hay',
      'tính điểm board game',
      'bảng điểm boardgame',
      'cách tính điểm board game',
      'boardgame việt nam',
      'HomeBoard',
      'HomeBoardFun',
    ],
    ogImage: DEFAULT_OG_IMAGE,
  },
  guides: {
    title: 'Hướng dẫn Board Game, Mẹo Tính Điểm & Chọn Game | HomeBoard',
    description:
      'Chuyên mục hướng dẫn chơi board game bằng tiếng Việt: gợi ý chọn game theo số người chơi, quy trình tính điểm Eurogame, luật phân xử hòa và kinh nghiệm tổ chức nhóm chơi.',
    keywords: [
      'hướng dẫn board game',
      'cách tính điểm board game',
      'chọn board game cho người mới',
      'board game 2 người',
      'board game 4 người',
      'luật phân xử hòa board game',
      'HomeBoard',
    ],
    ogImage: '/images/guides/group-night.jpg',
  },
  random: {
    title: 'Vòng quay chọn Board Game ngẫu nhiên | HomeBoard',
    description:
      'Hôm nay chơi board game gì? Quay vòng quay chọn board game ngẫu nhiên theo số người chơi, dùng tủ game nhóm hoặc tự thêm danh sách miễn phí trên HomeBoard.',
    keywords: [
      'vòng quay chọn board game',
      'chọn board game ngẫu nhiên',
      'hôm nay chơi board game gì',
      'random board game',
      'gợi ý board game theo số người chơi',
      'HomeBoard',
      'HomeBoardFun',
    ],
    ogImage: DEFAULT_OG_IMAGE,
  },
  about: {
    title: 'Giới thiệu & Liên hệ | HomeBoard',
    description:
      'Tìm hiểu về HomeBoard & ứng dụng ghi điểm BGScore — nền tảng tính điểm Boardgame miễn phí, lưu lịch sử ván chơi và thư viện luật chơi cho cộng đồng Boardgame Việt Nam.',
    keywords: [
      'HomeBoard',
      'HomeBoardFun',
      'homeboard.fun',
      'BGScore',
      'giới thiệu HomeBoard',
      'tính điểm board game',
      'boardgame việt nam',
    ],
    ogImage: DEFAULT_OG_IMAGE,
  },
}

function getBackendUrl() {
  return (process.env.BACKEND_PROXY_TARGET || 'https://api.homeboard.fun').replace(/\/+$/, '')
}

function toNonEmptyString(value) {
  if (typeof value !== 'string') return ''
  return value.trim()
}

function normalizeKeywords(value, fallbackKeywords = []) {
  if (!Array.isArray(value)) return [...fallbackKeywords]
  const cleaned = value
    .map((item) => toNonEmptyString(item))
    .filter(Boolean)
  return cleaned.length > 0 ? cleaned : [...fallbackKeywords]
}

function cloneDefaultSeoPages() {
  return Object.fromEntries(
    Object.entries(DEFAULT_SEO_PAGES).map(([key, config]) => [
      key,
      {
        ...config,
        keywords: [...config.keywords],
      },
    ])
  )
}

function mergePageConfig(defaultConfig, dynamicConfig) {
  const base = defaultConfig || {
    title: 'HomeBoard',
    description: '',
    keywords: [],
    ogImage: DEFAULT_OG_IMAGE,
  }

  if (!dynamicConfig || typeof dynamicConfig !== 'object') {
    return {
      ...base,
      keywords: [...(base.keywords || [])],
    }
  }

  const title = toNonEmptyString(dynamicConfig.title) || base.title
  const description = toNonEmptyString(dynamicConfig.description) || base.description
  const keywords = normalizeKeywords(dynamicConfig.keywords, base.keywords)
  const ogImage = toNonEmptyString(dynamicConfig.ogImage) || base.ogImage || DEFAULT_OG_IMAGE

  return {
    title,
    description,
    keywords,
    ogImage,
  }
}

export function normalizeSeoPagesConfig(rawPages) {
  const defaults = cloneDefaultSeoPages()
  if (!rawPages || typeof rawPages !== 'object') {
    return defaults
  }

  const result = {}
  for (const key of Object.keys(defaults)) {
    result[key] = mergePageConfig(defaults[key], rawPages[key])
  }
  return result
}

export async function fetchSeoPagesConfig(options = {}) {
  const {
    timeoutMs = SEO_FETCH_TIMEOUT_MS,
    backendUrl = getBackendUrl(),
    fetchImpl = fetch,
  } = options

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs)

  try {
    const res = await fetchImpl(`${backendUrl}/api/v1/public/seo/pages`, {
      signal: controller.signal,
      next: { revalidate: SEO_REVALIDATE_SECONDS },
    })

    if (!res?.ok) {
      return cloneDefaultSeoPages()
    }

    const payload = await res.json()
    const data = payload?.data
    if (!data || typeof data !== 'object') {
      return cloneDefaultSeoPages()
    }

    return normalizeSeoPagesConfig(data)
  } catch {
    return cloneDefaultSeoPages()
  } finally {
    clearTimeout(timeoutId)
  }
}

const DYNAMIC_PAGE_OG_PATHS = {
  home: '/opengraph-image',
  games: '/games/opengraph-image',
  random: '/random/opengraph-image',
  about: '/about/opengraph-image',
}

function shortHash(value = '') {
  let hash = 5381
  const str = String(value)
  for (let i = 0; i < str.length; i += 1) {
    hash = ((hash << 5) + hash + str.charCodeAt(i)) >>> 0
  }
  return hash.toString(36)
}

export function buildDynamicPageOgUrl(pageKey, rightImageUrl) {
  const ogPath = DYNAMIC_PAGE_OG_PATHS[pageKey] || DYNAMIC_PAGE_OG_PATHS.home
  const base = `${SITE_URL}${ogPath}`
  if (rightImageUrl && rightImageUrl !== DEFAULT_OG_IMAGE) {
    return `${base}?v=${shortHash(rightImageUrl)}`
  }
  return base
}

export function buildPageMetadata(pageKey, dynamicPages, overrides = {}) {
  const defaultConfig = DEFAULT_SEO_PAGES[pageKey] || DEFAULT_SEO_PAGES.home
  const resolved = mergePageConfig(defaultConfig, dynamicPages?.[pageKey])

  const {
    openGraph: openGraphOverrides = {},
    twitter: twitterOverrides = {},
    ...restOverrides
  } = overrides

  const title = toNonEmptyString(restOverrides.title) || resolved.title
  const description = toNonEmptyString(restOverrides.description) || resolved.description
  const keywords = Array.isArray(restOverrides.keywords)
    ? restOverrides.keywords
    : resolved.keywords

  const dynamicOgUrl = buildDynamicPageOgUrl(pageKey, resolved.ogImage)
  const defaultOgImages = [
    {
      url: dynamicOgUrl,
      width: 1200,
      height: 630,
      alt: title,
    },
  ]

  const openGraph = {
    title,
    description,
    type: 'website',
    locale: 'vi_VN',
    siteName: 'HomeBoard',
    images: defaultOgImages,
    ...openGraphOverrides,
  }

  const twitter = {
    card: 'summary_large_image',
    title,
    description,
    images: [dynamicOgUrl],
    ...twitterOverrides,
  }

  return {
    ...restOverrides,
    title,
    description,
    keywords,
    openGraph,
    twitter,
  }
}

export function buildGameSeoMetadata(game, fallback = {}) {
  const displayName =
    toNonEmptyString(game?.name) ||
    toNonEmptyString(fallback.displayName) ||
    'Board Game'

  const fallbackTitle =
    toNonEmptyString(fallback.title) || `Tính điểm ${displayName} — Board Game | HomeBoard`
  const fallbackDescription =
    toNonEmptyString(fallback.description) ||
    toNonEmptyString(game?.description) ||
    `Tính điểm ${displayName} nhanh trên điện thoại. Xem số người chơi, thời lượng, các mục chấm điểm và phe phái của board game ${displayName} trên HomeBoard.`

  const title = toNonEmptyString(game?.seo_title) || fallbackTitle
  const description = toNonEmptyString(game?.seo_description) || fallbackDescription

  const canonicalUrl =
    toNonEmptyString(fallback.canonicalUrl) ||
    (fallback.slug ? `${SITE_URL}/games/${encodeURIComponent(fallback.slug)}` : `${SITE_URL}/games`)

  const ogImages =
    Array.isArray(fallback.ogImages) && fallback.ogImages.length > 0
      ? fallback.ogImages
      : game?.thumbnail_url
        ? [{ url: game.thumbnail_url, alt: `Board game ${displayName}` }]
        : [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 1200, alt: `Board game ${displayName}` }]

  const keywords =
    Array.isArray(fallback.keywords) && fallback.keywords.length > 0
      ? fallback.keywords
      : [
          `tính điểm ${displayName}`,
          `cách tính điểm ${displayName}`,
          `bảng điểm ${displayName}`,
          `${displayName} board game`,
          `chấm điểm ${displayName}`,
          'tính điểm board game',
          'HomeBoard',
          'HomeBoardFun',
          'BGScore',
        ]

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: 'article',
      images: ogImages,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ogImages.map((img) => (typeof img === 'string' ? img : img.url)),
    },
  }
}
