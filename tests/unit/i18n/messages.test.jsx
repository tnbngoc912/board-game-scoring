import React from 'react'
import { describe, expect, it, vi, beforeEach } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import fs from 'node:fs'
import path from 'node:path'
import { MESSAGE_NAMESPACES } from '../../../src/i18n/messages'
import {
  formatNumber,
  formatShortDate,
  getIntlLocale,
  normalizeUiLocale,
} from '../../../src/utils/formatters'
import {
  buildGameSeoMetadata,
  buildLocaleAlternates,
  buildPageMetadata,
  DEFAULT_SEO_PAGES_EN,
} from '../../../src/lib/seo'
import { LanguageSwitcher } from '../../../src/components/ui/LanguageSwitcher'
import { LoginScreen } from '../../../src/components/LoginScreen'
import { HistoryFilterPanel } from '../../../src/components/HistoryFilterPanel'
import { getCurrentLocale, setCurrentLocale } from '../../../src/api/backendService'

vi.mock('next/image', () => ({
  default: ({ unoptimized: _u, priority: _p, ...props }) => <img {...props} alt={props.alt || ''} />,
}))

function flattenEntries(obj, prefix = '') {
  const entries = {}
  for (const [key, value] of Object.entries(obj || {})) {
    const fullKey = prefix ? `${prefix}.${key}` : key
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      Object.assign(entries, flattenEntries(value, fullKey))
    } else {
      entries[fullKey] = value
    }
  }
  return entries
}

function extractPlaceholders(str) {
  if (typeof str !== 'string') return []
  return [...new Set([...str.matchAll(/\{(\w+)\}/g)].map((m) => m[1]))].sort()
}

describe('i18n message dictionaries (VI / EN parity)', () => {
  for (const ns of MESSAGE_NAMESPACES) {
    it(`namespace "${ns}" có 100% key parity, placeholder parity và không có chuỗi rỗng`, () => {
      const viPath = path.resolve(process.cwd(), 'messages', 'vi', `${ns}.json`)
      const enPath = path.resolve(process.cwd(), 'messages', 'en', `${ns}.json`)

      expect(fs.existsSync(viPath)).toBe(true)
      expect(fs.existsSync(enPath)).toBe(true)

      const viJson = JSON.parse(fs.readFileSync(viPath, 'utf8'))
      const enJson = JSON.parse(fs.readFileSync(enPath, 'utf8'))

      const viFlat = flattenEntries(viJson)
      const enFlat = flattenEntries(enJson)

      const viKeys = Object.keys(viFlat).sort()
      const enKeys = Object.keys(enFlat).sort()

      expect(enKeys).toEqual(viKeys)
      expect(viKeys.length).toBeGreaterThan(0)

      for (const key of viKeys) {
        expect(typeof viFlat[key], `vi ${ns}.${key}`).toBe('string')
        expect(typeof enFlat[key], `en ${ns}.${key}`).toBe('string')
        expect(viFlat[key].trim().length, `empty vi ${ns}.${key}`).toBeGreaterThan(0)
        expect(enFlat[key].trim().length, `empty en ${ns}.${key}`).toBeGreaterThan(0)
        expect(
          extractPlaceholders(enFlat[key]),
          `placeholder mismatch at ${ns}.${key}`,
        ).toEqual(extractPlaceholders(viFlat[key]))
      }
    })
  }
})

describe('i18n formatters & bilingual SEO helpers', () => {
  it('chuẩn hóa locale và format ngày/số theo VI và EN', () => {
    expect(normalizeUiLocale('en')).toBe('en')
    expect(normalizeUiLocale('vi')).toBe('vi')
    expect(normalizeUiLocale('fr')).toBe('vi')
    expect(getIntlLocale('vi')).toBe('vi-VN')
    expect(getIntlLocale('en')).toBe('en-US')

    expect(formatShortDate('2026-05-15T10:00:00Z', 'en')).toContain('2026')
    expect(formatShortDate('2026-05-15T10:00:00Z', 'vi')).toContain('2026')
    expect(formatNumber(12500, 'en')).toBe('12,500')
  })

  it('tạo hreflang alternates và metadata tiếng Anh chuẩn cho các trang công khai', () => {
    const alternates = buildLocaleAlternates('/games', 'en')
    expect(alternates).toEqual({
      canonical: 'https://www.homeboard.fun/en/games',
      languages: {
        vi: 'https://www.homeboard.fun/games',
        en: 'https://www.homeboard.fun/en/games',
        'x-default': 'https://www.homeboard.fun/games',
      },
    })

    const homeEn = buildPageMetadata('home', DEFAULT_SEO_PAGES_EN, {}, 'en')
    expect(homeEn.openGraph.locale).toBe('en_US')
    expect(homeEn.openGraph.alternateLocale).toEqual(['vi_VN'])
    expect(homeEn.title).toContain('Scorekeeper')

    const gameEn = buildGameSeoMetadata({ name: 'Wingspan' }, { slug: 'wingspan' }, 'en')
    expect(gameEn.title).toContain('Wingspan')
    expect(gameEn.title).toContain('Score Sheet')
    expect(gameEn.openGraph.locale).toBe('en_US')
    expect(gameEn.alternates.canonical).toBe('https://www.homeboard.fun/en/games/wingspan')
  })
})

describe('LanguageSwitcher & English UI rendering', () => {
  beforeEach(() => {
    setCurrentLocale('vi')
    globalThis.__setTestLocale('vi')
  })

  it('LanguageSwitcher (variant row) chuyển sang EN, cập nhật locale và gọi callback', () => {
    const onChanged = vi.fn()
    render(<LanguageSwitcher variant="row" onChanged={onChanged} />)

    expect(screen.getByText('Ngôn ngữ')).toBeInTheDocument()
    const enBtn = screen.getByRole('button', { name: 'English' })
    fireEvent.click(enBtn)

    expect(getCurrentLocale()).toBe('en')
    expect(document.documentElement.lang).toBe('en')
    expect(onChanged).toHaveBeenCalledWith('en')
  })

  it('LoginScreen và HistoryFilterPanel hiển thị tiếng Anh chuẩn khi locale = en', () => {
    globalThis.__setTestLocale('en')

    const { unmount } = render(
      <LoginScreen
        onLogin={vi.fn()}
        onRegister={vi.fn()}
        onGoForgotPassword={vi.fn()}
        isSubmitting={false}
      />,
    )

    expect(screen.getByRole('heading', { name: 'Sign In' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Forgot password?' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'English' })).toHaveAttribute('aria-pressed', 'true')
    unmount()

    render(
      <HistoryFilterPanel
        selectedGameName=""
        setSelectedGameName={vi.fn()}
        gameOptions={['Catan']}
        selectedPlayerName=""
        setSelectedPlayerName={vi.fn()}
        playerOptions={['Alice']}
        myMatchesOnly={false}
        setMyMatchesOnly={vi.fn()}
        onClear={vi.fn()}
        isOpen
      />,
    )

    expect(screen.getByText('BOARD GAME')).toBeInTheDocument()
    expect(screen.getByText('PLAYER')).toBeInTheDocument()
    expect(screen.getByText('MY PLAYS')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Clear filters' })).toBeInTheDocument()
  })
})
