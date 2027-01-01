import { Link } from '../../i18n/navigation'
import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl'
import { ArrowRight, Check, ClipboardList, Clock, Dices, Users } from 'lucide-react'
import { LanguageSwitcher } from '../ui/LanguageSwitcher'
import '../../styles/components/public-landing.css'

const AZUL_SCORE_ROWS = [
  { rank: 1, name: 'Minh', wall: 64, bonus: 24, floor: -2, total: 86, isWinner: true },
  { rank: 2, name: 'Lan', wall: 58, bonus: 20, floor: -1, total: 77, isWinner: false },
  { rank: 3, name: 'Huy', wall: 54, bonus: 17, floor: -3, total: 68, isWinner: false },
  { rank: 4, name: 'Thảo', wall: 49, bonus: 14, floor: -2, total: 61, isWinner: false },
]

const GROUP_WIN_RATES = [
  { name: 'Minh', rate: 38, isTop: true },
  { name: 'Lan', rate: 29, isTop: false },
  { name: 'Huy', rate: 21, isTop: false },
]

function toGameSlug(game) {
  if (game?.slug && typeof game.slug === 'string' && game.slug.trim()) return game.slug.trim()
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

export function PublicLandingView() {
  const locale = useLocale()
  const t = useTranslations('home.landing')
  const tCommon = useTranslations('common')
  const [featuredGames, setFeaturedGames] = useState([])

  useEffect(() => {
    const controller = new AbortController()
    const langParam = locale === 'en' ? '&lang=en' : ''
    fetch(`/api/v1/public/games?page=1&limit=6${langParam}`, {
      signal: controller.signal,
      headers: { 'Accept-Language': locale },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        const list = Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload?.data?.results)
            ? payload.data.results
            : []
        if (list.length > 0) {
          setFeaturedGames(list.slice(0, 6))
        }
      })
      .catch(() => {})
    return () => controller.abort()
  }, [locale])

  function formatPlayersShort(min, max) {
    if (!min && !max) return tCommon('units.playersPlus', { min: 2 })
    if (min && max && min !== max) return tCommon('units.playersRange', { min, max })
    return tCommon('units.players', { count: min || max })
  }

  function formatPlayTimeShort(min, max) {
    if (!min && !max) return tCommon('units.flexible')
    if (min && max && min !== max) return tCommon('units.minutesRange', { min, max })
    return tCommon('units.minutes', { count: min || max })
  }

  const randomPlayerFilters = [
    { key: '2', label: t('showcase2Chip2'), active: false },
    { key: '3', label: t('showcase2Chip3'), active: false },
    { key: '4', label: t('showcase2Chip4'), active: true },
    { key: '5+', label: t('showcase2Chip5'), active: false },
  ]

  const randomPoolGames = [
    { name: 'Azul', meta: t('showcase2Pool1Meta'), selected: false },
    { name: 'Catan', meta: t('showcase2Pool2Meta'), selected: false },
    { name: 'Dune: Imperium', meta: t('showcase2Pool3Meta'), selected: true },
    { name: 'Concordia', meta: t('showcase2Pool4Meta'), selected: false },
  ]

  const ptsUnit = tCommon('units.pointsShort')
  const groupRecentMatches = [
    { game: 'Azul', when: t('showcase3Match1When'), winner: 'Minh', score: `86 ${ptsUnit}` },
    { game: 'Dune: Imperium', when: t('showcase3Match2When'), winner: 'Lan', score: `11 ${ptsUnit}` },
    { game: 'Concordia', when: t('showcase3Match3When'), winner: 'Huy', score: `138 ${ptsUnit}` },
  ]

  const gettingStartedSteps = [
    { step: t('step1Badge'), title: t('step1Title'), desc: t('step1Desc') },
    { step: t('step2Badge'), title: t('step2Title'), desc: t('step2Desc') },
    { step: t('step3Badge'), title: t('step3Title'), desc: t('step3Desc') },
  ]

  const landingFaqs = [
    { q: t('faq1Q'), a: t('faq1A') },
    { q: t('faq2Q'), a: t('faq2A') },
    { q: t('faq3Q'), a: t('faq3A') },
  ]

  return (
    <div className="public-landing-page">
      <header className="public-landing-header">
        <div className="public-landing-header-inner">
          <Link href="/" className="public-landing-brand">
            <Image
              src="/logo.png"
              alt="HomeBoard"
              width={36}
              height={36}
              unoptimized
              priority
              className="public-landing-brand-logo"
            />
            <span className="public-landing-brand-name">HomeBoard</span>
            <span className="public-landing-brand-sub">BGScore</span>
          </Link>

          <nav className="public-landing-nav" aria-label={t('navAria')}>
            <Link href="/games" className="public-landing-nav-link">
              {t('navGames')}
            </Link>
            <Link href="/guides" className="public-landing-nav-link">
              {t('navGuides')}
            </Link>
            <Link href="/random" className="public-landing-nav-link">
              {t('navRandom')}
            </Link>
            <Link href="/about" className="public-landing-nav-link">
              {t('navAbout')}
            </Link>
            <LanguageSwitcher variant="compact" />
            <Link href="/login" className="public-landing-login-btn">
              {t('navLogin')}
            </Link>
          </nav>
        </div>
      </header>

      <main className="public-landing-main">
        <section className="public-landing-hero" aria-labelledby="public-landing-hero-heading">
          <div className="public-landing-hero-content">
            <h1 id="public-landing-hero-heading" className="public-landing-title">
              {t('heroTitle')}
            </h1>
            <p className="public-landing-desc">
              {t('heroDesc')}
            </p>
            <div className="public-landing-actions">
              <Link href="/games" className="public-landing-cta-primary">
                {t('heroCtaPrimary')}
              </Link>
              <Link href="/login" className="public-landing-cta-secondary">
                {t('heroCtaSecondary')}
              </Link>
            </div>
          </div>

          <div className="public-landing-hero-media">
            <Image
              src="/images/hero-tabletop.jpg"
              alt={t('heroImgAlt')}
              fill
              priority
              sizes="(min-width: 768px) 100vw, 1px"
              className="public-landing-hero-img public-landing-hero-img--desktop"
            />
            <Image
              src="/images/hero-tabletop-mobile.jpg"
              alt={t('heroImgAlt')}
              fill
              priority
              sizes="(max-width: 767px) 100vw, 1px"
              className="public-landing-hero-img public-landing-hero-img--mobile"
            />
            <div className="public-landing-hero-scrim" aria-hidden="true" />
          </div>
        </section>

        <div className="public-landing-showcases">
          <section className="public-landing-showcase" aria-labelledby="showcase-scoreboard-heading">
            <div className="public-landing-showcase-copy">
              <div className="public-landing-showcase-meta">
                <span className="public-landing-showcase-icon" aria-hidden="true">
                  <ClipboardList size={18} strokeWidth={1.5} />
                </span>
                <span className="public-landing-showcase-index">01</span>
              </div>
              <h2 id="showcase-scoreboard-heading" className="public-landing-showcase-title">
                {t('showcase1Title')}
              </h2>
              <p className="public-landing-showcase-desc">
                {t('showcase1Desc')}
              </p>
              <Link href="/games" className="public-landing-showcase-link">
                <span>{t('showcase1Link')}</span>
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>

            <div className="public-landing-showcase-visual" aria-label={t('showcase1Aria')}>
              <div className="pl-preview-frame">
                <div className="pl-preview-header">
                  <div>
                    <p className="pl-preview-title">Azul</p>
                    <p className="pl-preview-subtitle">{t('showcase1Subtitle')}</p>
                  </div>
                  <span className="pl-preview-meta">{t('showcase1Status')}</span>
                </div>

                <div className="pl-score-table" role="table" aria-label={t('showcase1TableAria')}>
                  <div className="pl-score-row pl-score-row--head" role="row">
                    <span className="pl-score-cell pl-score-cell--player" role="columnheader">{t('showcase1ColPlayer')}</span>
                    <span className="pl-score-cell pl-score-cell--num" role="columnheader">{t('showcase1ColWall')}</span>
                    <span className="pl-score-cell pl-score-cell--num" role="columnheader">{t('showcase1ColBonus')}</span>
                    <span className="pl-score-cell pl-score-cell--num" role="columnheader">{t('showcase1ColFloor')}</span>
                    <span className="pl-score-cell pl-score-cell--total" role="columnheader">{t('showcase1ColTotal')}</span>
                  </div>

                  {AZUL_SCORE_ROWS.map((row) => (
                    <div
                      key={row.name}
                      className={`pl-score-row${row.isWinner ? ' pl-score-row--winner' : ''}`}
                      role="row"
                    >
                      <span className="pl-score-cell pl-score-cell--player" role="cell">
                        <span className={`pl-score-rank${row.isWinner ? ' pl-score-rank--first' : ''}`}>
                          {row.rank}
                        </span>
                        <span className="pl-score-name">{row.name}</span>
                        {row.isWinner ? <span className="pl-score-winner-tag">{t('showcase1Rank1')}</span> : null}
                      </span>
                      <span className="pl-score-cell pl-score-cell--num" role="cell">{row.wall}</span>
                      <span className="pl-score-cell pl-score-cell--num" role="cell">+{row.bonus}</span>
                      <span className="pl-score-cell pl-score-cell--num pl-score-cell--neg" role="cell">{row.floor}</span>
                      <span className="pl-score-cell pl-score-cell--total" role="cell">{row.total}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section
            className="public-landing-showcase public-landing-showcase--reverse"
            aria-labelledby="showcase-random-heading"
          >
            <div className="public-landing-showcase-copy">
              <div className="public-landing-showcase-meta">
                <span className="public-landing-showcase-icon" aria-hidden="true">
                  <Dices size={18} strokeWidth={1.5} />
                </span>
                <span className="public-landing-showcase-index">02</span>
              </div>
              <h2 id="showcase-random-heading" className="public-landing-showcase-title">
                {t('showcase2Title')}
              </h2>
              <p className="public-landing-showcase-desc">
                {t('showcase2Desc')}
              </p>
              <Link href="/random" className="public-landing-showcase-link">
                <span>{t('showcase2Link')}</span>
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>

            <div className="public-landing-showcase-visual" aria-label={t('showcase2Aria')}>
              <div className="pl-preview-frame">
                <div className="pl-preview-header">
                  <div>
                    <p className="pl-preview-title">{t('showcase2FilterTitle')}</p>
                    <p className="pl-preview-subtitle">{t('showcase2FilterSub')}</p>
                  </div>
                  <span className="pl-preview-meta">{t('showcase2MatchCount')}</span>
                </div>

                <div className="pl-filter-chips" aria-label={t('showcase2ChipsAria')}>
                  {randomPlayerFilters.map((item) => (
                    <span
                      key={item.key}
                      className={`pl-filter-chip${item.active ? ' pl-filter-chip--active' : ''}`}
                    >
                      {item.label}
                    </span>
                  ))}
                </div>

                <div className="pl-random-result">
                  <div className="pl-random-result-head">
                    <span className="pl-random-result-label">{t('showcase2ResultLabel')}</span>
                    <span className="pl-random-result-check" aria-hidden="true">
                      <Check size={14} strokeWidth={1.5} />
                    </span>
                  </div>
                  <p className="pl-random-result-name">Dune: Imperium</p>
                  <p className="pl-random-result-meta">{t('showcase2ResultMeta')}</p>
                </div>

                <div className="pl-random-pool">
                  {randomPoolGames.map((game) => (
                    <div
                      key={game.name}
                      className={`pl-random-pool-item${game.selected ? ' pl-random-pool-item--selected' : ''}`}
                    >
                      <span className="pl-random-pool-dot" aria-hidden="true" />
                      <span className="pl-random-pool-name">{game.name}</span>
                      <span className="pl-random-pool-meta">{game.meta}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="public-landing-showcase" aria-labelledby="showcase-group-heading">
            <div className="public-landing-showcase-copy">
              <div className="public-landing-showcase-meta">
                <span className="public-landing-showcase-icon" aria-hidden="true">
                  <Users size={18} strokeWidth={1.5} />
                </span>
                <span className="public-landing-showcase-index">03</span>
              </div>
              <h2 id="showcase-group-heading" className="public-landing-showcase-title">
                {t('showcase3Title')}
              </h2>
              <p className="public-landing-showcase-desc">
                {t('showcase3Desc')}
              </p>
              <Link href="/about" className="public-landing-showcase-link">
                <span>{t('showcase3Link')}</span>
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>

            <div className="public-landing-showcase-visual" aria-label={t('showcase3Aria')}>
              <div className="pl-preview-frame">
                <div className="pl-preview-header">
                  <div>
                    <p className="pl-preview-title">{t('showcase3GroupTitle')}</p>
                    <p className="pl-preview-subtitle">{t('showcase3GroupSub')}</p>
                  </div>
                  <span className="pl-preview-meta">{t('showcase3GroupMeta')}</span>
                </div>

                <div className="pl-history-list">
                  {groupRecentMatches.map((match) => (
                    <div key={`${match.game}-${match.when}`} className="pl-history-row">
                      <div className="pl-history-main">
                        <span className="pl-history-game">{match.game}</span>
                        <span className="pl-history-when">{match.when}</span>
                      </div>
                      <div className="pl-history-outcome">
                        <span className="pl-history-winner">{t('showcase3Won', { name: match.winner })}</span>
                        <span className="pl-history-score">{match.score}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pl-winrate-block">
                  <div className="pl-winrate-head">
                    <span className="pl-winrate-title">{t('showcase3WinRateTitle')}</span>
                    <span className="pl-winrate-note">{t('showcase3WinRateNote')}</span>
                  </div>
                  <div className="pl-winrate-list">
                    {GROUP_WIN_RATES.map((member) => (
                      <div key={member.name} className="pl-winrate-row">
                        <span className="pl-winrate-name">{member.name}</span>
                        <div className="pl-winrate-track" aria-hidden="true">
                          <div
                            className={`pl-winrate-fill${member.isTop ? ' pl-winrate-fill--top' : ''}`}
                            style={{ width: `${member.rate * 2}%` }}
                          />
                        </div>
                        <span className="pl-winrate-pct">{member.rate}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {featuredGames.length > 0 ? (
          <section className="pl-extra-section" aria-labelledby="pl-featured-heading">
            <div className="pl-extra-header">
              <div>
                <h2 id="pl-featured-heading" className="pl-extra-title">
                  {t('featuredTitle')}
                </h2>
                <p className="pl-extra-subtitle">
                  {t('featuredSubtitle')}
                </p>
              </div>
              <Link href="/games" className="public-landing-showcase-link">
                <span>{t('featuredLink')}</span>
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>

            <div className="pl-featured-grid">
              {featuredGames.map((game) => {
                const slug = toGameSlug(game)
                return (
                  <Link
                    key={game._id || slug}
                    href={`/games/${encodeURIComponent(slug)}`}
                    className="pl-featured-card"
                  >
                    <div className="pl-featured-thumb">
                      {game.thumbnail_url ? (
                        <img
                          src={game.thumbnail_url}
                          alt={game.name}
                          width={60}
                          height={60}
                          loading="lazy"
                        />
                      ) : (
                        <span aria-hidden="true">{(game.name || 'BG').slice(0, 2).toUpperCase()}</span>
                      )}
                    </div>
                    <div className="pl-featured-info">
                      <h3 className="pl-featured-name">{game.name}</h3>
                      <p className="pl-featured-meta">
                        <Users size={12} strokeWidth={1.6} aria-hidden="true" />
                        <span>{formatPlayersShort(game.min_players, game.max_players)}</span>
                        <span>·</span>
                        <Clock size={12} strokeWidth={1.6} aria-hidden="true" />
                        <span>{formatPlayTimeShort(game.min_play_time, game.max_play_time)}</span>
                      </p>
                    </div>
                  </Link>
                )
              })}
            </div>
          </section>
        ) : null}

        <section className="pl-extra-section" aria-labelledby="pl-steps-heading">
          <div className="pl-extra-header">
            <div>
              <h2 id="pl-steps-heading" className="pl-extra-title">
                {t('stepsTitle')}
              </h2>
              <p className="pl-extra-subtitle">
                {t('stepsSubtitle')}
              </p>
            </div>
          </div>

          <div className="pl-steps-grid">
            {gettingStartedSteps.map((item) => (
              <article key={item.step} className="pl-step-card">
                <span className="pl-step-badge">{item.step}</span>
                <h3 className="pl-step-title">{item.title}</h3>
                <p className="pl-step-desc">{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="pl-extra-section pl-faq-section" aria-labelledby="pl-faq-heading">
          <div className="pl-extra-header">
            <h2 id="pl-faq-heading" className="pl-extra-title">
              {t('faqTitle')}
            </h2>
          </div>

          <div className="pl-faq-list">
            {landingFaqs.map((item) => (
              <details key={item.q} className="pl-faq-item">
                <summary className="pl-faq-q">{item.q}</summary>
                <p className="pl-faq-a">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="public-landing-footer">
        <div className="public-landing-footer-inner">
          <span className="public-landing-footer-copy">© HomeBoard — BGScore</span>
          <div className="public-landing-footer-links">
            <Link href="/games">{t('footerGames')}</Link>
            <Link href="/guides">{t('footerGuides')}</Link>
            <Link href="/random">{t('footerRandom')}</Link>
            <Link href="/about">{t('footerAbout')}</Link>
            <Link href="/privacy-policy">{t('footerPrivacy')}</Link>
            <Link href="/terms">{t('footerTerms')}</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
