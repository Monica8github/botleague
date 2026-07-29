import { motion } from 'framer-motion'
import { heroContent } from '../../../data/hero'
import HeroButtons from './HeroButtons'
import HeroContent from './HeroContent'

const Hero = () => {
  const { backgroundImage } = heroContent

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden border-b border-white/10 bg-slate-950"
    >
      <div className="absolute inset-0">
        <img
          src={backgroundImage}
          alt=""
          className="h-full w-full object-cover object-center"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-slate-950/80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.18),_transparent_35%)]" />
      </div>

      <div className="relative mx-auto flex min-h-[80vh] max-w-7xl items-center px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="w-full max-w-3xl rounded-[2rem] border border-white/10 bg-slate-900/55 p-8 shadow-2xl shadow-cyan-950/30 backdrop-blur-xl sm:p-10 lg:p-12"
        >
          <HeroContent content={heroContent} />
          <HeroButtons ctas={heroContent.ctas} />
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
