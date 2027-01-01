import { setRequestLocale } from 'next-intl/server'
import { Link } from '../../../../i18n/navigation'
import React from 'react'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, BookOpen, Calendar, Clock, Dices, LogIn, Users } from 'lucide-react'
import '../../../../styles/features/public-hub.css'
import '../../../../styles/features/guides.css'
import {
  getGuideBySlug,
  getGuideGameInfo,
  getRelatedGuides,
  listGuideSlugs,
} from '../../../../data/guides'
import { SITE_URL } from '../../../../lib/seo'

export const revalidate = 3600

function toAbsoluteUrl(url) {
  if (!url) return `${SITE_URL}/og-image.png?v=2`
  if (url.startsWith('http://') || url.startsWith('https://')) return url
  return `${SITE_URL}${url.startsWith('/') ? '' : '/'}${url}`
}

export async function generateStaticParams() {
  return listGuideSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const article = await getGuideBySlug(slug)

  if (!article) {
    return {
      title: 'Không tìm thấy bài viết | HomeBoard',
      robots: { index: false, follow: false },
    }
  }

  const canonicalUrl = `${SITE_URL}/guides/${encodeURIComponent(article.slug)}`
  const coverUrl = toAbsoluteUrl(article.coverImage)

  return {
    title: `${article.title} | HomeBoard`,
    description: article.excerpt,
    keywords: article.keywords || [],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'article',
      locale: 'vi_VN',
      url: canonicalUrl,
      siteName: 'HomeBoard',
      title: article.title,
      description: article.excerpt,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      images: [
        {
          url: coverUrl,
          width: 1200,
          height: 675,
          alt: article.coverAlt || article.title,
        },
      ],
    },
  }
}

