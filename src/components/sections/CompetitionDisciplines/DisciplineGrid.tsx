import type { CompetitionDiscipline } from '../../../types/competitionDiscipline'
import DisciplineCard from './DisciplineCard'

type DisciplineGridProps = {
  disciplines: CompetitionDiscipline[]
}

const DisciplineGrid = ({ disciplines }: DisciplineGridProps) => {
  return (
    <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {disciplines.map((discipline, index) => (
        <DisciplineCard key={discipline.id} discipline={discipline} index={index} />
      ))}
    </div>
  )
}

export default DisciplineGrid
