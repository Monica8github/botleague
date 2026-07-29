import { motion } from 'framer-motion'
import type { CompetitionDiscipline } from '../../../types/competitionDiscipline'

type DisciplineCardProps = {
  discipline: CompetitionDiscipline
  index: number
}

const DisciplineCard = ({ discipline, index }: DisciplineCardProps) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      whileHover={{ y: -6, scale: 1.01 }}
      className="group flex h-full flex-col rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6 shadow-lg shadow-slate-950/20 backdrop-blur"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-2xl">
        <span aria-hidden="true">{discipline.icon}</span>
      </div>
      <h3 className="mt-6 text-xl font-semibold text-white">{discipline.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-7 text-slate-400">{discipline.description}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {discipline.highlights.map((highlight) => (
          <span key={highlight.id} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-slate-300">
            {highlight.label}
          </span>
        ))}
      </div>
    </motion.article>
  )
}

export default DisciplineCard
