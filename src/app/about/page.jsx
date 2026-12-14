import Image from 'next/image'
import Link from 'next/link'
import '../../styles/features/public-legal.css'
import { SITE_URL, buildPageMetadata, fetchSeoPagesConfig } from '../../lib/seo'

export async function generateMetadata() {
  const seoPages = await fetchSeoPagesConfig()

  return buildPageMetadata('about', seoPages, {
    alternates: {
      canonical: '/about',
    },
    openGraph: {
      url: `${SITE_URL}/about`,
    },
  })
}

export default function AboutPage() {
  return (
    <div className="legal-page">
      <div className="legal-topbar-shell">
        <header className="legal-topbar">
          <Link href="/" className="legal-brand" aria-label="HomeBoard Trang chủ">
            <Image
              src="/logo.png"
              alt="HomeBoard"
              width={34}
              height={34}
              unoptimized
              priority
              className="legal-brand-logo"
            />
            <span>HomeBoard</span>
          </Link>
          <nav className="legal-nav" aria-label="Điều hướng trang thông tin">
            <Link href="/games" className="legal-nav-link">
              Thư viện Game
            </Link>
            <Link href="/random" className="legal-nav-link">
              Vòng quay
            </Link>
            <Link href="/about" className="legal-nav-link active">
              Giới thiệu
            </Link>
            <Link href="/privacy-policy" className="legal-nav-link">
              Bảo mật
            </Link>
            <Link href="/terms" className="legal-nav-link">
              Điều khoản
            </Link>
          </nav>
        </header>
      </div>

      <div className="legal-container">

        <main className="legal-card">
          <div className="legal-header">
            <span className="legal-badge">Về chúng tôi</span>
            <h1 className="legal-title">Giới thiệu BGScore</h1>
            <p className="legal-subtitle">
              Người bạn đồng hành gọn nhẹ trên mọi bàn chơi Boardgame — giúp bạn ghi điểm nhanh, lưu trọn kỷ niệm những buổi tụ họp và tra cứu luật chơi dễ dàng.
            </p>
          </div>

          <section className="legal-section">
            <h2>BGScore là gì?</h2>
            <p>
              <strong>BGScore</strong> (thuộc dự án cộng đồng <strong>HomeBoard</strong>) là ứng dụng web miễn phí được xây dựng dành riêng cho các nhóm bạn và gia đình yêu thích Boardgame tại Việt Nam. Thay vì phải tìm giấy bút hay cộng nhẩm dễ nhầm lẫn sau mỗi ván đấu căng thẳng, BGScore mang đến bảng tính điểm trực quan ngay trên điện thoại.
            </p>
          </section>

          <section className="legal-section">
            <h2>Tính năng nổi bật</h2>
            <div className="about-feature-grid">
              <article className="about-feature-item">
                <h3>Ghi điểm nhanh theo vòng</h3>
                <p>
                  Nhập điểm trực tiếp cho từng người chơi sau mỗi lượt, tự động cộng dồn và sắp xếp thứ hạng theo thời gian thực.
                </p>
              </article>
              <article className="about-feature-item">
                <h3>Lưu lịch sử &amp; Thành tích</h3>
                <p>
                  Xem lại lịch sử các ván đã chơi, thống kê tỉ lệ thắng và những kỷ lục đáng nhớ của cả nhóm.
                </p>
              </article>
              <article className="about-feature-item">
                <h3>Quản lý nhóm chơi</h3>
                <p>
                  Đồng bộ danh sách trò chơi, thành viên và kết quả thi đấu giữa các buổi tụ họp Boardgame cuối tuần.
                </p>
              </article>
              <article className="about-feature-item">
                <h3>Thư viện luật chơi công khai</h3>
                <p>
                  Tra cứu nhanh thông tin, cách tính điểm và mẹo chơi cho các tựa Boardgame phổ biến mà không cần đăng nhập.
                </p>
              </article>
            </div>

            <div className="legal-cta-group">
              <Link href="/games" className="legal-btn legal-btn-primary">
                Khám phá Thư viện Boardgame
              </Link>
              <Link href="/login" className="legal-btn legal-btn-secondary">
                Đăng nhập &amp; Bắt đầu ghi điểm
              </Link>
            </div>
          </section>

          <section className="legal-section">
            <h2>Nguồn dữ liệu Boardgame</h2>
            <p>
              Một phần thông tin cơ bản về tựa game (tên, số người chơi, thời lượng, thể loại và ảnh bìa tham khảo) được tích hợp thông qua{' '}
              <a
                href="https://boardgamegeek.com"
                target="_blank"
                rel="noopener noreferrer"
                className="legal-inline-link"
              >
                BoardGameGeek (Powered by BGG)
              </a>
              . BGScore là dự án cộng đồng phi thương mại và không trực thuộc BoardGameGeek.
            </p>
          </section>

          <section className="legal-section">
            <h2>Liên hệ với HomeBoard</h2>
            <p>
              Chúng tôi luôn lắng nghe ý kiến đóng góp từ cộng đồng để cải thiện BGScore mỗi ngày. Nếu bạn có đề xuất tính năng mới, góp ý bổ sung luật chơi, báo lỗi kỹ thuật hoặc nhu cầu hợp tác, hãy gửi email trực tiếp cho chúng tôi:
            </p>
            <div className="legal-callout">
              <p>
                <strong>Email hỗ trợ &amp; liên hệ:</strong>{' '}
                <a href="mailto:homeboardvn@gmail.com" className="legal-inline-link">
                  homeboardvn@gmail.com
                </a>
              </p>
            </div>
          </section>
        </main>

        <footer className="legal-footer">
          <span>© {new Date().getFullYear()} HomeBoard — BGScore</span>
          <div className="legal-footer-links">
            <Link href="/games">Thư viện Game</Link>
            <Link href="/privacy-policy">Chính sách bảo mật</Link>
            <Link href="/terms">Điều khoản sử dụng</Link>
            <Link href="/login">Đăng nhập</Link>
          </div>
        </footer>
      </div>
    </div>
  )
}
