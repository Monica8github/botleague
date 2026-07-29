import { motion } from 'framer-motion'
import type { CategoryItem } from '../../../types/category'

type CategoryCardProps = {
  category: CategoryItem
  index: number
}

const CategoryCard = ({ category, index }: CategoryCardProps) => {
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
        <span aria-hidden="true">{category.icon}</span>
      </div>
      <h3 className="mt-6 text-xl font-semibold text-white">{category.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-7 text-slate-400">{category.description}</p>
      <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300">
        <span>{category.count}</span>
        <span className="transition duration-200 group-hover:translate-x-1">→</span>
      </div>
    </motion.article>
  )
}

export default CategoryCard
