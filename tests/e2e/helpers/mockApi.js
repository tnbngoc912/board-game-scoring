const SVG_GAME_1 =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><rect width="160" height="160" rx="16" fill="#4A3422"/><text x="80" y="90" text-anchor="middle" fill="#FDE4D2" font-family="sans-serif" font-size="24" font-weight="bold">DUNE</text></svg>'
  )

const SVG_GAME_2 =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><rect width="160" height="160" rx="16" fill="#1E3A5F"/><text x="80" y="90" text-anchor="middle" fill="#E0F2FE" font-family="sans-serif" font-size="24" font-weight="bold">SETI</text></svg>'
  )

const SVG_AVATAR =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"><rect width="96" height="96" rx="48" fill="#8B5A2B"/><text x="48" y="58" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-size="34" font-weight="bold">L</text></svg>'
  )

export const MOCK_GROUP_ID = '6b1516367e5e6782621a6663'
export const MOCK_USER_ID = '69f5fe66f35ed9c08169b6c2'

export const MOCK_USER = {
  _id: MOCK_USER_ID,
  id: MOCK_USER_ID,
  name: 'Luân',
  email: 'luannn308@gmail.com',
  role: 'USER',
  avatar_url: SVG_AVATAR,
  permissions: {
    MATCH: ['READ', 'CREATE', 'EDIT', 'DELETE'],
    BOARDGAME: ['READ', 'CREATE', 'EDIT', 'DELETE'],
    USER: ['READ', 'CREATE', 'EDIT', 'DELETE'],
    CATEGORY: ['READ', 'CREATE', 'EDIT', 'DELETE'],
  },
  stats: {
    total_matches: 62,
    wins: 23,
    win_rate: 37.1,
    last_places: 7,
    average_rank: 2.55,
    most_played_game: {
      board_game_id: 'bg-1',
      name: 'Dune: Imperium – Uprising',
      thumbnail_url: SVG_GAME_1,
      played_count: 19,
    },
    most_won_game: {
      board_game_id: 'bg-1',
      name: 'Dune: Imperium – Uprising',
      thumbnail_url: SVG_GAME_1,
      win_count: 9,
      played_count: 19,
      win_rate: 47.4,
    },
    most_lost_game: {
      board_game_id: 'bg-2',
      name: 'SETI: Search for Extraterrestrial Intelligence',
      thumbnail_url: SVG_GAME_2,
      last_place_count: 3,
      played_count: 6,
      last_place_rate: 50,
    },
  },
}

export const MOCK_GROUPS = [
  {
    _id: MOCK_GROUP_ID,
    id: MOCK_GROUP_ID,
    name: 'CLB Homefun',
    slug: 'homefun',
    invite_code: 'HOMEFUN',
    description: 'Không gian lưu trữ điểm số CLB Homefun',
    is_default: true,
    member_count: 22,
    match_count: 112,
    my_role: 'OWNER',
    my_status: 'ACTIVE',
    my_permissions: MOCK_USER.permissions,
  },
]

