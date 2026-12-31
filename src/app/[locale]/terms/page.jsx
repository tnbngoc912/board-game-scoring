import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Link } from '../../../i18n/navigation'
import Image from 'next/image'
import '../../../styles/features/public-legal.css'
import { buildLocaleAlternates } from '../../../lib/seo'

export async function generateMetadata({ params }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'seo.terms' })
  return {
    title: t('title'),
    description: t('description'),
    alternates: buildLocaleAlternates('/terms', locale),
  }
}

export default async function TermsPage({ params }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'public.terms' })
  const tNav = await getTranslations({ locale, namespace: 'public.nav' })

  return (
    <div className="legal-page">
      <div className="legal-topbar-shell">
        <header className="legal-topbar">
          <Link href="/" className="legal-brand" aria-label={tNav('homeAria')}>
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
          <nav className="legal-nav" aria-label={tNav('legalAria')}>
            <Link href="/games" className="legal-nav-link">
              {tNav('gamesLibraryCap')}
            </Link>
            <Link href="/random" className="legal-nav-link">
              {tNav('wheel')}
            </Link>
            <Link href="/about" className="legal-nav-link">
              {tNav('about')}
            </Link>
            <Link href="/privacy-policy" className="legal-nav-link">
              {tNav('privacyShort')}
            </Link>
            <Link href="/terms" className="legal-nav-link active">
              {tNav('termsShort')}
            </Link>
          </nav>
        </header>
      </div>

      <div className="legal-container">

        <main className="legal-card">
          <div className="legal-header">
            <span className="legal-badge">{t('badge')}</span>
            <h1 className="legal-title">{t('title')}</h1>
            <p className="legal-subtitle">{t('subtitle')}</p>
            <p className="legal-updated">{t('updated')}</p>
          </div>

          <section className="legal-section">
            <h2>{t('s1Title')}</h2>
            <p>
              {t('s1Prefix')} <strong>BGScore (HomeBoard)</strong>{t('s1Middle')}{' '}
              <Link href="/privacy-policy" className="legal-inline-link">
                {tNav('privacy')}
              </Link>
              {t('s1Suffix') === '.' ? '.' : ` ${t('s1Suffix')}`}
            </p>
          </section>

          <section className="legal-section">
            <h2>{t('s2Title')}</h2>
            <p>{t('s2Intro')}</p>
            <ul className="legal-list">
              <li>{t('s2Li1')}</li>
              <li>{t('s2Li2')}</li>
              <li>{t('s2Li3')}</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>{t('s3Title')}</h2>
            <ul className="legal-list">
              <li>{t('s3Li1')}</li>
              <li>{t('s3Li2')}</li>
              <li>{t('s3Li3')}</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>{t('s4Title')}</h2>
            <p>{t('s4P1')}</p>
            <p>{t('s4P2')}</p>
          </section>

          <section className="legal-section">
            <h2>{t('s5Title')}</h2>
            <p>{t('s5P1')}</p>
          </section>

          <section className="legal-section">
            <h2>{t('s6Title')}</h2>
            <p>{t('s6P1')}</p>
            <p>{t('s6P2')}</p>
          </section>

          <section className="legal-section">
            <h2>{t('s7Title')}</h2>
            <p>
              {t('s7Prefix')}{' '}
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
            <Link href="/games">{tNav('gamesLibraryCap')}</Link>
            <Link href="/about">{tNav('about')}</Link>
            <Link href="/privacy-policy">{tNav('privacy')}</Link>
            <Link href="/login">{tNav('login')}</Link>
          </div>
        </footer>
      </div>
    </div>
  )
}
