import { ArrowUpRight } from 'lucide-react'

export default function ExternalLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <ArrowUpRight aria-hidden="true" strokeWidth={1.6} />
    </a>
  )
}
