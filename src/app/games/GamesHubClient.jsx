'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Clock, Search, Users, X, LogIn, BookOpen, Dices } from 'lucide-react'

const SCORING_TYPE_LABELS = {
  COLUMN_BASED: 'Tính theo cột điểm',
  TOTAL_SCORE_ONLY: 'Nhập tổng điểm',
  WINNER_ONLY: 'Chọn người thắng',
}

const PLAYER_COUNT_FILTERS = [
  { id: 'all', label: 'Mọi số người' },
  { id: '2', label: '2 người' },
  { id: '3-4', label: '3–4 người' },
  { id: '5+', label: 'Nhóm đông 5+' },
]

const PLAY_OCCASION_GUIDES = [
  {
    title: 'Khởi động nhanh (20–45 phút)',
    desc: 'Phù hợp mở đầu buổi họp mặt hoặc chơi giữa giờ nghỉ. Luật dễ giải thích trong 3 phút, ít thời gian chờ lượt và có thể chơi liên tiếp nhiều ván.',
    tip: 'Gợi ý cách chấm: Thường dùng bảng điểm 3–5 cột cơ bản hoặc tính tổng nhanh.',
    filterId: '2',
    actionLabel: 'Lọc game cho 2 người',
  },
  {
    title: 'Chiến thuật cho nhóm 3–4 người',
    desc: 'Điểm ngọt của phần lớn Eurogame và game xây dựng động cơ. Có chiều sâu quản lý tài nguyên, nhiều hướng ăn điểm và phe phái khác biệt.',
    tip: 'Gợi ý cách chấm: Bảng điểm chi tiết theo từng hạng mục giúp tổng kết cuối ván minh bạch.',
    filterId: '3-4',
    actionLabel: 'Lọc game 3–4 người',
  },
  {
    title: 'Tiệc tùng nhóm đông (5+ người)',
    desc: 'Ưu tiên tương tác cao, suy luận, đấu giá hoặc chia phe. Ai cũng được tham gia liên tục mà không bị chờ lâu giữa các lượt.',
    tip: 'Gợi ý cách chấm: Chấm theo phe thắng hoặc chọn người thắng trực tiếp cực nhanh.',
    filterId: '5+',
    actionLabel: 'Lọc game nhóm đông 5+',
  },
]

function matchesPlayerFilter(game, filterId) {
  if (!filterId || filterId === 'all') return true
  const minP = Number(game?.min_players) || 1
  const maxP = Number(game?.max_players) || 99
  if (filterId === '2') return minP <= 2 && maxP >= 2
  if (filterId === '3-4') return minP <= 4 && maxP >= 3
  if (filterId === '5+') return maxP >= 5
  return true
}

function getGameInitials(name = '') {
  const words = name.trim().split(/\s+/).filter(Boolean)
  if (words.length === 0) return 'BG'
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase()
  return `${words[0][0]}${words[1][0]}`.toUpperCase()
}

function formatPlayers(min, max) {
  if (!min && !max) return '2+ người'
  if (min && max && min !== max) return `${min}–${max} người`
  return `${min || max} người`
}

function formatPlayTime(min, max) {
  if (!min && !max) return 'Linh hoạt'
  if (min && max && min !== max) return `${min}–${max} phút`
  return `${min || max} phút`
}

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

function normalizeGamesPayload(payload) {
  const data = payload?.data
  if (Array.isArray(data)) {
    return {
      results: data,
      totalResults: data.length,
      page: 1,
      totalPages: 1,
    }
  }

  const results = Array.isArray(data?.results) ? data.results : []
  return {
    results,
    totalResults: typeof data?.totalResults === 'number' ? data.totalResults : results.length,
    page: typeof data?.page === 'number' ? data.page : 1,
    totalPages: typeof data?.totalPages === 'number' ? Math.max(1, data.totalPages) : 1,
  }
}

