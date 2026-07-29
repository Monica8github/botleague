import { AnimatePresence, motion } from 'framer-motion'
import { navActions, navItems } from '../../../data/navigation'
import Button from '../../ui/Button'
import NavLinks from './NavLinks'

type MobileNavProps = {
  isOpen: boolean
  onClose: () => void
}

const MobileNav = ({ isOpen, onClose }: MobileNavProps) => {
  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          id="mobile-navigation"
          role="dialog"
          aria-label="Mobile navigation"
          initial={{ opacity: 0, x: '-100%' }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: '-100%' }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="absolute inset-x-0 top-full mt-3 rounded-[1.75rem] border border-white/10 bg-slate-900/95 p-5 shadow-2xl shadow-cyan-950/30 backdrop-blur-xl lg:hidden"
        >
          <nav aria-label="Mobile primary navigation">
            <NavLinks items={navItems} onNavigate={onClose} className="flex-col items-start gap-1" />

            <div className="mt-4 flex flex-col gap-3">
              {navActions.map((action) => (
                <Button
                  key={action.id}
                  href={action.href}
                  variant={action.variant}
                  className="w-full"
                  onClick={onClose}
                >
                  {action.label}
                </Button>
              ))}
            </div>
          </nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

export default MobileNav
