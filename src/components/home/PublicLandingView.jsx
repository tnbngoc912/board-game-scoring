import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ClipboardList, Dices, Users } from 'lucide-react'
import '../../styles/components/public-landing.css'

const FEATURE_ITEMS = [
  {
    id: '01',
    icon: ClipboardList,
    title: 'Bảng điểm chuẩn từng tựa game',
    description:
      'Cấu hình sẵn cột điểm, phe phái và thể thức chấm điểm cho Azul, Catan, Dune: Imperium, Concordia, Five Tribes và nhiều tựa game chiến thuật khác.',
    href: '/games',
    linkLabel: 'Xem danh sách Board Game',
  },
  {
    id: '02',
    icon: Dices,
    title: 'Vòng quay chọn game ngẫu nhiên',
    description:
      'Lọc nhanh theo số lượng người chơi, thời gian mỗi ván và thể loại để chọn ngay trò chơi phù hợp nhất cho buổi tụ họp.',
    href: '/random',
    linkLabel: 'Thử vòng quay chọn game',
  },
  {
    id: '03',
    icon: Users,
    title: 'Lưu lịch sử và thống kê hội nhóm',
    description:
      'Tạo nhóm chơi riêng, ghi nhận lịch sử từng trận đấu, đính kèm ảnh bàn chơi và theo dõi bảng xếp hạng thành viên theo thời gian thực.',
    href: '/about',
    linkLabel: 'Tìm hiểu thêm về BGScore',
  },
]

export function PublicLandingView() {
  return (
    <div className="public-landing-page">
      <header className="public-landing-header">
        <div className="public-landing-header-inner">
          <Link href="/" className="public-landing-brand">
            <svg
              className="public-landing-brand-mark"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="7.5" cy="7.5" r="1.5" fill="currentColor" />
              <circle cx="12.5" cy="12.5" r="1.5" fill="#C84B16" />
            </svg>
            <span className="public-landing-brand-name">BGScore</span>
            <span className="public-landing-brand-sub">HomeBoard</span>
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
              sizes="100vw"
              className="public-landing-hero-img"
            />
            <div className="public-landing-hero-scrim" aria-hidden="true" />
          </div>
        </section>

        <section className="public-landing-features" aria-labelledby="public-landing-features-heading">
          <div className="public-landing-section-head">
            <h2 id="public-landing-features-heading" className="public-landing-section-title">
              Dành cho mọi buổi chơi trên bàn
            </h2>
          </div>

          <div className="public-landing-grid">
            {FEATURE_ITEMS.map((item) => {
              const Icon = item.icon
              return (
                <article key={item.id} className="public-landing-card">
                  <div className="public-landing-card-top">
                    <span className="public-landing-card-icon" aria-hidden="true">
                      <Icon size={18} strokeWidth={1.5} />
                    </span>
                    <span className="public-landing-card-index">{item.id}</span>
                  </div>
                  <h3 className="public-landing-card-title">{item.title}</h3>
                  <p className="public-landing-card-text">{item.description}</p>
                  <Link href={item.href} className="public-landing-card-link">
                    <span>{item.linkLabel}</span>
                    <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </article>
              )
            })}
          </div>
        </section>
      </main>

      <footer className="public-landing-footer">
        <div className="public-landing-footer-inner">
          <span className="public-landing-footer-copy">© BGScore — HomeBoard</span>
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