export function GamesHubClient({
  initialGames = [],
  initialTotalResults = 0,
  initialTotalPages = 1,
  initialCategories = [],
  faqs = [],
}) {
  const hasInitialGames = Array.isArray(initialGames) && initialGames.length > 0
  const hasInitialCategories = Array.isArray(initialCategories) && initialCategories.length > 0

  const [games, setGames] = useState(initialGames)
  const [categories, setCategories] = useState(initialCategories)
  const [searchInput, setSearchInput] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedPlayers, setSelectedPlayers] = useState('all')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(Math.max(1, initialTotalPages))
  const [totalResults, setTotalResults] = useState(initialTotalResults || initialGames.length)
  const [loading, setLoading] = useState(!hasInitialGames)
  const [errorMessage, setErrorMessage] = useState('')
  const skippedInitialFetchRef = React.useRef(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim())
      setPage(1)
    }, 250)

    return () => clearTimeout(timer)
  }, [searchInput])

  useEffect(() => {
    if (hasInitialCategories) return undefined
    const controller = new AbortController()

    async function loadCategories() {
      try {
        const res = await fetch('/api/v1/public/categories', {
          signal: controller.signal,
        })
        if (!res.ok) return
        const payload = await res.json()
        const list = Array.isArray(payload?.data) ? payload.data : []
        setCategories(list)
      } catch (err) {
        if (err?.name !== 'AbortError') {
          setCategories([])
        }
      }
    }

    loadCategories()
    return () => controller.abort()
  }, [hasInitialCategories])

  useEffect(() => {
    if (
      hasInitialGames &&
      !skippedInitialFetchRef.current &&
      page === 1 &&
      !debouncedSearch &&
      selectedCategory === 'all'
    ) {
      skippedInitialFetchRef.current = true
      return undefined
    }

    const controller = new AbortController()

    async function loadGames() {
      setLoading(true)
      setErrorMessage('')

      try {
        const params = new URLSearchParams()
        params.set('page', String(page))
        params.set('limit', '12')
        if (debouncedSearch) params.set('search', debouncedSearch)
        if (selectedCategory && selectedCategory !== 'all') {
          params.set('categoryId', selectedCategory)
        }

        const res = await fetch(`/api/v1/public/games?${params.toString()}`, {
          signal: controller.signal,
        })

        if (!res.ok) {
          throw new Error('Không thể tải danh sách BoardGame lúc này.')
        }

        const payload = await res.json()
        const normalized = normalizeGamesPayload(payload)
        setGames(normalized.results)
        setTotalResults(normalized.totalResults)
        setTotalPages(normalized.totalPages)
      } catch (err) {
        if (err?.name === 'AbortError') return
        setGames([])
        setTotalResults(0)
        setTotalPages(1)
        setErrorMessage('Không thể tải danh sách BoardGame. Vui lòng thử lại sau.')
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadGames()
    return () => controller.abort()
  }, [debouncedSearch, selectedCategory, page])

  function handleSelectCategory(categoryId) {
    setSelectedCategory(categoryId)
    setPage(1)
  }

  function handleResetFilters() {
    setSearchInput('')
    setDebouncedSearch('')
    setSelectedCategory('all')
    setSelectedPlayers('all')
    setPage(1)
  }

  const visibleGames = games.filter((g) => matchesPlayerFilter(g, selectedPlayers))

  return (
    <div className="public-hub-page">
      <header className="public-hub-header">
        <div className="public-hub-header-inner">
          <Link href="/" className="public-hub-brand" aria-label="HomeBoard Trang chủ">
            <Image
              src="/logo.png"
              alt="HomeBoard"
              width={34}
              height={34}
              unoptimized
              priority
              className="public-hub-brand-logo"
            />
            <span>HomeBoard</span>
          </Link>

          <nav className="public-hub-header-actions" aria-label="Điều hướng chính">
            <Link href="/guides" className="public-hub-nav-link">
              Hướng dẫn
            </Link>
            <Link href="/random" className="public-hub-nav-link">
              Vòng quay
            </Link>
            <Link href="/about" className="public-hub-nav-link">
              Giới thiệu
            </Link>
            <Link href="/login" className="public-hub-login-btn">
              <LogIn size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Đăng nhập</span>
            </Link>
          </nav>
        </div>
      </header>

      <main className="public-hub-container">
        <section className="public-hub-hero">
          <span className="public-hub-badge">Thư viện Board Game</span>
          <h1 className="public-hub-title">Danh sách Board Game &amp; Cách tính điểm</h1>
          <p className="public-hub-subtitle">
            Tra cứu nhanh số người chơi, thời lượng, các mục tính điểm và danh sách phe phái của các tựa board game
            phổ biến. Chọn game để xem chi tiết hoặc dùng bảng ghi điểm miễn phí trên BGScore.
          </p>
          <div className="public-hub-hero-actions">
            <Link href="/random" className="public-hub-btn-secondary">
              <Dices size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Vòng quay chọn game ngẫu nhiên</span>
            </Link>
          </div>
        </section>

        <section className="public-hub-controls" aria-label="Tìm kiếm và lọc BoardGame">
          <div className="public-hub-search-box">
            <span className="public-hub-search-icon" aria-hidden="true">
              <Search size={16} strokeWidth={1.5} />
            </span>
            <input
              type="search"
              className="public-hub-search-input"
              placeholder="Tìm tên BoardGame (ví dụ: Dune, SETI, Eclipse...)"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              aria-label="Tìm kiếm BoardGame"
            />
            {searchInput ? (
              <button
                type="button"
                className="public-hub-search-clear"
                onClick={() => setSearchInput('')}
                aria-label="Xóa từ khóa tìm kiếm"
              >
                <X size={16} strokeWidth={1.5} />
              </button>
            ) : null}
          </div>

          <div className="public-hub-categories" role="tablist" aria-label="Lọc theo thể loại">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              className={`public-hub-chip ${selectedCategory === 'all' ? 'is-active' : ''}`}
              onClick={() => handleSelectCategory('all')}
            >
              Tất cả
            </button>
            {categories.map((cat) => {
              const catId = String(cat._id || cat.id)
              const isActive = selectedCategory === catId
              return (
                <button
                  key={catId}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`public-hub-chip ${isActive ? 'is-active' : ''}`}
                  onClick={() => handleSelectCategory(catId)}
                >
                  {cat.name}
                </button>
              )
            })}
          </div>

          <div className="public-hub-player-chips" role="group" aria-label="Lọc theo số người chơi">
            <span className="public-hub-filter-label">Số người chơi:</span>
            {PLAYER_COUNT_FILTERS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`public-hub-chip ${selectedPlayers === opt.id ? 'is-active' : ''}`}
                onClick={() => setSelectedPlayers(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </section>

        <section className="public-hub-grid-wrap" aria-live="polite">
          {!loading && !errorMessage && games.length > 0 ? (
            <div className="public-hub-result-meta">
              <span>
                Hiển thị <strong>{visibleGames.length}</strong> / {totalResults} tựa game
              </span>
              {selectedCategory !== 'all' || selectedPlayers !== 'all' || debouncedSearch ? (
                <button type="button" className="public-hub-reset-btn" onClick={handleResetFilters}>
                  Xóa bộ lọc
                </button>
              ) : null}
            </div>
          ) : null}

          {loading ? (
            <div className="public-hub-grid" aria-label="Đang tải danh sách BoardGame">
              {[0, 1, 2, 3].map((item) => (
                <div key={item} className="public-game-skeleton" />
              ))}
            </div>
          ) : errorMessage ? (
            <div className="public-hub-empty">
              <h2>Không thể tải dữ liệu</h2>
              <p>{errorMessage}</p>
              <button type="button" className="public-hub-btn-secondary" onClick={handleResetFilters}>
                Thử tải lại
              </button>
            </div>
          ) : visibleGames.length === 0 ? (
            <div className="public-hub-empty">
              <h2>Chưa tìm thấy BoardGame phù hợp</h2>
              <p>Hãy thử từ khóa khác, đổi số người chơi hoặc chuyển về danh mục Tất cả để khám phá thêm.</p>
              <button type="button" className="public-hub-btn-secondary" onClick={handleResetFilters}>
                Xem tất cả BoardGame
              </button>
            </div>
          ) : (
            <div className="public-hub-grid">
              {visibleGames.map((game, index) => {
                const slug = getGameSlug(game)
                const categoryList = Array.isArray(game.category_ids) ? game.category_ids : []
                const scoringLabel = SCORING_TYPE_LABELS[game.scoring_type] || 'Ghi điểm linh hoạt'
                const isAboveFold = index < 2

                return (
                  <Link
                    key={game._id || slug}
                    href={`/games/${encodeURIComponent(slug)}`}
                    className="public-game-card"
                  >
                    <div className="public-game-thumb">
                      {game.thumbnail_url ? (
                        <img
                          src={game.thumbnail_url}
                          alt={game.name}
                          width={84}
                          height={84}
                          loading={isAboveFold ? 'eager' : 'lazy'}
                          decoding="async"
                          fetchPriority={isAboveFold ? 'high' : undefined}
                        />
                      ) : (
                        <span aria-hidden="true">{getGameInitials(game.name)}</span>
                      )}
                    </div>

                    <div className="public-game-body">
                      <h2 className="public-game-name">{game.name}</h2>

                      <div className="public-game-meta">
                        <span className="public-game-meta-item">
                          <Users size={15} strokeWidth={1.5} aria-hidden="true" />
                          {formatPlayers(game.min_players, game.max_players)}
                        </span>
                        <span className="public-game-meta-item">
                          <Clock size={15} strokeWidth={1.5} aria-hidden="true" />
                          {formatPlayTime(game.min_play_time, game.max_play_time)}
                        </span>
                      </div>

                      {game.description ? (
                        <p className="public-game-desc">{game.description}</p>
                      ) : null}

                      <div className="public-game-tags">
                        {categoryList.slice(0, 2).map((cat) => (
                          <span key={cat._id || cat.name} className="public-game-tag">
                            {typeof cat === 'string' ? cat : cat.name}
                          </span>
                        ))}
                        <span className="public-game-tag">{scoringLabel}</span>
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          )}

          {!loading && totalPages > 1 ? (
            <nav className="public-hub-pagination" aria-label="Phân trang danh sách BoardGame">
              <button
                type="button"
                className="public-hub-page-btn"
                disabled={page <= 1}
                onClick={() => setPage((current) => Math.max(1, current - 1))}
              >
                Trang trước
              </button>
              <span className="public-hub-page-info">
                Trang {page} / {totalPages}
              </span>
              <button
                type="button"
                className="public-hub-page-btn"
                disabled={page >= totalPages}
                onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
              >
                Trang sau
              </button>
            </nav>
          ) : null}
        </section>

        {/* Cẩm nang chọn Board Game theo dịp chơi */}
        <section className="public-detail-section" aria-labelledby="hub-occasions-heading">
          <div className="public-detail-section-header">
            <h2 id="hub-occasions-heading" className="public-detail-section-title">
              Cẩm nang chọn Board Game theo nhóm chơi
            </h2>
          </div>
          <div className="public-occasions-grid">
            {PLAY_OCCASION_GUIDES.map((guide) => (
              <article key={guide.title} className="public-occasion-card">
                <h3 className="public-occasion-title">{guide.title}</h3>
                <p className="public-occasion-desc">{guide.desc}</p>
                <p className="public-occasion-tip">{guide.tip}</p>
                <button
                  type="button"
                  className="public-occasion-btn"
                  onClick={() => {
                    setSelectedPlayers(guide.filterId)
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                >
                  {guide.actionLabel} →
                </button>
              </article>
            ))}
          </div>
        </section>

        {faqs.length > 0 ? (
          <section className="public-detail-section public-faq-section" aria-label="Câu hỏi thường gặp">
            <h2 className="public-detail-section-title">Câu hỏi thường gặp</h2>
            <div className="public-faq-list">
              {faqs.map((item) => (
                <details key={item.question} className="public-faq-item">
                  <summary className="public-faq-question">{item.question}</summary>
                  <p className="public-faq-answer">{item.answer}</p>
                </details>
              ))}
            </div>
          </section>
        ) : null}

        <footer className="public-hub-footer">
          <div className="public-hub-footer-links">
            <Link href="/guides" className="public-hub-footer-link">
              Hướng dẫn
            </Link>
            <Link href="/about" className="public-hub-footer-link">
              Giới thiệu
            </Link>
            <Link href="/privacy-policy" className="public-hub-footer-link">
              Chính sách bảo mật
            </Link>
            <Link href="/terms" className="public-hub-footer-link">
              Điều khoản sử dụng
            </Link>
            <Link href="/login" className="public-hub-footer-link">
              Đăng nhập BGScore
            </Link>
          </div>
          <p className="public-hub-footer-copy">
            <BookOpen size={14} strokeWidth={1.5} aria-hidden="true" />
            <span>HomeBoard — Thư viện BoardGame &amp; ứng dụng ghi điểm BGScore cho hội bạn chơi.</span>
          </p>
        </footer>
      </main>
    </div>
  )
}
