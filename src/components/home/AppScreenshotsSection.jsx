import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Crown, Dices, History, Plus, Trophy } from 'lucide-react'

/**
 * Để thay bằng ảnh chụp màn hình thật của app:
 * 1. Lưu ảnh vào thư mục public/images/screenshots/ (tỷ lệ dọc ~9:19, VD 1170×2532)
 * 2. Điền đường dẫn vào trường `imageSrc` tương ứng bên dưới (VD: '/images/screenshots/scoring.png')
 */
export const APP_SHOWCASE_SCREENS = [
  {
    id: 'scoring',
    label: 'Nhập điểm từng cột',
    caption: 'Tự cộng tổng và xếp hạng ngay cuối ván',
    imageSrc: null,
    featured: false,
  },
  {
    id: 'history',
    label: 'Lịch sử & Xếp hạng nhóm',
    caption: 'Lưu ảnh bàn chơi, tỷ lệ thắng theo mùa',
    imageSrc: null,
    featured: true,
  },
  {
    id: 'random',
    label: 'Vòng quay chọn game',
    caption: 'Lọc theo số người và chốt game trong 5 giây',
    imageSrc: null,
    featured: false,
  },
]

function ScoringScreenMockup() {
  const rows = [
    { name: 'Minh', bird: 32, egg: 18, goal: 22, total: 84, win: true },
    { name: 'Lan', bird: 28, egg: 16, goal: 19, total: 75, win: false },
    { name: 'Huy', bird: 24, egg: 14, goal: 15, total: 64, win: false },
    { name: 'Thảo', bird: 20, egg: 12, goal: 14, total: 57, win: false },
  ]

  return (
    <div className="pl-mock-app">
      <div className="pl-mock-topbar">
        <div>
          <p className="pl-mock-kicker">BGScore · Đang chấm điểm</p>
          <p className="pl-mock-heading">Wingspan</p>
        </div>
        <span className="pl-mock-pill">4 người</span>
      </div>

      <div className="pl-mock-sheet">
        <div className="pl-mock-sheet-row pl-mock-sheet-row--head">
          <span>Người chơi</span>
          <span>Chim</span>
          <span>Trứng</span>
          <span>Tổng</span>
        </div>
        {rows.map((r) => (
          <div
            key={r.name}
            className={`pl-mock-sheet-row${r.win ? ' pl-mock-sheet-row--win' : ''}`}
          >
            <span className="pl-mock-player">
              {r.win ? <Crown size={11} strokeWidth={2} aria-hidden="true" /> : null}
              {r.name}
            </span>
            <span className="pl-mock-num">{r.bird}</span>
            <span className="pl-mock-num">{r.egg}</span>
            <span className="pl-mock-total">{r.total}</span>
          </div>
        ))}
      </div>

      <div className="pl-mock-summary">
        <div className="pl-mock-summary-item">
          <span className="pl-mock-summary-label">Dẫn đầu</span>
          <span className="pl-mock-summary-val">Minh · 84 đ</span>
        </div>
        <div className="pl-mock-summary-cta">Lưu ván đấu</div>
      </div>

      <div className="pl-mock-tabbar" aria-hidden="true">
        <span className="pl-mock-tab pl-mock-tab--active">
          <Plus size={12} strokeWidth={2} /> Ghi điểm
        </span>
        <span className="pl-mock-tab">
          <History size={12} strokeWidth={1.75} /> Lịch sử
        </span>
        <span className="pl-mock-tab">
          <Trophy size={12} strokeWidth={1.75} /> Xếp hạng
        </span>
      </div>
    </div>
  )
}

function HistoryScreenMockup() {
  const leaders = [
    { rank: '01', name: 'Minh', stats: '16/42 ván', pct: '38%', top: true },
    { rank: '02', name: 'Lan', stats: '12/42 ván', pct: '29%', top: false },
    { rank: '03', name: 'Huy', stats: '9/42 ván', pct: '21%', top: false },
  ]

  return (
    <div className="pl-mock-app">
      <div className="pl-mock-topbar">
        <div>
          <p className="pl-mock-kicker">Hội Bàn Gỗ Q3</p>
          <p className="pl-mock-heading">Bảng xếp hạng</p>
        </div>
        <span className="pl-mock-pill pl-mock-pill--accent">42 ván</span>
      </div>

      <div className="pl-mock-kpi-grid">
        <div className="pl-mock-kpi">
          <span className="pl-mock-kpi-num">6</span>
          <span className="pl-mock-kpi-label">Thành viên</span>
        </div>
        <div className="pl-mock-kpi">
          <span className="pl-mock-kpi-num">14</span>
          <span className="pl-mock-kpi-label">Tựa game</span>
        </div>
      </div>

      <div className="pl-mock-rank-list">
        {leaders.map((m) => (
          <div
            key={m.name}
            className={`pl-mock-rank-row${m.top ? ' pl-mock-rank-row--top' : ''}`}
          >
            <span className="pl-mock-rank-idx">{m.rank}</span>
            <div className="pl-mock-rank-info">
              <span className="pl-mock-rank-name">{m.name}</span>
              <span className="pl-mock-rank-sub">{m.stats}</span>
            </div>
            <span className="pl-mock-rank-pct">{m.pct}</span>
          </div>
        ))}
      </div>

      <div className="pl-mock-recent-card">
        <div className="pl-mock-recent-top">
          <span className="pl-mock-recent-game">Dune: Imperium</span>
          <span className="pl-mock-recent-time">Hôm qua</span>
        </div>
        <p className="pl-mock-recent-meta">Lan thắng · 11 điểm · 4 người chơi</p>
      </div>

      <div className="pl-mock-tabbar" aria-hidden="true">
        <span className="pl-mock-tab">
          <Plus size={12} strokeWidth={1.75} /> Ghi điểm
        </span>
        <span className="pl-mock-tab">
          <History size={12} strokeWidth={1.75} /> Lịch sử
        </span>
        <span className="pl-mock-tab pl-mock-tab--active">
          <Trophy size={12} strokeWidth={2} /> Xếp hạng
        </span>
      </div>
    </div>
  )
}

