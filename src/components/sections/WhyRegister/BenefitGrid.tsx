import type { WhyRegisterBenefit } from '../../../types/whyRegister'
import BenefitCard from './BenefitCard'

type BenefitGridProps = {
  benefits: WhyRegisterBenefit[]
}

const BenefitGrid = ({ benefits }: BenefitGridProps) => {
  return (
    <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {benefits.map((benefit, index) => (
        <BenefitCard key={benefit.id} benefit={benefit} index={index} />
      ))}
    </div>
  )
}

export default BenefitGrid
