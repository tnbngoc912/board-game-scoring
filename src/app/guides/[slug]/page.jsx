import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, BookOpen, Calendar, Clock, Dices, LogIn } from 'lucide-react'
import '../../../styles/features/public-hub.css'
import '../../../styles/features/guides.css'
import { getGuideBySlug, getRelatedGuides, listGuideSlugs } from '../../../data/guides'
import { SITE_URL } from '../../../lib/seo'

export const revalidate = 3600

const GAME_DISPLAY_NAMES = {
  azul: 'Azul',
  wingspan: 'Wingspan',
  'terraforming-mars': 'Terraforming Mars',
  'dune-imperium': 'Dune: Imperium',
  'dune-imperium-uprising': 'Dune: Imperium – Uprising',
  scythe: 'Scythe',
  'lost-ruins-of-arnak': 'Lost Ruins of Arnak',
  concordia: 'Concordia',
  'five-tribes-the-djinns-of-naqala': 'Five Tribes: The Djinns of Naqala',
  'phuc-dung-restoration': 'Phục Dựng (Restoration)',
  red7: 'Red7',
}

function getGameDisplayName(slug) {
  if (GAME_DISPLAY_NAMES[slug]) return GAME_DISPLAY_NAMES[slug]
  return String(slug)
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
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
    },
  }
}

export default async function GuideDetailPage({ params }) {
  const { slug } = await params
  const article = await getGuideBySlug(slug)

  if (!article) {
    notFound()
  }

  const relatedGuides = getRelatedGuides(article.slug, 3)
  const canonicalUrl = `${SITE_URL}/guides/${encodeURIComponent(article.slug)}`
  const faqs = Array.isArray(article.faqs) ? article.faqs : []
  const relatedGameSlugs = Array.isArray(article.relatedGameSlugs) ? article.relatedGameSlugs : []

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
        <div className="public-hub-header-inner">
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

      <main className="public-hub-container guides-detail-container">
        <Link href="/guides" className="public-detail-back">
          <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
          <span>Quay lại chuyên mục Hướng dẫn</span>
        </Link>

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
                <Clock size={13} strokeWidth={1.6} aria-hidden="true" />
                <span>{article.readingMinutes} phút đọc</span>
              </span>
              <span className="guides-card-time">
                <Calendar size={13} strokeWidth={1.6} aria-hidden="true" />
                <span>Cập nhật {article.updatedAt}</span>
              </span>
            </div>

            <h1 className="guides-article-title">{article.title}</h1>
            <p className="guides-article-excerpt">{article.excerpt}</p>
          </header>

          {Array.isArray(article.sections) && article.sections.length > 2 ? (
            <nav className="guides-toc" aria-label="Mục lục bài viết">
              <h2 className="guides-toc-title">
                <BookOpen size={15} strokeWidth={1.6} aria-hidden="true" />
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
                  </section>
                ))
              : null}
          </div>

          {relatedGameSlugs.length > 0 ? (
            <section className="guides-related-games" aria-labelledby="guides-related-games-heading">
              <h2 id="guides-related-games-heading" className="guides-subbox-title">
                Xem bảng tính điểm &amp; hướng dẫn từng tựa game trong bài
              </h2>
              <div className="guides-game-pills">
                {relatedGameSlugs.map((gameSlug) => (
                  <Link
                    key={gameSlug}
                    href={`/games/${encodeURIComponent(gameSlug)}`}
                    className="guides-game-pill"
                  >
                    <span>{getGameDisplayName(gameSlug)}</span>
                    <ArrowRight size={13} strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                ))}
                <Link href="/random" className="guides-game-pill guides-game-pill--accent">
                  <Dices size={14} strokeWidth={1.6} aria-hidden="true" />
                  <span>Vòng quay chọn game</span>
                </Link>
              </div>
            </section>
          ) : null}

          {faqs.length > 0 ? (
            <section className="public-detail-section public-faq-section guides-faq-box">
              <h2 className="public-detail-section-title">Câu hỏi thường gặp</h2>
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

        {relatedGuides.length > 0 ? (
          <section className="guides-related-section" aria-labelledby="related-guides-heading">
            <div className="public-detail-section-header">
              <h2 id="related-guides-heading" className="public-detail-section-title">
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
                  <span className="guides-card-tag">{item.categoryLabel}</span>
                  <h3>{item.title}</h3>
                  <p>{item.excerpt}</p>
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
