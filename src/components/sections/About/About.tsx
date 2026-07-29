import { motion } from 'framer-motion'
import { aboutContent } from '../../../data/about'
import Container from '../../ui/Container'
import AboutContent from './AboutContent'
import AboutFeatures from './AboutFeatures'
import AboutStats from './AboutStats'

const About = () => {
  return (
    <section id="about" aria-labelledby="about-heading" className="border-b border-white/10 bg-slate-950/60 py-24 sm:py-28 lg:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
          >
            <AboutContent content={aboutContent} />
            <AboutFeatures features={aboutContent.features} />
            <AboutStats stats={aboutContent.stats} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="rounded-[2rem] border border-white/10 bg-slate-900/60 p-4 shadow-2xl shadow-slate-950/20"
          >
            <img
              src={aboutContent.image}
              alt="Illustration representing robotics and AI collaboration"
              loading="lazy"
              decoding="async"
              className="w-full rounded-[1.5rem] object-cover"
            />
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

export default About
