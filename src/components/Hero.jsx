import { useTranslation } from 'react-i18next'
import { Coffee, Mail } from 'lucide-react'
import portrait from '../assets/profile_id_photo.webp'

export default function Hero() {
  const { t, i18n } = useTranslation()
  return (
    <section id="about" aria-labelledby="name">
      <div className="identity">
        <img alt={t('name')} src={portrait} width="600" height="800" fetchPriority="high" />
        <div>
          <h1 id="name">
            {t('name')}
            <span lang={i18n.resolvedLanguage === 'en' ? 'ko' : 'en'}>{t('alternateName')}</span>
          </h1>
          <p className="role" lang="en">Product Manager | AI</p>
        </div>
      </div>
      <p className="bio">{t('bio')}</p>
      <nav id="contact" aria-label={t('contact')}>
        <a href="mailto:jeongtaeksoo8@gmail.com">
          <Mail aria-hidden="true" strokeWidth={1.65} />{t('email')}
        </a>
        <a href="https://calendly.com/jeongtaeksoo8/30min" target="_blank" rel="noopener noreferrer">
          <Coffee aria-hidden="true" strokeWidth={1.65} />{t('coffee')}
        </a>
      </nav>
    </section>
  )
}
