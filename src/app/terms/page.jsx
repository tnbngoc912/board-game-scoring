import Image from 'next/image'
import Link from 'next/link'
import '../../styles/features/public-legal.css'

export const metadata = {
  title: 'Điều khoản sử dụng | HomeBoard',
  description:
    'Điều khoản sử dụng dịch vụ ghi điểm Boardgame trực tuyến và thư viện hướng dẫn luật chơi của BGScore / HomeBoard.',
  alternates: {
    canonical: '/terms',
  },
}

export default function TermsPage() {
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
            <Link href="/about" className="legal-nav-link">
              Giới thiệu
            </Link>
            <Link href="/privacy-policy" className="legal-nav-link">
              Bảo mật
            </Link>
            <Link href="/terms" className="legal-nav-link active">
              Điều khoản
            </Link>
          </nav>
        </header>
      </div>

      <div className="legal-container">

        <main className="legal-card">
          <div className="legal-header">
            <span className="legal-badge">BGScore / HomeBoard</span>
            <h1 className="legal-title">Điều khoản sử dụng</h1>
            <p className="legal-subtitle">
              Khi truy cập và sử dụng ứng dụng web BGScore, bạn đồng ý tuân thủ các điều khoản dưới đây nhằm đảm bảo môi trường sử dụng an toàn và minh bạch cho cộng đồng.
            </p>
            <p className="legal-updated">Cập nhật lần cuối: Tháng 12, 2026</p>
          </div>

          <section className="legal-section">
            <h2>1. Chấp nhận điều khoản</h2>
            <p>
              Bằng việc truy cập, đọc nội dung công khai hoặc đăng ký tài khoản trên <strong>BGScore (HomeBoard)</strong>, bạn xác nhận đã đọc, hiểu và đồng ý chịu ràng buộc bởi các Điều khoản sử dụng này cùng{' '}
              <Link href="/privacy-policy" className="legal-inline-link">
                Chính sách bảo mật
              </Link>{' '}
              của chúng tôi.
            </p>
          </section>

          <section className="legal-section">
            <h2>2. Mô tả dịch vụ</h2>
            <p>BGScore là nền tảng web miễn phí hỗ trợ cộng đồng người chơi Boardgame với các tính năng chính:</p>
            <ul className="legal-list">
              <li>Ghi điểm theo từng vòng chơi, tự động tổng hợp bảng xếp hạng và lưu lịch sử trận đấu.</li>
              <li>Tạo nhóm chơi, theo dõi thành tích và chia sẻ kết quả ván đấu giữa các thành viên.</li>
              <li>Cung cấp thư viện giới thiệu, tóm tắt luật chơi và hướng dẫn tính điểm các trò chơi Boardgame phổ biến.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>3. Tài khoản và trách nhiệm người dùng</h2>
            <ul className="legal-list">
              <li>Bạn chịu trách nhiệm bảo mật thông tin đăng nhập (email, mật khẩu) và mọi hoạt động phát sinh từ tài khoản của mình.</li>
              <li>Không sử dụng ngôn từ xúc phạm, nội dung vi phạm pháp luật hoặc spam trong tên người chơi, ghi chú hay bình luận ván đấu.</li>
              <li>Không tìm cách can thiệp, phá hoại hạ tầng kỹ thuật, khai thác lỗ hổng hoặc thu thập dữ liệu trái phép từ hệ thống BGScore.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>4. Quyền sở hữu trí tuệ</h2>
            <p>
              Giao diện, mã nguồn, thiết kế và các bài viết hướng dẫn gốc do đội ngũ BGScore biên soạn thuộc quyền sở hữu của BGScore / HomeBoard.
            </p>
            <p>
              Tên gọi, thương hiệu và bản quyền của các trò chơi Boardgame được nhắc đến trong thư viện thuộc quyền sở hữu của các tác giả và nhà phát hành tương ứng. Nội dung trên BGScore chỉ mang tính chất giới thiệu, tham khảo luật chơi và hỗ trợ ghi điểm phi thương mại cho người chơi.
            </p>
          </section>

          <section className="legal-section">
            <h2>5. Quảng cáo và liên kết bên thứ ba</h2>
            <p>
              Trang web có thể hiển thị quảng cáo từ các đối tác như Google AdSense hoặc chứa liên kết đến trang web bên thứ ba. Chúng tôi không chịu trách nhiệm về nội dung, sản phẩm hoặc chính sách riêng tư của các trang web bên thứ ba đó.
            </p>
          </section>

          <section className="legal-section">
            <h2>6. Giới hạn trách nhiệm và thay đổi dịch vụ</h2>
            <p>
              BGScore được cung cấp trên cơ sở &ldquo;nguyên trạng&rdquo; (as-is). Chúng tôi luôn nỗ lực duy trì hệ thống ổn định, tuy nhiên không cam kết dịch vụ hoàn toàn không gián đoạn và có quyền nâng cấp, tạm ngưng hoặc điều chỉnh tính năng khi cần thiết.
            </p>
            <p>
              Chúng tôi có thể cập nhật Điều khoản sử dụng theo thời gian. Việc bạn tiếp tục sử dụng BGScore sau khi điều khoản mới được đăng tải đồng nghĩa với việc bạn chấp nhận các thay đổi đó.
            </p>
          </section>

          <section className="legal-section">
            <h2>7. Liên hệ</h2>
            <p>
              Mọi thắc mắc về Điều khoản sử dụng, báo cáo vi phạm hoặc yêu cầu bản quyền, vui lòng liên hệ qua email:{' '}
              <a href="mailto:homeboardvn@gmail.com" className="legal-inline-link">
                homeboardvn@gmail.com
              </a>
              .
            </p>
          </section>
        </main>

        <footer className="legal-footer">
          <span>© {new Date().getFullYear()} HomeBoard — BGScore</span>
          <div className="legal-footer-links">
            <Link href="/games">Thư viện Game</Link>
            <Link href="/about">Giới thiệu</Link>
            <Link href="/privacy-policy">Chính sách bảo mật</Link>
            <Link href="/login">Đăng nhập</Link>
          </div>
        </footer>
      </div>
    </div>
  )
}
