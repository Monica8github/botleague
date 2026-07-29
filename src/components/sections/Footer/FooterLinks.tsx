import type { FooterLink } from '../../../types/footer'

type FooterLinksProps = {
  title: string
  links: FooterLink[]
}

const FooterLinks = ({ title, links }: FooterLinksProps) => {
  return (
    <nav aria-label={title}>
      <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-200">{title}</h3>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href} className="text-sm text-slate-400 transition hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default FooterLinks