export const MOCK_BOARD_GAMES = [
  {
    _id: 'bg-1',
    group_board_game_id: 'gbg-1',
    name: 'Dune: Imperium – Uprising',
    description: 'Deck-building & worker placement trên hành tinh Arrakis.',
    thumbnail_url: SVG_GAME_1,
    min_players: 2,
    max_players: 6,
    min_play_time: 60,
    max_play_time: 120,
    scoring_type: 'TOTAL_SCORE_ONLY',
    approval_status: 'APPROVED',
    category_ids: [{ _id: 'cat-1', name: 'Strategy' }],
    score_columns: [{ _id: 'col-1', name: 'Tổng điểm', type: 'number', weight: 1 }],
    factions: [
      { id: 'f1', name: 'Paul Atreides', icon_url: '' },
      { id: 'f2', name: 'Gurney Halleck', icon_url: '' },
    ],
    stats: { total_played: 19, highest_score: 14, last_played_at: '2026-12-06T08:00:00.000Z' },
  },
  {
    _id: 'bg-2',
    group_board_game_id: 'gbg-2',
    name: 'SETI: Search for Extraterrestrial Intelligence',
    description: 'Khám phá hệ mặt trời và tìm kiếm dấu vết ngoài hành tinh.',
    thumbnail_url: SVG_GAME_2,
    min_players: 1,
    max_players: 4,
    min_play_time: 40,
    max_play_time: 160,
    scoring_type: 'COLUMN_BASED',
    approval_status: 'APPROVED',
    category_ids: [{ _id: 'cat-1', name: 'Strategy' }],
    score_columns: [
      { _id: 'col-2', name: 'Điểm cơ bản', type: 'number', weight: 1 },
      { _id: 'col-3', name: 'Điểm cuối game', type: 'number', weight: 1 },
    ],
    factions: [],
    stats: { total_played: 14, highest_score: 210, last_played_at: '2026-12-01T12:00:00.000Z' },
  },
  {
    _id: 'bg-3',
    group_board_game_id: 'gbg-3',
    name: 'Eclipse: Second Dawn for the Galaxy',
    description: 'Chinh phục thiên hà theo phong cách 4X.',
    thumbnail_url: SVG_GAME_2,
    min_players: 2,
    max_players: 6,
    min_play_time: 60,
    max_play_time: 200,
    scoring_type: 'TOTAL_SCORE_ONLY',
    approval_status: 'APPROVED',
    category_ids: [{ _id: 'cat-1', name: 'Strategy' }],
    score_columns: [{ _id: 'col-4', name: 'Tổng điểm', type: 'number', weight: 1 }],
    factions: [],
    stats: { total_played: 9, highest_score: 48, last_played_at: '2026-11-29T13:30:00.000Z' },
  },
  {
    _id: 'bg-4',
    group_board_game_id: 'gbg-4',
    name: 'Race for the Galaxy',
    description: 'Xây dựng đế chế vũ trụ bằng bài tay.',
    thumbnail_url: SVG_GAME_1,
    min_players: 2,
    max_players: 4,
    min_play_time: 30,
    max_play_time: 60,
    scoring_type: 'TOTAL_SCORE_ONLY',
    approval_status: 'APPROVED',
    category_ids: [{ _id: 'cat-1', name: 'Strategy' }],
    score_columns: [{ _id: 'col-5', name: 'Tổng điểm', type: 'number', weight: 1 }],
    factions: [],
    stats: { total_played: 19, highest_score: 67, last_played_at: '2026-11-22T04:43:00.000Z' },
  },
]

export const MOCK_MEMBERS = [
  {
    _id: 'gm-1',
    group_id: MOCK_GROUP_ID,
    user_id: { _id: MOCK_USER_ID, name: 'Luân', email: 'luannn308@gmail.com', avatar_url: SVG_AVATAR, role: 'USER' },
    display_name: 'Luân',
    avatar_url: SVG_AVATAR,
    role: 'OWNER',
    status: 'ACTIVE',
    is_virtual: false,
    permissions: MOCK_USER.permissions,
    stats: { played_count: 62, win_count: 23, win_rate: 37.1, last_played_at: '2026-12-06T08:00:00.000Z' },
  },
  {
    _id: 'gm-2',
    group_id: MOCK_GROUP_ID,
    user_id: { _id: 'u-lam', name: 'Lâm', email: 'lam@example.com', avatar_url: SVG_AVATAR, role: 'USER' },
    display_name: 'Lâm',
    avatar_url: SVG_AVATAR,
    role: 'MEMBER',
    status: 'ACTIVE',
    is_virtual: false,
    permissions: MOCK_USER.permissions,
    stats: { played_count: 77, win_count: 21, win_rate: 27.27, last_played_at: '2026-12-06T08:00:00.000Z' },
  },
  {
    _id: 'gm-3',
    group_id: MOCK_GROUP_ID,
    user_id: { _id: 'u-ngoc', name: 'Ngọc', email: 'ngoc@example.com', avatar_url: SVG_AVATAR, role: 'USER' },
    display_name: 'Ngọc',
    avatar_url: SVG_AVATAR,
    role: 'MEMBER',
    status: 'ACTIVE',
    is_virtual: false,
    permissions: MOCK_USER.permissions,
    stats: { played_count: 89, win_count: 16, win_rate: 17.98, last_played_at: '2026-12-01T12:00:00.000Z' },
  },
]

