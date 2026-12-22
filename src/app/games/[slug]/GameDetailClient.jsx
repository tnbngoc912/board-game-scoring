'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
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
import { QuickScoreSandbox } from '../../../components/games/QuickScoreSandbox'

const SCORING_TYPE_INFO = {
  COLUMN_BASED: {
    label: 'Tính điểm theo cột',
    note: 'Tổng điểm được cộng tự động từ từng hạng mục điểm bên dưới.',
  },
  TOTAL_SCORE_ONLY: {
    label: 'Nhập tổng điểm',
    note: 'Người chơi nhập trực tiếp tổng điểm cuối ván đấu.',
  },
  WINNER_ONLY: {
    label: 'Chọn người thắng',
    note: 'Chỉ cần đánh dấu người chơi hoặc phe giành chiến thắng.',
  },
}

const COLUMN_TYPE_LABELS = {
  number: 'Điểm số',
  boolean: 'Có / Không',
  text: 'Ghi chú',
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
  const [game, setGame] = useState(initialGame)
  const [loading, setLoading] = useState(!initialGame)
  const [notFoundState, setNotFoundState] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    async function loadDetail() {
      try {
        const res = await fetch(`/api/v1/public/games/${encodeURIComponent(slug)}`, {
          signal: controller.signal,
        })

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
  }, [slug, initialGame])

  const scoringInfo = SCORING_TYPE_INFO[game?.scoring_type] || SCORING_TYPE_INFO.COLUMN_BASED
  const categories = Array.isArray(game?.category_ids) ? game.category_ids : []
  const scoreColumns = Array.isArray(game?.score_columns) ? game.score_columns : []
  const factions = Array.isArray(game?.factions) ? game.factions : []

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
            <Link href="/games" className="public-hub-nav-link">
              Thư viện game
            </Link>
            <Link href="/guides" className="public-hub-nav-link">
              Hướng dẫn
            </Link>
            <Link href="/random" className="public-hub-nav-link">
              Vòng quay
            </Link>
            <Link href="/login" className="public-hub-login-btn">
              <LogIn size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Đăng nhập</span>
            </Link>
          </nav>
        </div>
      </header>

      <main className="public-hub-container">
        <Link href="/games" className="public-detail-back">
          <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
          <span>Quay lại Thư viện BoardGame</span>
        </Link>

        {loading ? (
          <div className="public-hub-grid-wrap" aria-label="Đang tải thông tin BoardGame">
            <div className="public-game-skeleton public-detail-skeleton-hero" />
            <div className="public-game-skeleton public-detail-skeleton-body" />
          </div>
        ) : notFoundState || !game ? (
          <section className="public-hub-empty">
            <h2>Không tìm thấy BoardGame</h2>
            <p>Tựa game bạn đang tìm kiếm không tồn tại hoặc chưa được công khai trên BGScore.</p>
            <Link href="/games" className="public-hub-btn-secondary">
              Khám phá các BoardGame khác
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
                      <span>Số người chơi</span>
                    </span>
                    <span className="public-detail-stat-value">
                      {formatPlayers(game.min_players, game.max_players)}
                    </span>
                  </div>
                  <div className="public-detail-stat">
                    <span className="public-detail-stat-label">
                      <Clock size={14} strokeWidth={1.5} aria-hidden="true" />
                      <span>Thời lượng</span>
                    </span>
                    <span className="public-detail-stat-value">
                      {formatPlayTime(game.min_play_time, game.max_play_time)}
                    </span>
                  </div>
                  <div className="public-detail-stat">
                    <span className="public-detail-stat-label">
                      <Layers size={14} strokeWidth={1.5} aria-hidden="true" />
                      <span>Cách tính điểm</span>
                    </span>
                    <span className="public-detail-stat-value">{scoringInfo.label}</span>
                  </div>
                </div>
              </div>
            </section>

            <section className="public-detail-section">
              <h2 className="public-detail-section-title">Giới thiệu BoardGame</h2>
              <p className="public-detail-description">
                {game.description ||
                  `${game.name} là tựa BoardGame hỗ trợ ${formatPlayers(game.min_players, game.max_players)} với thời lượng trung bình ${formatPlayTime(game.min_play_time, game.max_play_time)}.`}
              </p>
              {game.bgg_id ? (
                <p className="public-detail-section-note" style={{ marginTop: '10px' }}>
                  Thông tin gốc được tham khảo từ{' '}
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
                  <span>Cấu trúc bảng điểm mẫu</span>
                </h2>
                {scoreColumns.length > 0 ? (
                  <span className="public-detail-section-meta">{scoreColumns.length} hạng mục</span>
                ) : null}
              </div>
              <p className="public-detail-section-note">{scoringInfo.note}</p>

              {scoreColumns.length > 0 ? (
                <div className="public-score-sheet">
                  <div className="public-score-sheet-head" aria-hidden="true">
                    <span>#</span>
                    <span>Hạng mục điểm</span>
                    <span className="public-score-sheet-head-type">Định dạng</span>
                  </div>
                  <ul className="public-score-columns">
                    {scoreColumns.map((col, idx) => (
                      <li key={col.id || col._id || col.name || idx} className="public-score-column-item">
                        <span className="public-score-column-index">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="public-score-column-name">{col.name}</span>
                        <span className="public-score-column-type">
                          {COLUMN_TYPE_LABELS[col.type] || 'Điểm số'}
                        </span>
                      </li>
                    ))}
                  </ul>
                  {(!game?.scoring_type || game.scoring_type === 'COLUMN_BASED') ? (
                    <div className="public-score-sheet-total">
                      <span>Tổng điểm cuối ván</span>
                      <span className="public-score-sheet-total-badge">Tự động cộng</span>
                    </div>
                  ) : null}
                </div>
              ) : (
                <p className="public-detail-section-note">
                  Tựa game này sử dụng bảng điểm tổng đơn giản — bạn chỉ cần nhập điểm cuối ván trên BGScore.
                </p>
              )}
            </section>

            {/* Bảng tính điểm dùng thử trực tiếp không cần đăng nhập */}
            <QuickScoreSandbox game={game} />

            {/* Hướng dẫn tính điểm chuyên sâu (nếu có) hoặc hướng dẫn nhanh */}
            {guide ? (
              <article className="public-detail-section public-guide-article" aria-labelledby="detail-guide-heading">
                <div className="public-detail-section-header">
                  <h2 id="detail-guide-heading" className="public-detail-section-title">
                    <BookOpen size={18} strokeWidth={1.5} aria-hidden="true" />
                    <span>Hướng dẫn tính điểm &amp; chiến thuật {game.name}</span>
                  </h2>
                  {guide.updatedAt ? (
                    <span className="public-detail-section-meta">Cập nhật {guide.updatedAt}</span>
                  ) : null}
                </div>

                {guide.difficulty ? (
                  <p className="public-guide-difficulty">
                    <strong>Độ khó làm quen:</strong> {guide.difficulty}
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
                    <h3 className="public-guide-subtitle">Chi tiết cách tính từng hạng mục điểm</h3>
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
                    <h3 className="public-guide-subtitle">Luật phân xử hòa (Tie-breaker)</h3>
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
                    <h3 className="public-guide-subtitle">
                      Tình huống thực chiến &amp; xử lý tranh cãi
                    </h3>
                    <div className="public-guide-cases">
                      {guide.caseStudies.map((item) => (
                        <div key={item.title} className="public-guide-case-card">
                          <h4 className="public-guide-item-title">{item.title}</h4>
                          <p className="public-guide-paragraph">
                            <strong>Tình huống:</strong> {item.scenario}
                          </p>
                          <p className="public-guide-paragraph">
                            <strong>Cách xử lý chuẩn:</strong> {item.ruling}
                          </p>
                          {item.takeaway ? (
                            <p className="public-guide-case-takeaway">
                              <strong>Bài học:</strong> {item.takeaway}
                            </p>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}

                {Array.isArray(guide.commonMistakes) && guide.commonMistakes.length > 0 ? (
                  <div className="public-guide-subblock">
                    <h3 className="public-guide-subtitle">Lỗi thường gặp khi tính điểm {game.name}</h3>
                    <ul className="public-guide-bullet-list">
                      {guide.commonMistakes.map((mistake, idx) => (
                        <li key={idx}>{mistake}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {Array.isArray(guide.beginnerTips) && guide.beginnerTips.length > 0 ? (
                  <div className="public-guide-subblock">
                    <h3 className="public-guide-subtitle">Mẹo nhập môn cho người mới chơi</h3>
                    <ul className="public-guide-bullet-list">
                      {guide.beginnerTips.map((tip, idx) => (
                        <li key={idx}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {Array.isArray(guide.advancedTips) && guide.advancedTips.length > 0 ? (
                  <div className="public-guide-subblock">
                    <h3 className="public-guide-subtitle">
                      Chiến thuật nâng cao cho bàn chơi quen tay
                    </h3>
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
                    <span>Hướng dẫn nhanh cách chơi &amp; chấm điểm {game.name}</span>
                  </h2>
                </div>
                <ol className="public-detail-guide-steps">
                  <li>
                    <strong>1. Chuẩn bị bàn chơi:</strong> Tựa game {game.name} phù hợp nhất cho nhóm{' '}
                    {formatPlayers(game.min_players, game.max_players)}, thời lượng dự kiến khoảng{' '}
                    {formatPlayTime(game.min_play_time, game.max_play_time)}.
                    {factions.length > 0
                      ? ` Trước khi bắt đầu, mỗi người chọn một trong ${factions.length} phe phái / nhân vật để tận dụng năng lực riêng.`
                      : ''}
                  </li>
                  <li>
                    <strong>2. Chấm điểm cuối ván ({scoringInfo.label}):</strong>{' '}
                    {scoreColumns.length > 0
                      ? `Lần lượt tổng kết ${scoreColumns.length} hạng mục điểm (${scoreColumns
                          .map((c) => c.name)
                          .filter(Boolean)
                          .slice(0, 6)
                          .join(', ')}${scoreColumns.length > 6 ? ', ...' : ''}). Bạn có thể nhập trực tiếp vào bảng tính thử phía trên để tránh cộng nhẩm sai.`
                      : scoringInfo.note}
                  </li>
                  <li>
                    <strong>3. Lưu lịch sử &amp; xếp hạng nhóm:</strong> Khi chơi cùng nhóm bạn cố định, hãy tạo ván trong nhóm trên HomeBoard để tự động lưu lịch sử, thống kê tỷ lệ thắng theo từng người và theo từng tựa game.
                  </li>
                </ol>
              </section>
            )}

            {factions.length > 0 ? (
              <section className="public-detail-section">
                <div className="public-detail-section-header">
                  <h2 className="public-detail-section-title">
                    <Shield size={18} strokeWidth={1.5} aria-hidden="true" />
                    <span>Danh sách phe phái / Nhân vật</span>
                  </h2>
                  <span className="public-detail-section-meta">{factions.length} phe phái</span>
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
              <section className="public-detail-section public-faq-section" aria-label={`Câu hỏi nhanh về ${game.name}`}>
                <h2 className="public-detail-section-title">Câu hỏi nhanh về {game.name}</h2>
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
                    <span>Board Game tương tự nên thử</span>
                  </h2>
                  <Link href="/games" className="public-detail-see-all">
                    Xem tất cả →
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
                            {formatPlayers(item.min_players, item.max_players)} ·{' '}
                            {formatPlayTime(item.min_play_time, item.max_play_time)}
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
                <h2>Sẵn sàng bắt đầu ván {game.name}?</h2>
                <p>
                  Tạo bảng điểm tự động, lưu lịch sử trận đấu và theo dõi bảng xếp hạng cùng nhóm bạn ngay trên
                  BGScore.
                </p>
              </div>
              <Link href="/login" className="public-detail-cta-btn">
                <span>Ghi điểm ngay trên BGScore</span>
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </section>
          </>
        )}

        <footer className="public-hub-footer">
          <div className="public-hub-footer-links">
            <Link href="/games" className="public-hub-footer-link">
              Thư viện BoardGame
            </Link>
            <Link href="/guides" className="public-hub-footer-link">
              Hướng dẫn
            </Link>
            <Link href="/random" className="public-hub-footer-link">
              Vòng quay chọn game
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
              Đăng nhập
            </Link>
          </div>
          <p className="public-hub-footer-copy">
            HomeBoard — Thư viện BoardGame &amp; ứng dụng ghi điểm BGScore cho hội bạn chơi.
          </p>
        </footer>
      </main>
    </div>
  )
}
