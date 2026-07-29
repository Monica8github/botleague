import type { FooterLink } from '../../../types/footer'

type FooterBottomProps = {
  legalLinks: FooterLink[]
  copyright: string
}

const FooterBottom = ({ legalLinks, copyright }: FooterBottomProps) => {
  return (
    <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
      <p>{copyright}</p>
      <div className="flex flex-wrap gap-4">
        {legalLinks.map((link) => (
          <a key={link.label} href={link.href} className="transition hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">
            {link.label}
          </a>
        ))}
      </div>
    </div>
  )
}

export default FooterBottom
