import { useTranslation } from 'react-i18next'
import { papers, talks } from '../publications.json'
import ExternalLink from './ExternalLink'

export function Papers() {
  const { t } = useTranslation()
  return (
    <ul className="records">
      {papers.map(({ year, title, journal, role, doi }) => (
        <li key={doi}>
          <strong lang="en">
            <ExternalLink href={'https://doi.org/' + doi}>{title}</ExternalLink>
          </strong>
          <p>{year} · <span lang="en">{journal}</span> · {t('roles.' + role)}</p>
        </li>
      ))}
    </ul>
  )
}

export function Talks() {
  const { t } = useTranslation()
  return (
    <ul className="records">
      {talks.map(({ venue, format, title, href }) => (
        <li key={href}>
          <strong lang={title ? 'en' : undefined}>
            <ExternalLink href={href}>{title || t('osaka')}</ExternalLink>
          </strong>
          <p>{t('formats.' + format)} · {t('venues.' + venue)}</p>
        </li>
      ))}
    </ul>
  )
}
