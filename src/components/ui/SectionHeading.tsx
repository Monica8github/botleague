type SectionHeadingProps = {
  eyebrow: string
  title: string
  description: string
  headingId?: string
}

const SectionHeading = ({ eyebrow, title, description, headingId }: SectionHeadingProps) => {
  return (
    <div className="max-w-3xl">
      <p className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-sm font-semibold uppercase tracking-[0.28em] text-cyan-300">
        {eyebrow}
      </p>
      <h2 id={headingId} className="mt-6 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-lg leading-8 text-slate-400">{description}</p>
    </div>
  )
}

export default SectionHeading
