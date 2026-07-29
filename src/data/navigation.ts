import type { NavAction, NavItem } from '../types/navigation'

export const navItems: NavItem[] = [
  { id: 'programs', label: 'Programs', href: '#programs' },
  { id: 'community', label: 'Community', href: '#community' },
  { id: 'rankings', label: 'Rankings', href: '#rankings' },
]

export const navActions: NavAction[] = [
  { id: 'login', label: 'Login', href: '#login', variant: 'secondary' },
  { id: 'register', label: 'Register Now', href: '#register', variant: 'primary' },
]
