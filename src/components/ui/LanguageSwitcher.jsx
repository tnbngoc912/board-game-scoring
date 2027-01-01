'use client'

import React, { useTransition } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { Globe } from 'lucide-react'
import { usePathname, useRouter } from '../../i18n/navigation'
import { setCurrentLocale, updateUserPreferences, getCurrentAuthToken } from '../../api/backendService'
import { useAppDataStore } from '../../store/appDataStore'
import { useAuthStore } from '../../store/authStore'

const LOCALE_OPTIONS = [
  { code: 'vi', shortLabel: 'VI', fullLabel: 'Tiếng Việt' },
  { code: 'en', shortLabel: 'EN', fullLabel: 'English' },
]

export function LanguageSwitcher({ variant = 'compact', onChanged }) {
  const locale = useLocale()
  const t = useTranslations('common')
  const pathname = usePathname()
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const invalidateBoardGames = useAppDataStore((state) => state.invalidateBoardGames)
  const invalidateHistory = useAppDataStore((state) => state.invalidateHistory)

  function handleSelectLocale(nextLocale) {
    if (!nextLocale || nextLocale === locale || isPending) return

    setCurrentLocale(nextLocale)
    try {
      document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`
      document.documentElement.lang = nextLocale
    } catch {
      // ignore cookie/DOM access failures
    }

    if (getCurrentAuthToken()) {
      useAuthStore.getState().setPreferredLocale(nextLocale)
      updateUserPreferences({ preferred_locale: nextLocale }).catch(() => {})
    }

    invalidateBoardGames()
    invalidateHistory()
    onChanged?.(nextLocale)

    startTransition(() => {
      router.replace(pathname, { locale: nextLocale })
    })
  }

  if (variant === 'tile') {
    const activeOption = LOCALE_OPTIONS.find((opt) => opt.code === locale) || LOCALE_OPTIONS[0]

    return (
      <div className="lang-switcher-tile">
        <div className="lang-switcher-tile-header">
          <span className="lang-switcher-tile-icon" aria-hidden="true">
            <Globe size={16} strokeWidth={2} />
          </span>
          <strong className="lang-switcher-tile-title">{t('language.label')}</strong>
        </div>

        <div className="lang-switcher-tile-footer">
          <small className="lang-switcher-tile-current">{activeOption.fullLabel}</small>
          <div className="lang-switcher-compact" role="group" aria-label={t('language.ariaLabel')}>
            {LOCALE_OPTIONS.map((opt) => {
              const isActive = locale === opt.code
              return (
                <button
                  key={opt.code}
                  type="button"
                  className={`lang-switcher-pill${isActive ? ' lang-switcher-pill--active' : ''}`}
                  aria-pressed={isActive}
                  aria-label={opt.fullLabel}
                  disabled={isPending}
                  onClick={() => handleSelectLocale(opt.code)}
                >
                  {opt.shortLabel}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  if (variant === 'row') {
    return (
      <div className="lang-switcher-row">
        <div className="lang-switcher-row-left">
          <span className="lang-switcher-row-icon" aria-hidden="true">
            <Globe size={22} strokeWidth={1.8} />
          </span>
          <span className="lang-switcher-row-text">
            <strong className="lang-switcher-row-title">{t('language.label')}</strong>
            <small className="lang-switcher-row-desc">{t('language.description')}</small>
          </span>
        </div>

        <div className="lang-switcher-compact" role="group" aria-label={t('language.ariaLabel')}>
          {LOCALE_OPTIONS.map((opt) => {
            const isActive = locale === opt.code
            return (
              <button
                key={opt.code}
                type="button"
                className={`lang-switcher-pill${isActive ? ' lang-switcher-pill--active' : ''}`}
                aria-pressed={isActive}
                aria-label={opt.fullLabel}
                disabled={isPending}
                onClick={() => handleSelectLocale(opt.code)}
              >
                {opt.shortLabel}
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  const isHeader = variant === 'header'

  return (
    <div
      className={`lang-switcher-compact${isHeader ? ' lang-switcher-compact--header' : ''}`}
      role="group"
      aria-label={t('language.ariaLabel')}
    >
      {LOCALE_OPTIONS.map((opt) => {
        const isActive = locale === opt.code
        return (
          <button
            key={opt.code}
            type="button"
            className={`lang-switcher-pill${isActive ? ' lang-switcher-pill--active' : ''}`}
            aria-pressed={isActive}
            aria-label={opt.fullLabel}
            disabled={isPending}
            onClick={() => handleSelectLocale(opt.code)}
          >
            {opt.shortLabel}
          </button>
        )
      })}
    </div>
  )
}
