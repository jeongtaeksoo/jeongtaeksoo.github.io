import { ArrowUpRight } from 'lucide-react'

export default function ExternalLink({ href, className, children }) {
  return (
    <a href={href} className={className}
      target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer">
      {children}
      <ArrowUpRight aria-hidden="true" strokeWidth={1.6} />
    </a>
  )
}
