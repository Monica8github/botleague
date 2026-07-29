import type { AboutStat } from '../../../types/about'

type AboutStatsProps = {
  stats: AboutStat[]
}

const AboutStats = ({ stats }: AboutStatsProps) => {
  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-3">
      {stats.map((stat) => (
        <div key={stat.id} className="rounded-[1.25rem] border border-white/10 bg-white/5 p-4 text-center">
          <p className="text-2xl font-semibold text-white">{stat.value}</p>
          <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
        </div>
      ))}
    </div>
  )
}

export default AboutStats