function RandomScreenMockup() {
  return (
    <div className="pl-mock-app">
      <div className="pl-mock-topbar">
        <div>
          <p className="pl-mock-kicker">HomeBoard · Random</p>
          <p className="pl-mock-heading">Chọn game nhanh</p>
        </div>
        <span className="pl-mock-pill">4 người</span>
      </div>

      <div className="pl-mock-wheel-wrap" aria-hidden="true">
        <svg viewBox="0 0 160 160" className="pl-mock-wheel-svg">
          <circle cx="80" cy="80" r="74" fill="#EFE9DF" stroke="#D7CEC1" strokeWidth="2" />
          <path d="M80 80 L80 10 A70 70 0 0 1 140.6 45 Z" fill="#C84B16" />
          <path d="M80 80 L140.6 45 A70 70 0 0 1 140.6 115 Z" fill="#8B633F" />
          <path d="M80 80 L140.6 115 A70 70 0 0 1 80 150 Z" fill="#D9CBB8" />
          <path d="M80 80 L80 150 A70 70 0 0 1 19.4 115 Z" fill="#A67C52" />
          <path d="M80 80 L19.4 115 A70 70 0 0 1 19.4 45 Z" fill="#6F826A" />
          <path d="M80 80 L19.4 45 A70 70 0 0 1 80 10 Z" fill="#E6DDD0" />
          <circle cx="80" cy="80" r="18" fill="#FFFDF9" stroke="#D7CEC1" strokeWidth="2" />
          <circle cx="80" cy="80" r="6" fill="#241C16" />
          <polygon points="80,2 73,16 87,16" fill="#241C16" />
        </svg>
      </div>

      <div className="pl-mock-picked">
        <span className="pl-mock-picked-label">Kết quả vừa quay</span>
        <span className="pl-mock-picked-name">Azul · 30–45 phút</span>
      </div>

      <div className="pl-mock-spin-btn">
        <Dices size={13} strokeWidth={1.75} aria-hidden="true" />
        <span>Quay chọn game</span>
      </div>
    </div>
  )
}

function renderFallbackMockup(id) {
  if (id === 'scoring') return <ScoringScreenMockup />
  if (id === 'history') return <HistoryScreenMockup />
  return <RandomScreenMockup />
}

export function AppScreenshotsSection() {
  return (
    <section
      className="pl-screenshots-section"
      aria-labelledby="landing-screenshots-heading"
    >
      <div className="pl-screenshots-header">
        <h2 id="landing-screenshots-heading" className="pl-screenshots-title">
          Trải nghiệm gọn nhẹ trên điện thoại
        </h2>
        <p className="pl-screenshots-desc">
          Giao diện tối ưu cho thao tác một tay ngay trên bàn chơi — nhập điểm nhanh, xem lịch sử
          hội nhóm và chọn game mà không cần cài đặt rườm rà.
        </p>
      </div>

      <div className="pl-screenshots-rail">
        {APP_SHOWCASE_SCREENS.map((screen) => (
          <figure
            key={screen.id}
            className={`pl-phone-card${screen.featured ? ' pl-phone-card--featured' : ''}`}
          >
            <div className="pl-phone-frame">
              <div className="pl-phone-status" aria-hidden="true">
                <span className="pl-phone-time">9:41</span>
                <span className="pl-phone-notch" />
                <span className="pl-phone-signal">5G</span>
              </div>

              <div className="pl-phone-viewport">
                {screen.imageSrc ? (
                  <Image
                    src={screen.imageSrc}
                    alt={screen.label}
                    fill
                    sizes="(max-width: 959px) 260px, 280px"
                    className="pl-phone-real-img"
                  />
                ) : (
                  renderFallbackMockup(screen.id)
                )}
              </div>

              <div className="pl-phone-homebar" aria-hidden="true" />
            </div>

            <figcaption className="pl-phone-caption">
              <span className="pl-phone-caption-title">{screen.label}</span>
              <span className="pl-phone-caption-sub">{screen.caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="pl-screenshots-cta">
        <Link href="/login" className="public-landing-cta-primary">
          <span>Mở app ghi điểm miễn phí</span>
          <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
