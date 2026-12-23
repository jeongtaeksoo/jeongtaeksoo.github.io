import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import ExternalLink from './ExternalLink'
import { Papers, Talks } from './Publications'

const experience = [
  { id: 'skku', date: '2026.05 – 2026.06' },
  { id: 'hospital', date: '2024.01 – 2025.12' },
  { id: 'plcoskin', date: '2025.02 – 2025.08' },
  { id: 'license', date: '2023.02' },
  { id: 'army', date: '2018.05 – 2020.01' },
]
const activities = [
  { id: 'yeobaek' },
  { id: 'film', href: 'https://www.youtube.com/watch?v=JcEJN785AcI' },
  { id: 'piuda', date: '2026.05' },
  {
    id: 'campus',
    href: 'https://medaicampus.kr/',
    articles: [
      { id: 'adherence', date: '2026-11-27', href: 'https://stibee.com/api/v1.0/emails/share/gqgI5ZyH1OEvXITwfIZrDLOQ8qYcXQY' },
      { id: 'therapist', date: '2026-10-29', href: 'https://stibee.com/api/v1.0/emails/share/p0iM60KhqhnN52tPqB8Px_CaMFDE0Fw' },
    ],
  },
]
const studies = [
  { id: 'mci', href: 'https://cris.nih.go.kr/cris/search/detailSearch.do?seq=31040&search_page=L' },
  { id: 'stroke', href: 'https://cris.nih.go.kr/cris/search/detailSearch.do?seq=30196&search_page=L' },
  { id: 'medilight' },
  { id: 'briefing', date: '2024.11' },
]

function NewsletterArticles({ articles }) {
  const { t } = useTranslation()
  return (
    <ul className="newsletter">
      {articles.map(({ id, date, href }) => (
        <li key={id}>
          <ExternalLink href={href} hrefLang="ko">{t('newsletter.' + id)}</ExternalLink>
          <time dateTime={date}>{date.replaceAll('-', '.')}</time>
        </li>
      ))}
    </ul>
  )
}

function RecordList({ group, items }) {
  const { t } = useTranslation()
  return (
    <ul className="records">
      {items.map(({ id, href, date, articles }) => {
        const [title, note] = t(group + '.' + id, { returnObjects: true })
        return (
          <li key={id}>
            <strong>{href ? <ExternalLink href={href}>{title}</ExternalLink> : title}</strong>
            {date && <span className="date">{date}</span>}
            <p>{note}</p>
            {articles && <NewsletterArticles articles={articles} />}
          </li>
        )
      })}
    </ul>
  )
}

function Section({ id, label, children }) {
  return (
    <section id={id}>
      <h2>{label}</h2>
      {children}
    </section>
  )
}

export default function Archive() {
  const { t } = useTranslation()

  // On direct visits, the browser may look for the fragment before React mounts.
  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
  }, [])

  return (
    <div id="archive">
      <Section id="timeline" label={t('experience')}>
        <RecordList group="career" items={experience} />
      </Section>
      <Section id="research" label={t('research')}>
        <RecordList group="studies" items={studies} />
      </Section>
      <Section id="publications" label={t('papers')}>
        <Papers />
      </Section>
      <Section id="presentations" label={t('talks')}>
        <Talks />
      </Section>
      <Section id="capabilities" label={t('projects')}>
        <RecordList group="activities" items={activities} />
      </Section>
    </div>
  )
}
