import { Menu, X } from 'lucide-react'
import { navActions, navItems } from '../../../data/navigation'
import Button from '../../ui/Button'
import Logo from './Logo'
import NavLinks from './NavLinks'

type DesktopNavProps = {
  isMenuOpen: boolean
  onToggleMenu: () => void
}

const DesktopNav = ({ isMenuOpen, onToggleMenu }: DesktopNavProps) => {
  return (
    <div className="flex items-center justify-between">
      <Logo />

      <div className="hidden items-center gap-3 lg:flex">
        <NavLinks items={navItems} />
        <div className="ml-2 flex items-center gap-3">
          {navActions.map((action) => (
            <Button
              key={action.id}
              href={action.href}
              variant={action.variant}
              className={action.variant === 'primary' ? 'min-w-[132px]' : 'min-w-[104px]'}
            >
              {action.label}
            </Button>
          ))}
        </div>
      </div>

      <button
        type="button"
        aria-expanded={isMenuOpen}
        aria-controls="mobile-navigation"
        aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        onClick={onToggleMenu}
        className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 p-2.5 text-slate-200 transition duration-200 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 lg:hidden"
      >
        {isMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
      </button>
    </div>
  )
}

export default DesktopNav
