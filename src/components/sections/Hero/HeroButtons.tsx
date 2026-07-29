import type { HeroCta } from '../../../types/hero'
import Button from '../../ui/Button'

type HeroButtonsProps = {
  ctas: HeroCta[]
}

const HeroButtons = ({ ctas }: HeroButtonsProps) => {
  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      {ctas.map((cta) => (
        <Button
          key={cta.id}
          href={cta.href}
          variant={cta.variant}
          className={cta.variant === 'primary' ? 'min-w-[180px]' : 'min-w-[180px]'}
        >
          {cta.label}
        </Button>
      ))}
    </div>
  )
}

export default HeroButtons
