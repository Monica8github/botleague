import { whyRegisterBenefits } from '../../../data/whyRegister'
import Button from '../../ui/Button'
import Container from '../../ui/Container'
import SectionHeading from '../../ui/SectionHeading'
import BenefitGrid from './BenefitGrid'

const WhyRegister = () => {
  return (
    <section id="register" aria-labelledby="why-register-heading" className="border-b border-white/10 bg-slate-950/60 py-24 sm:py-28 lg:py-32">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Why Register"
            title="Join a community that turns ambition into momentum."
            description="From networking to visibility, the value of joining BotLeague compounds with every event and every connection."
          />
          <Button href="#register" variant="primary" className="w-full sm:w-auto">
            Create Account
          </Button>
        </div>
        <BenefitGrid benefits={whyRegisterBenefits} />
      </Container>
    </section>
  )
}

export default WhyRegister
