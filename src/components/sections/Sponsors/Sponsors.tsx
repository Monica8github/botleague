import { sponsors } from '../../../data/sponsors'
import Container from '../../ui/Container'
import SectionHeading from '../../ui/SectionHeading'
import SponsorGrid from './SponsorGrid'

const Sponsors = () => {
  return (
    <section id="sponsors" aria-labelledby="sponsors-heading" className="border-b border-white/10 bg-slate-950/80 py-24 sm:py-28 lg:py-32">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Sponsors"
            title="Trusted by ambitious builders."
            description="Partners and supporters who help turn bold ideas into visible momentum."
          />
          <p className="max-w-xl text-sm leading-7 text-slate-400">
            These organizations contribute to the energy, credibility, and opportunity behind every BotLeague experience.
          </p>
        </div>
        <SponsorGrid sponsors={sponsors} />
      </Container>
    </section>
  )
}

export default Sponsors