export default async function GuideDetailPage({ params }) {
  const { slug, locale } = await params
  setRequestLocale(locale)
  const article = await getGuideBySlug(slug)

  if (!article) {
    notFound()
  }

  const relatedGuides = getRelatedGuides(article.slug, 3)
  const canonicalUrl = `${SITE_URL}/guides/${encodeURIComponent(article.slug)}`
  const coverUrl = toAbsoluteUrl(article.coverImage)
  const faqs = Array.isArray(article.faqs) ? article.faqs : []
  const relatedGames = (Array.isArray(article.relatedGameSlugs) ? article.relatedGameSlugs : [])
    .map((gameSlug) => getGuideGameInfo(gameSlug))
    .filter(Boolean)

  const graph = [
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
          item: `${SITE_URL}/guides`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: article.title,
          item: canonicalUrl,
        },
      ],
    },
    {
      '@type': 'Article',
      headline: article.title,
      description: article.excerpt,
      image: [coverUrl],
      url: canonicalUrl,
      inLanguage: 'vi-VN',
      datePublished: article.publishedAt,
      dateModified: article.updatedAt,
      author: {
        '@type': 'Organization',
        name: 'HomeBoard',
        url: SITE_URL,
      },
      publisher: {
        '@type': 'Organization',
        name: 'HomeBoard',
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/logo.png`,
        },
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonicalUrl,
      },
    },
  ]

  if (faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    })
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': graph,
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
        <Link href="/guides" className="public-detail-back">
          <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
          <span>Quay lại chuyên mục Hướng dẫn</span>
        </Link>

        <div className="guides-detail-layout">
          <article className="guides-article">
            <header className="guides-article-header">
              <div className="guides-card-meta">
                <Link
                  href={`/guides?category=${encodeURIComponent(article.category)}`}
                  className="guides-card-tag"
                >
                  {article.categoryLabel}
                </Link>
                <span className="guides-card-time">
                  <Clock size={14} strokeWidth={1.6} aria-hidden="true" />
                  <span>{article.readingMinutes} phút đọc</span>
                </span>
                <span className="guides-card-time">
                  <Calendar size={14} strokeWidth={1.6} aria-hidden="true" />
                  <span>Cập nhật {article.updatedAt}</span>
                </span>
              </div>

              <h1 className="guides-article-title">{article.title}</h1>
              <p className="guides-article-excerpt">{article.excerpt}</p>
            </header>

            {article.coverImage ? (
              <figure className="guides-cover-figure">
                <img
                  src={article.coverImage}
                  alt={article.coverAlt || article.title}
                  className="guides-cover-image"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
                {article.coverCaption ? (
                  <figcaption className="guides-cover-caption">{article.coverCaption}</figcaption>
                ) : null}
              </figure>
            ) : null}

            {Array.isArray(article.sections) && article.sections.length > 2 ? (
              <nav className="guides-toc guides-toc--mobile" aria-label="Mục lục bài viết">
                <h2 className="guides-toc-title">
                  <BookOpen size={16} strokeWidth={1.6} aria-hidden="true" />
                  <span>Mục lục nhanh</span>
                </h2>
                <ol className="guides-toc-list">
                  {article.sections.map((section) => (
                    <li key={section.id}>
                      <a href={`#${section.id}`}>{section.heading}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            ) : null}

            <div className="guides-article-body">
              {article.tldr && Array.isArray(article.tldr.points) && article.tldr.points.length > 0 ? (
                <aside className="guides-tldr-box" aria-label="Tóm tắt nhanh">
                  <h2 className="guides-tldr-title">
                    {article.tldr.title || 'Tóm tắt nhanh (TL;DR)'}
                  </h2>
                  <ul className="guides-tldr-list">
                    {article.tldr.points.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                </aside>
              ) : null}

              {Array.isArray(article.intro)
                ? article.intro.map((para, idx) => (
                    <p key={`intro-${idx}`} className="guides-body-paragraph">
                      {para}
                    </p>
                  ))
                : null}

              {Array.isArray(article.sections)
                ? article.sections.map((section) => (
                    <section key={section.id} id={section.id} className="guides-body-section">
                      <h2 className="guides-body-heading">{section.heading}</h2>
                      {Array.isArray(section.paragraphs)
                        ? section.paragraphs.map((para, pIdx) => (
                            <p key={pIdx} className="guides-body-paragraph">
                              {para}
                            </p>
                          ))
                        : null}
                      {Array.isArray(section.bullets) && section.bullets.length > 0 ? (
                        <ul className="guides-body-list">
                          {section.bullets.map((bullet, bIdx) => (
                            <li key={bIdx}>{bullet}</li>
                          ))}
                        </ul>
                      ) : null}
                      {section.table &&
                      Array.isArray(section.table.headers) &&
                      Array.isArray(section.table.rows) &&
                      section.table.rows.length > 0 ? (
                        <div className="guides-table-wrap">
                          <table className="guides-data-table">
                            {section.table.caption ? <caption>{section.table.caption}</caption> : null}
                            <thead>
                              <tr>
                                {section.table.headers.map((header, hIdx) => (
                                  <th key={hIdx} scope="col">
                                    {header}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {section.table.rows.map((row, rIdx) => (
                                <tr key={rIdx}>
                                  {row.map((cell, cIdx) => (
                                    <td key={cIdx}>{cell}</td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ) : null}
                      {section.callout && section.callout.text ? (
                        <aside
                          className={`guides-callout guides-callout--${section.callout.type || 'info'}`}
                        >
                          {section.callout.title ? (
                            <p className="guides-callout-title">{section.callout.title}</p>
                          ) : null}
                          <p className="guides-callout-text">{section.callout.text}</p>
                        </aside>
                      ) : null}
                    </section>
                  ))
                : null}
            </div>

            {faqs.length > 0 ? (
              <section className="public-detail-section public-faq-section guides-faq-box">
                <h2 className="guides-body-heading">Câu hỏi thường gặp</h2>
                <div className="public-faq-list">
                  {faqs.map((item) => (
                    <details key={item.question} className="public-faq-item" open>
                      <summary className="public-faq-question">{item.question}</summary>
                      <p className="public-faq-answer">{item.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}
          </article>

          <aside className="guides-sidebar" aria-label="Mục lục và tựa game trong bài">
            {Array.isArray(article.sections) && article.sections.length > 2 ? (
              <nav className="guides-toc guides-toc--desktop" aria-label="Mục lục bài viết">
                <h2 className="guides-toc-title">
                  <BookOpen size={16} strokeWidth={1.6} aria-hidden="true" />
                  <span>Mục lục nhanh</span>
                </h2>
                <ol className="guides-toc-list">
                  {article.sections.map((section) => (
                    <li key={section.id}>
                      <a href={`#${section.id}`}>{section.heading}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            ) : null}

            {relatedGames.length > 0 ? (
              <section className="guides-related-games" aria-labelledby="guides-related-games-heading">
                <h2 id="guides-related-games-heading" className="guides-subbox-title">
                  Tựa game trong bài · Tính điểm thử
                </h2>

                <div className="guides-game-cards">
                  {relatedGames.map((game) => (
                    <Link
                      key={game.slug}
                      href={`/games/${encodeURIComponent(game.slug)}`}
                      className="guides-game-card"
                    >
                      <div className="guides-game-card-thumb">
                        <img
                          src={game.thumbnailUrl}
                          alt={`Board game ${game.name}`}
                          width={64}
                          height={64}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <div className="guides-game-card-info">
                        <h3 className="guides-game-card-name">{game.name}</h3>
                        <p className="guides-game-card-meta">
                          <span>
                            <Users size={13} strokeWidth={1.6} aria-hidden="true" />
                            {game.players}
                          </span>
                          <span>·</span>
                          <span>{game.playTime}</span>
                        </p>
                        <span className="guides-game-card-cta">
                          <span>{game.scoringLabel}</span>
                          <ArrowRight size={13} strokeWidth={1.75} aria-hidden="true" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>

                <Link href="/random" className="guides-sidebar-random-btn">
                  <Dices size={16} strokeWidth={1.6} aria-hidden="true" />
                  <span>Mở Vòng quay chọn game</span>
                </Link>
              </section>
            ) : null}
          </aside>
        </div>

        {relatedGuides.length > 0 ? (
          <section className="guides-related-section" aria-labelledby="related-guides-heading">
            <div className="public-detail-section-header">
              <h2 id="related-guides-heading" className="guides-related-heading">
                Bài viết liên quan nên đọc tiếp
              </h2>
              <Link href="/guides" className="public-detail-see-all">
                Xem tất cả →
              </Link>
            </div>

            <div className="guides-related-grid">
              {relatedGuides.map((item) => (
                <Link
                  key={item.slug}
                  href={`/guides/${encodeURIComponent(item.slug)}`}
                  className="guides-related-card"
                >
                  {item.coverImage ? (
                    <div className="guides-related-media">
                      <img
                        src={item.coverImage}
                        alt={item.coverAlt || item.title}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  ) : null}
                  <div className="guides-related-card-body">
                    <span className="guides-card-tag">{item.categoryLabel}</span>
                    <h3>{item.title}</h3>
                    <p>{item.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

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
