import type { CompetitionDiscipline } from '../types/competitionDiscipline'

export const competitionDisciplines: CompetitionDiscipline[] = [
  {
    id: 'autonomous-driving',
    title: 'Autonomous Driving',
    description: 'Focus on navigation, perception, and decision-making in dynamic environments.',
    highlights: [{ id: 'safety', label: 'Safety-first systems' }, { id: 'real-time', label: 'Real-time reasoning' }],
    icon: '🚗',
  },
  {
    id: 'robotics',
    title: 'Robotics',
    description: 'Design systems that combine sensing, control, and mechanical precision.',
    highlights: [{ id: 'mechanics', label: 'Mechanical design' }, { id: 'ai-control', label: 'AI control loops' }],
    icon: '🤖',
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    description: 'Create models that predict, optimize, and learn from real-world data.',
    highlights: [{ id: 'models', label: 'Model innovation' }, { id: 'analytics', label: 'Analytics depth' }],
    icon: '🧠',
  },
  {
    id: 'vision',
    title: 'Computer Vision',
    description: 'Train systems to recognize, detect, segment, and understand visual input.',
    highlights: [{ id: 'perception', label: 'Perception pipelines' }, { id: 'tracking', label: 'Tracking systems' }],
    icon: '👁️',
  },
]
