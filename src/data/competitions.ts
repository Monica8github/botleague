import type { CompetitionItem } from '../types/competition'
import competitionImage from '../assets/competition-card.svg'

export const competitions: CompetitionItem[] = [
  {
    id: 'ai-arena',
    title: 'AI Arena Summit',
    description: 'A high-stakes robotics and AI challenge featuring autonomous agents, live judging, and elite mentorship.',
    status: 'Upcoming',
    date: '12 Aug 2026',
    time: '09:00 AM',
    location: 'Online • Global',
    ctaLabel: 'View Details',
    ctaHref: '#register',
    image: competitionImage,
  },
  {
    id: 'robo-race',
    title: 'Robo Race Finals',
    description: 'Prototype, optimize, and battle through a precision-driven autonomous navigation course.',
    status: 'Live',
    date: '18 Aug 2026',
    time: '06:30 PM',
    location: 'Dubai • In Person',
    ctaLabel: 'Join Live',
    ctaHref: '#events',
    image: competitionImage,
  },
  {
    id: 'robotics-lab',
    title: 'Robotics Lab Showcase',
    description: 'A collaborative event for builders, researchers, and founders exploring next-generation systems.',
    status: 'Closed',
    date: '02 Sep 2026',
    time: '03:00 PM',
    location: 'Singapore • Hybrid',
    ctaLabel: 'See Recap',
    ctaHref: '#community',
    image: competitionImage,
  },
]
