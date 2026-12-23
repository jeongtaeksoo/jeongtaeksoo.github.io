import { Fragment } from 'react'
import { useTranslation } from 'react-i18next'
import { papers, talks } from '../publications.json'
import ExternalLink from './ExternalLink'

const profileName = 'Taeksoo Jeong'

function Authors({ authors }) {
  const { t } = useTranslation()
  return (
    <p className="authors" lang="en">
      {authors.split(', ').map((author, index) => {
        const marker = author.match(/[†*]$/)?.[0]
        const name = marker ? author.slice(0, -1) : author
        return (
          <Fragment key={author}>
            {index > 0 && ', '}
            <span>
              {name === profileName ? <b>{name}</b> : name}
              {marker && <sup title={t(marker === '†' ? 'roles.first' : 'roles.corresponding')}>{marker}</sup>}
            </span>
          </Fragment>
        )
      })}
    </p>
  )
}

export function Papers() {
  const { t } = useTranslation()
  return (
    <ul className="records">
      {papers.map(({ year, title, authors, journal, role, doi }) => (
        <li key={doi}>
          <strong lang="en">
            <ExternalLink href={'https://doi.org/' + doi}>{title}</ExternalLink>
          </strong>
          <Authors authors={authors} />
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
      {talks.map(({ venue, format, title, authors, href }) => (
        <li key={href}>
          <strong lang={title ? 'en' : undefined}>
            <ExternalLink href={href}>{title || t('osaka')}</ExternalLink>
          </strong>
          <Authors authors={authors} />
          <p>{t('formats.' + format)} · {t('venues.' + venue)}</p>
        </li>
      ))}
    </ul>
  )
}
