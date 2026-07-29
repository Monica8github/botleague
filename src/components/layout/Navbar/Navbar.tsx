import { useEffect, useState } from 'react'
import { useScroll } from '../../../hooks/useScroll'
import Container from '../../ui/Container'
import DesktopNav from './DesktopNav'
import MobileNav from './MobileNav'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const isScrolled = useScroll()

  useEffect(() => {
    if (!isMenuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isMenuOpen])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'border-b border-white/10 bg-slate-950/85 shadow-lg shadow-slate-950/20 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <Container>
        <div className="relative py-4">
          <DesktopNav
            isMenuOpen={isMenuOpen}
            onToggleMenu={() => setIsMenuOpen((prev) => !prev)}
          />
          <MobileNav isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
        </div>
      </Container>
    </header>
  )
}

export default Navbar
