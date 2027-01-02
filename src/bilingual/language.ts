export function languageAttributes(language: 'en' | 'fa'): {
  readonly lang: 'en' | 'fa'
  readonly dir: 'ltr' | 'rtl'
} {
  return { lang: language, dir: language === 'fa' ? 'rtl' : 'ltr' }
}
