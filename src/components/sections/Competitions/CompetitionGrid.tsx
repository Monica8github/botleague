import type { CompetitionItem } from '../../../types/competition'
import CompetitionCard from './CompetitionCard'

type CompetitionGridProps = {
  competitions: CompetitionItem[]
}

const CompetitionGrid = ({ competitions }: CompetitionGridProps) => {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {competitions.map((competition) => (
        <CompetitionCard key={competition.id} competition={competition} />
      ))}
    </div>
  )
}

export default CompetitionGrid
