import { userJourneySteps } from '../../../data/userJourney'
import Container from '../../ui/Container'
import SectionHeading from '../../ui/SectionHeading'
import JourneyTimeline from './JourneyTimeline'

const UserJourney = () => {
  return (
    <section id="journey" aria-labelledby="journey-heading" className="border-b border-white/10 bg-slate-950/70 py-24 sm:py-28 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="User Journey"
          title="From first discovery to final showcase."
          description="Follow a guided path that makes it easy to join, compete, and grow in the BotLeague ecosystem."
          headingId="journey-heading"
        />

        <JourneyTimeline steps={userJourneySteps} />
      </Container>
    </section>
  )
}

export default UserJourney
