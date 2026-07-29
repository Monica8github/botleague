import { joinEcosystemContent } from '../../../data/joinEcosystem'
import Button from '../../ui/Button'
import Container from '../../ui/Container'
import SectionHeading from '../../ui/SectionHeading'
import EcosystemGrid from './EcosystemGrid'

const JoinEcosystem = () => {
  const { eyebrow, title, description, highlights, ctaLabel, ctaHref, items } = joinEcosystemContent

  return (
    <section id="ecosystem" aria-labelledby="join-ecosystem-heading" className="border-b border-white/10 bg-slate-950/60 py-24 sm:py-28 lg:py-32">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <div>
            <SectionHeading eyebrow={eyebrow} title={title} description={description} />
            <ul className="mt-8 flex flex-wrap gap-3" aria-label="Community highlights">
              {highlights.map((highlight) => (
                <li key={highlight} className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300">
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[2rem] border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 via-slate-900/70 to-slate-900 p-7 shadow-2xl shadow-cyan-950/20">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-300">Why people join</p>
            <p className="mt-4 text-2xl font-semibold text-white">Build with a network that actually supports your momentum.</p>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              Members gain access to collaborative spaces, meaningful events, and opportunities that persist beyond a single competition.
            </p>
            <Button href={ctaHref} variant="primary" className="mt-6 w-full sm:w-auto">
              {ctaLabel}
            </Button>
          </div>
        </div>
        <EcosystemGrid items={items} />
      </Container>
    </section>
  )
}

export default JoinEcosystem
