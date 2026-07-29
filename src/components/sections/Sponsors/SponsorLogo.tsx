import { motion } from 'framer-motion'
import type { Sponsor } from '../../../types/sponsor'

type SponsorLogoProps = {
  sponsor: Sponsor
  index: number
}

const SponsorLogo = ({ sponsor, index }: SponsorLogoProps) => {
  return (
    <motion.a
      href={sponsor.url}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.3, delay: index * 0.06 }}
      whileHover={{ y: -4, scale: 1.02, filter: 'brightness(1.08)' }}
      className="group flex aspect-[4/3] items-center justify-center rounded-[1.5rem] border border-white/10 bg-white/5 p-6 shadow-lg shadow-slate-950/20 transition-colors duration-200 hover:border-cyan-400/30 hover:bg-white/10"
      aria-label={`Visit ${sponsor.name}`}
    >
      <img
        src={sponsor.logo}
        alt={sponsor.name}
        loading="lazy"
        className="h-full w-full rounded-xl object-cover grayscale transition duration-300 group-hover:grayscale-0"
      />
    </motion.a>
  )
}

export default SponsorLogo
