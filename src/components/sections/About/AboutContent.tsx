import type { AboutContentData } from '../../../types/about'

type AboutContentProps = {
  content: AboutContentData
}

const AboutContent = ({ content }: AboutContentProps) => {
  return (
    <div className="max-w-2xl">
      <p className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-sm font-semibold uppercase tracking-[0.28em] text-cyan-300">
        {content.eyebrow}
      </p>
      <h2 className="mt-6 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {content.title}
      </h2>
      <p className="mt-4 text-lg leading-8 text-slate-400">{content.description}</p>
    </div>
  )
}

export default AboutContent