export const MOCK_MATCHES = [
  {
    _id: 'm-1',
    match_id: 'm-1',
    board_game_id: 'bg-1',
    board_game_name: 'Dune: Imperium – Uprising',
    thumbnail_url: SVG_GAME_1,
    scoring_type: 'TOTAL_SCORE_ONLY',
    play_date: '2026-12-06T01:35:00.000Z',
    description: 'Luân - Quỳnh, Lâm - Ngọc, Kiên, Bảo áp đảo sức mạnh',
    player_count: 4,
    players: [
      { user_id: MOCK_USER_ID, name: 'Luân', total_score: 14, rank: 1, is_winner: true },
      { user_id: 'u-lam', name: 'Lâm', total_score: 11, rank: 2, is_winner: false },
      { user_id: 'u-ngoc', name: 'Ngọc', total_score: 9, rank: 3, is_winner: false },
    ],
  },
  {
    _id: 'm-2',
    match_id: 'm-2',
    board_game_id: 'bg-2',
    board_game_name: 'SETI: Search for Extraterrestrial Intelligence',
    thumbnail_url: SVG_GAME_2,
    scoring_type: 'COLUMN_BASED',
    play_date: '2026-11-29T13:38:00.000Z',
    description: 'Ngọc vàng, Quang lá, Luân biển, Bảo trắng',
    player_count: 4,
    players: [
      { user_id: 'u-lam', name: 'Lâm', total_score: 195, rank: 1, is_winner: true },
      { user_id: MOCK_USER_ID, name: 'Luân', total_score: 180, rank: 2, is_winner: false },
    ],
  },
  {
    _id: 'm-3',
    match_id: 'm-3',
    board_game_id: 'bg-4',
    board_game_name: 'Race for the Galaxy',
    thumbnail_url: SVG_GAME_1,
    scoring_type: 'TOTAL_SCORE_ONLY',
    play_date: '2026-11-22T04:43:00.000Z',
    description: 'Lâm bá chủ thiên hà. Nền văn minh Ngọc không sản xuất.',
    player_count: 3,
    players: [
      { user_id: 'u-lam', name: 'Lâm', total_score: 64, rank: 1, is_winner: true },
      { user_id: 'u-ngoc', name: 'Ngọc', total_score: 48, rank: 2, is_winner: false },
    ],
  },
]

export const MOCK_PUBLIC_CATEGORIES = [
  { _id: 'cat-1', name: 'Strategy' },
  { _id: 'cat-2', name: 'Eurogame' },
]

export const MOCK_PUBLIC_GAMES = [
  {
    ...MOCK_BOARD_GAMES[0],
    slug: 'dune-imperium-uprising',
  },
  {
    ...MOCK_BOARD_GAMES[1],
    slug: 'seti-search-for-extraterrestrial-intelligence',
  },
  {
    ...MOCK_BOARD_GAMES[2],
    slug: 'eclipse-second-dawn-for-the-galaxy',
  },
  {
    ...MOCK_BOARD_GAMES[3],
    slug: 'race-for-the-galaxy',
  },
]

