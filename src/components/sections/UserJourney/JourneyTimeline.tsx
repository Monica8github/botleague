import type { JourneyStep } from '../../../types/userJourney'
import JourneyCard from './JourneyCard'

type JourneyTimelineProps = {
  steps: JourneyStep[]
}

const JourneyTimeline = ({ steps }: JourneyTimelineProps) => {
  return (
    <div className="relative mt-12 grid gap-6 lg:grid-cols-3">
      {steps.map((step, index) => (
        <div key={step.id} className="relative">
          <JourneyCard step={step} index={index} />
          {index < steps.length - 1 ? (
            <div className="absolute left-1/2 top-full hidden h-8 w-px -translate-x-1/2 bg-gradient-to-b from-cyan-400/50 to-transparent lg:block" />
          ) : null}
        </div>
      ))}
    </div>
  )
}

export default JourneyTimeline
