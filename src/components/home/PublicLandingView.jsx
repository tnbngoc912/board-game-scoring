import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check, ClipboardList, Dices, Users } from 'lucide-react'
import { AppScreenshotsSection } from './AppScreenshotsSection'
import '../../styles/components/public-landing.css'

const AZUL_SCORE_ROWS = [
  { rank: 1, name: 'Minh', wall: 64, bonus: 24, floor: -2, total: 86, isWinner: true },
  { rank: 2, name: 'Lan', wall: 58, bonus: 20, floor: -1, total: 77, isWinner: false },
  { rank: 3, name: 'Huy', wall: 54, bonus: 17, floor: -3, total: 68, isWinner: false },
  { rank: 4, name: 'Thảo', wall: 49, bonus: 14, floor: -2, total: 61, isWinner: false },
]

const RANDOM_PLAYER_FILTERS = ['2 người', '3 người', '4 người', '5+ người']

const RANDOM_POOL_GAMES = [
  { name: 'Azul', meta: '30–45 phút', selected: false },
  { name: 'Catan', meta: '60–90 phút', selected: false },
  { name: 'Dune: Imperium', meta: '90–120 phút', selected: true },
  { name: 'Concordia', meta: '90 phút', selected: false },
]

const GROUP_RECENT_MATCHES = [
  { game: 'Azul', when: 'Hôm qua · 4 người', winner: 'Minh', score: '86 đ' },
  { game: 'Dune: Imperium', when: 'Chủ nhật · 4 người', winner: 'Lan', score: '11 đ' },
  { game: 'Concordia', when: 'Thứ 6 · 5 người', winner: 'Huy', score: '138 đ' },
]

const GROUP_WIN_RATES = [
  { name: 'Minh', rate: 38, wins: '16 thắng', isTop: true },
  { name: 'Lan', rate: 29, wins: '12 thắng', isTop: false },
  { name: 'Huy', rate: 21, wins: '9 thắng', isTop: false },
]

