import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import Header from './components/Header'
import Hero from './components/Hero'
import Archive from './components/Archive'
import ExternalLink from './components/ExternalLink'

function App() {
  const { t, i18n } = useTranslation()
  const lang = i18n.resolvedLanguage

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t('name') + ' (' + t('alternateName') + ') · Product Manager | AI'
    document.querySelector('meta[name="description"]').content = t('bio').replace('\n', ' ')
  }, [lang, t])

  return (
    <div id="top" className="page">
      <a className="skip" href="#main-content">{t('skip')}</a>
      <Header />
      <main id="main-content">
        <Hero />
        <Archive />
      </main>
      <footer>
        <ExternalLink href="https://www.linkedin.com/in/taeksoo-jeong-20685b296/">LinkedIn</ExternalLink>
        <ExternalLink href="https://github.com/jeongtaeksoo">GitHub</ExternalLink>
        <ExternalLink href="https://orcid.org/0009-0001-1451-5457">ORCID</ExternalLink>
      </footer>
    </div>
  )
}

export default App
