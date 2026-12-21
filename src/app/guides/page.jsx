import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, BookOpen, Clock, Dices, Library, LogIn } from 'lucide-react'
import '../../styles/features/public-hub.css'
import '../../styles/features/guides.css'
import { GUIDE_CATEGORIES, listGuides } from '../../data/guides'
import { SITE_URL } from '../../lib/seo'

export const revalidate = 3600

export const metadata = {
  title: 'Hướng dẫn Board Game, Mẹo Tính Điểm & Chọn Game | HomeBoard',
  description:
    'Chuyên mục hướng dẫn chơi board game bằng tiếng Việt: gợi ý chọn game theo số người chơi, quy trình tính điểm Eurogame, luật phân xử hòa và kinh nghiệm tổ chức nhóm chơi.',
  keywords: [
    'hướng dẫn board game',
    'cách tính điểm board game',
    'chọn board game cho người mới',
    'board game 2 người',
    'board game 4 người',
    'luật phân xử hòa board game',
    'HomeBoard',
  ],
  alternates: {
    canonical: `${SITE_URL}/guides`,
  },
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    url: `${SITE_URL}/guides`,
    siteName: 'HomeBoard',
    title: 'Hướng dẫn Board Game, Mẹo Tính Điểm & Chọn Game | HomeBoard',
    description:
      'Tổng hợp bài viết hướng dẫn chọn board game, mẹo tính điểm chuẩn và kinh nghiệm tổ chức nhóm chơi từ HomeBoard.',
    images: [{ url: `${SITE_URL}/images/guides/group-night.jpg`, width: 1200, height: 800 }],
  },
}