export function PublicLandingView() {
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

          <nav className="public-landing-nav" aria-label="Điều hướng chính">
            <Link href="/games" className="public-landing-nav-link">
              Thư viện Game
            </Link>
            <Link href="/random" className="public-landing-nav-link">
              Chọn ngẫu nhiên
            </Link>
            <Link href="/about" className="public-landing-nav-link">
              Giới thiệu
            </Link>
            <Link href="/login" className="public-landing-login-btn">
              Đăng nhập
            </Link>
          </nav>
        </div>
      </header>

      <main className="public-landing-main">
        <section className="public-landing-hero" aria-labelledby="public-landing-hero-heading">
          <div className="public-landing-hero-content">
            <h1 id="public-landing-hero-heading" className="public-landing-title">
              Tính điểm Board Game cho nhóm bạn và câu lạc bộ
            </h1>
            <p className="public-landing-desc">
              BGScore hỗ trợ ghi điểm theo từng cột điểm chuẩn của hàng chục tựa board game phổ biến,
              lưu lịch sử ván đấu, thống kê tỷ lệ thắng và quay chọn game ngẫu nhiên ngay trên điện thoại.
            </p>
            <div className="public-landing-actions">
              <Link href="/games" className="public-landing-cta-primary">
                Khám phá Thư viện Game
              </Link>
              <Link href="/login" className="public-landing-cta-secondary">
                Đăng nhập ghi điểm
              </Link>
            </div>
          </div>

          <div className="public-landing-hero-media">
            <Image
              src="/images/hero-tabletop.jpg"
              alt="Bàn chơi board game với gạch men và quân cờ gỗ dưới ánh nắng chiều"
              fill
              priority
              sizes="(min-width: 768px) 100vw, 1px"
              className="public-landing-hero-img public-landing-hero-img--desktop"
            />
            <Image
              src="/images/hero-tabletop-mobile.jpg"
              alt="Bàn chơi board game với gạch men và quân cờ gỗ dưới ánh nắng chiều"
              fill
              priority
              sizes="(max-width: 767px) 100vw, 1px"
              className="public-landing-hero-img public-landing-hero-img--mobile"
            />
            <div className="public-landing-hero-scrim" aria-hidden="true" />
          </div>
        </section>

        <div className="public-landing-showcases">
          {/* Section 01: Scoreboard Preview */}
          <section className="public-landing-showcase" aria-labelledby="showcase-scoreboard-heading">
            <div className="public-landing-showcase-copy">
              <div className="public-landing-showcase-meta">
                <span className="public-landing-showcase-icon" aria-hidden="true">
                  <ClipboardList size={18} strokeWidth={1.5} />
                </span>
                <span className="public-landing-showcase-index">01</span>
              </div>
              <h2 id="showcase-scoreboard-heading" className="public-landing-showcase-title">
                Bảng điểm chuẩn từng tựa game
              </h2>
              <p className="public-landing-showcase-desc">
                Cấu hình sẵn cột điểm, phe phái và thể thức chấm điểm cho Azul, Catan, Dune: Imperium,
                Concordia, Five Tribes và nhiều tựa game chiến thuật khác. Không cần giấy bút hay cộng nhẩm cuối ván.
              </p>
              <Link href="/games" className="public-landing-showcase-link">
                <span>Xem danh sách Board Game</span>
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>

            <div className="public-landing-showcase-visual" aria-label="Minh họa bảng điểm Azul 4 người chơi">
              <div className="pl-preview-frame">
                <div className="pl-preview-header">
                  <div>
                    <p className="pl-preview-title">Azul</p>
                    <p className="pl-preview-subtitle">Ván 4 người · Chấm theo cột chuẩn</p>
                  </div>
                  <span className="pl-preview-meta">Kết thúc</span>
                </div>

                <div className="pl-score-table" role="table" aria-label="Bảng điểm mẫu Azul">
                  <div className="pl-score-row pl-score-row--head" role="row">
                    <span className="pl-score-cell pl-score-cell--player" role="columnheader">Người chơi</span>
                    <span className="pl-score-cell pl-score-cell--num" role="columnheader">Tường</span>
                    <span className="pl-score-cell pl-score-cell--num" role="columnheader">Thưởng</span>
                    <span className="pl-score-cell pl-score-cell--num" role="columnheader">Trừ sàn</span>
                    <span className="pl-score-cell pl-score-cell--total" role="columnheader">Tổng</span>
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
                        {row.isWinner ? <span className="pl-score-winner-tag">Hạng 1</span> : null}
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

          {/* Section 02: Random Wheel Preview (Reversed on desktop) */}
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
                Vòng quay chọn game ngẫu nhiên
              </h2>
              <p className="public-landing-showcase-desc">
                Lọc nhanh theo số lượng người chơi, thời gian mỗi ván và thể loại để chốt ngay trò chơi
                phù hợp nhất cho buổi tụ họp mà không mất thời gian phân vân.
              </p>
              <Link href="/random" className="public-landing-showcase-link">
                <span>Thử vòng quay chọn game</span>
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>

            <div className="public-landing-showcase-visual" aria-label="Minh họa bộ lọc và kết quả chọn game ngẫu nhiên">
              <div className="pl-preview-frame">
                <div className="pl-preview-header">
                  <div>
                    <p className="pl-preview-title">Bộ lọc buổi chơi</p>
                    <p className="pl-preview-subtitle">60–120 phút · Chiến thuật</p>
                  </div>
                  <span className="pl-preview-meta">4 tựa phù hợp</span>
                </div>

                <div className="pl-filter-chips" aria-label="Bộ lọc số người chơi mẫu">
                  {RANDOM_PLAYER_FILTERS.map((label) => {
                    const isActive = label === '4 người'
                    return (
                      <span
                        key={label}
                        className={`pl-filter-chip${isActive ? ' pl-filter-chip--active' : ''}`}
                      >
                        {label}
                      </span>
                    )
                  })}
                </div>

                <div className="pl-random-result">
                  <div className="pl-random-result-head">
                    <span className="pl-random-result-label">Kết quả đã chốt</span>
                    <span className="pl-random-result-check" aria-hidden="true">
                      <Check size={14} strokeWidth={1.5} />
                    </span>
                  </div>
                  <p className="pl-random-result-name">Dune: Imperium</p>
                  <p className="pl-random-result-meta">2–4 người · 90–120 phút · Đặt công nhân</p>
                </div>

                <div className="pl-random-pool">
                  {RANDOM_POOL_GAMES.map((game) => (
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

          {/* Section 03: Group History & Win Rates Preview */}
          <section className="public-landing-showcase" aria-labelledby="showcase-group-heading">
            <div className="public-landing-showcase-copy">
              <div className="public-landing-showcase-meta">
                <span className="public-landing-showcase-icon" aria-hidden="true">
                  <Users size={18} strokeWidth={1.5} />
                </span>
                <span className="public-landing-showcase-index">03</span>
              </div>
              <h2 id="showcase-group-heading" className="public-landing-showcase-title">
                Lưu lịch sử và thống kê hội nhóm
              </h2>
              <p className="public-landing-showcase-desc">
                Tạo nhóm chơi riêng, ghi nhận lịch sử từng trận đấu, đính kèm ảnh bàn chơi và theo dõi
                tỷ lệ thắng của từng thành viên theo thời gian thực.
              </p>
              <Link href="/about" className="public-landing-showcase-link">
                <span>Tìm hiểu thêm về BGScore</span>
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>

            <div className="public-landing-showcase-visual" aria-label="Minh họa lịch sử ván đấu và tỷ lệ thắng của nhóm">
              <div className="pl-preview-frame">
                <div className="pl-preview-header">
                  <div>
                    <p className="pl-preview-title">Hội Bàn Gỗ Q3</p>
                    <p className="pl-preview-subtitle">Lịch sử ván đấu gần đây</p>
                  </div>
                  <span className="pl-preview-meta">42 ván · 6 người</span>
                </div>

                <div className="pl-history-list">
                  {GROUP_RECENT_MATCHES.map((match) => (
                    <div key={`${match.game}-${match.when}`} className="pl-history-row">
                      <div className="pl-history-main">
                        <span className="pl-history-game">{match.game}</span>
                        <span className="pl-history-when">{match.when}</span>
                      </div>
                      <div className="pl-history-outcome">
                        <span className="pl-history-winner">{match.winner} thắng</span>
                        <span className="pl-history-score">{match.score}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pl-winrate-block">
                  <div className="pl-winrate-head">
                    <span className="pl-winrate-title">Tỷ lệ thắng mùa này</span>
                    <span className="pl-winrate-note">Top 3 thành viên</span>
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

        <AppScreenshotsSection />
      </main>

      <footer className="public-landing-footer">
        <div className="public-landing-footer-inner">
          <span className="public-landing-footer-copy">© HomeBoard — BGScore</span>
          <div className="public-landing-footer-links">
            <Link href="/games">Thư viện Board Game</Link>
            <Link href="/random">Chọn game ngẫu nhiên</Link>
            <Link href="/about">Giới thiệu</Link>
            <Link href="/privacy-policy">Chính sách bảo mật</Link>
            <Link href="/terms">Điều khoản sử dụng</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
