import { motion } from 'framer-motion'
import type { NavItem } from '../../../types/navigation'

type NavLinksProps = {
  items: NavItem[]
  onNavigate?: () => void
  className?: string
}

const NavLinks = ({ items, onNavigate, className = '' }: NavLinksProps) => {
  return (
    <ul className={`flex items-center gap-2 ${className}`.trim()}>
      {items.map((item) => (
        <motion.li key={item.id} whileHover={{ y: -1, scale: 1.01 }}>
          <a
            href={item.href}
            className="rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition duration-200 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            onClick={onNavigate}
          >
            {item.label}
          </a>
        </motion.li>
      ))}
    </ul>
  )
}

export default NavLinks
