import { categories } from '../../../data/categories'
import SectionHeading from '../../ui/SectionHeading'
import Container from '../../ui/Container'
import CategoryGrid from './CategoryGrid'

const Categories = () => {
  return (
    <section id="categories" aria-labelledby="categories-heading" className="border-b border-white/10 bg-slate-950/60 py-24 sm:py-28 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="Categories"
          title="Find the competition that fits your edge."
          description="Browse curated categories designed to help builders, innovators, and founders discover the right challenge faster."
        />
        <CategoryGrid categories={categories} />
      </Container>
    </section>
  )
}

export default Categories
