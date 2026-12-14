import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const APP_SHOWCASE_SCREENS = [
  {
    id: 'catalog',
    label: 'Kho game & Tạo ván nhanh',
    caption: 'Chọn tựa game, cấu hình sẵn bảng điểm chuẩn',
    imageSrc: '/images/screenshots/screen-catalog.png',
    featured: false,
  },
  {
    id: 'stats',
    label: 'Bảng xếp hạng & Thành tựu',
    caption: 'Lưu điểm kỷ lục, số ván thắng theo từng tựa game',
    imageSrc: '/images/screenshots/screen-stats.png',
    featured: true,
  },
  {
    id: 'random',
    label: 'Vòng quay chọn game',
    caption: 'Lọc theo số người và chốt game công tâm trong 4 giây',
    imageSrc: '/images/screenshots/screen-random.png',
    featured: false,
  },
]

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
          Giao diện tối ưu cho thao tác một tay ngay trên bàn chơi — chọn game, chấm điểm, xem
          thành tích hội nhóm và quay chốt kèo mà không cần cài đặt rườm rà.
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
                <Image
                  src={screen.imageSrc}
                  alt={screen.label}
                  fill
                  unoptimized
                  sizes="(max-width: 959px) 264px, 284px"
                  className="pl-phone-real-img"
                />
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
