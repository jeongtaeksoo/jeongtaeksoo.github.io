import { useTranslation } from 'react-i18next'
import { Coffee, Mail } from 'lucide-react'
import portrait from '../assets/profile_id_photo.webp'
import { mailto } from '../contact'

export default function Hero() {
  const { t, i18n } = useTranslation()
  return (
    <section id="about" aria-labelledby="name">
      <img alt="" src={portrait} width="600" height="800" fetchPriority="high" />
      <h1 id="name">
        <span>{t('name')} <sup lang="en">RN</sup></span>
        <span className="alternate" lang={i18n.resolvedLanguage === 'en' ? 'ko' : 'en'}>
          {t('alternateName')}
        </span>
      </h1>
      <nav id="contact" aria-label={t('contact')}>
        <a href={mailto}>
          <Mail aria-hidden="true" strokeWidth={1.65} />{t('email')}
        </a>
        <a href="https://calendly.com/jeongtaeksoo8/30min" target="_blank" rel="noopener noreferrer">
          <Coffee aria-hidden="true" strokeWidth={1.65} />{t('coffee')}
        </a>
      </nav>
    </section>
  )
}
