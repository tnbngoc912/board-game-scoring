import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'

const NAMESPACES = [
  'common',
  'auth',
  'home',
  'game',
  'history',
  'achievements',
  'group',
  'account',
  'random',
  'errors',
  'seo',
  'public',
]

function loadMessagesSync(locale) {
  const dir = path.resolve(process.cwd(), 'messages', locale)
  const result = {}
  for (const ns of NAMESPACES) {
    const filePath = path.join(dir, `${ns}.json`)
    if (fs.existsSync(filePath)) {
      result[ns] = JSON.parse(fs.readFileSync(filePath, 'utf8'))
    } else {
      result[ns] = {}
    }
  }
  return result
}

const MESSAGES_BY_LOCALE = {
  vi: loadMessagesSync('vi'),
  en: loadMessagesSync('en'),
}

let activeTestLocale = 'vi'
globalThis.__setTestLocale = (nextLocale) => {
  activeTestLocale = nextLocale === 'en' ? 'en' : 'vi'
}
globalThis.__getTestLocale = () => activeTestLocale
globalThis.__TEST_MESSAGES__ = MESSAGES_BY_LOCALE

function lookupKey(obj, dotPath) {
  if (!obj || !dotPath) return undefined
  return dotPath.split('.').reduce((acc, part) => (acc && typeof acc === 'object' ? acc[part] : undefined), obj)
}

function interpolate(template, values) {
  if (typeof template !== 'string' || !values) return template
  return template.replace(/\{(\w+)\}/g, (_, key) =>
    values[key] !== undefined && values[key] !== null ? String(values[key]) : `{${key}}`,
  )
}

const TRANSLATOR_CACHE = new Map()

function getCachedTranslator(locale, namespace) {
  const cacheKey = `${locale}::${namespace || ''}`
  if (TRANSLATOR_CACHE.has(cacheKey)) {
    return TRANSLATOR_CACHE.get(cacheKey)
  }
  const translator = (key, values) => {
    const bundle = MESSAGES_BY_LOCALE[locale] || MESSAGES_BY_LOCALE.vi
    const root = namespace ? lookupKey(bundle, namespace) : bundle
    const found = lookupKey(root, key)
    if (typeof found === 'string') return interpolate(found, values)
    return namespace ? `${namespace}.${key}` : key
  }
  TRANSLATOR_CACHE.set(cacheKey, translator)
  return translator
}

vi.mock('next-intl', () => {
  const useLocale = () => activeTestLocale
  const useTranslations = (namespace) => getCachedTranslator(activeTestLocale, namespace)
  const NextIntlClientProvider = ({ children }) => React.createElement(React.Fragment, null, children)
  const hasLocale = (locales, loc) => Array.isArray(locales) && locales.includes(loc)
  return {
    useLocale,
    useTranslations,
    NextIntlClientProvider,
    hasLocale,
  }
})

vi.mock('next-intl/navigation', () => {
  const Link = React.forwardRef(function MockLink({ href, children, ...rest }, ref) {
    const resolvedHref = typeof href === 'string' ? href : href?.pathname || '/'
    return React.createElement('a', { href: resolvedHref, ref, ...rest }, children)
  })
  return {
    createNavigation: () => ({
      Link,
      useRouter: () => ({
        push: vi.fn(),
        replace: vi.fn(),
        back: vi.fn(),
        refresh: vi.fn(),
        prefetch: vi.fn(),
      }),
      usePathname: () => '/',
      redirect: vi.fn(),
      getPathname: ({ href }) => href,
    }),
  }
})

vi.mock('../../src/i18n/navigation', () => {
  const Link = React.forwardRef(function MockLink({ href, children, ...rest }, ref) {
    const resolvedHref = typeof href === 'string' ? href : href?.pathname || '/'
    return React.createElement('a', { href: resolvedHref, ref, ...rest }, children)
  })
  return {
    Link,
    useRouter: () => ({
      push: vi.fn(),
      replace: vi.fn(),
      back: vi.fn(),
      refresh: vi.fn(),
      prefetch: vi.fn(),
    }),
    usePathname: () => '/',
    redirect: vi.fn(),
    getPathname: ({ href }) => href,
  }
})

afterEach(() => {
  cleanup()
  window.localStorage.clear()
  activeTestLocale = 'vi'
})
