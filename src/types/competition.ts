export type CompetitionStatus = 'Upcoming' | 'Live' | 'Closed'

export interface CompetitionItem {
  id: string
  title: string
  description: string
  status: CompetitionStatus
  date: string
  time: string
  location: string
  ctaLabel: string
  ctaHref: string
  image: string
}
