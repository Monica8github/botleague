import type { EcosystemItem } from '../../../types/joinEcosystem'
import EcosystemCard from './EcosystemCard'

type EcosystemGridProps = {
  items: EcosystemItem[]
}

const EcosystemGrid = ({ items }: EcosystemGridProps) => {
  return (
    <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item, index) => (
        <EcosystemCard key={item.id} item={item} index={index} />
      ))}
    </div>
  )
}

export default EcosystemGrid
