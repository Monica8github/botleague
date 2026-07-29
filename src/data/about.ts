import type { AboutContentData } from '../types/about'
import aboutImage from '../assets/about-illustration.svg'

export const aboutContent: AboutContentData = {
  eyebrow: 'About BotLeague',
  title: 'A platform built to accelerate ambition.',
  description:
    'BotLeague brings together builders, mentors, and organizers to create a trusted environment where competitions inspire growth and real-world connection.',
  image: aboutImage,
  features: [
    {
      id: 'global',
      title: 'Global reach',
      description: 'Connect with contestants and mentors across regions, disciplines, and industries.',
    },
    {
      id: 'trusted',
      title: 'Trusted experience',
      description: 'Every event is curated to support fairness, clarity, and strong community standards.',
    },
    {
      id: 'growth',
      title: 'Built for growth',
      description: 'From first-time participants to elite teams, BotLeague nurtures every stage of progress.',
    },
  ],
  stats: [
    { id: 'teams', value: '200+', label: 'Teams' },
    { id: 'mentors', value: '50+', label: 'Mentors' },
    { id: 'countries', value: '18', label: 'Countries' },
  ],
}
