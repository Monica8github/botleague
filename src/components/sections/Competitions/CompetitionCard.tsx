import { motion } from 'framer-motion'
import { ArrowRight, CalendarDays, Clock3, MapPin } from 'lucide-react'
import type { CompetitionItem } from '../../../types/competition'
import Button from '../../ui/Button'
import StatusBadge from './StatusBadge'

type CompetitionCardProps = {
  competition: CompetitionItem
}

const CompetitionCard = ({ competition }: CompetitionCardProps) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35 }}
      className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-900/70 shadow-lg shadow-slate-950/20 backdrop-blur"
    >
      <img src={competition.image} alt="" aria-hidden="true" className="h-48 w-full object-cover" />

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <StatusBadge status={competition.status} />
          <span className="text-sm font-medium text-slate-400">{competition.date}</span>
        </div>

        <h3 className="text-xl font-semibold text-white">{competition.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-7 text-slate-400">{competition.description}</p>

        <div className="mt-6 space-y-3 text-sm text-slate-300">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-cyan-300" aria-hidden="true" />
            <span>{competition.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock3 className="h-4 w-4 text-cyan-300" aria-hidden="true" />
            <span>{competition.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-cyan-300" aria-hidden="true" />
            <span>{competition.location}</span>
          </div>
        </div>

        <Button href={competition.ctaHref} variant="secondary" className="mt-6 inline-flex items-center gap-2 group-hover:border-cyan-400/40">
          {competition.ctaLabel}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </motion.article>
  )
}

export default CompetitionCard