function handlePublicApiRoute(route, url) {
  const path = url.pathname

  if (path.endsWith('/public/categories')) {
    return route.fulfill({ json: { success: true, data: MOCK_PUBLIC_CATEGORIES } })
  }

  if (path.endsWith('/public/games')) {
    const search = (url.searchParams.get('search') || '').trim().toLowerCase()
    const categoryId = url.searchParams.get('categoryId') || ''
    const pageNum = Math.max(1, Number(url.searchParams.get('page') || 1))
    const limit = Math.max(1, Number(url.searchParams.get('limit') || 12))

    let filtered = MOCK_PUBLIC_GAMES
    if (search) {
      filtered = filtered.filter((g) => g.name.toLowerCase().includes(search))
    }
    if (categoryId) {
      filtered = filtered.filter((g) =>
        (g.category_ids || []).some((cat) => String(cat._id || cat) === categoryId)
      )
    }

    const totalResults = filtered.length
    const totalPages = Math.max(1, Math.ceil(totalResults / limit))
    const start = (pageNum - 1) * limit
    const results = filtered.slice(start, start + limit)

    return route.fulfill({
      json: {
        success: true,
        data: {
          results,
          page: pageNum,
          limit,
          totalPages,
          totalResults,
        },
      },
    })
  }

  const publicDetailMatch = path.match(/\/public\/games\/([^/]+)$/)
  if (publicDetailMatch) {
    const slug = decodeURIComponent(publicDetailMatch[1])
    const found = MOCK_PUBLIC_GAMES.find((g) => g.slug === slug || g._id === slug)
    if (!found) {
      return route.fulfill({
        status: 404,
        json: { success: false, message: 'Không tìm thấy BoardGame' },
      })
    }
    return route.fulfill({ json: { success: true, data: found } })
  }

  return null
}

export async function setupPublicApiMocks(page) {
  await page.addInitScript(() => {
    window.sessionStorage.setItem('bg_splash_shown', 'true')
    window.localStorage.setItem('ios_install_prompt_dismissed', 'true')
  })

  await page.route('**/api/v1/public/**', async (route) => {
    const url = new URL(route.request().url())
    const handled = handlePublicApiRoute(route, url)
    if (handled) return handled
    return route.fulfill({ json: { success: true, data: [] } })
  })
}

