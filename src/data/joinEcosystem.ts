import type { JoinEcosystemContent } from '../types/joinEcosystem'

export const joinEcosystemContent: JoinEcosystemContent = {
  eyebrow: 'Join Ecosystem',
  title: 'Join the BotLeague ecosystem',
  description:
    'Step into a collaborative environment where builders, mentors, and organizers help each other grow through live events, meaningful connections, and shared momentum.',
  highlights: ['Global mentors', 'Hands-on collaboration', 'Future-ready opportunities'],
  ctaLabel: 'Join Now',
  ctaHref: '#top',
  items: [
    {
      id: 'community',
      title: 'Community-led growth',
      description: 'Learn from teams and creators who are building and shipping in real time.',
      eyebrow: 'Peer network',
      icon: '👥',
    },
    {
      id: 'mentorship',
      title: 'Mentorship that matters',
      description: 'Get guidance from experienced leaders and passionate contributors.',
      eyebrow: 'Guided support',
      icon: '✨',
    },
    {
      id: 'opportunities',
      title: 'Opportunities that compound',
      description: 'Turn participation into visibility, collaboration, and next-step career momentum.',
      eyebrow: 'Career unlock',
      icon: '🚀',
    },
    {
      id: 'events',
      title: 'Events built for builders',
      description: 'Take part in experiences designed to move ideas from concept to action.',
      eyebrow: 'Live experiences',
      icon: '🎯',
    },
  ],
}
