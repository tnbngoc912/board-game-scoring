'use client'

import { Link } from '../../../../i18n/navigation'
import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clock,
  Layers,
  ListChecks,
  LogIn,
  Shield,
  Sparkles,
  Users,
} from 'lucide-react'
import { QuickScoreSandbox } from '../../../../components/games/QuickScoreSandbox'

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

function getGameSlug(item) {
  if (item?.slug && typeof item.slug === 'string' && item.slug.trim()) {
    return item.slug.trim()
  }
  if (item?.name) {
    return item.name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
  }
  return String(item?._id || '')
}

export function GameDetailClient({
  slug,
  initialGame = null,
  guide = null,
  faqs = [],
  relatedGames = [],
}) {
  const locale = useLocale()
  const t = useTranslations('public.gameDetail')
  const tNav = useTranslations('public.nav')
  const tUnits = useTranslations('common.units')
  const [game, setGame] = useState(initialGame)
  const [loading, setLoading] = useState(!initialGame)
  const [notFoundState, setNotFoundState] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    async function loadDetail() {
      try {
        const langSuffix = locale === 'en' ? '?lang=en' : ''
        const res = await fetch(
          `/api/v1/public/games/${encodeURIComponent(slug)}${langSuffix}`,
          {
            signal: controller.signal,
            headers: { 'Accept-Language': locale },
          },
        )

        if (!res.ok) {
          if (!initialGame) {
            setNotFoundState(true)
          }
          return
        }

        const payload = await res.json()
        const detail = payload?.data
        if (detail && detail.name) {
          setGame(detail)
          setNotFoundState(false)
        } else if (!initialGame) {
          setNotFoundState(true)
        }
      } catch (err) {
        if (err?.name !== 'AbortError' && !initialGame) {
          setNotFoundState(true)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadDetail()
    return () => controller.abort()
  }, [slug, initialGame, locale])

  const scoringTypeKey =
    game?.scoring_type === 'TOTAL_SCORE_ONLY' || game?.scoring_type === 'WINNER_ONLY'
      ? game.scoring_type
      : 'COLUMN_BASED'

  const scoringInfo = {
    label: t(`scoringInfo.${scoringTypeKey}_label`),
    note: t(`scoringInfo.${scoringTypeKey}_note`),
  }

  const columnTypeLabels = {
    number: t('columnTypes.number'),
    boolean: t('columnTypes.boolean'),
    text: t('columnTypes.text'),
  }

  const categories = Array.isArray(game?.category_ids) ? game.category_ids : []
  const scoreColumns = Array.isArray(game?.score_columns) ? game.score_columns : []
  const factions = Array.isArray(game?.factions) ? game.factions : []

  const columnsPreview = `${scoreColumns
    .map((c) => c.name)
    .filter(Boolean)
    .slice(0, 6)
    .join(', ')}${scoreColumns.length > 6 ? ', ...' : ''}`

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
            <Link href="/games" className="public-hub-nav-link">
              {tNav('gamesLibrary')}
            </Link>
            <Link href="/guides" className="public-hub-nav-link">
              {tNav('guides')}
            </Link>
            <Link href="/random" className="public-hub-nav-link">
              {tNav('wheel')}
            </Link>
            <Link href="/login" className="public-hub-login-btn">
              <LogIn size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>{tNav('login')}</span>
            </Link>
          </nav>
        </div>
      </header>

      <main className="public-hub-container">
        <Link href="/games" className="public-detail-back">
          <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
          <span>{t('backToCatalog')}</span>
        </Link>

        {loading ? (
          <div className="public-hub-grid-wrap" aria-label={t('loadingAria')}>
            <div className="public-game-skeleton public-detail-skeleton-hero" />
            <div className="public-game-skeleton public-detail-skeleton-body" />
          </div>
        ) : notFoundState || !game ? (
          <section className="public-hub-empty">
            <h2>{t('notFoundTitle')}</h2>
            <p>{t('notFoundDesc')}</p>
            <Link href="/games" className="public-hub-btn-secondary">
              {t('exploreOthers')}
            </Link>
          </section>
        ) : (
          <>
            <section className="public-detail-hero">
              <div className="public-detail-thumb">
                {game.thumbnail_url ? (
                  <img
                    src={game.thumbnail_url}
                    alt={game.name}
                    width={120}
                    height={120}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                  />
                ) : (
                  <span aria-hidden="true">{getGameInitials(game.name)}</span>
                )}
              </div>

              <div className="public-detail-hero-info">
                <h1 className="public-detail-title">{game.name}</h1>

                {categories.length > 0 ? (
                  <div className="public-game-tags">
                    {categories.map((cat) => (
                      <span key={cat._id || cat.name} className="public-game-tag">
                        {typeof cat === 'string' ? cat : cat.name}
                      </span>
                    ))}
                  </div>
                ) : null}

                <div className="public-detail-stats">
                  <div className="public-detail-stat">
                    <span className="public-detail-stat-label">
                      <Users size={14} strokeWidth={1.5} aria-hidden="true" />
                      <span>{t('playersLabel')}</span>
                    </span>
                    <span className="public-detail-stat-value">
                      {formatPlayers(game.min_players, game.max_players, tUnits)}
                    </span>
                  </div>
                  <div className="public-detail-stat">
                    <span className="public-detail-stat-label">
                      <Clock size={14} strokeWidth={1.5} aria-hidden="true" />
                      <span>{t('playTimeLabel')}</span>
                    </span>
                    <span className="public-detail-stat-value">
                      {formatPlayTime(game.min_play_time, game.max_play_time, tUnits)}
                    </span>
                  </div>
                  <div className="public-detail-stat">
                    <span className="public-detail-stat-label">
                      <Layers size={14} strokeWidth={1.5} aria-hidden="true" />
                      <span>{t('scoringLabel')}</span>
                    </span>
                    <span className="public-detail-stat-value">{scoringInfo.label}</span>
                  </div>
                </div>
              </div>
            </section>

            <section className="public-detail-section">
              <h2 className="public-detail-section-title">{t('aboutHeading')}</h2>
              <p className="public-detail-description">
                {game.description ||
                  t('fallbackDescription', {
                    name: game.name,
                    players: formatPlayers(game.min_players, game.max_players, tUnits),
                    playTime: formatPlayTime(game.min_play_time, game.max_play_time, tUnits),
                  })}
              </p>
              {game.bgg_id ? (
                <p className="public-detail-section-note" style={{ marginTop: '10px' }}>
                  {t('bggSourcePrefix')}{' '}
                  <a
                    href={`https://boardgamegeek.com/boardgame/${game.bgg_id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: 'underline', fontWeight: 600 }}
                  >
                    BoardGameGeek (Powered by BGG) ↗
                  </a>
                  .
                </p>
              ) : null}
            </section>

            <section className="public-detail-section">
              <div className="public-detail-section-header">
                <h2 className="public-detail-section-title">
                  <ListChecks size={18} strokeWidth={1.5} aria-hidden="true" />
                  <span>{t('scoreSheetHeading')}</span>
                </h2>
                {scoreColumns.length > 0 ? (
                  <span className="public-detail-section-meta">
                    {t('categoriesCount', { count: scoreColumns.length })}
                  </span>
                ) : null}
              </div>
              <p className="public-detail-section-note">{scoringInfo.note}</p>

              {scoreColumns.length > 0 ? (
                <div className="public-score-sheet">
                  <div className="public-score-sheet-head" aria-hidden="true">
                    <span>#</span>
                    <span>{t('colHeaderCategory')}</span>
                    <span className="public-score-sheet-head-type">{t('colHeaderType')}</span>
                  </div>
                  <ul className="public-score-columns">
                    {scoreColumns.map((col, idx) => (
                      <li key={col.id || col._id || col.name || idx} className="public-score-column-item">
                        <span className="public-score-column-index">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="public-score-column-name">{col.name}</span>
                        <span className="public-score-column-type">
                          {columnTypeLabels[col.type] || columnTypeLabels.number}
                        </span>
                      </li>
                    ))}
                  </ul>
                  {(!game?.scoring_type || game.scoring_type === 'COLUMN_BASED') ? (
                    <div className="public-score-sheet-total">
                      <span>{t('totalRowLabel')}</span>
                      <span className="public-score-sheet-total-badge">{t('autoSumBadge')}</span>
                    </div>
                  ) : null}
                </div>
              ) : (
                <p className="public-detail-section-note">
                  {t('simpleTotalNote')}
                </p>
              )}
            </section>

            <QuickScoreSandbox game={game} />

            {guide ? (
              <article className="public-detail-section public-guide-article" aria-labelledby="detail-guide-heading">
                <div className="public-detail-section-header">
                  <h2 id="detail-guide-heading" className="public-detail-section-title">
                    <BookOpen size={18} strokeWidth={1.5} aria-hidden="true" />
                    <span>{t('guideHeading', { name: game.name })}</span>
                  </h2>
                  {guide.updatedAt ? (
                    <span className="public-detail-section-meta">
                      {t('updatedAt', { date: guide.updatedAt })}
                    </span>
                  ) : null}
                </div>

                {guide.difficulty ? (
                  <p className="public-guide-difficulty">
                    <strong>{t('difficultyLabel')}</strong> {guide.difficulty}
                  </p>
                ) : null}

                {Array.isArray(guide.overview) && guide.overview.length > 0 ? (
                  <div className="public-guide-subblock">
                    {guide.overview.map((paragraph, idx) => (
                      <p key={idx} className="public-guide-paragraph">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                ) : null}

                {Array.isArray(guide.scoringGuide) && guide.scoringGuide.length > 0 ? (
                  <div className="public-guide-subblock">
                    <h3 className="public-guide-subtitle">{t('scoringDetailsHeading')}</h3>
                    <ul className="public-guide-scoring-list">
                      {guide.scoringGuide.map((item) => (
                        <li key={item.title} className="public-guide-scoring-item">
                          <h4 className="public-guide-item-title">{item.title}</h4>
                          <p className="public-guide-paragraph">{item.detail}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {guide.scoringExample ? (
                  <div className="public-guide-example-box">
                    <h3 className="public-guide-subtitle">{guide.scoringExample.title}</h3>
                    <ul className="public-guide-bullet-list">
                      {guide.scoringExample.breakdown.map((line, idx) => (
                        <li key={idx}>{line}</li>
                      ))}
                    </ul>
                    {guide.scoringExample.totalNote ? (
                      <p className="public-guide-example-total">{guide.scoringExample.totalNote}</p>
                    ) : null}
                  </div>
                ) : null}

                {guide.scoringTable &&
                Array.isArray(guide.scoringTable.headers) &&
                Array.isArray(guide.scoringTable.rows) &&
                guide.scoringTable.rows.length > 0 ? (
                  <div className="public-guide-subblock">
                    {guide.scoringTable.title ? (
                      <h3 className="public-guide-subtitle">{guide.scoringTable.title}</h3>
                    ) : null}
                    <div className="public-guide-table-wrap">
                      <table className="public-guide-table">
                        {guide.scoringTable.caption ? (
                          <caption>{guide.scoringTable.caption}</caption>
                        ) : null}
                        <thead>
                          <tr>
                            {guide.scoringTable.headers.map((header, hIdx) => (
                              <th key={hIdx} scope="col">
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {guide.scoringTable.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td key={cIdx}>{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : null}

                {guide.tieBreaker ? (
                  <div className="public-guide-subblock">
                    <h3 className="public-guide-subtitle">{t('tieBreakerHeading')}</h3>
                    <p className="public-guide-paragraph">{guide.tieBreaker}</p>
                  </div>
                ) : null}

                {guide.callout && guide.callout.text ? (
                  <aside
                    className={`public-guide-callout public-guide-callout--${guide.callout.type || 'info'}`}
                  >
                    {guide.callout.title ? (
                      <p className="public-guide-callout-title">{guide.callout.title}</p>
                    ) : null}
                    <p className="public-guide-callout-text">{guide.callout.text}</p>
                  </aside>
                ) : null}

                {Array.isArray(guide.caseStudies) && guide.caseStudies.length > 0 ? (
                  <div className="public-guide-subblock">
                    <h3 className="public-guide-subtitle">{t('caseStudiesHeading')}</h3>
                    <div className="public-guide-cases">
                      {guide.caseStudies.map((item) => (
                        <div key={item.title} className="public-guide-case-card">
                          <h4 className="public-guide-item-title">{item.title}</h4>
                          <p className="public-guide-paragraph">
                            <strong>{t('caseScenarioLabel')}</strong> {item.scenario}
                          </p>
                          <p className="public-guide-paragraph">
                            <strong>{t('caseRulingLabel')}</strong> {item.ruling}
                          </p>
                          {item.takeaway ? (
                            <p className="public-guide-case-takeaway">
                              <strong>{t('caseTakeawayLabel')}</strong> {item.takeaway}
                            </p>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}

                {Array.isArray(guide.commonMistakes) && guide.commonMistakes.length > 0 ? (
                  <div className="public-guide-subblock">
                    <h3 className="public-guide-subtitle">{t('commonMistakesHeading', { name: game.name })}</h3>
                    <ul className="public-guide-bullet-list">
                      {guide.commonMistakes.map((mistake, idx) => (
                        <li key={idx}>{mistake}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {Array.isArray(guide.beginnerTips) && guide.beginnerTips.length > 0 ? (
                  <div className="public-guide-subblock">
                    <h3 className="public-guide-subtitle">{t('beginnerTipsHeading')}</h3>
                    <ul className="public-guide-bullet-list">
                      {guide.beginnerTips.map((tip, idx) => (
                        <li key={idx}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {Array.isArray(guide.advancedTips) && guide.advancedTips.length > 0 ? (
                  <div className="public-guide-subblock">
                    <h3 className="public-guide-subtitle">{t('advancedTipsHeading')}</h3>
                    <ul className="public-guide-bullet-list">
                      {guide.advancedTips.map((tip, idx) => (
                        <li key={idx}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </article>
            ) : (
              <section className="public-detail-section" aria-labelledby="detail-guide-heading">
                <div className="public-detail-section-header">
                  <h2 id="detail-guide-heading" className="public-detail-section-title">
                    <BookOpen size={18} strokeWidth={1.5} aria-hidden="true" />
                    <span>{t('quickGuideHeading', { name: game.name })}</span>
                  </h2>
                </div>
                <ol className="public-detail-guide-steps">
                  <li>
                    <strong>{t('quickStep1Label')}</strong>{' '}
                    {t('quickStep1Body', {
                      name: game.name,
                      players: formatPlayers(game.min_players, game.max_players, tUnits),
                      playTime: formatPlayTime(game.min_play_time, game.max_play_time, tUnits),
                    })}
                    {factions.length > 0 ? t('quickStep1Factions', { count: factions.length }) : ''}
                  </li>
                  <li>
                    <strong>{t('quickStep2Label', { scoringLabel: scoringInfo.label })}</strong>{' '}
                    {scoreColumns.length > 0
                      ? t('quickStep2Columns', { count: scoreColumns.length, columns: columnsPreview })
                      : scoringInfo.note}
                  </li>
                  <li>
                    <strong>{t('quickStep3Label')}</strong> {t('quickStep3Body')}
                  </li>
                </ol>
              </section>
            )}

            {factions.length > 0 ? (
              <section className="public-detail-section">
                <div className="public-detail-section-header">
                  <h2 className="public-detail-section-title">
                    <Shield size={18} strokeWidth={1.5} aria-hidden="true" />
                    <span>{t('factionsHeading')}</span>
                  </h2>
                  <span className="public-detail-section-meta">
                    {t('factionsCount', { count: factions.length })}
                  </span>
                </div>
                <ul className="public-factions-grid">
                  {factions.map((faction, idx) => (
                    <li key={faction.id || faction._id || faction.name || idx} className="public-faction-item">
                      {faction.icon_url ? (
                        <img
                          src={faction.icon_url}
                          alt=""
                          width={24}
                          height={24}
                          loading="lazy"
                          className="public-faction-icon"
                        />
                      ) : (
                        <span
                          className="public-faction-dot"
                          style={faction.color ? { backgroundColor: faction.color } : undefined}
                          aria-hidden="true"
                        />
                      )}
                      <span>{faction.name}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {faqs.length > 0 ? (
              <section className="public-detail-section public-faq-section" aria-label={t('faqHeading', { name: game.name })}>
                <h2 className="public-detail-section-title">{t('faqHeading', { name: game.name })}</h2>
                <div className="public-faq-list">
                  {faqs.map((item) => (
                    <details key={item.question} className="public-faq-item" open>
                      <summary className="public-faq-question">{item.question}</summary>
                      <p className="public-faq-answer">{item.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}

            {relatedGames.length > 0 ? (
              <section className="public-detail-section" aria-labelledby="related-games-heading">
                <div className="public-detail-section-header">
                  <h2 id="related-games-heading" className="public-detail-section-title">
                    <Sparkles size={18} strokeWidth={1.5} aria-hidden="true" />
                    <span>{t('relatedHeading')}</span>
                  </h2>
                  <Link href="/games" className="public-detail-see-all">
                    {t('seeAll')}
                  </Link>
                </div>
                <div className="public-related-grid">
                  {relatedGames.map((item) => {
                    const itemSlug = getGameSlug(item)
                    return (
                      <Link
                        key={item._id || itemSlug}
                        href={`/games/${encodeURIComponent(itemSlug)}`}
                        className="public-related-card"
                      >
                        <div className="public-related-thumb">
                          {item.thumbnail_url ? (
                            <img
                              src={item.thumbnail_url}
                              alt={item.name}
                              width={52}
                              height={52}
                              loading="lazy"
                            />
                          ) : (
                            <span aria-hidden="true">{getGameInitials(item.name)}</span>
                          )}
                        </div>
                        <div className="public-related-info">
                          <h3 className="public-related-name">{item.name}</h3>
                          <p className="public-related-meta">
                            {formatPlayers(item.min_players, item.max_players, tUnits)} ·{' '}
                            {formatPlayTime(item.min_play_time, item.max_play_time, tUnits)}
                          </p>
                        </div>
                      </Link>
                    )
                  })}
                </div>
              </section>
            ) : null}

            <section className="public-detail-cta">
              <div>
                <h2>{t('ctaTitle', { name: game.name })}</h2>
                <p>{t('ctaDesc')}</p>
              </div>
              <Link href="/login" className="public-detail-cta-btn">
                <span>{t('ctaBtn')}</span>
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </section>
          </>
        )}

        <footer className="public-hub-footer">
          <div className="public-hub-footer-links">
            <Link href="/games" className="public-hub-footer-link">
              {tNav('gamesLibraryBrand')}
            </Link>
            <Link href="/guides" className="public-hub-footer-link">
              {tNav('guides')}
            </Link>
            <Link href="/random" className="public-hub-footer-link">
              {tNav('wheelFull')}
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
              {tNav('login')}
            </Link>
          </div>
          <p className="public-hub-footer-copy">
            {tNav('footerCopy')}
          </p>
        </footer>
      </main>
    </div>
  )
}