export async function setupAuthenticatedSession(page) {
  await page.addInitScript(
    ({ token, groupId, user }) => {
      window.sessionStorage.setItem('bg_splash_shown', 'true')
      window.localStorage.setItem('scorekeeper_auth_token', token)
      window.localStorage.setItem('active_group_id', groupId)
      window.localStorage.setItem(
        'scorekeeper-auth',
        JSON.stringify({ state: { token, user }, version: 0 })
      )
      window.localStorage.setItem('scorekeeper_fcm_prompt_dismissed', String(Date.now() + 86400000))
      window.localStorage.setItem('ios_install_prompt_dismissed', 'true')
    },
    { token: 'mock-jwt-token-for-visual-test', groupId: MOCK_GROUP_ID, user: MOCK_USER }
  )

  await page.route('**/api/v1/**', async (route) => {
    const url = new URL(route.request().url())
    const path = url.pathname

    const publicHandled = handlePublicApiRoute(route, url)
    if (publicHandled) return publicHandled

    if (path.endsWith('/users/me')) {
      return route.fulfill({ json: { success: true, data: MOCK_USER } })
    }
    if (path.includes('/users/') && path.endsWith('/game-stats')) {
      return route.fulfill({
        json: {
          success: true,
          data: {
            games: [
              {
                board_game_id: 'bg-1',
                name: 'Dune: Imperium – Uprising',
                thumbnail_url: SVG_GAME_1,
                played_count: 19,
                win_count: 9,
                win_rate: 47.4,
                last_place_count: 2,
                best_score: 14,
              },
              {
                board_game_id: 'bg-2',
                name: 'SETI: Search for Extraterrestrial Intelligence',
                thumbnail_url: SVG_GAME_2,
                played_count: 6,
                win_count: 2,
                win_rate: 33.3,
                last_place_count: 3,
                best_score: 210,
              },
            ],
            summary: MOCK_USER.stats,
          },
        },
      })
    }
    if (path.endsWith('/groups/my-groups')) {
      return route.fulfill({ json: { success: true, data: MOCK_GROUPS } })
    }
    if (path.endsWith(`/groups/${MOCK_GROUP_ID}/board-games`)) {
      return route.fulfill({ json: { success: true, data: MOCK_BOARD_GAMES } })
    }
    if (path.endsWith(`/groups/${MOCK_GROUP_ID}/members`)) {
      return route.fulfill({ json: { success: true, data: MOCK_MEMBERS } })
    }
    if (path.endsWith(`/groups/${MOCK_GROUP_ID}`)) {
      return route.fulfill({ json: { success: true, data: MOCK_GROUPS[0] } })
    }
    if (path.endsWith('/board-games')) {
      return route.fulfill({
        json: {
          success: true,
          data: MOCK_BOARD_GAMES,
          pagination: { page: 1, limit: 20, total: MOCK_BOARD_GAMES.length, totalPages: 1 },
        },
      })
    }
    if (path.endsWith('/matches')) {
      return route.fulfill({
        json: {
          success: true,
          data: MOCK_MATCHES,
          pagination: { page: 1, limit: 20, total: MOCK_MATCHES.length, totalPages: 1 },
        },
      })
    }
    if (path.endsWith('/matches/m-1/comments')) {
      return route.fulfill({
        json: {
          success: true,
          data: [
            {
              _id: 'cmt-1',
              content: 'Ván này căng quá!',
              created_at: '2026-12-06T02:00:00.000Z',
              user_id: { _id: 'u-lam', name: 'Lâm', avatar_url: SVG_AVATAR },
            },
          ],
        },
      })
    }
    if (path.endsWith('/matches/m-1')) {
      return route.fulfill({
        json: {
          success: true,
          data: {
            ...MOCK_MATCHES[0],
            board_game: MOCK_BOARD_GAMES[0],
            score_columns: MOCK_BOARD_GAMES[0].score_columns,
            image_attachments: [],
            players: [
              {
                user_id: MOCK_USER_ID,
                name: 'Luân',
                avatar_url: SVG_AVATAR,
                total_score: 14,
                rank: 1,
                is_winner: true,
                scores: { 'col-1': 14 },
              },
              {
                user_id: 'u-lam',
                name: 'Lâm',
                avatar_url: SVG_AVATAR,
                total_score: 11,
                rank: 2,
                is_winner: false,
                scores: { 'col-1': 11 },
              },
              {
                user_id: 'u-ngoc',
                name: 'Ngọc',
                avatar_url: SVG_AVATAR,
                total_score: 9,
                rank: 3,
                is_winner: false,
                scores: { 'col-1': 9 },
              },
            ],
          },
        },
      })
    }
    if (path.includes('/board-games/') && path.endsWith('/overview')) {
      return route.fulfill({
        json: {
          success: true,
          data: {
            ...MOCK_BOARD_GAMES[0],
            highest_score: 14,
            highest_score_player: { user_id: MOCK_USER_ID, name: 'Luân', score: 14, avatar_url: SVG_AVATAR },
            leaderboard: [
              { user_id: MOCK_USER_ID, name: 'Luân', avatar_url: SVG_AVATAR, win_count: 9, wins: 9, rank: 1 },
              { user_id: 'u-lam', name: 'Lâm', avatar_url: SVG_AVATAR, win_count: 6, wins: 6, rank: 2 },
              { user_id: 'u-ngoc', name: 'Ngọc', avatar_url: SVG_AVATAR, win_count: 4, wins: 4, rank: 3 },
            ],
            user_record: {
              highest_score: 14,
              highest_score_match_id: 'm-1',
              rank: 1,
              wins: 9,
              last_places: 2,
            },
          },
        },
      })
    }
    if (path.includes('/board-games/') && path.endsWith('/my-record')) {
      return route.fulfill({
        json: {
          success: true,
          data: {
            highest_score: 14,
            highest_score_match_id: 'm-1',
            rank: 1,
            wins: 9,
            last_places: 2,
          },
        },
      })
    }
    if (path.endsWith('/users')) {
      return route.fulfill({
        json: {
          success: true,
          data: MOCK_MEMBERS.map((m) => m.user_id),
        },
      })
    }

    return route.fulfill({ json: { success: true, data: [] } })
  })
}
