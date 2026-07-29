import { Sparkles } from 'lucide-react'
import type { AboutFeature } from '../../../types/about'

type AboutFeaturesProps = {
  features: AboutFeature[]
}

const AboutFeatures = ({ features }: AboutFeaturesProps) => {
  return (
    <div className="mt-8 space-y-4">
      {features.map((feature) => (
        <div key={feature.id} className="flex gap-3 rounded-[1.25rem] border border-white/10 bg-slate-900/70 p-4">
          <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
            <p className="mt-2 text-sm leading-7 text-slate-400">{feature.description}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default AboutFeatures
