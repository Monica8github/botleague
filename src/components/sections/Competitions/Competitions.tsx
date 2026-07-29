import { competitions } from '../../../data/competitions'
import Container from '../../ui/Container'
import SectionHeading from '../../ui/SectionHeading'
import CompetitionGrid from './CompetitionGrid'

const Competitions = () => {
  return (
    <section id="events" aria-labelledby="competitions-heading" className="border-b border-white/10 bg-slate-950/60 py-24 sm:py-28 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="Competitions & Events"
          title="Explore the next wave of elite events."
          description="From live robotics challenges to global AI showcases, find the event that matches your ambition."
          headingId="competitions-heading"
        />

        <div className="mt-12">
          <CompetitionGrid competitions={competitions} />
        </div>
      </Container>
    </section>
  )
}

export default Competitions
