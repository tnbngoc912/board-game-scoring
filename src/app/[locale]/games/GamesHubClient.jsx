'use client'

import { Link } from '../../../i18n/navigation'
import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl'
import { Clock, Search, Users, X, LogIn, BookOpen, Dices } from 'lucide-react'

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

function formatPlayers(min, max, tUnits) {
  if (!min && !max) return tUnits('playersPlus', { min: 2 })
  if (min && max && min !== max) return tUnits('playersRange', { min, max })
  return tUnits('players', { count: min || max })
}

function formatPlayTime(min, max, tUnits) {
  if (!min && !max) return tUnits('flexible')
  if (min && max && min !== max) return tUnits('minutesRange', { min, max })
  return tUnits('minutes', { count: min || max })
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
  const locale = useLocale()
  const t = useTranslations('public.gamesHub')
  const tNav = useTranslations('public.nav')
  const tUnits = useTranslations('common.units')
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

  const playerCountFilters = [
    { id: 'all', label: t('playerAll') },
    { id: '2', label: t('player2') },
    { id: '3-4', label: t('player34') },
    { id: '5+', label: t('player5Plus') },
  ]

  const playOccasionGuides = [
    {
      title: t('occasion1Title'),
      desc: t('occasion1Desc'),
      tip: t('occasion1Tip'),
      filterId: '2',
      actionLabel: t('occasion1Action'),
    },
    {
      title: t('occasion2Title'),
      desc: t('occasion2Desc'),
      tip: t('occasion2Tip'),
      filterId: '3-4',
      actionLabel: t('occasion2Action'),
    },
    {
      title: t('occasion3Title'),
      desc: t('occasion3Desc'),
      tip: t('occasion3Tip'),
      filterId: '5+',
      actionLabel: t('occasion3Action'),
    },
  ]

  const scoringTypeLabels = {
    COLUMN_BASED: t('scoringTypes.COLUMN_BASED'),
    TOTAL_SCORE_ONLY: t('scoringTypes.TOTAL_SCORE_ONLY'),
    WINNER_ONLY: t('scoringTypes.WINNER_ONLY'),
  }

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
        const langSuffix = locale === 'en' ? '?lang=en' : ''
        const res = await fetch(`/api/v1/public/categories${langSuffix}`, {
          signal: controller.signal,
          headers: { 'Accept-Language': locale },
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
  }, [hasInitialCategories, locale])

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
        if (locale === 'en') params.set('lang', 'en')
        if (debouncedSearch) params.set('search', debouncedSearch)
        if (selectedCategory && selectedCategory !== 'all') {
          params.set('categoryId', selectedCategory)
        }

        const res = await fetch(`/api/v1/public/games?${params.toString()}`, {
          signal: controller.signal,
          headers: { 'Accept-Language': locale },
        })

        if (!res.ok) {
          throw new Error(t('errorFallback'))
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
        setErrorMessage(t('errorFallback'))
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadGames()
    return () => controller.abort()
  }, [debouncedSearch, selectedCategory, page, locale, hasInitialGames, t])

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
          <Link href="/" className="public-hub-brand" aria-label={tNav('homeAria')}>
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

          <nav className="public-hub-header-actions" aria-label={tNav('mainAria')}>
            <Link href="/guides" className="public-hub-nav-link">
              {tNav('guides')}
            </Link>
            <Link href="/random" className="public-hub-nav-link">
              {tNav('wheel')}
            </Link>
            <Link href="/about" className="public-hub-nav-link">
              {tNav('about')}
            </Link>
            <Link href="/login" className="public-hub-login-btn">
              <LogIn size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>{tNav('login')}</span>
            </Link>
          </nav>
        </div>
      </header>

      <main className="public-hub-container">
        <section className="public-hub-hero">
          <span className="public-hub-badge">{t('badge')}</span>
          <h1 className="public-hub-title">{t('title')}</h1>
          <p className="public-hub-subtitle">
            {t('subtitle')}
          </p>
          <div className="public-hub-hero-actions">
            <Link href="/random" className="public-hub-btn-secondary">
              <Dices size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>{t('wheelCta')}</span>
            </Link>
          </div>
        </section>

        <section className="public-hub-controls" aria-label={t('controlsAria')}>
          <div className="public-hub-search-box">
            <span className="public-hub-search-icon" aria-hidden="true">
              <Search size={16} strokeWidth={1.5} />
            </span>
            <input
              type="search"
              className="public-hub-search-input"
              placeholder={t('searchPlaceholder')}
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              aria-label={t('searchAria')}
            />
            {searchInput ? (
              <button
                type="button"
                className="public-hub-search-clear"
                onClick={() => setSearchInput('')}
                aria-label={t('clearSearchAria')}
              >
                <X size={16} strokeWidth={1.5} />
              </button>
            ) : null}
          </div>

          <div className="public-hub-categories" role="tablist" aria-label={t('categoryFilterAria')}>
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              className={`public-hub-chip ${selectedCategory === 'all' ? 'is-active' : ''}`}
              onClick={() => handleSelectCategory('all')}
            >
              {t('allCategories')}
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

          <div className="public-hub-player-chips" role="group" aria-label={t('playerFilterAria')}>
            <span className="public-hub-filter-label">{t('playerFilterLabel')}</span>
            {playerCountFilters.map((opt) => (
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
                {t('showingPrefix')} <strong>{visibleGames.length}</strong> {t('showingSuffix', { total: totalResults })}
              </span>
              {selectedCategory !== 'all' || selectedPlayers !== 'all' || debouncedSearch ? (
                <button type="button" className="public-hub-reset-btn" onClick={handleResetFilters}>
                  {t('clearFilters')}
                </button>
              ) : null}
            </div>
          ) : null}

          {loading ? (
            <div className="public-hub-grid" aria-label={t('loadingAria')}>
              {[0, 1, 2, 3].map((item) => (
                <div key={item} className="public-game-skeleton" />
              ))}
            </div>
          ) : errorMessage ? (
            <div className="public-hub-empty">
              <h2>{t('errorTitle')}</h2>
              <p>{errorMessage}</p>
              <button type="button" className="public-hub-btn-secondary" onClick={handleResetFilters}>
                {t('retry')}
              </button>
            </div>
          ) : visibleGames.length === 0 ? (
            <div className="public-hub-empty">
              <h2>{t('emptyTitle')}</h2>
              <p>{t('emptyDesc')}</p>
              <button type="button" className="public-hub-btn-secondary" onClick={handleResetFilters}>
                {t('viewAllGames')}
              </button>
            </div>
          ) : (
            <div className="public-hub-grid">
              {visibleGames.map((game, index) => {
                const slug = getGameSlug(game)
                const categoryList = Array.isArray(game.category_ids) ? game.category_ids : []
                const scoringLabel = scoringTypeLabels[game.scoring_type] || t('scoringTypes.fallback')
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
                          {formatPlayers(game.min_players, game.max_players, tUnits)}
                        </span>
                        <span className="public-game-meta-item">
                          <Clock size={15} strokeWidth={1.5} aria-hidden="true" />
                          {formatPlayTime(game.min_play_time, game.max_play_time, tUnits)}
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
            <nav className="public-hub-pagination" aria-label={t('paginationAria')}>
              <button
                type="button"
                className="public-hub-page-btn"
                disabled={page <= 1}
                onClick={() => setPage((current) => Math.max(1, current - 1))}
              >
                {t('prevPage')}
              </button>
              <span className="public-hub-page-info">
                {t('pageInfo', { page, totalPages })}
              </span>
              <button
                type="button"
                className="public-hub-page-btn"
                disabled={page >= totalPages}
                onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
              >
                {t('nextPage')}
              </button>
            </nav>
          ) : null}
        </section>

        <section className="public-detail-section" aria-labelledby="hub-occasions-heading">
          <div className="public-detail-section-header">
            <h2 id="hub-occasions-heading" className="public-detail-section-title">
              {t('occasionsTitle')}
            </h2>
          </div>
          <div className="public-occasions-grid">
            {playOccasionGuides.map((guide) => (
              <article key={guide.filterId} className="public-occasion-card">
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
          <section className="public-detail-section public-faq-section" aria-label={t('faqTitle')}>
            <h2 className="public-detail-section-title">{t('faqTitle')}</h2>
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
              {tNav('guides')}
            </Link>
            <Link href="/about" className="public-hub-footer-link">
              {tNav('about')}
            </Link>
            <Link href="/privacy-policy" className="public-hub-footer-link">
              {tNav('privacy')}
            </Link>
            <Link href="/terms" className="public-hub-footer-link">
              {tNav('terms')}
            </Link>
            <Link href="/login" className="public-hub-footer-link">
              {tNav('loginApp')}
            </Link>
          </div>
          <p className="public-hub-footer-copy">
            <BookOpen size={14} strokeWidth={1.5} aria-hidden="true" />
            <span>{tNav('footerCopy')}</span>
          </p>
        </footer>
      </main>
    </div>
  )
}
