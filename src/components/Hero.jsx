import { useTranslation } from 'react-i18next'
import portrait from '../assets/profile_id_photo.webp'
import ExternalLink from './ExternalLink'

export default function Hero() {
  const { t, i18n } = useTranslation()
  return (
    <section className="profile" id="about" aria-labelledby="name">
      <div className="identity">
        <h1 id="name">
          <span>{t('name')}</span>
          <em lang={i18n.resolvedLanguage === 'en' ? 'ko' : 'en'}>{t('alternateName')}</em>
        </h1>
        <p className="role" lang="en">Product Manager | AI</p>
      </div>
      <img alt={t('name')} src={portrait} width="600" height="800" fetchPriority="high" />
      <p className="bio">{t('bio')}</p>
      <nav id="contact" aria-label={t('contact')}>
        <ExternalLink href="mailto:jeongtaeksoo8@gmail.com">{t('email')}</ExternalLink>
        <ExternalLink href="https://www.linkedin.com/in/taeksoo-jeong-20685b296/">LinkedIn</ExternalLink>
        <ExternalLink href="https://github.com/jeongtaeksoo">GitHub</ExternalLink>
        <ExternalLink href="https://calendly.com/jeongtaeksoo8/30min">{t('coffee')}</ExternalLink>
      </nav>
    </section>
  )
}
