import '../../styles/features/public-hub.css'
import { GamesHubClient } from './GamesHubClient'

const SITE_URL = 'https://www.homeboard.fun'
const BACKEND_URL = process.env.BACKEND_PROXY_TARGET || 'https://api.homeboard.fun'

export const revalidate = 300

export const metadata = {
  title: 'Danh sách Board Game & Tính điểm online | BGScore',
  description:
    'Tra cứu các tựa board game phổ biến, số người chơi, thời gian chơi, cách tính điểm và phe phái. Chọn game và ghi điểm nhanh miễn phí trên BGScore.',
  keywords: [
    'danh sách board game',
    'các game board game hay',
    'tính điểm board game',
    'bảng điểm boardgame',
    'cách tính điểm board game',
    'boardgame việt nam',
  ],
  alternates: {
    canonical: `${SITE_URL}/games`,
  },
  openGraph: {
    title: 'Danh sách Board Game & Tính điểm online | BGScore',
    description:
      'Tra cứu các tựa board game phổ biến, số người chơi, cách tính điểm và phe phái miễn phí trên BGScore.',
    url: `${SITE_URL}/games`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Danh sách Board Game & Tính điểm online | BGScore',
    description:
      'Tra cứu các tựa board game phổ biến, số người chơi, cách tính điểm và phe phái miễn phí trên BGScore.',
  },
}

const GAMES_HUB_FAQS = [
  {
    question: 'Làm sao tính điểm board game nhanh trên điện thoại?',
    answer:
      'Bạn chỉ cần chọn tựa board game trong danh sách trên BGScore để xem các mục điểm mẫu, sau đó đăng nhập để tạo ván chơi mới, nhập điểm từng người và để hệ thống tự cộng tổng, xếp hạng và lưu lịch sử miễn phí.',
  },
  {
    question: 'Có cần đăng nhập để xem thông tin và cách tính điểm board game không?',
    answer:
      'Không cần. Bạn có thể tra cứu công khai số người chơi, thời lượng, danh sách phe phái và cấu trúc bảng điểm của mọi tựa game trên trang này mà không cần tạo tài khoản.',
  },
  {
    question: 'Nhóm bạn chưa biết hôm nay chơi board game gì thì chọn thế nào?',
    answer:
      'Bạn có thể lọc theo thể loại ngay tại thư viện hoặc mở Vòng quay chọn Board Game ngẫu nhiên trên BGScore để lọc theo đúng số người chơi (2, 3, 4, 5, 6+ người) và quay chốt game trong vài giây.',
  },
]

function getGameSlug(game) {
  if (game?.slug && typeof game.slug === 'string' && game.slug.trim()) {
    return game.slug.trim()
  }
  if (game?.name) {
    return game.name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
  }
  return String(game?._id || '')
}

async function fetchInitialHubData() {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), 3000)

  try {
    const [gamesRes, categoriesRes] = await Promise.all([
      fetch(`${BACKEND_URL}/api/v1/public/games?page=1&limit=12`, {
        signal: controller.signal,
        next: { revalidate: 300 },
      }),
      fetch(`${BACKEND_URL}/api/v1/public/categories`, {
        signal: controller.signal,
        next: { revalidate: 300 },
      }),
    ])

    let games = []
    let totalResults = 0
    let totalPages = 1

    if (gamesRes.ok) {
      const payload = await gamesRes.json()
      const data = payload?.data
      if (Array.isArray(data)) {
        games = data
        totalResults = data.length
      } else if (Array.isArray(data?.results)) {
        games = data.results
        totalResults = typeof data.totalResults === 'number' ? data.totalResults : games.length
        totalPages = typeof data.totalPages === 'number' ? Math.max(1, data.totalPages) : 1
      }
    }

    let categories = []
    if (categoriesRes.ok) {
      const catPayload = await categoriesRes.json()
      categories = Array.isArray(catPayload?.data) ? catPayload.data : []
    }

    return { games, totalResults, totalPages, categories }
  } catch {
    return { games: [], totalResults: 0, totalPages: 1, categories: [] }
  } finally {
    clearTimeout(timeoutId)
  }
}

export default async function PublicGamesPage() {
  const { games, totalResults, totalPages, categories } = await fetchInitialHubData()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'Danh sách Board Game & Tính điểm online',
        url: `${SITE_URL}/games`,
        inLanguage: 'vi-VN',
        description: metadata.description,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Board Game', item: `${SITE_URL}/games` },
        ],
      },
      ...(games.length > 0
        ? [
            {
              '@type': 'ItemList',
              name: 'Danh sách Board Game phổ biến trên BGScore',
              numberOfItems: totalResults || games.length,
              itemListElement: games.map((game, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: game.name,
                url: `${SITE_URL}/games/${encodeURIComponent(getGameSlug(game))}`,
              })),
            },
          ]
        : []),
      {
        '@type': 'FAQPage',
        mainEntity: GAMES_HUB_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GamesHubClient
        initialGames={games}
        initialTotalResults={totalResults}
        initialTotalPages={totalPages}
        initialCategories={categories}
        faqs={GAMES_HUB_FAQS}
      />
    </>
  )
}
