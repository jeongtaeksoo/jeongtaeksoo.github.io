import { ChevronDown, Globe } from 'lucide-react'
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
      <label className="language">
        <Globe aria-hidden="true" strokeWidth={1.6} />
        <select aria-label={t('language')} value={i18n.resolvedLanguage}
          onChange={event => chooseLanguage(event.target.value)}>
          {Object.entries(languages).map(([lang, label]) => (
            <option key={lang} lang={lang} value={lang}>{label}</option>
          ))}
        </select>
        <ChevronDown aria-hidden="true" />
      </label>
    </header>
  )
}
