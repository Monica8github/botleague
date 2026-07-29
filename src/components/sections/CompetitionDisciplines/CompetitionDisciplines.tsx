import { competitionDisciplines } from '../../../data/competitionDisciplines'
import Container from '../../ui/Container'
import SectionHeading from '../../ui/SectionHeading'
import DisciplineGrid from './DisciplineGrid'

const CompetitionDisciplines = () => {
  return (
    <section id="disciplines" aria-labelledby="disciplines-heading" className="border-b border-white/10 bg-slate-950/60 py-24 sm:py-28 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="Competition Disciplines"
          title="A clear map of the tracks that matter."
          description="Each discipline is designed to highlight a distinct path for builders, researchers, and problem-solvers."
        />
        <DisciplineGrid disciplines={competitionDisciplines} />
      </Container>
    </section>
  )
}

export default CompetitionDisciplines
