import { motion } from 'framer-motion'
import type { EcosystemItem } from '../../../types/joinEcosystem'

type EcosystemCardProps = {
  item: EcosystemItem
  index: number
}

const EcosystemCard = ({ item, index }: EcosystemCardProps) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      whileHover={{ y: -6, scale: 1.01 }}
      className="flex h-full flex-col rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-6 shadow-lg shadow-slate-950/25 backdrop-blur"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">{item.eyebrow}</p>
          <h3 className="mt-3 text-xl font-semibold text-white">{item.title}</h3>
        </div>
        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-2xl">
          <span aria-hidden="true">{item.icon}</span>
        </div>
      </div>
      <p className="mt-5 flex-1 text-sm leading-7 text-slate-400">{item.description}</p>
    </motion.article>
  )
}

export default EcosystemCard
