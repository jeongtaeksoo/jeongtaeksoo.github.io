import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import Header from './components/Header'
import Hero from './components/Hero'
import Archive from './components/Archive'
import ExternalLink from './components/ExternalLink'

const projects = [
  { id: 'yeobaek', href: 'https://www.youtube.com/watch?v=PML4WwRbTGM' },
  { id: 'lunit', href: 'https://www.rndcircle.io/corp-lunit-collabo' },
]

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
        <section id="projects" aria-labelledby="work-title">
          <h2 id="work-title">{t('work')}</h2>
          {projects.map(({ id, href }) => (
            <ExternalLink className="project" key={id} href={href}>
              <strong>{t(id)}</strong>
              <span>{t(id + 'Note')}</span>
            </ExternalLink>
          ))}
        </section>
        <Archive />
      </main>
      <footer>
        <span>© {new Date().getFullYear()} Taeksoo Jeong</span>
        <ExternalLink href="https://orcid.org/0009-0001-1451-5457">ORCID</ExternalLink>
      </footer>
    </div>
  )
}

export default App
