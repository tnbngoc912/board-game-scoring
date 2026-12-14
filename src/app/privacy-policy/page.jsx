import Image from 'next/image'
import Link from 'next/link'
import '../../styles/features/public-legal.css'

export const metadata = {
  title: 'Chính sách bảo mật | HomeBoard',
  description:
    'Chính sách bảo mật của BGScore / HomeBoard về việc thu thập dữ liệu tối thiểu, cookie Google AdSense và quyền riêng tư của người dùng.',
  alternates: {
    canonical: '/privacy-policy',
  },
}

export default function PrivacyPolicyPage() {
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
            <Link href="/privacy-policy" className="legal-nav-link active">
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
            <span className="legal-badge">Pháp lý &amp; Quyền riêng tư</span>
            <h1 className="legal-title">Chính sách bảo mật</h1>
            <p className="legal-subtitle">
              BGScore (HomeBoard) tôn trọng quyền riêng tư của bạn và cam kết chỉ thu thập lượng dữ liệu tối thiểu cần thiết để vận hành ứng dụng ghi điểm Boardgame.
            </p>
            <p className="legal-updated">Cập nhật lần cuối: Tháng 12, 2026</p>
          </div>

          <section className="legal-section">
            <h2>1. Dữ liệu chúng tôi thu thập (Nguyên tắc tối thiểu)</h2>
            <p>
              Khi bạn duyệt các trang công khai như thư viện luật chơi Boardgame, bạn không cần cung cấp bất kỳ thông tin cá nhân nào. Khi bạn tự nguyện tạo tài khoản để lưu lịch sử ván chơi, chúng tôi chỉ thu thập:
            </p>
            <ul className="legal-list">
              <li>
                <strong>Thông tin tài khoản cơ bản:</strong> Địa chỉ email và tên hiển thị do bạn cung cấp khi đăng ký.
              </li>
              <li>
                <strong>Dữ liệu ván chơi:</strong> Tên trò chơi, tên người chơi trong nhóm, điểm số từng vòng, ghi chú hoặc bình luận ván đấu mà bạn chủ động nhập vào ứng dụng.
              </li>
              <li>
                <strong>Dữ liệu kỹ thuật tối thiểu:</strong> Cookie phiên đăng nhập hoặc bộ nhớ cục bộ (localStorage/sessionStorage) để duy trì trạng thái đăng nhập và cải thiện trải nghiệm sử dụng.
              </li>
            </ul>
            <p>
              Chúng tôi không thu thập thông tin thanh toán, số giấy tờ tùy thân hay dữ liệu nhạy cảm cá nhân.
            </p>
          </section>

          <section className="legal-section">
            <h2>2. Cookie và Quảng cáo Google AdSense / DoubleClick</h2>
            <p>
              Để duy trì BGScore hoàn toàn miễn phí cho cộng đồng yêu thích Boardgame, trang web có thể hiển thị quảng cáo do <strong>Google AdSense</strong> cung cấp.
            </p>
            <ul className="legal-list">
              <li>
                Các nhà cung cấp bên thứ ba, bao gồm <strong>Google</strong>, sử dụng cookie (bao gồm cookie DoubleClick) để phân phát quảng cáo dựa trên lượt truy cập trước đó của bạn vào BGScore hoặc các trang web khác trên Internet.
              </li>
              <li>
                Việc Google sử dụng cookie quảng cáo cho phép Google và các đối tác của mình phân phát quảng cáo phù hợp hơn dựa trên lịch sử truy cập của bạn.
              </li>
              <li>
                Chúng tôi không kiểm soát trực tiếp các cookie do bên thứ ba đặt; việc sử dụng chúng tuân theo{' '}
                <a
                  href="https://policies.google.com/technologies/ads"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="legal-inline-link"
                >
                  Chính sách quyền riêng tư và quảng cáo của Google
                </a>
                .
              </li>
            </ul>

            <div className="legal-callout">
              <p>
                <strong>Quyền tắt quảng cáo cá nhân hóa:</strong> Bạn có thể tắt quảng cáo được cá nhân hóa bất cứ lúc nào tại{' '}
                <a
                  href="https://adssettings.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="legal-inline-link"
                >
                  Cài đặt Quảng cáo của Google (adssettings.google.com)
                </a>
                . Ngoài ra, bạn cũng có thể quản lý cookie của các nhà cung cấp quảng cáo bên thứ ba khác tại{' '}
                <a
                  href="https://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="legal-inline-link"
                >
                  www.aboutads.info/choices
                </a>
                .
              </p>
            </div>
          </section>

          <section className="legal-section">
            <h2>3. Mục đích sử dụng và bảo vệ dữ liệu</h2>
            <p>Thông tin bạn cung cấp chỉ được sử dụng cho các mục đích sau:</p>
            <ul className="legal-list">
              <li>Xác thực tài khoản, khôi phục mật khẩu và đồng bộ lịch sử điểm số của bạn.</li>
              <li>Vận hành tính năng nhóm chơi, thống kê thành tích và thông báo liên quan đến ván đấu.</li>
              <li>Đảm bảo an toàn hệ thống, ngăn chặn truy cập trái phép và khắc phục lỗi kỹ thuật.</li>
            </ul>
            <p>
              BGScore <strong>không bán, cho thuê hoặc trao đổi</strong> dữ liệu cá nhân của người dùng cho bất kỳ bên thứ ba nào vì mục đích thương mại.
            </p>
          </section>

          <section className="legal-section">
            <h2>4. Quyền của người dùng đối với dữ liệu cá nhân</h2>
            <p>Bạn có toàn quyền kiểm soát dữ liệu của mình trên BGScore, bao gồm:</p>
            <ul className="legal-list">
              <li>Xem và chỉnh sửa tên hiển thị hoặc mật khẩu trong mục quản lý tài khoản.</li>
              <li>Chỉnh sửa hoặc xóa các ván đấu, lịch sử điểm số do bạn tạo.</li>
              <li>Yêu cầu xóa hoàn toàn tài khoản và dữ liệu liên quan bằng cách gửi email đến địa chỉ liên hệ bên dưới.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>5. Thay đổi chính sách và Liên hệ</h2>
            <p>
              Chính sách bảo mật này có thể được cập nhật định kỳ để phù hợp với tính năng mới hoặc yêu cầu pháp lý. Mọi thay đổi sẽ được công bố trực tiếp tại trang này.
            </p>
            <p>
              Nếu bạn có câu hỏi về quyền riêng tư hoặc muốn yêu cầu xóa dữ liệu, vui lòng liên hệ đội ngũ BGScore / HomeBoard qua email:{' '}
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
            <Link href="/terms">Điều khoản sử dụng</Link>
            <Link href="/login">Đăng nhập</Link>
          </div>
        </footer>
      </div>
    </div>
  )
}
