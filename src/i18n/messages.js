import { DEFAULT_LOCALE, SUPPORTED_LOCALES } from './routing'

export const MESSAGE_NAMESPACES = [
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

export async function loadLocaleMessages(rawLocale) {
  const locale = SUPPORTED_LOCALES.includes(rawLocale) ? rawLocale : DEFAULT_LOCALE
  const entries = await Promise.all(
    MESSAGE_NAMESPACES.map(async (ns) => {
      const mod = await import(`../../messages/${locale}/${ns}.json`)
      return [ns, mod.default || mod]
    }),
  )
  return Object.fromEntries(entries)
}
