import type { JourneyStep } from '../types/userJourney'

export const userJourneySteps: JourneyStep[] = [
  {
    id: 'discover',
    title: 'Discover the right challenge',
    description: 'Explore competitions aligned to your interests, experience, and goals.',
    number: '01',
  },
  {
    id: 'register',
    title: 'Create your profile',
    description: 'Set up your team, upload your credentials, and prepare your application.',
    number: '02',
  },
  {
    id: 'compete',
    title: 'Compete with confidence',
    description: 'Join live events, receive feedback, and connect with mentors and peers.',
    number: '03',
  },
]
