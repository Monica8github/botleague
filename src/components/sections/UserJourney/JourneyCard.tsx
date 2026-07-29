import { motion } from 'framer-motion'
import type { JourneyStep } from '../../../types/userJourney'

type JourneyCardProps = {
  step: JourneyStep
  index: number
}

const JourneyCard = ({ step, index }: JourneyCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      className="relative rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6 shadow-lg shadow-slate-950/20 backdrop-blur"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-sm font-semibold text-cyan-300">
          {step.number}
        </div>
        <div>
          <h3 className="text-xl font-semibold text-white">{step.title}</h3>
          <p className="mt-3 text-sm leading-7 text-slate-400">{step.description}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default JourneyCard
