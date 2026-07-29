import type { FooterContent } from '../types/footer'

export const footerContent: FooterContent = {
  brandName: 'BotLeague',
  description:
    'BotLeague brings builders, mentors, and communities together through inclusive competitions and unforgettable events.',
  quickLinks: [
    { label: 'About', href: '#about' },
    { label: 'Journey', href: '#journey' },
    { label: 'Categories', href: '#categories' },
    { label: 'Register', href: '#register' },
  ],
  competitionLinks: [
    { label: 'Disciplines', href: '#disciplines' },
    { label: 'Events', href: '#competitions' },
    { label: 'Community', href: '#ecosystem' },
    { label: 'Sponsors', href: '#sponsors' },
  ],
  contact: {
    email: 'hello@botleague.com',
    phone: '+1 (800) 555-0199',
  },
  socialLinks: [
    { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'in' },
    { label: 'Twitter', href: 'https://x.com', icon: 'x' },
    { label: 'Instagram', href: 'https://instagram.com', icon: 'ig' },
  ],
  legalLinks: [
    { label: 'Privacy Policy', href: '#privacy' },
    { label: 'Terms & Conditions', href: '#terms' },
  ],
  copyright: '© 2026 BotLeague. All rights reserved.',
}
