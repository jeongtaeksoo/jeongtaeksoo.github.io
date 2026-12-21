import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import Header from './components/Header'
import Archive from './components/Archive'
import ExternalLink from './components/ExternalLink'
import { mailto } from './contact'

function App() {
  const { t, i18n } = useTranslation()
  const lang = i18n.resolvedLanguage

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t('name') + ', RN (' + t('alternateName') + ')'
    document.querySelector('meta[name="description"]').content = t('description')
  }, [lang, t])

  return (
    <div id="top" className="page">
      <a className="skip" href="#main-content">{t('skip')}</a>
      <main id="main-content">
        <Header />
        <Archive />
      </main>
      <footer>
        <ExternalLink href="https://www.linkedin.com/in/taeksoo-jeong-20685b296/">LinkedIn</ExternalLink>
        <ExternalLink href="https://scholar.google.com/citations?user=5aG_LxcAAAAJ">Google Scholar</ExternalLink>
        <ExternalLink href="https://orcid.org/0009-0001-1451-5457">ORCID</ExternalLink>
        <ExternalLink href={mailto}>MAIL</ExternalLink>
      </footer>
    </div>
  )
}

export default App
