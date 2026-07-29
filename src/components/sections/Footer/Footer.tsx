import { footerContent } from '../../../data/footer'
import Container from '../../ui/Container'
import FooterBottom from './FooterBottom'
import FooterLinks from './FooterLinks'
import FooterSocial from './FooterSocial'

const Footer = () => {
  const { brandName, description, quickLinks, competitionLinks, contact, socialLinks, legalLinks, copyright } = footerContent

  return (
    <footer className="border-t border-white/10 bg-slate-950/90 py-16 sm:py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
          <div>
            <a href="#top" className="inline-flex items-center gap-3 text-lg font-semibold text-white transition hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                B
              </span>
              <span>{brandName}</span>
            </a>
            <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">{description}</p>
          </div>

          <FooterLinks title="Quick Links" links={quickLinks} />
          <FooterLinks title="Competitions" links={competitionLinks} />

          <div className="space-y-8">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-200">Contact</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-400">
                <li>
                  <a href={`mailto:${contact.email}`} className="transition hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">
                    {contact.email}
                  </a>
                </li>
                <li>
                  <a href={`tel:${contact.phone}`} className="transition hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">
                    {contact.phone}
                  </a>
                </li>
              </ul>
            </div>
            <FooterSocial links={socialLinks} />
          </div>
        </div>

        <FooterBottom legalLinks={legalLinks} copyright={copyright} />
      </Container>
    </footer>
  )
}

export default Footer
