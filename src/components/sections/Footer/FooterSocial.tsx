import type { FooterSocialLink } from '../../../types/footer'

type FooterSocialProps = {
  links: FooterSocialLink[]
}

const FooterSocial = ({ links }: FooterSocialProps) => {
  return (
    <div aria-label="Social media links">
      <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-200">Follow</h3>
      <ul className="mt-4 flex flex-wrap gap-3">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm font-semibold text-slate-300 transition hover:border-cyan-400/30 hover:bg-cyan-400/10 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              aria-label={link.label}
            >
              {link.icon}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default FooterSocial
