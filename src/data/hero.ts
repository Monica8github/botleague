import type { HeroContentData } from '../types/hero'
import heroBanner from '../assets/hero-banner.svg'

export const heroContent: HeroContentData = {
  eyebrow: 'Global robotics and AI showcase platform',
  title: 'Build the future with BotLeague.',
  description:
    'Discover elite competitions, connect with visionary teams, and register for the most exciting robotics and AI challenges shaping tomorrow.',
  backgroundImage: heroBanner,
  ctas: [
    {
      id: 'create-account',
      label: 'Create Account',
      href: '#register',
      variant: 'primary',
    },
    {
      id: 'explore-events',
      label: 'Explore Events',
      href: '#events',
      variant: 'secondary',
    },
  ],
}
