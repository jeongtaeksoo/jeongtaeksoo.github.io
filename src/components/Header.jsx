import { useTranslation } from 'react-i18next'

const languages = { ko: '한국어', en: 'English', ja: '日本語' }

export default function Header() {
  const { t, i18n } = useTranslation()

  function chooseLanguage(lang) {
    // An explicit shared language takes precedence over storage on reload.
    const url = new URL(window.location.href)
    if (url.searchParams.has('lng')) {
      url.searchParams.set('lng', lang)
      window.history.replaceState(window.history.state, '', url)
    }
    i18n.changeLanguage(lang)
  }

  return (
    <header>
      <nav aria-label={t('language')}>
        {Object.entries(languages).map(([lang, label]) => (
          <button key={lang} type="button" lang={lang} title={label}
            aria-pressed={i18n.resolvedLanguage === lang}
            onClick={() => chooseLanguage(lang)}>
            {lang.toUpperCase()}
          </button>
        ))}
      </nav>
    </header>
  )
}
