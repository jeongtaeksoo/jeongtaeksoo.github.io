import { ArrowUpRight } from 'lucide-react'

export default function ExternalLink({ href, children }) {
  const target = href.startsWith('mailto:') ? undefined : '_blank'
  return (
    <a href={href} target={target} rel="noopener noreferrer">
      {children}
      <ArrowUpRight aria-hidden="true" strokeWidth={1.6} />
    </a>
  )
}
