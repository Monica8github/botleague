import type { CategoryItem } from '../types/category'

export const categories: CategoryItem[] = [
  {
    id: 'autonomous',
    title: 'Autonomous Systems',
    description: 'Design intelligent machines that navigate, inspect, and adapt in real time.',
    count: '12 competitions',
    icon: '🤖',
  },
  {
    id: 'ai',
    title: 'AI & Machine Learning',
    description: 'Solve prediction, optimization, and decision-making challenges at scale.',
    count: '9 competitions',
    icon: '🧠',
  },
  {
    id: 'robotics',
    title: 'Robotics & Mechatronics',
    description: 'Build robust physical systems with sensing, control, and precision.',
    count: '14 competitions',
    icon: '⚙️',
  },
  {
    id: 'computer-vision',
    title: 'Computer Vision',
    description: 'Unlock perception workflows for recognition, tracking, and scene understanding.',
    count: '7 competitions',
    icon: '👁️',
  },
]
