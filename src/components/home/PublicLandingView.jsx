import React from 'react'
import Link from 'next/link'
import '../../styles/components/public-landing.css'

export function PublicLandingView() {
  return (
    <div className="public-landing-page">
      <header className="public-landing-header">
        <div className="public-landing-header-inner">
          <Link href="/" className="public-landing-brand">
            BGScore — HomeBoard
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
        <section className="public-landing-hero">
          <h1 className="public-landing-title">
            Tính điểm Board Game online miễn phí cho nhóm bạn và câu lạc bộ
          </h1>
          <p className="public-landing-desc">
            BGScore (HomeBoard) hỗ trợ ghi điểm theo từng cột điểm chuẩn của hàng chục tựa board game phổ biến,
            lưu lịch sử ván đấu, thống kê tỷ lệ thắng và quay chọn game ngẫu nhiên ngay trên điện thoại.
          </p>
          <div className="public-landing-actions">
            <Link href="/games" className="public-landing-cta-primary">
              Khám phá Thư viện Board Game
            </Link>
            <Link href="/login" className="public-landing-cta-secondary">
              Đăng nhập &amp; Bắt đầu ghi điểm
            </Link>
          </div>
        </section>

        <section className="public-landing-grid" aria-label="Tính năng nổi bật">
          <article className="public-landing-card">
            <h2 className="public-landing-card-title">Bảng điểm chuẩn từng tựa game</h2>
            <p className="public-landing-card-text">
              Cấu hình sẵn cột điểm, phe phái và thể thức chấm điểm cho Azul, Catan, Dune: Imperium,
              Concordia, Five Tribes và nhiều tựa game chiến thuật khác.
            </p>
            <Link href="/games" className="public-landing-card-link">
              Xem danh sách Board Game →
            </Link>
          </article>

          <article className="public-landing-card">
            <h2 className="public-landing-card-title">Vòng quay chọn game ngẫu nhiên</h2>
            <p className="public-landing-card-text">
              Lọc nhanh theo số lượng người chơi, thời gian mỗi ván và thể loại để chọn ngay trò chơi
              phù hợp nhất cho buổi tụ họp.
            </p>
            <Link href="/random" className="public-landing-card-link">
              Thử vòng quay chọn game →
            </Link>
          </article>

          <article className="public-landing-card">
            <h2 className="public-landing-card-title">Lưu lịch sử &amp; thống kê hội nhóm</h2>
            <p className="public-landing-card-text">
              Tạo nhóm chơi riêng, ghi nhận lịch sử từng trận đấu, đính kèm ảnh bàn chơi và theo dõi
              bảng xếp hạng thành viên theo thời gian thực.
            </p>
            <Link href="/about" className="public-landing-card-link">
              Tìm hiểu thêm về BGScore →
            </Link>
          </article>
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
