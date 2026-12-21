import { useTranslation } from 'react-i18next'
import { ChevronDown } from 'lucide-react'
import { papers, talks } from '../publications.json'
import ExternalLink from './ExternalLink'

function Authors({ names }) {
  return (
    <p className="authors" lang="en">
      {names.split(/(Taeksoo Jeong)/).map(part =>
        part === 'Taeksoo Jeong' ? <b key={part}>{part}</b> : part
      )}
    </p>
  )
}

export function Papers() {
  const { t } = useTranslation()
  return (
    <ul className="records">
      {papers.map(({ id, year, title, journal, role, authors, doi }) => (
        <li key={doi}>
          <details className="paper">
            <summary>
              <span>
                <small>{year} · {journal} · {t('roles.' + role)}</small>
                <strong lang="en">{title}</strong>
              </span>
              <ChevronDown className="chevron" aria-hidden="true" size={18} />
            </summary>
            <Authors names={authors} />
            <p>{t('abstracts.' + id)}</p>
            <ExternalLink href={'https://doi.org/' + doi}>{t('article')}</ExternalLink>
          </details>
        </li>
      ))}
    </ul>
  )
}

export function Talks() {
  const { t } = useTranslation()
  return (
    <ul className="records">
      {talks.map(({ venue, format, title, authors, href }) => (
        <li key={href}>
          <small>{t('formats.' + format)} · {t('venues.' + venue)}</small>
          <ExternalLink href={href}>
            <strong lang={title ? 'en' : undefined}>{title || t('osaka')}</strong>
          </ExternalLink>
          <Authors names={authors} />
        </li>
      ))}
    </ul>
  )
}
