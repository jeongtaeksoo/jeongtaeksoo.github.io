import { useTranslation } from 'react-i18next'
import Hero from './Hero'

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
      <div className="language" role="group" aria-label={t('language')}>
        {Object.entries(languages).map(([lang, label]) => (
          <button
            key={lang}
            type="button"
            lang={lang}
            aria-pressed={i18n.resolvedLanguage === lang}
            onClick={() => chooseLanguage(lang)}
          >
            {label}
          </button>
        ))}
      </div>
      <Hero />
    </header>
  )
}
