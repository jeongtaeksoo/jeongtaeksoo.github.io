import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { ChevronDown } from 'lucide-react'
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
  { id: 'film', href: 'https://www.youtube.com/watch?v=JcEJN785AcI' },
  { id: 'piuda', date: '2026.05' },
  { id: 'campus', href: 'https://medaicampus.kr/' },
]
const studies = [
  { id: 'mci', href: 'https://cris.nih.go.kr/cris/search/detailSearch.do?seq=31040&search_page=L' },
  { id: 'stroke', href: 'https://cris.nih.go.kr/cris/search/detailSearch.do?seq=30196&search_page=L' },
  { id: 'medilight' },
  { id: 'briefing', date: '2024.11' },
]

function RecordList({ group, items }) {
  const { t } = useTranslation()
  return (
    <ul className="records">
      {items.map(({ id, href, date }) => {
        const [title, note] = t(group + '.' + id, { returnObjects: true })
        return (
          <li key={id}>
            {date && <span className="date">{date}</span>}
            <strong>{href ? <ExternalLink href={href}>{title}</ExternalLink> : title}</strong>
            <p>{note}</p>
          </li>
        )
      })}
    </ul>
  )
}

function Disclosure({ id, label, children }) {
  return (
    <details id={id}>
      <summary>
        <span>{label}</span>
        <ChevronDown aria-hidden="true" className="toggle" strokeWidth={1.9} />
      </summary>
      {children}
    </details>
  )
}

// Bookmarks from the previous site can point inside a closed disclosure.
function revealSection() {
  const target = document.getElementById(window.location.hash.slice(1))
  if (!target) return
  for (let item = target.closest('details'); item; item = item.parentElement.closest('details')) {
    item.open = true
  }
  target.scrollIntoView()
}

export default function Archive() {
  const { t } = useTranslation()
  useEffect(() => {
    revealSection()
    window.addEventListener('hashchange', revealSection)
    return () => window.removeEventListener('hashchange', revealSection)
  }, [])

  return (
    <Disclosure id="archive" label={t('archive')}>
      <Disclosure id="timeline" label={t('experience')}>
        <RecordList group="career" items={experience} />
      </Disclosure>
      <Disclosure id="capabilities" label={t('projects')}>
        <RecordList group="activities" items={activities} />
      </Disclosure>
      <Disclosure id="research" label={t('research')}>
        <RecordList group="studies" items={studies} />
      </Disclosure>
      <Disclosure id="publications" label={t('papers')}>
        <Papers />
      </Disclosure>
      <Disclosure id="presentations" label={t('talks')}>
        <Talks />
      </Disclosure>
    </Disclosure>
  )
}