export default async function GuidesIndexPage({ searchParams }) {
  const resolvedParams = (await searchParams) || {}
  const requestedCategory =
    typeof resolvedParams.category === 'string' ? resolvedParams.category.trim().toLowerCase() : 'all'
  const activeCategory = GUIDE_CATEGORIES.some((cat) => cat.id === requestedCategory)
    ? requestedCategory
    : 'all'

  const guides = listGuides(activeCategory)
  const featuredGuide = activeCategory === 'all' && guides.length > 0 ? guides[0] : null
  const listItems = featuredGuide ? guides.slice(1) : guides
  const canonicalUrl = `${SITE_URL}/guides`

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Trang chủ',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Hướng dẫn',
            item: canonicalUrl,
          },
        ],
      },
      {
        '@type': 'CollectionPage',
        name: 'Hướng dẫn Board Game & Mẹo Tính Điểm — HomeBoard',
        url: canonicalUrl,
        inLanguage: 'vi-VN',
        description: metadata.description,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: guides.map((item, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: item.title,
            url: `${SITE_URL}/guides/${encodeURIComponent(item.slug)}`,
          })),
        },
      },
    ],
  }

  return (
    <div className="public-hub-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="public-hub-header">
        <div className="public-hub-header-inner guides-wide-header">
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
            <Link href="/guides" className="public-hub-nav-link guides-nav-active">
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

      <main className="public-hub-container guides-wide-container">
        <section className="guides-hero">
          <div className="guides-hero-badge">
            <BookOpen size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Cẩm nang Board Game tiếng Việt</span>
          </div>
          <h1 className="guides-hero-title">Hướng dẫn chọn game, tính điểm &amp; chơi nhóm</h1>
          <p className="guides-hero-desc">
            Tổng hợp kinh nghiệm thực chiến từ bàn chơi thật: cách chọn tựa game hợp sĩ số, quy trình
            chấm điểm Eurogame không bị nhầm, tra cứu luật phân xử hòa và mẹo nhập môn cho hội bạn.
          </p>

          <div className="guides-category-bar" role="navigation" aria-label="Lọc theo chủ đề">
            {GUIDE_CATEGORIES.map((cat) => {
              const isActive = cat.id === activeCategory
              const href = cat.id === 'all' ? '/guides' : `/guides?category=${encodeURIComponent(cat.id)}`
              return (
                <Link
                  key={cat.id}
                  href={href}
                  className={`guides-category-chip ${isActive ? 'guides-category-chip--active' : ''}`}
                >
                  {cat.label}
                </Link>
              )
            })}
          </div>
        </section>

        {featuredGuide ? (
          <section className="guides-featured" aria-label="Bài viết nổi bật">
            <article className="guides-featured-card">
              <Link
                href={`/guides/${encodeURIComponent(featuredGuide.slug)}`}
                className="guides-featured-media"
              >
                <img
                  src={featuredGuide.coverImage}
                  alt={featuredGuide.coverAlt || featuredGuide.title}
                  loading="eager"
                  decoding="async"
                />
              </Link>
              <div className="guides-featured-body">
                <div className="guides-card-meta">
                  <span className="guides-card-tag">{featuredGuide.categoryLabel}</span>
                  <span className="guides-card-time">
                    <Clock size={14} strokeWidth={1.6} aria-hidden="true" />
                    <span>{featuredGuide.readingMinutes} phút đọc</span>
                  </span>
                </div>
                <h2 className="guides-featured-title">
                  <Link href={`/guides/${encodeURIComponent(featuredGuide.slug)}`}>
                    {featuredGuide.title}
                  </Link>
                </h2>
                <p className="guides-featured-excerpt">{featuredGuide.excerpt}</p>
                <div className="guides-card-footer">
                  <span className="guides-card-date">Cập nhật {featuredGuide.updatedAt}</span>
                  <Link
                    href={`/guides/${encodeURIComponent(featuredGuide.slug)}`}
                    className="guides-card-readmore"
                  >
                    <span>Đọc bài viết</span>
                    <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          </section>
        ) : null}

        <section aria-label="Danh sách bài viết hướng dẫn">
          <div className="guides-grid">
            {listItems.map((guide) => (
              <article key={guide.slug} className="guides-card">
                {guide.coverImage ? (
                  <Link
                    href={`/guides/${encodeURIComponent(guide.slug)}`}
                    className="guides-card-media"
                  >
                    <img
                      src={guide.coverImage}
                      alt={guide.coverAlt || guide.title}
                      loading="lazy"
                      decoding="async"
                    />
                  </Link>
                ) : null}

                <div className="guides-card-content">
                  <div className="guides-card-meta">
                    <span className="guides-card-tag">{guide.categoryLabel}</span>
                    <span className="guides-card-time">
                      <Clock size={13} strokeWidth={1.6} aria-hidden="true" />
                      <span>{guide.readingMinutes} phút đọc</span>
                    </span>
                  </div>

                  <h2 className="guides-card-title">
                    <Link href={`/guides/${encodeURIComponent(guide.slug)}`}>{guide.title}</Link>
                  </h2>

                  <p className="guides-card-excerpt">{guide.excerpt}</p>

                  <div className="guides-card-footer">
                    <span className="guides-card-date">Cập nhật {guide.updatedAt}</span>
                    <Link
                      href={`/guides/${encodeURIComponent(guide.slug)}`}
                      className="guides-card-readmore"
                    >
                      <span>Đọc bài viết</span>
                      <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="guides-tools-banner" aria-label="Công cụ miễn phí trên HomeBoard">
          <div className="guides-tools-card">
            <div>
              <h2>Thử bảng tính điểm chuẩn không cần đăng nhập</h2>
              <p>
                Mở Thư viện Board Game để xem cột điểm chuẩn của 27+ tựa game phổ biến và tính điểm trực
                tiếp ngay trên điện thoại.
              </p>
            </div>
            <Link href="/games" className="guides-tools-link">
              <Library size={16} strokeWidth={1.6} aria-hidden="true" />
              <span>Mở Thư viện Board Game</span>
            </Link>
          </div>

          <div className="guides-tools-card">
            <div>
              <h2>Hôm nay hội bạn chưa biết chơi game gì?</h2>
              <p>
                Lọc nhanh theo đúng số người chơi và bấm Vòng quay chọn Board Game ngẫu nhiên chỉ trong
                vài giây.
              </p>
            </div>
            <Link href="/random" className="guides-tools-link">
              <Dices size={16} strokeWidth={1.6} aria-hidden="true" />
              <span>Quay chọn game ngẫu nhiên</span>
            </Link>
          </div>
        </section>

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
