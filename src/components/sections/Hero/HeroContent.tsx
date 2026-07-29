import type { HeroContentData } from '../../../types/hero'

type HeroContentProps = {
  content: HeroContentData
}

const HeroContent = ({ content }: HeroContentProps) => {
  return (
    <div className="max-w-2xl">
      <p className="inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.28em] text-cyan-300">
        {content.eyebrow}
      </p>
      <h1
        id="hero-heading"
        className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
      >
        {content.title}
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300 sm:text-xl">
        {content.description}
      </p>
    </div>
  )
}

export default HeroContent
