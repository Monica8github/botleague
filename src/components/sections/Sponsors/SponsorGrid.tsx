import type { Sponsor } from '../../../types/sponsor'
import SponsorLogo from './SponsorLogo'

type SponsorGridProps = {
  sponsors: Sponsor[]
}

const SponsorGrid = ({ sponsors }: SponsorGridProps) => {
  return (
    <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {sponsors.map((sponsor, index) => (
        <SponsorLogo key={sponsor.id} sponsor={sponsor} index={index} />
      ))}
    </div>
  )
}

export default SponsorGrid
