export interface DisciplineHighlight {
  id: string
  label: string
}

export interface CompetitionDiscipline {
  id: string
  title: string
  description: string
  highlights: DisciplineHighlight[]
  icon: string
}
