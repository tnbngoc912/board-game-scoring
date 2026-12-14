import React from 'react'
import Link from 'next/link'
import { ArrowRight, Dices, History, LayoutGrid } from 'lucide-react'
import '../../styles/components/public-landing.css'

const PREVIEW_SCORES = [
  { name: 'Minh', wall: 64, bonus: '+24', penalty: '-2', total: 86, isLeader: true },
  { name: 'Lan', wall: 58, bonus: '+19', penalty: '-1', total: 76, isLeader: false },
  { name: 'Huy', wall: 55, bonus: '+17', penalty: '-4', total: 68, isLeader: false },
  { name: 'Thảo', wall: 49, bonus: '+14', penalty: '-2', total: 61, isLeader: false },
]

const FEATURED_GAMES = [
  { name: 'Azul', players: '2–4 người', duration: '30–45 phút' },
  { name: 'Catan', players: '3–4 người', duration: '60–90 phút' },
  { name: 'Dune: Imperium', players: '1–4 người', duration: '60–120 phút' },
  { name: 'Concordia', players: '2–5 người', duration: '90–100 phút' },
  { name: 'Five Tribes', players: '2–4 người', duration: '40–80 phút' },
]

export function PublicLandingView() {
  return (
    <div className="public-landing-page">
      <header className="public-landing-header">
        <div className="public-landing-header-inner">
          <Link href="/" className="public-landing-brand" aria-label="BGScore Trang chủ">
            <span className="public-landing-brand-mark" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <rect x="2" y="2" width="7" height="7" rx="2" fill="currentColor" />
                <rect x="11" y="2" width="7" height="7" rx="2" fill="#C84B16" />
                <rect x="2" y="11" width="7" height="7" rx="2" fill="currentColor" opacity="0.45" />
                <rect x="11" y="11" width="7" height="7" rx="2" fill="currentColor" opacity="0.2" />
              </svg>
            </span>
            <span className="public-landing-brand-name">BGScore</span>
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
            <Link href="/login" className="public-landing-login-link">
              Đăng nhập
            </Link>
          </nav>
        </div>
      </header>

      <main className="public-landing-main">
        <section className="public-landing-hero" aria-labelledby="public-landing-heading">
          <div className="public-landing-hero-copy">
            <p className="public-landing-eyebrow">
              <span className="public-landing-dot" aria-hidden="true" />
              Sổ tính điểm board game cho nhóm bạn
            </p>
            <h1 id="public-landing-heading" className="public-landing-title">
              Tính điểm board game rõ ràng cho mọi buổi tụ họp
            </h1>
            <p className="public-landing-desc">
              BGScore (HomeBoard) cấu hình sẵn cột điểm chuẩn cho hàng chục tựa board game phổ biến,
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

          <div className="public-landing-hero-preview" aria-label="Bản xem trước bảng điểm Azul trên BGScore">
            <div className="public-landing-scorecard">
              <div className="public-landing-scorecard-head">
                <div>
                  <div className="public-landing-scorecard-game">Azul</div>
                  <div className="public-landing-scorecard-meta">Ván #14 · 4 người chơi</div>
                </div>
                <div className="public-landing-scorecard-status">
                  <span className="public-landing-dot" aria-hidden="true" />
                  Đã chốt điểm
                </div>
              </div>

              <div className="public-landing-table-wrap">
                <table className="public-landing-table">
                  <thead>
                    <tr>
                      <th scope="col" className="pl-col-player">Người chơi</th>
                      <th scope="col" className="pl-col-num">Tường gạch</th>
                      <th scope="col" className="pl-col-num pl-col-hide-xs">Hàng &amp; cột</th>
                      <th scope="col" className="pl-col-num pl-col-hide-xs">Điểm trừ</th>
                      <th scope="col" className="pl-col-num pl-col-total">Tổng</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PREVIEW_SCORES.map((row, index) => (
                      <tr
                        key={row.name}
                        className={row.isLeader ? 'public-landing-row-leader' : undefined}
                      >
                        <td className="pl-col-player">
                          <span className="pl-rank">{index + 1}</span>
                          <span className="pl-player-name">{row.name}</span>
                          {row.isLeader ? (
                            <span className="pl-leader-dot" aria-label="Hạng nhất" />
                          ) : null}
                        </td>
                        <td className="pl-col-num">{row.wall}</td>
                        <td className="pl-col-num pl-col-hide-xs">{row.bonus}</td>
                        <td className="pl-col-num pl-col-hide-xs pl-col-muted">{row.penalty}</td>
                        <td className="pl-col-num pl-col-total">{row.total}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="public-landing-scorecard-foot">
                <span>Minh dẫn đầu cách biệt 10 điểm</span>
                <span className="public-landing-scorecard-saved">Đã lưu lịch sử nhóm</span>
              </div>
            </div>
          </div>
        </section>

        <section className="public-landing-features" aria-label="Tính năng nổi bật">
          <article className="public-landing-feature-lead">
            <div className="public-landing-feature-lead-copy">
              <div className="public-landing-feature-icon" aria-hidden="true">
                <LayoutGrid size={18} strokeWidth={1.5} />
              </div>
              <h2 className="public-landing-card-title">Bảng điểm chuẩn từng tựa game</h2>
              <p className="public-landing-card-text">
                Mỗi tựa game có sẵn cấu trúc cột điểm, phe phái và quy tắc tính tổng riêng biệt
                để cả bàn chỉ cần nhập số và xem ngay thứ hạng.
              </p>
              <Link href="/games" className="public-landing-card-link">
                <span>Xem danh sách Board Game</span>
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>

            <div className="public-landing-game-ledger" aria-label="Một số tựa game hỗ trợ sẵn">
              {FEATURED_GAMES.map((game) => (
                <div key={game.name} className="public-landing-game-row">
                  <span className="public-landing-game-name">{game.name}</span>
                  <span className="public-landing-game-meta">
                    {game.players} · {game.duration}
                  </span>
                </div>
              ))}
            </div>
          </article>

          <div className="public-landing-feature-pair">
            <article className="public-landing-card">
              <div className="public-landing-feature-icon" aria-hidden="true">
                <Dices size={18} strokeWidth={1.5} />
              </div>
              <h2 className="public-landing-card-title">Vòng quay chọn game ngẫu nhiên</h2>
              <p className="public-landing-card-text">
                Lọc nhanh theo số người chơi, thời lượng mỗi ván và thể loại để chốt trò chơi phù hợp
                mà không mất thời gian phân vân đầu buổi.
              </p>
              <Link href="/random" className="public-landing-card-link">
                <span>Thử vòng quay chọn game</span>
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </article>

            <article className="public-landing-card">
              <div className="public-landing-feature-icon" aria-hidden="true">
                <History size={18} strokeWidth={1.5} />
              </div>
              <h2 className="public-landing-card-title">Lưu lịch sử và thống kê hội nhóm</h2>
              <p className="public-landing-card-text">
                Tạo nhóm chơi riêng, lưu lại kết quả từng trận, đính kèm ảnh bàn chơi và theo dõi
                tỷ lệ thắng của từng thành viên.
              </p>
              <Link href="/about" className="public-landing-card-link">
                <span>Tìm hiểu thêm về BGScore</span>
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </article>
          </div>
        </section>
      </main>

      <footer className="public-landing-footer">
        <span>© BGScore — HomeBoard</span>
        <div className="public-landing-footer-links">
          <Link href="/games">Thư viện Board Game</Link>
          <Link href="/random">Chọn game ngẫu nhiên</Link>
          <Link href="/about">Giới thiệu</Link>
          <Link href="/privacy-policy">Chính sách bảo mật</Link>
          <Link href="/terms">Điều khoản sử dụng</Link>
        </div>
      </footer>
    </div>
  )
}
